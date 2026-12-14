import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { poolRelationshipsSchema, type PoolRelationships } from "./pool-relationships.js";

export type RelationshipsDataPoolTokensInfo = {
  pool?: PoolRelationships;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsDataPoolTokensInfoSchema: Schema<RelationshipsDataPoolTokensInfo> =
  s.object<RelationshipsDataPoolTokensInfo>(
    {
      pool: s.optional(s.lazy(() => poolRelationshipsSchema)),
    },
    { additionalProperties: s.json() },
  );
