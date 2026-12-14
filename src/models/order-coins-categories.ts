import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderCoinsCategories = {
  MarketCapDesc: "market_cap_desc",
  MarketCapAsc: "market_cap_asc",
  NameDesc: "name_desc",
  NameAsc: "name_asc",
  MarketCapChange24HDesc: "market_cap_change_24h_desc",
  MarketCapChange24HAsc: "market_cap_change_24h_asc",
} as const;
export type OrderCoinsCategories =
  | (typeof OrderCoinsCategories)[keyof typeof OrderCoinsCategories]
  | (string & {});

export const orderCoinsCategoriesSchema: EnumSchema<OrderCoinsCategories> =
  s.enumOf<OrderCoinsCategories>(OrderCoinsCategories);
