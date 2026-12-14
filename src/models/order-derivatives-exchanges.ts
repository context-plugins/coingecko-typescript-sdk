import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderDerivativesExchanges = {
  NameAsc: "name_asc",
  NameDesc: "name_desc",
  OpenInterestBtcAsc: "open_interest_btc_asc",
  OpenInterestBtcDesc: "open_interest_btc_desc",
  TradeVolume24HBtcAsc: "trade_volume_24h_btc_asc",
  TradeVolume24HBtcDesc: "trade_volume_24h_btc_desc",
} as const;
export type OrderDerivativesExchanges =
  | (typeof OrderDerivativesExchanges)[keyof typeof OrderDerivativesExchanges]
  | (string & {});

export const orderDerivativesExchangesSchema: EnumSchema<OrderDerivativesExchanges> =
  s.enumOf<OrderDerivativesExchanges>(OrderDerivativesExchanges);
