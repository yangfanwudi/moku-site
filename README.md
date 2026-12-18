# 墨库 Moku · 单文件 Markdown 知识库与敏捷看板

一个双击 `index.html` 即可使用的**单文件离线应用**：Markdown 双栏实时编辑、GFM 表格与任务列表、代码高亮、KaTeX 公式、敏捷看板拖拽、IndexedDB 本地持久化、JSON / ZIP 备份导入导出。无需安装、无需构建、无需本地服务器。

站点主页：<https://moku.vocabfan.online/>

![墨库首页](https://cdn.jsdelivr.net/gh/yangfanwudi/moku-site@544183044e2d8008dd71f847ca78a04ed0e10308/assets/screenshots/desktop-hero.png)

![敏捷看板](https://cdn.jsdelivr.net/gh/yangfanwudi/moku-site@544183044e2d8008dd71f847ca78a04ed0e10308/assets/screenshots/desktop-kanban.png)

![移动端视图](https://cdn.jsdelivr.net/gh/yangfanwudi/moku-site@544183044e2d8008dd71f847ca78a04ed0e10308/assets/screenshots/mobile-hero.png)

## 功能速览

- 📝 **知识库编辑（默认模式）**：左源码 / 右预览双栏，300ms 防抖实时渲染；GFM 表格、任务列表、highlight.js 代码高亮、KaTeX 公式（`$...$` 与 `$$...$$`）；预览中的任务复选框可点击并反向回写源码；粘贴截图自动转 base64 内嵌。
- 🗂️ **敏捷看板**：待办 / 进行中 / 已完成三泳道，卡片原生 HTML5 拖拽改状态（实时写库），点击卡片回到编辑模式。
- 🔍 **检索**：标题 + 全文实时搜索；标签云筛选（正文 `#标签` 中英文自动提取，也可手动增删）。
- 💾 **持久化**：浏览器 IndexedDB 本地存储（库名 `md-knowledge-base`），所有变更 300ms 防抖自动保存，顶栏实时显示「保存中… / 已保存 HH:MM:SS」。
- 🌐 **中英双语界面**：首页 / 反馈页一键切换，语言偏好保存在浏览器本地。

## 快速开始

1. 从站点下载 `moku-app.zip`（约 21.7 KB，内含应用本体 `index.html` 与说明文档 `README.md`）。
2. 解压到桌面、U 盘或任意文件夹。
3. 在 Chrome / Edge 中**双击 `index.html`** 即可开始记录。

## 数据与离线说明

- **数据完全本地**：所有笔记保存在浏览器 IndexedDB，没有账号体系、没有云端同步，数据不出浏览器。
- **灾备**：顶栏 `JSON` 导出快照（含元数据与导出时间）；`ZIP` 把每篇笔记导出为独立 `.md`（slug 文件名 + YAML front-matter，附 `manifest.json`）。导入可选增量合并（id 冲突保留较新者）或全量覆盖（单事务原子写入）。
- **清空浏览器站点数据会连同笔记一起清掉**——换设备、重装前请先导出备份。
- **联网说明**：应用本体单文件、零本地资源请求，双击即开；依赖库（Vue 3 / Tailwind CSS / marked / highlight.js / KaTeX / JSZip）经 CDN 加载，首次打开需联网，之后走浏览器缓存。

## 下载安全说明

- 站点在[关于页](https://moku.vocabfan.online/about.html)公布 `assets/moku-app.zip` 的 **SHA256 校验值**，文件更新时同步更新。
- 校验方法：Windows PowerShell `Get-FileHash moku-app.zip -Algorithm SHA256`；macOS / Linux `sha256sum moku-app.zip`。
- 本仓库不含任何密钥、令牌或私密配置；`ads.txt` 仅为公开发布商 ID。

## 站点结构

| 文件 | 说明 |
| --- | --- |
| `index.html` | 站点首页（产品介绍、下载入口、FAQ） |
| `about.html` | 关于本站 + 下载 SHA256 校验值 |
| `privacy.html` | 隐私政策（无服务端、无广告脚本、数据本地） |
| `feedback.html` | 反馈页（邮箱直达 / 站内草稿 / GitHub Issues） |
| `assets/moku-app.zip` | 应用本体分发包 |
| `assets/og-image.png` | 社交分享卡片图（1200×630） |
| `assets/screenshots/` | 站点展示截图 |
| `robots.txt` / `sitemap.xml` / `CNAME` | GitHub Pages 自定义域名 moku.vocabfan.online 与 SEO 基建 |

## 技术栈

站点：纯 HTML + CSS（无构建步骤，双击即可本地预览）。
应用：Vue 3（Composition API） · Tailwind CSS · marked · highlight.js · KaTeX · JSZip · 原生 HTML5 Drag & Drop · IndexedDB。

## 本地检查

站点为纯静态 HTML，克隆后可直接用浏览器打开 `index.html` 预览，或起一个本地静态服务器：

```bash
npx http-server -p 8080   # 然后访问 http://127.0.0.1:8080
```

如需运行仓库自检（检查本地引用、双语标记与基础 SEO），脚本随本仓库分发：

```bash
node check-site.mjs .
```

## 反馈

- 反馈页：<https://moku.vocabfan.online/feedback.html>
- GitHub Issues：<https://github.com/yangfanwudi/moku-site/issues>
- 邮件：898249759@qq.com（主） / yangfan.070312@gmail.com

## 许可

见 [LICENSE](LICENSE)。
