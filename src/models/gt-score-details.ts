import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** GeckoTerminal trust score breakdown */
export type GtScoreDetails = {
  pool?: number;
  transaction?: number;
  creation?: number;
  info?: number;
  holders?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const gtScoreDetailsSchema: Schema<GtScoreDetails> = s.object<GtScoreDetails>(
  {
    pool: s.optional(s.float64()),
    transaction: s.optional(s.float64()),
    creation: s.optional(s.float64()),
    info: s.optional(s.float64()),
    holders: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
