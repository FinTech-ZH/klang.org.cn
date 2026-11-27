#!/usr/bin/env node
/**
 * 将 overlay/ 中的定制内容应用到 apps/web submodule。
 *
 * 原则：所有 klang.org.cn 定制只改 overlay/，不直接改 apps/web。
 * 升级 eventstoreUI2 后重新运行此脚本即可。
 *
 * 用法: node scripts/apply-overlay.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const WEB = path.join(ROOT, "apps/web");
const OVERLAY = path.join(ROOT, "overlay");

const THEME_NAME = readThemeName();

/**
 * 上游 eventstoreUI2 把部分页面文案硬编码在组件里（不走 theme 配置），
 * 因此 overlay 的主题覆盖不到。这里做定点文本替换：
 * 只改文案字符串，不复制整页组件，保证上游升级时功能改进仍能生效。
 * 若上游改写了这些字符串，脚本会打印 warn 提示，不会静默破坏。
 */
const TEXT_PATCHES = [
  {
    file: "src/app/(public)/books/page.tsx",
    label: "books 列表页",
    edits: [
      ['title: "技术书籍"', 'title: "金融书单"'],
      [
        'description: "浏览系统编程、操作系统与Rust领域的高质量技术书籍。"',
        'description: "精选投资、交易、量化与市场分析领域的金融书籍与读书笔记。"',
      ],
      [
        'keywords: ["技术书籍", "系统编程", "Rust", "操作系统"]',
        'keywords: ["金融书单", "投资", "量化", "交易", "市场分析"]',
      ],
      ['title="技术书籍"', 'title="金融书单"'],
      [
        'description="精选系统编程、操作系统与 Rust 领域的高质量技术书籍"',
        'description="围绕投资、交易与量化研究的阅读与整理，持续更新的金融书单。"',
      ],
      ["本技术书籍", "本金融书籍"],
    ],
  },
  {
    file: "src/app/(reader)/books/[id]/page.tsx",
    label: "books 详情页",
    edits: [
      ['data.book.data.title ?? "技术书籍"', 'data.book.data.title ?? "金融书单"'],
      [
        "阅读《${bookTitle}》——系统编程技术书籍。",
        "阅读《${bookTitle}》——金融投资与量化研究书籍。",
      ],
      [
        'buildMetadata({ title: "技术书籍", path: `/books/${id}` })',
        'buildMetadata({ title: "金融书单", path: `/books/${id}` })',
      ],
      ["docs.chenlongos.cn", "klang.org.cn"],
    ],
  },
];

function readThemeName() {
  const envLocal = path.join(OVERLAY, ".env.local");
  if (!fs.existsSync(envLocal)) return "klang";
  const match = fs.readFileSync(envLocal, "utf8").match(/^NEXT_PUBLIC_THEME=(.+)$/m);
  return match?.[1]?.trim() || "klang";
}

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function rmIfExists(target) {
  if (fs.existsSync(target)) {
    fs.rmSync(target, { recursive: true, force: true });
  }
}

