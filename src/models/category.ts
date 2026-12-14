import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Category = {
  /** Category ID */
  id: string;
  /** Category name */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const categorySchema: Schema<Category> = s.object<Category>(
  {
    id: s.string(),
    name: s.string(),
  },
  { additionalProperties: s.json() },
);
