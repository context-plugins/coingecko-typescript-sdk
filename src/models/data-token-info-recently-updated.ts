import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesDataTokenInfoRecentlyUpdatedSchema,
  type AttributesDataTokenInfoRecentlyUpdated,
} from "./attributes-data-token-info-recently-updated.js";
import { relationshipsDataSchema, type RelationshipsData } from "./relationships-data.js";

export type DataTokenInfoRecentlyUpdated = {
  /** Token identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataTokenInfoRecentlyUpdated;
  relationships: RelationshipsData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTokenInfoRecentlyUpdatedSchema: Schema<DataTokenInfoRecentlyUpdated> =
  s.object<DataTokenInfoRecentlyUpdated>(
    {
      id: s.string(),
      type: s.string(),
      attributes: attributesDataTokenInfoRecentlyUpdatedSchema,
      relationships: relationshipsDataSchema,
    },
    { additionalProperties: s.json() },
  );
