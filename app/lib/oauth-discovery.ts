import { MCP_SERVER_ORIGIN } from "./mcp-server-card";

// OpenID Connect discovery metadata (/.well-known/openid-configuration).
// Mirrors the document published by the MCP gateway:
// https://mcp.1shotapi.com/.well-known/openid-configuration

export const OPENID_CONFIGURATION_PATH = "/.well-known/openid-configuration";

export const OPENID_CONFIGURATION = {
  issuer: "https://uxly.us.auth0.com",
  authorization_endpoint:
    "https://uxly.us.auth0.com/authorize?audience=oneshot-business-gateway",
  token_endpoint: "https://uxly.us.auth0.com/oauth/token",
  registration_endpoint: `${MCP_SERVER_ORIGIN}/oidc/register`,
  jwks_uri: "https://uxly.us.auth0.com/.well-known/jwks.json",
  grant_types_supported: ["authorization_code", "refresh_token"],
  scopes_supported: ["openid", "profile", "email", "offline_access"],
  token_endpoint_auth_methods_supported: ["none"],
  response_types_supported: ["code"],
  response_modes_supported: ["query"],
  id_token_signing_alg_values_supported: ["RS256"],
  subject_types_supported: ["public"],
} as const;

// OAuth Protected Resource Metadata (RFC 9728).
// Mirrors the document published by the MCP gateway:
// https://mcp.1shotapi.com/.well-known/oauth-protected-resource

export const OAUTH_PROTECTED_RESOURCE_PATH =
  "/.well-known/oauth-protected-resource";

export const OAUTH_PROTECTED_RESOURCE = {
  resource: `${MCP_SERVER_ORIGIN}/mcp`,
  authorization_servers: [MCP_SERVER_ORIGIN],
  scopes_supported: ["openid", "profile", "email", "offline_access"],
} as const;
