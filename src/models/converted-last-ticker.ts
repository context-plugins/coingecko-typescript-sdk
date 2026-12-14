import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Ticker converted last price */
export type ConvertedLastTicker = {
  btc?: number;
  eth?: number;
  usd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const convertedLastTickerSchema: Schema<ConvertedLastTicker> = s.object<ConvertedLastTicker>(
  {
    btc: s.optional(s.float64()),
    eth: s.optional(s.float64()),
    usd: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
