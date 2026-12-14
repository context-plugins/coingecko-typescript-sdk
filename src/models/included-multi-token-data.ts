import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesIncludedMultiTokenDataSchema,
  type AttributesIncludedMultiTokenData,
} from "./attributes-included-multi-token-data.js";
import { relationshipsIncludedSchema, type RelationshipsIncluded } from "./relationships-included.js";

export type IncludedMultiTokenData = {
  id?: string;
  type?: string;
  attributes?: AttributesIncludedMultiTokenData;
  relationships?: RelationshipsIncluded;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedMultiTokenDataSchema: Schema<IncludedMultiTokenData> = s.object<IncludedMultiTokenData>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => attributesIncludedMultiTokenDataSchema)),
    relationships: s.optional(s.lazy(() => relationshipsIncludedSchema)),
  },
  { additionalProperties: s.json() },
);
