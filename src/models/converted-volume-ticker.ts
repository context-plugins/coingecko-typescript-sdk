import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Ticker converted volume */
export type ConvertedVolumeTicker = {
  btc?: number;
  eth?: number;
  usd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const convertedVolumeTickerSchema: Schema<ConvertedVolumeTicker> = s.object<ConvertedVolumeTicker>(
  {
    btc: s.optional(s.float64()),
    eth: s.optional(s.float64()),
    usd: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
