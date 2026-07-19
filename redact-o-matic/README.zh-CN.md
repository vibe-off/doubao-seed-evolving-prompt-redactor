# redact-o-matic

> 在提示词离开本机之前，把密钥统统抹掉。

[English](./README.md) · 简体中文

一个极简、**100% 运行在浏览器中**的小工具：自动把 API Key、Token、密码、
邮箱、信用卡号等那些"你绝对不希望被贴给大模型"的字符串替换成占位符。
左边贴原文，右边复制安全文本。**全程不会把任何内容发送到任何服务器。**
气质上对标 Simon Willison 那种单功能工具，外观是终端/暗色主题风。

## 在线使用

→ https://vibe-off.github.io/doubao-seed-evolving-prompt-redactor/

## 功能特性

- 🛡️ **零网络请求**，所有脱敏都在浏览器本地完成。
- ⚡ **实时脱敏**：边输入边替换，并显示每个类别命中的数量。
- 🔎 **高亮模式**：在结果中以琥珀色波浪下划线标出每处被替换的片段，便于人工核对。
- 🧩 **内置 13 类检测器**：API Key（`sk-…`、OpenAI / Anthropic / Google / GitHub / Slack）、
  AWS Access Key、Bearer Token、JWT、密码（`password=` 以及 URL 内的凭据）、
  PEM 私钥块、邮箱、通过 Luhn 校验的信用卡号、SSN、手机号、公网 IPv4、
  URL 中带密钥的查询参数，以及**自定义词条**。
- 🎚️ 每个检测器都可**单独开关**，一键恢复默认。
- ✍️ 可自定义占位符模板，支持 `{n}`（序号）与 `{label}`（类别）占位符。
- #️⃣ **保留末 4 位模式**（例如 `sk-proj-…xYzw`），方便确认是哪条密钥泄漏，又不暴露完整值。
- ⌨️ `⌘/Ctrl + Enter` 一键复制脱敏结果。
- 🌐 顶部可在 **English / 中文** 之间切换（偏好保存在 `localStorage`）。
- 📱 响应式布局：桌面左右分栏，移动端上下堆叠。

## 本地开发

```bash
npm install
npm run dev       # 启动 Vite 开发服务器
npm run check     # TypeScript 类型检查
npm run build     # 构建产物输出到 dist/
npm run test      # 运行脱敏引擎的 vitest 单测
```

## 技术栈

React 18 + TypeScript + Vite + Tailwind CSS + zustand，字体使用 JetBrains Mono
烘托终端氛围，图标来自 lucide-react。核心脱敏引擎位于 `src/engine/`，
是一份纯 TypeScript、框架无关的小模块，带有完整的单元测试。

## 引擎工作原理

每个检测器持有一条正则（可选地附带 `replace` 函数，可基于命中内容决定是否替换——
例如信用卡规则会先做 Luhn 校验）。所有检测器在输入上独立运行，收集到的全部命中
会按区间重叠进行合并（更长的命中优先，长度相同时取最早出现的）。若某条命中的
`replace` 返回原文本，则该片段保持不变。替换支持两种模式：

1. **完整占位符** —— 形如 `[REDACTED_API_密钥_1]`（模板可配置）。
2. **保留末 4 位** —— 仅保留最后 4 个字符，其余用 `*` 替换（`********wxyz`）。

## 协议

MIT。用 vibe 搭建，致敬 [simonw](https://simonwillison.net/)。
