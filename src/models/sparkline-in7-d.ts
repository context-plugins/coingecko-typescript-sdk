import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Sparkline price data for the last 7 days */
export type SparklineIn7D = {
  /** Array of price values */
  price?: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sparklineIn7DSchema: Schema<SparklineIn7D> = s.object<SparklineIn7D>(
  {
    price: s.optional(s.array(s.float64())),
  },
  { additionalProperties: s.json() },
);
