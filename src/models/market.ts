import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Exchange information */
export type Market = {
  /** Exchange name */
  name?: string;
  /** Exchange identifier */
  identifier?: string;
  /** Exchange trading incentive */
  hasTradingIncentive?: boolean;
  /** Exchange logo URL */
  logo?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const marketSchema: Schema<Market> = s.object<Market>(
  {
    name: s.optional(s.string()),
    identifier: s.optional(s.string()),
    hasTradingIncentive: s.optional(s.boolean()),
    logo: s.optional(s.string()),
    _keysMap: {
      hasTradingIncentive: "has_trading_incentive",
    },
  },
  { additionalProperties: s.json() },
);
