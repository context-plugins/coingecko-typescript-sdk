import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesIncludedTokenInfoRecentlyUpdatedSchema,
  type AttributesIncludedTokenInfoRecentlyUpdated,
} from "./attributes-included-token-info-recently-updated.js";

export type IncludedTokenInfoRecentlyUpdated = {
  id?: string;
  type?: string;
  attributes?: AttributesIncludedTokenInfoRecentlyUpdated;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedTokenInfoRecentlyUpdatedSchema: Schema<IncludedTokenInfoRecentlyUpdated> =
  s.object<IncludedTokenInfoRecentlyUpdated>(
    {
      id: s.optional(s.string()),
      type: s.optional(s.string()),
      attributes: s.optional(s.lazy(() => attributesIncludedTokenInfoRecentlyUpdatedSchema)),
    },
    { additionalProperties: s.json() },
  );
