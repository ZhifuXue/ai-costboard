# AI CostBoard — Google Drive 私有部署说明

## 1. 关于 `https://priceai.cc/` 的三个关键事实

1. **不能用 `<iframe>` 直接套壳嵌入**：`https://priceai.cc/` 服务端返回了 `X-Frame-Options: DENY` 和 `CSP frame-ancestors 'none'`，任何浏览器都会拒绝将它嵌套在框架里。
2. **底层仓库与授权边界**：页面链接的开源项目是 [dimthink/PriceAI](https://github.com/dimthink/PriceAI)（全栈 Next.js + Supabase + Cloudflare Workers）。它采用 **PriceAI Source Available License 1.0**（附 `DATA_LICENSE.md`、`TRADEMARKS.md`）：
   - 允许：个人学习、研究、本地开发以及**个人私有非商业部署**。
   - 禁止（未经作者书面授权）：公开托管网站/SaaS、广告/AFF/商业变现、批量抓取线上库、冒用 `PriceAI` 品牌/图标/文案。
3. **Google Drive 不能直接作为公网静态网站托管**：Google 已于 2016 年停用 Drive 网页托管功能；直接打开 Drive 里的 `.html` 只会显示代码预览或下载按钮，不会执行 JavaScript。

因此本文件夹为你提供的是 **100% 原创代码、零外部 CDN、零广告/AFF、零线上抓取** 的个人私有版 **`AI CostBoard`**，文件全部保存在你的私有 Drive 文件夹中（未开启公开分享）。

---

## 2. 本目录文件说明

- `index.html`：完整单文件前端应用（包含 6 个视图、明暗主题、USD/CNY 汇率联动、第三方报价/官方订阅/官方 API/中转 API 对比表、真实倍率计算器、本地 CRUD 编辑与 JSON 导入导出）。
- `data-template.json`：与 `index.html` 结构一致的可编辑数据文件。官方订阅与官方 API 价格依据 2026-12 公开官方文档整理；第三方报价与中转站均为可编辑示例槽位。
- `apps-script-Code.gs`：可选的 Google Apps Script 桥接脚本，可生成一个绑定你 Drive 文件的个人私密 `https://script.google.com/.../exec` 链接。

---

## 3. 三种使用 / 部署方式

### 方式 A：下载双击直接打开（最简单，离线可用）
1. 从 Google Drive 下载 `index.html`。
2. 双击即可用 Chrome / Safari / Edge 打开。
3. 修改价格后，点击右下角「编辑 / 同步数据」→「导出 JSON 备份」，传回 Drive 覆盖 `data-template.json` 即可多设备同步。

### 方式 B：用 Google Apps Script 绑定 Drive（获得个人 HTTPS 网址）
1. 打开 [script.google.com](https://script.google.com/) 并新建项目。
2. 将 `apps-script-Code.gs` 的内容复制到 `Code.gs`。
3. 填入本目录 `index.html`（及可选 `data-template.json`）的 Google Drive 文件 ID。
4. 点击「部署」→「新建部署」→ 类型选择「Web 应用」，访问权限设为「**仅限我自己**」。
5. 打开生成的 Web App URL，即可在手机和电脑随时访问自己的私有比价台。

### 方式 C：自建私有 Next.js（运行原版开源仓库）
如你想本地研究官方仓库的 Next.js 全栈代码，请直接克隆 `https://github.com/dimthink/PriceAI` 并执行 `npm install && npm run dev`（未配置 Supabase 时自动使用其内置演示数据），切勿在未获得书面授权时公开部署或接入商业推广。

---

## 4. 数据与隐私

- 零外部 CDN、零第三方统计、零广告/AFF 链接。
- 所有编辑保存在浏览器本地 `localStorage`，不上传到任何第三方服务器。
