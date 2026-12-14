import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CategoriesList = {
  /** Category ID */
  categoryId: string;
  /** Category name */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categoriesListSchema: Schema<CategoriesList> = s.object<CategoriesList>(
  {
    categoryId: s.string(),
    name: s.string(),
    _keysMap: {
      categoryId: "category_id",
    },
  },
  { additionalProperties: s.json() },
);
