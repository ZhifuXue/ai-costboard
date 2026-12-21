# AI CostBoard — AI 订阅与 API 个人比价工作台

在线访问（GitHub Pages）：**<https://zhifuxue.github.io/ai-costboard/>**

Google Drive 镜像备份：[AI-CostBoard 个人比价工作台](https://drive.google.com/drive/folders/1G2SPJnGH_CsByGoF2c1B65WJsF8qVlT-)

---

## 功能特性

- **单文件零依赖**：纯 HTML / CSS / Vanilla JS 与内联 SVG，无外部 CDN、无统计埋点、无广告、无 AFF 链接，离线双击 `docs/index.html` 即可运行。
- **6 个交互视图 + 明暗主题**：首页总览、第三方报价、官方订阅、官方 API、中转 API、新手与部署指南；浅色 / 深色主题自动记忆。
- **实时汇率换算**：顶部 `USD/CNY` 默认 `6.71`（2026-12-21 参考汇率），修改后全站人民币价格即时重算。
- **公开官方参考价 + 本地可编辑示例**：
  - 内置 9 档官方订阅（ChatGPT Plus/Pro、Claude Pro/Max/Ultra、Google AI Pro/Ultra、Grok Premium）与 15 个主流模型官方 API 费率（2026-12 公开文档核验，均保留官方直达链接）。
  - 第三方报价与中转站默认仅为可编辑示例槽位，支持页内增删及 `JSON` 导入/导出备份至 Google Drive。
- **中转 API 真实倍率计算器**：按月 Input/Output 百万 Token、缓存命中率、充值系数（¥/$）与模型倍率对比直付官方 vs 中转成本。

## 目录结构

- `docs/index.html`：GitHub Pages 部署入口（完整单文件应用）
- `docs/data-template.json`：与页面结构一致的可编辑数据模板
- `docs/.nojekyll`：禁用 Jekyll 处理，确保静态原样托管
- `apps-script-Code.gs`：可选 Google Apps Script 桥接脚本（绑定 Drive 文件 ID）
- `README-Drive说明.md`：Google Drive 同步与部署说明

## 非官方声明与致谢

本项目为 **100% 原创代码实现**（MIT License），**并非**官方 PriceAI 服务（官方站点：<https://priceai.cc>）。
产品信息结构参考自 [dimthink/PriceAI](https://github.com/dimthink/PriceAI)。本项目未复制其源码、品牌标识、编辑内容或线上生产数据库，且不包含任何商业广告或推广返利链接。

注：`https://priceai.cc/` 服务端配置了 `X-Frame-Options: DENY` 与 `CSP frame-ancestors 'none'`，无法被其他站点通过 `<iframe>` 嵌入。