/** 递归复制目录（overlay → apps/web） */
function copyDir(src, dest) {
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function writeActiveTheme(themeName) {
  const activeTs = path.join(WEB, "theme/_active.ts");
  fs.writeFileSync(
    activeTs,
    `/** 由 scripts/apply-overlay.mjs 自动生成，请勿手动编辑 */\nexport {\n  site,\n  navigation,\n  footer,\n  pages,\n  home,\n  siteConfig,\n} from "./${themeName}";\n`
  );
  console.log(`  write theme/_active.ts → ${themeName}`);

  const activeCss = path.join(WEB, "theme/_active.css");
  fs.writeFileSync(
    activeCss,
    `@import "./${themeName}/themes.css";\n@import "./${themeName}/colors.css";\n@import "./${themeName}/components.css";\n`
  );
  console.log(`  write theme/_active.css → ${themeName}`);
}

function syncThemeAssets(themeName) {
  const assetsDir = path.join(WEB, "theme", themeName, "assets");
  const publicTheme = path.join(WEB, "public/theme");
  if (!fs.existsSync(assetsDir)) return;
  ensureDir(publicTheme);
  for (const file of fs.readdirSync(assetsDir)) {
    fs.copyFileSync(path.join(assetsDir, file), path.join(publicTheme, file));
  }
  console.log(`  sync  public/theme/ ← theme/${themeName}/assets/`);
}

/** 同步 overlay/public → apps/web/public（如本地 mermaid 等静态脚本） */
function applyPublicOverlay() {
  const src = path.join(OVERLAY, "public");
  const dest = path.join(WEB, "public");
  if (!fs.existsSync(src)) return;
  copyDir(src, dest);
  console.log(`  copy  public/ ← overlay/public/`);
}

function applyEnv() {
  // 可选：仅当存在 overlay/.env.local 时才同步（连接配置见 overlay/src/lib/config.ts）
  const src = path.join(OVERLAY, ".env.local");
  if (!fs.existsSync(src)) {
    console.log("  skip  .env.local（未提供 overlay/.env.local，使用 config.ts）");
    return;
  }
  fs.copyFileSync(src, path.join(WEB, ".env.local"));
  console.log(`  copy  apps/web/.env.local ← overlay/.env.local`);
}

function applyConfig() {
  const src = path.join(OVERLAY, "src/lib/config.ts");
  const dest = path.join(WEB, "src/lib/config.ts");
  if (!fs.existsSync(src)) return;
  if (!fs.existsSync(path.join(WEB, "src"))) {
    console.error(
      "错误: apps/web/src 不存在（submodule 源码被删空了）。\n" +
        "请执行: cd apps/web && git checkout -f HEAD\n" +
        "或仓库根目录: npm run reset"
    );
    process.exit(1);
  }
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
  console.log(`  copy  src/lib/config.ts ← overlay/src/lib/config.ts`);

  const uiThemesSrc = path.join(OVERLAY, "src/lib/ui-themes.ts");
  if (fs.existsSync(uiThemesSrc)) {
    fs.copyFileSync(uiThemesSrc, path.join(WEB, "src/lib/ui-themes.ts"));
    console.log(`  copy  src/lib/ui-themes.ts ← overlay/src/lib/ui-themes.ts`);
  }

  // browselog.ts 保持 eventstoreUI2 原版，不在 overlay 覆盖
}

function applyLibOverlay() {
  const esclientDir = path.join(OVERLAY, "src/lib/esclient");
  const destDir = path.join(WEB, "src/lib/esclient");
  if (!fs.existsSync(esclientDir)) return;
  ensureDir(destDir);
  for (const entry of fs.readdirSync(esclientDir, { withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".ts")) continue;
    fs.copyFileSync(
      path.join(esclientDir, entry.name),
      path.join(destDir, entry.name)
    );
  }
  console.log(`  copy  src/lib/esclient/ ← overlay/src/lib/esclient/`);
}

function applyThemeSync() {
  const src = path.join(OVERLAY, "scripts/theme-sync.mjs");
  const dest = path.join(WEB, "scripts/theme-sync.mjs");
  if (!fs.existsSync(src)) return;
  ensureDir(path.dirname(dest));
  fs.copyFileSync(src, dest);
  console.log(`  copy  scripts/theme-sync.mjs ← overlay/scripts/theme-sync.mjs`);
}

function applyComponents() {
  const src = path.join(OVERLAY, "src/components");
  const dest = path.join(WEB, "src/components");
  if (!fs.existsSync(src)) return;
  copyDir(src, dest);
  console.log(`  copy  src/components/ ← overlay/src/components/`);
}

function applyNextConfig() {
  const src = path.join(OVERLAY, "next.config.ts");
  const dest = path.join(WEB, "next.config.ts");
  if (!fs.existsSync(src)) return;
  fs.copyFileSync(src, dest);
  console.log(`  copy  next.config.ts ← overlay/next.config.ts`);
}

const THEME_CSS_BEGIN = "/* <<<KLANG_THEME_CSS>>> */";
const THEME_CSS_END = "/* <<<END_KLANG_THEME_CSS>>> */";

/** 读取主题 colors + components，内联进 globals（彻底避开相对 @import 解析） */
function readThemeCssBundle() {
  const fromDir = path.join(WEB, "theme", THEME_NAME);
  const parts = [];
  for (const file of ["themes.css", "colors.css", "components.css"]) {
    const src = path.join(fromDir, file);
    if (!fs.existsSync(src)) {
      console.error(`错误: 缺少主题样式 ${src}`);
      process.exit(1);
    }
    parts.push(`/* —— ${THEME_NAME}/${file} —— */\n${fs.readFileSync(src, "utf8").trim()}`);
  }
  return parts.join("\n\n");
}

/**
 * 把主题 CSS 直接写入 globals.css（tailwind 之后）。
 * 不再使用 @import "...theme/_active.css"：PostCSS/Turbopack 会把相对路径
 * 错解析到仓库根 /theme/_active.css。
 */
function patchGlobalsCss() {
  const dest = path.join(WEB, "src/app/globals.css");
  if (!fs.existsSync(dest)) return;
  let css = fs.readFileSync(dest, "utf8");

  // 去掉旧的 theme @import（任意相对路径）
  css = css.replace(/^\s*@import\s+["'][^"']*theme\/_active\.css["']\s*;\s*\n?/gm, "");

  // 去掉上次内联块
  const blockRe = new RegExp(
    `${THEME_CSS_BEGIN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}[\\s\\S]*?${THEME_CSS_END.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\n?`,
    "g"
  );
  css = css.replace(blockRe, "");

  const bundle = readThemeCssBundle();
  const block = `${THEME_CSS_BEGIN}\n${bundle}\n${THEME_CSS_END}\n`;

  const marker = '@import "fumadocs-ui/css/preset.css";';
  if (css.includes(marker)) {
    css = css.replace(marker, `${marker}\n${block}`);
  } else if (css.includes('@import "tailwindcss";')) {
    css = css.replace('@import "tailwindcss";', `@import "tailwindcss";\n${block}`);
  } else {
    css = `${block}\n${css}`;
  }

  // 字体变量与 layout 中 Outfit 对齐
  css = css.replaceAll("var(--font-inter)", "var(--font-outfit)");

  fs.writeFileSync(dest, css);
  console.log("  patch src/app/globals.css → 内联 theme CSS（无 @import 路径）");
}

function applyAppOverlay() {
  const src = path.join(OVERLAY, "src/app");
  const dest = path.join(WEB, "src/app");
  if (!fs.existsSync(src)) return;
  // 递归合并 overlay/src/app → apps/web/src/app（不删除上游文件）
  copyDir(src, dest);
  console.log("  copy  src/app/ ← overlay/src/app/");
}

/** 替换上游硬编码文案（见 TEXT_PATCHES 说明） */
function patchUpstreamText() {
  for (const patch of TEXT_PATCHES) {
    const target = path.join(WEB, patch.file);
    if (!fs.existsSync(target)) {
      console.warn(`  warn  ${patch.label}: 找不到 ${patch.file}`);
      continue;
    }
    let text = fs.readFileSync(target, "utf8");
    let count = 0;
    for (const [from, to] of patch.edits) {
      if (!text.includes(from)) {
        console.warn(`  warn  ${patch.label}: 未匹配到「${from}」，请检查上游是否已改动`);
        continue;
      }
      text = text.split(from).join(to);
      count++;
    }
    fs.writeFileSync(target, text);
    console.log(`  patch ${patch.label}: ${count}/${patch.edits.length} 处文案已替换`);
  }
}

function renderThemeIcons() {
  const script = path.join(OVERLAY, "scripts/render-icons.mjs");
  if (!fs.existsSync(script)) return;
  console.log("  render theme icons…");
  execSync(`node "${script}"`, {
    cwd: ROOT,
    stdio: "inherit",
    env: { ...process.env, KLANG_ROOT: ROOT },
  });
}

function main() {
  if (!fs.existsSync(WEB)) {
    console.error("错误: apps/web 不存在，请先 git submodule update --init");
    process.exit(1);
  }

  const themeSrc = path.join(OVERLAY, "theme", THEME_NAME);
  if (!fs.existsSync(themeSrc)) {
    console.error(`错误: overlay/theme/${THEME_NAME} 不存在`);
    process.exit(1);
  }

  console.log(`Applying overlay (theme=${THEME_NAME})...\n`);

  // 0. 从 mark.svg 生成 favicon / icon
  renderThemeIcons();

  // 1. 主题目录：复制到 apps/web（symlink 指向项目外时 Turbopack 无法解析）
  const themeDest = path.join(WEB, "theme", THEME_NAME);
  rmIfExists(themeDest);
  copyDir(themeSrc, themeDest);
  console.log(`  copy  ${path.relative(ROOT, themeDest)} ← overlay/theme/${THEME_NAME}/`);

  // 2. 生成 _active.ts / _active.css（上游 theme-sync.mjs 尚未提交，由本脚本替代）
  writeActiveTheme(THEME_NAME);

  // 3. 静态资源 → public/theme/
  syncThemeAssets(THEME_NAME);

  // 3b. overlay 静态脚本（mermaid 等）→ public/
  applyPublicOverlay();

  // 4. 环境变量
  applyEnv();

  // 5. config.ts + lib/esclient 覆盖
  applyConfig();
  applyLibOverlay();

  // 6. theme-sync.mjs（上游 package.json 引用但尚未提交）
  applyThemeSync();

  // 7. 定制组件（首页布局、Header 等）
  applyComponents();

  // 8. next.config.ts（不要设 turbopack.root=apps/web，会触发 CSS 错路径）
  applyNextConfig();

  // 9. layout 覆盖 + 主题 CSS 内联进 globals（避免相对 @import 错路径）
  applyAppOverlay();

  // 10. 替换上游硬编码文案（books 页的 Rust 残留等）
  patchUpstreamText();

  patchGlobalsCss();

  const carouselPath = path.join(WEB, "src/components/home/Carousel.tsx");
  if (fs.existsSync(carouselPath)) {
    fs.rmSync(carouselPath);
    console.log("  remove src/components/home/Carousel.tsx（已弃用）");
  }

  console.log("\nDone. 运行: cd apps/web && npm install && npm run dev");
}

main();
