import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemSchema, type Item } from "./item.js";

export type CoinTrendingSearch = {
  item: Item;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coinTrendingSearchSchema: Schema<CoinTrendingSearch> = s.object<CoinTrendingSearch>(
  {
    item: itemSchema,
  },
  { additionalProperties: s.json() },
);
