import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataCategorySchema, type DataCategory } from "./data-category.js";

export type CategoryTrendingSearch = {
  /** Category ID */
  id: number;
  /** Category name */
  name: string;
  /** Top 3 coins image URLs in the category */
  top3CoinsImages: string[];
  /** Category market cap 1 hour change */
  marketCap1HChange: number;
  /** Category web slug */
  slug: string;
  /** Number of coins in the category */
  coinsCount: string;
  data: DataCategory;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoryTrendingSearchSchema: Schema<CategoryTrendingSearch> = s.object<CategoryTrendingSearch>(
  {
    id: s.int(),
    name: s.string(),
    top3CoinsImages: s.array(s.string()),
    marketCap1HChange: s.float64(),
    slug: s.string(),
    coinsCount: s.string(),
    data: dataCategorySchema,
    _keysMap: {
      top3CoinsImages: "top_3_coins_images",
      marketCap1HChange: "market_cap_1h_change",
      coinsCount: "coins_count",
    },
  },
  { additionalProperties: s.json() },
);
