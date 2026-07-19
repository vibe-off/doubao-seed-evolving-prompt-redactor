export type Locale = "en" | "zh";

export const LOCALE_STORAGE_KEY = "redact:locale";

type Dict = Record<string, string>;

export const en: Dict = {
  "app.tagline": "paste secrets in · get safe text out",
  "app.cmdHint": "copy sanitized output",
  "app.cmd.cli": "$ redact --inplace --strict",
  "app.subtitle":
    "strips keys, tokens, PII & other things you definitely don't want in an LLM prompt",
  "app.footer.local":
    "● everything runs in your browser — nothing is sent anywhere",
  "app.footer.sign": "built with vibes · inspired by simonw",
  "input.label": "in · paste prompt / log / code",
  "input.placeholder":
    "Paste anything here — logs, prompts, stack traces, curl commands, env files, DB URLs…\n\nRedaction runs entirely in your browser. Nothing is sent anywhere.",
  "input.demo": "load demo",
  "input.clear": "clear",
  "input.lines": "lines",
  "input.chars": "chars",
  "output.label": "out · sanitized",
  "output.redacted": "redacted",
  "output.highlightOn": "hide highlights",
  "output.highlightOff": "highlight",
  "output.copy": "copy",
  "output.copied": "copied",
  "output.empty": "sanitized output appears here as you type",
  "output.chars": "chars",
  "output.none": "no secrets found",
  "output.safe": "safe to paste",
  "chips.reset": "reset",
  "advanced.title": "advanced",
  "advanced.subtitle": "placeholder · preserve tail · custom words",
  "advanced.placeholder": "placeholder template",
  "advanced.placeholderHelp":
    'use {n} for index, {label} for category · default [REDACTED_{label}_{n}]',
  "advanced.customWords": "custom words (one per line, or pipe-separated)",
  "advanced.customWordsPlaceholder":
    "my-project-123\nexample-internal-host\nTopSecretCode",
  "advanced.customWordsHelp":
    "extra literal strings you always want stripped",
  "advanced.preserveTail": "preserve last 4 characters (e.g. sk-…xYzw)",
  "advanced.preserveTailHelp":
    "— useful for identifying which key leaked without revealing it",
  "chip.toggleTipDisable": "Disable",
  "chip.toggleTipEnable": "Enable",
  "chip.toggleTail": "detection",
  "html.title": "redact-o-matic · sanitize prompts locally",
  "html.desc":
    "Redact-o-Matic — strip secrets from text before pasting it into an LLM. 100% in your browser.",
};

export const zh: Dict = {
  "app.tagline": "粘贴密钥 · 输出安全文本",
  "app.cmdHint": "复制脱敏后的结果",
  "app.cmd.cli": "$ redact --inplace --strict",
  "app.subtitle":
    "自动剥离密钥、令牌、个人信息等任何你绝不希望出现在 LLM 提示词里的内容",
  "app.footer.local": "● 一切都在浏览器内完成 —— 不会把任何内容发送到任何地方",
  "app.footer.sign": "vibe 搭建 · 受 simonw 启发",
  "input.label": "输入 · 粘贴提示词 / 日志 / 代码",
  "input.placeholder":
    "在这里粘贴任何内容 —— 日志、提示词、堆栈、curl 命令、env 文件、数据库 URL……\n\n所有脱敏完全在浏览器中进行，不会发送任何内容。",
  "input.demo": "加载示例",
  "input.clear": "清空",
  "input.lines": "行",
  "input.chars": "字符",
  "output.label": "输出 · 已脱敏",
  "output.redacted": "处替换",
  "output.highlightOn": "隐藏高亮",
  "output.highlightOff": "高亮显示",
  "output.copy": "复制",
  "output.copied": "已复制",
  "output.empty": "在此处显示脱敏后的输出",
  "output.chars": "字符",
  "output.none": "未检测到敏感信息",
  "output.safe": "可以安全粘贴",
  "chips.reset": "重置",
  "advanced.title": "高级设置",
  "advanced.subtitle": "占位符 · 保留尾号 · 自定义词",
  "advanced.placeholder": "占位符模板",
  "advanced.placeholderHelp":
    "用 {n} 表示序号，{label} 表示类别 · 默认 [REDACTED_{label}_{n}]",
  "advanced.customWords": "自定义词条（每行一个，或用 | 分隔）",
  "advanced.customWordsPlaceholder": "my-project-123\n内部域名\nTopSecretCode",
  "advanced.customWordsHelp": "需要强制替换的额外字面量字符串",
  "advanced.preserveTail": "保留最后 4 位（例如 sk-…xYzw）",
  "advanced.preserveTailHelp": "—— 便于确认泄漏的是哪条密钥，而不暴露完整值",
  "chip.toggleTipDisable": "关闭",
  "chip.toggleTipEnable": "开启",
  "chip.toggleTail": "检测",
  "html.title": "redact-o-matic · 本地脱敏提示词",
  "html.desc":
    "redact-o-matic —— 在把文本粘贴给大模型之前自动清洗密钥/令牌等敏感信息。全程在浏览器中完成。",
};

export const dicts: Record<Locale, Dict> = { en, zh };

export const LABELS: Record<Locale, Record<string, string>> = {
  en: {
    apiKey: "API key",
    awsKey: "AWS key",
    bearerToken: "Bearer token",
    jwt: "JWT",
    password: "Password",
    privateKey: "Private key",
    email: "Email",
    creditCard: "Credit card",
    phone: "Phone number",
    ssn: "SSN",
    ipAddress: "IP address",
    urlSecret: "Secret in URL",
    custom: "Custom",
  },
  zh: {
    apiKey: "API 密钥",
    awsKey: "AWS 密钥",
    bearerToken: "Bearer 令牌",
    jwt: "JWT",
    password: "密码",
    privateKey: "私钥",
    email: "邮箱",
    creditCard: "信用卡",
    phone: "手机号",
    ssn: "SSN",
    ipAddress: "IP 地址",
    urlSecret: "URL 中的密钥",
    custom: "自定义",
  },
};
