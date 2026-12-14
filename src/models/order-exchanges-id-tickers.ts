import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderExchangesIdTickers = {
  MarketCapAsc: "market_cap_asc",
  MarketCapDesc: "market_cap_desc",
  TrustScoreDesc: "trust_score_desc",
  TrustScoreAsc: "trust_score_asc",
  VolumeDesc: "volume_desc",
  VolumeAsc: "volume_asc",
  BaseTarget: "base_target",
} as const;
export type OrderExchangesIdTickers =
  | (typeof OrderExchangesIdTickers)[keyof typeof OrderExchangesIdTickers]
  | (string & {});

export const orderExchangesIdTickersSchema: EnumSchema<OrderExchangesIdTickers> =
  s.enumOf<OrderExchangesIdTickers>(OrderExchangesIdTickers);
