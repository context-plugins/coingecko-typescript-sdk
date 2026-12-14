import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesWithSymbolWithCoingeckoAssetPlatformIdSchema,
  type AttributesWithSymbolWithCoingeckoAssetPlatformId,
} from "./attributes-with-symbol-with-coingecko-asset-platform-id.js";

export type IncludedPool = {
  id?: string;
  type?: string;
  attributes?: AttributesWithSymbolWithCoingeckoAssetPlatformId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedPoolSchema: Schema<IncludedPool> = s.object<IncludedPool>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => attributesWithSymbolWithCoingeckoAssetPlatformIdSchema)),
  },
  { additionalProperties: s.json() },
);
