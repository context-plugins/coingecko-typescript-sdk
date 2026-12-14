import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { categoryTrendingSearchSchema, type CategoryTrendingSearch } from "./category-trending-search.js";
import { coinTrendingSearchSchema, type CoinTrendingSearch } from "./coin-trending-search.js";
import { nftTrendingSearchSchema, type NftTrendingSearch } from "./nft-trending-search.js";

export type TrendingSearch = {
  coins: CoinTrendingSearch[];
  nfts: NftTrendingSearch[];
  categories: CategoryTrendingSearch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const trendingSearchSchema: Schema<TrendingSearch> = s.object<TrendingSearch>(
  {
    coins: s.array(s.lazy(() => coinTrendingSearchSchema)),
    nfts: s.array(s.lazy(() => nftTrendingSearchSchema)),
    categories: s.array(s.lazy(() => categoryTrendingSearchSchema)),
  },
  { additionalProperties: s.json() },
);
