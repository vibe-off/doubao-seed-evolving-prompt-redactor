export type Category =
  | "apiKey"
  | "awsKey"
  | "bearerToken"
  | "jwt"
  | "password"
  | "privateKey"
  | "email"
  | "creditCard"
  | "phone"
  | "ssn"
  | "ipAddress"
  | "urlSecret"
  | "custom";

export interface ReplaceCtx {
  index: number;
  preserveTail: boolean;
  placeholder: string;
  categoryLabel: string;
}

export interface Detector {
  id: Category;
  label: string;
  regex: RegExp;
  replace?: (match: string, ctx: ReplaceCtx) => string;
}

export interface RedactionSpan {
  start: number;
  end: number;
  text: string;
  replacement: string;
  category: Category;
  label: string;
}

export interface RedactResult {
  output: string;
  spans: RedactionSpan[];
  counts: Record<Category, number>;
}

export interface RedactOptions {
  enabled: Partial<Record<Category, boolean>>;
  placeholder: string;
  preserveTail: boolean;
  customWords?: string[];
  labelMap?: Partial<Record<Category, string>>;
}
