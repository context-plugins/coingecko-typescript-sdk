import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { topPoolsSchema, type TopPools } from "./top-pools.js";

export type RelationshipsTokenItem = {
  topPools?: TopPools;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsTokenItemSchema: Schema<RelationshipsTokenItem> = s.object<RelationshipsTokenItem>(
  {
    topPools: s.optional(s.lazy(() => topPoolsSchema)),
    _keysMap: {
      topPools: "top_pools",
    },
  },
  { additionalProperties: s.json() },
);
