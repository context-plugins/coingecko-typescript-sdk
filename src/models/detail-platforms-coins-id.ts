import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DetailPlatformsCoinsId = {
  /** Token decimal place */
  decimalPlace?: number | null;
  /** Token contract address */
  contractAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailPlatformsCoinsIdSchema: Schema<DetailPlatformsCoinsId> = s.object<DetailPlatformsCoinsId>(
  {
    decimalPlace: s.optionalNullable(s.int()),
    contractAddress: s.optional(s.string()),
    _keysMap: {
      decimalPlace: "decimal_place",
      contractAddress: "contract_address",
    },
  },
  { additionalProperties: s.json() },
);
