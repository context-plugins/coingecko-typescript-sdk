import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { convertedLastTickerSchema, type ConvertedLastTicker } from "./converted-last-ticker.js";
import { convertedVolumeTickerSchema, type ConvertedVolumeTicker } from "./converted-volume-ticker.js";
import { marketTickerSchema, type MarketTicker } from "./market-ticker.js";

export type TickerWithoutCostToMoveUpUsd = {
  /** Ticker base currency */
  base?: string;
  /** Ticker target currency */
  target?: string;
  /** Ticker exchange */
  market?: MarketTicker;
  /** Ticker last price */
  last?: number;
  /** Ticker volume */
  volume?: number;
  /** Ticker converted last price */
  convertedLast?: ConvertedLastTicker;
  /** Ticker converted volume */
  convertedVolume?: ConvertedVolumeTicker;
  /** Ticker trust score */
  trustScore?: string | null;
  /** Ticker bid-ask spread percentage */
  bidAskSpreadPercentage?: number;
  /** Ticker timestamp */
  timestamp?: string;
  /** Ticker last traded timestamp */
  lastTradedAt?: string;
  /** Ticker last fetch timestamp */
  lastFetchAt?: string;
  /** Ticker anomaly */
  isAnomaly?: boolean;
  /** Ticker stale */
  isStale?: boolean;
  /** Ticker trade URL */
  tradeUrl?: string;
  /** Ticker token info URL */
  tokenInfoUrl?: string | null;
  /** Ticker base currency coin ID */
  coinId?: string;
  /** Ticker target currency coin ID */
  targetCoinId?: string;
  /** Market cap in USD */
  coinMcapUsd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tickerWithoutCostToMoveUpUsdSchema: Schema<TickerWithoutCostToMoveUpUsd> =
  s.object<TickerWithoutCostToMoveUpUsd>(
    {
      base: s.optional(s.string()),
      target: s.optional(s.string()),
      market: s.optional(s.lazy(() => marketTickerSchema)),
      last: s.optional(s.float64()),
      volume: s.optional(s.float64()),
      convertedLast: s.optional(s.lazy(() => convertedLastTickerSchema)),
      convertedVolume: s.optional(s.lazy(() => convertedVolumeTickerSchema)),
      trustScore: s.optionalNullable(s.string()),
      bidAskSpreadPercentage: s.optional(s.float64()),
      timestamp: s.optional(s.string()),
      lastTradedAt: s.optional(s.string()),
      lastFetchAt: s.optional(s.string()),
      isAnomaly: s.optional(s.boolean()),
      isStale: s.optional(s.boolean()),
      tradeUrl: s.optional(s.string()),
      tokenInfoUrl: s.optionalNullable(s.string()),
      coinId: s.optional(s.string()),
      targetCoinId: s.optional(s.string()),
      coinMcapUsd: s.optional(s.float64()),
      _keysMap: {
        convertedLast: "converted_last",
        convertedVolume: "converted_volume",
        trustScore: "trust_score",
        bidAskSpreadPercentage: "bid_ask_spread_percentage",
        lastTradedAt: "last_traded_at",
        lastFetchAt: "last_fetch_at",
        isAnomaly: "is_anomaly",
        isStale: "is_stale",
        tradeUrl: "trade_url",
        tokenInfoUrl: "token_info_url",
        coinId: "coin_id",
        targetCoinId: "target_coin_id",
        coinMcapUsd: "coin_mcap_usd",
      },
    },
    { additionalProperties: s.json() },
  );
