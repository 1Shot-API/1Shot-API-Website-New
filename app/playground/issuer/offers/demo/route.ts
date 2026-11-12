import {
  KYC_CREDENTIAL_CONFIG_ID,
  PRE_AUTH_CODE,
} from "../../../oid4/constants";
import { corsJson, corsOptions } from "../../../oid4/cors";
import { issuerBaseFromRequest } from "../../../oid4/origins";

export function OPTIONS(request: Request) {
  return corsOptions(request);
}

export function GET(request: Request) {
  const base = issuerBaseFromRequest(request);
  return corsJson(
    200,
    {
      credential_issuer: base,
      credential_configuration_ids: [KYC_CREDENTIAL_CONFIG_ID],
      grants: {
        "urn:ietf:params:oauth:grant-type:pre-authorized_code": {
          "pre-authorized_code": PRE_AUTH_CODE,
        },
      },
    },
    request,
  );
}
