import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Ticker exchange */
export type MarketTicker = {
  /** Exchange name */
  name?: string;
  /** Exchange identifier */
  identifier?: string;
  /** Exchange trading incentive */
  hasTradingIncentive?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketTickerSchema: Schema<MarketTicker> = s.object<MarketTicker>(
  {
    name: s.optional(s.string()),
    identifier: s.optional(s.string()),
    hasTradingIncentive: s.optional(s.boolean()),
    _keysMap: {
      hasTradingIncentive: "has_trading_incentive",
    },
  },
  { additionalProperties: s.json() },
);
