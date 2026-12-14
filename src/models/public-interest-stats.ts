import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Public interest statistics */
export type PublicInterestStats = {
  /** Alexa rank */
  alexaRank?: number | null;
  /** Bing search matches */
  bingMatches?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicInterestStatsSchema: Schema<PublicInterestStats> = s.object<PublicInterestStats>(
  {
    alexaRank: s.optionalNullable(s.float64()),
    bingMatches: s.optionalNullable(s.float64()),
    _keysMap: {
      alexaRank: "alexa_rank",
      bingMatches: "bing_matches",
    },
  },
  { additionalProperties: s.json() },
);
