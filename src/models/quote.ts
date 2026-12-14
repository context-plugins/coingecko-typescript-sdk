import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Quote token metadata */
export type Quote = {
  name?: string;
  symbol?: string;
  coingeckoCoinId?: string | null;
  address?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const quoteSchema: Schema<Quote> = s.object<Quote>(
  {
    name: s.optional(s.string()),
    symbol: s.optional(s.string()),
    coingeckoCoinId: s.optionalNullable(s.string()),
    address: s.optional(s.string()),
    _keysMap: {
      coingeckoCoinId: "coingecko_coin_id",
    },
  },
  { additionalProperties: s.json() },
);
