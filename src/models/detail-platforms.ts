import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetailPlatforms = {
  /** Token decimal place */
  decimalPlace?: number | null;
  /** Token contract address */
  contractAddress?: string;
  /** GeckoTerminal URL */
  geckoterminalUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailPlatformsSchema: Schema<DetailPlatforms> = s.object<DetailPlatforms>(
  {
    decimalPlace: s.optionalNullable(s.int()),
    contractAddress: s.optional(s.string()),
    geckoterminalUrl: s.optional(s.string()),
    _keysMap: {
      decimalPlace: "decimal_place",
      contractAddress: "contract_address",
      geckoterminalUrl: "geckoterminal_url",
    },
  },
  { additionalProperties: s.json() },
);
