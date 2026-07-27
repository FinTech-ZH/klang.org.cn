"use client";

import { generateSecretKey, getPublicKey } from "eventstore-tools/src/key";
import { WebStorage } from "@/lib/auth/storage";
import { getKey } from "@/lib/auth/keys";

/**
 * 为匿名访客准备公钥。
 * 不同浏览器 / 隐私模式应得到不同公钥，服务端按 user+targetId 24h 去重。
 * localStorage 不可用时仍生成一次性密钥，保证本次浏览能计入。
 */
function getAnonymousPubkey(): string {
  try {
    const storage = new WebStorage(localStorage);
    const stored = storage.get("anonymousprivkey");
    if (stored) {
      try {
        const keypriv = new Uint8Array(stored.split(",").map(Number));
        return getPublicKey(keypriv) as unknown as string;
      } catch {
        /* 重新生成 */
      }
    }
    const keypriv = generateSecretKey();
    storage.set("anonymousprivkey", keypriv.toString());
    return getPublicKey(keypriv) as unknown as string;
  } catch {
    // 隐私模式等无法写 localStorage：用一次性密钥，本次仍可上报
    return getPublicKey(generateSecretKey()) as unknown as string;
  }
}

/**
 * 记录一次浏览（登录用户用其公钥，未登录则生成匿名公钥）。
 * 经服务端 /api/browselog 写入 EventStore。
 *
 * 注意：不要使用 keepalive:true。带 JSON body 的 keepalive 请求在
 * Chrome/Safari 等环境下会静默失败，表现为只有第一次（或某一浏览器）计入、其余不涨。
 */
export function recordBrowseView(targetId: string, pubkey?: string | null): void {
  if (!targetId || typeof window === "undefined") return;

  let userPubkey: string | null | undefined;
  try {
    userPubkey = pubkey || getKey().Keypub || getAnonymousPubkey();
  } catch {
    return;
  }
  if (!userPubkey) return;

  void fetch("/api/browselog", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ pubkey: userPubkey, targetId }),
  }).catch(() => {});
}
