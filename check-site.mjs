#!/usr/bin/env node
// 站点自检：node scripts/check-site.mjs <siteDir> [任意轮次标记，被忽略]
// 约定（与建站工程师的契约）：
//   - index.html 必须存在，双击可开
//   - 页面里引用的本地文件（img/css/js/内链）必须真实存在
//   - 中英双语：需含 data-lang 属性或 switchLang/setLang/toggleLang/lang-toggle/lang-switch
//     标记之一，且页面同时含中文与英文内容
//   - viewport / title / meta description 齐备
//   - 不得残留 TODO、待补充、lorem ipsum 等占位痕迹
// 退出码：0 通过；1 有问题（stdout 列出全部问题）。
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname, resolve } from "node:path";

const siteArg = process.argv[2];
if (!siteArg) {
  console.error("用法: node scripts/check-site.mjs <siteDir>");
  process.exit(1);
}
const siteDir = resolve(siteArg);
const problems = [];

if (!existsSync(siteDir) || !statSync(siteDir).isDirectory()) {
  console.log(`[FAIL] 站点目录不存在: ${siteDir}`);
  process.exit(1);
}

const htmlFiles = [];
(function walk(dir) {
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (name !== "node_modules" && name !== ".git") walk(full);
    } else if (/\.html?$/i.test(name)) {
      htmlFiles.push(full);
    }
  }
})(siteDir);

if (htmlFiles.length === 0) problems.push("站点里没有任何 .html 文件");
if (!existsSync(join(siteDir, "index.html")))
  problems.push("缺少 index.html（双击入口与 GitHub Pages 根页面）");

const refRe = /(?:src|href)\s*=\s*["']([^"']+)["']/gi;

for (const file of htmlFiles) {
  const rel = file.slice(siteDir.length + 1).replaceAll("\\", "/");
  let html;
  try {
    html = readFileSync(file, "utf8");
  } catch (err) {
    problems.push(`${rel}: 读取失败（${err.message}）`);
    continue;
  }

  for (const m of html.matchAll(refRe)) {
    const ref = m[1].trim();
    if (/^(https?:|\/\/|#|data:|mailto:|tel:|javascript:)/i.test(ref)) continue;
    const clean = ref.split("#")[0].split("?")[0];
    if (!clean) continue;
    if (!existsSync(resolve(dirname(file), clean)))
      problems.push(`${rel}: 引用了不存在的本地文件 "${ref}"`);
  }

  if (!/name\s*=\s*["']viewport["']/i.test(html))
    problems.push(`${rel}: 缺少 viewport meta（移动端适配）`);
  const title = /<title>([^<]*)<\/title>/i.exec(html);
  if (!title || title[1].trim().length < 4)
    problems.push(`${rel}: <title> 缺失或过短（SEO 要求至少 4 个字符）`);
  if (!/name\s*=\s*["']description["']/i.test(html))
    problems.push(`${rel}: 缺少 meta description（SEO）`);
  if (!/data-lang|switchlang|setlang|togglelang|lang-toggle|lang-switch/i.test(html))
    problems.push(
      `${rel}: 未找到中英切换实现标记（契约：data-lang 属性或 switchLang/setLang 等函数）`,
    );
  if (!/[\u4e00-\u9fff]/.test(html)) problems.push(`${rel}: 页面没有中文内容`);
  if (!/[A-Za-z]{4,}/.test(html)) problems.push(`${rel}: 页面没有英文内容`);
  // 内联 data URI 是 base64 二进制，随机串里会碰出 "TODO" 这种字面，扫之前摘掉
  const prose = html.replace(/data:[a-z/+-]+;base64,[A-Za-z0-9+/=\s"'+ -]*/gi, "");
  for (const bad of [/TODO/i, /FIXME/i, /lorem ipsum/i, /待补充/, /占位符/]) {
    if (bad.test(prose)) {
      problems.push(`${rel}: 残留占位痕迹（${bad}）`);
      break;
    }
  }
}

const uniq = [...new Set(problems)];
if (uniq.length > 0) {
  console.log(`[FAIL] ${siteDir} 共 ${uniq.length} 个问题：`);
  for (const p of uniq) console.log(`  - ${p}`);
  process.exit(1);
}
console.log(
  `[OK] ${siteDir}：${htmlFiles.length} 个页面，本地引用、双语标记与基础 SEO 全部通过`,
);
