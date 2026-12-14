import type { ClientOptions } from "./client-options.js";
import type { AuthScheme } from "./core/api-request.js";
import { apiKeyHeaderAuth, apiKeyQueryAuth } from "./core/auth/schemes.js";
import { environmentVariable } from "./core/runtime-environment.js";

export type AuthSchemes = {
  readonly headerAuth: AuthScheme;
  readonly queryAuth: AuthScheme;
};

export function buildAuthSchemes(options: ClientOptions): AuthSchemes {
  return {
    headerAuth: apiKeyHeaderAuth("headerAuth", {
      name: "x-cg-demo-api-key",
      secret: options.headerAuth ?? environmentVariable("COIN_GECKO_HEADER_AUTH"),
    }),
    queryAuth: apiKeyQueryAuth("queryAuth", {
      name: "x_cg_demo_api_key",
      secret: options.queryAuth ?? environmentVariable("COIN_GECKO_QUERY_AUTH"),
    }),
  };
}
