import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesIncludedTokenDataSchema,
  type AttributesIncludedTokenData,
} from "./attributes-included-token-data.js";
import { relationshipsIncludedSchema, type RelationshipsIncluded } from "./relationships-included.js";

export type IncludedTokenData = {
  id?: string;
  type?: string;
  attributes?: AttributesIncludedTokenData;
  relationships?: RelationshipsIncluded;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedTokenDataSchema: Schema<IncludedTokenData> = s.object<IncludedTokenData>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => attributesIncludedTokenDataSchema)),
    relationships: s.optional(s.lazy(() => relationshipsIncludedSchema)),
  },
  { additionalProperties: s.json() },
);
