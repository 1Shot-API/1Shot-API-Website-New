// MCP Server Card (SEP-1649) served at /.well-known/mcp/server-card.json.
// Mirrors the card published by the MCP gateway; dev reference:
// https://mcp.1shotapi.dev/.well-known/mcp/server-card.json

export const MCP_SERVER_ORIGIN = "https://mcp.1shotapi.com";

export const MCP_SERVER_CARD = {
  $schema:
    "https://static.modelcontextprotocol.io/schemas/mcp-server-card/v1.json",
  version: "1.0",
  protocolVersion: "2025-06-18",
  serverInfo: {
    name: "MCPGateway",
    title: "1Shot API MCP",
    version: "0.1",
  },
  description:
    "MCP server for 1Shot API: wallets, contract methods, webhooks, and x402 payments.",
  transport: {
    type: "streamable-http",
    endpoint: `${MCP_SERVER_ORIGIN}/mcp`,
  },
  capabilities: {
    tools: { listChanged: true },
    prompts: { listChanged: true },
  },
  authentication: {
    required: true,
    schemes: ["oauth2", "bearer"],
  },
  tools: ["dynamic"],
  prompts: ["dynamic"],
} as const;

export const MCP_SERVER_CARD_PATH = "/.well-known/mcp/server-card.json";
