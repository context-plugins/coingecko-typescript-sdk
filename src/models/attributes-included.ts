import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributesIncluded = {
  address?: string;
  name?: string;
  symbol?: string;
  decimals?: number;
  imageUrl?: string;
  coingeckoCoinId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesIncludedSchema: Schema<AttributesIncluded> = s.object<AttributesIncluded>(
  {
    address: s.optional(s.string()),
    name: s.optional(s.string()),
    symbol: s.optional(s.string()),
    decimals: s.optional(s.int()),
    imageUrl: s.optional(s.string()),
    coingeckoCoinId: s.optional(s.string()),
    _keysMap: {
      imageUrl: "image_url",
      coingeckoCoinId: "coingecko_coin_id",
    },
  },
  { additionalProperties: s.json() },
);
