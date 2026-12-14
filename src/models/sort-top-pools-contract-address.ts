import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const SortTopPoolsContractAddress = {
  H24VolumeUsdLiquidityDesc: "h24_volume_usd_liquidity_desc",
  H24TxCountDesc: "h24_tx_count_desc",
  H24VolumeUsdDesc: "h24_volume_usd_desc",
} as const;
export type SortTopPoolsContractAddress =
  | (typeof SortTopPoolsContractAddress)[keyof typeof SortTopPoolsContractAddress]
  | (string & {});

export const sortTopPoolsContractAddressSchema: EnumSchema<SortTopPoolsContractAddress> =
  s.enumOf<SortTopPoolsContractAddress>(SortTopPoolsContractAddress);
