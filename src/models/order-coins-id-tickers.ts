import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderCoinsIdTickers = {
  TrustScoreDesc: "trust_score_desc",
  TrustScoreAsc: "trust_score_asc",
  VolumeDesc: "volume_desc",
  VolumeAsc: "volume_asc",
} as const;
export type OrderCoinsIdTickers =
  | (typeof OrderCoinsIdTickers)[keyof typeof OrderCoinsIdTickers]
  | (string & {});

export const orderCoinsIdTickersSchema: EnumSchema<OrderCoinsIdTickers> =
  s.enumOf<OrderCoinsIdTickers>(OrderCoinsIdTickers);
