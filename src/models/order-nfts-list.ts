import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderNftsList = {
  H24VolumeUsdAsc: "h24_volume_usd_asc",
  H24VolumeUsdDesc: "h24_volume_usd_desc",
  H24VolumeNativeAsc: "h24_volume_native_asc",
  H24VolumeNativeDesc: "h24_volume_native_desc",
  FloorPriceNativeAsc: "floor_price_native_asc",
  FloorPriceNativeDesc: "floor_price_native_desc",
  MarketCapNativeAsc: "market_cap_native_asc",
  MarketCapNativeDesc: "market_cap_native_desc",
  MarketCapUsdAsc: "market_cap_usd_asc",
  MarketCapUsdDesc: "market_cap_usd_desc",
} as const;
export type OrderNftsList = (typeof OrderNftsList)[keyof typeof OrderNftsList] | (string & {});

export const orderNftsListSchema: EnumSchema<OrderNftsList> = s.enumOf<OrderNftsList>(OrderNftsList);
