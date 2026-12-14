import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Price change percentage over various timeframes */
export type PriceChangePercentage = {
  m5?: string;
  m15?: string;
  m30?: string;
  h1?: string;
  h6?: string;
  h24?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const priceChangePercentageSchema: Schema<PriceChangePercentage> = s.object<PriceChangePercentage>(
  {
    m5: s.optional(s.string()),
    m15: s.optional(s.string()),
    m30: s.optional(s.string()),
    h1: s.optional(s.string()),
    h6: s.optional(s.string()),
    h24: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
