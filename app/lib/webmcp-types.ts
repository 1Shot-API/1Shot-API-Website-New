// Minimal WebMCP typings (https://webmachinelearning.github.io/webmcp/).
// The API is experimental; feature-detect before use.

export type WebMcpJsonSchema = {
  type?: string;
  properties?: Record<string, WebMcpJsonSchema>;
  required?: string[];
  enum?: string[];
  description?: string;
  default?: unknown;
  minimum?: number;
  maximum?: number;
};

export type WebMcpToolAnnotations = {
  readOnlyHint?: boolean;
  untrustedContentHint?: boolean;
};

export type WebMcpTool = {
  name: string;
  title?: string;
  description: string;
  inputSchema?: WebMcpJsonSchema;
  execute: (input: Record<string, unknown>) => Promise<unknown>;
  annotations?: WebMcpToolAnnotations;
};

export type WebMcpRegisterOptions = {
  signal?: AbortSignal;
};

export type WebMcpModelContext = {
  registerTool: (tool: WebMcpTool, options?: WebMcpRegisterOptions) => void;
};

declare global {
  interface Navigator {
    modelContext?: WebMcpModelContext;
  }
}

export {};
