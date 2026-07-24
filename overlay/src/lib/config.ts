/**
 * klang.org.cn EventStore 连接配置（覆盖 apps/web 默认值）
 *
 * 切换开关即可在「本地测试」与「正式环境」之间切换，无需改下面两套地址。
 * true  = 正式（es.klang.org.cn）
 * false = 本地测试（127.0.0.1）
 */
export const USE_PROD_EVENTSTORE = true;

/** 正式环境 */
const PROD = {
  dbName: "klangorgcn",
  ws: "wss://es.klang.org.cn/ws/",
  upload: "https://es.klang.org.cn/uploads/",
} as const;

/** 本地测试 */
const DEV = {
  dbName: "klangorgcn",
  ws: "ws://127.0.0.1:8080/",
  upload: "http://127.0.0.1:8081/uploads/",
} as const;

const env = USE_PROD_EVENTSTORE ? PROD : DEV;

export const eventStoreDbName = env.dbName;

export const esserver = `${env.ws}?dbName=${eventStoreDbName}`;

export const clientEsserver = `${env.ws}?dbName=${eventStoreDbName}`;

export const uploadpath = env.upload;

/** @deprecated 请使用 `@/theme` 中的 `site` */
export { siteConfig } from "@/theme";
