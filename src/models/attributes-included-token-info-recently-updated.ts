import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributesIncludedTokenInfoRecentlyUpdated = {
  name?: string;
  coingeckoAssetPlatformId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesIncludedTokenInfoRecentlyUpdatedSchema: Schema<AttributesIncludedTokenInfoRecentlyUpdated> =
  s.object<AttributesIncludedTokenInfoRecentlyUpdated>(
    {
      name: s.optional(s.string()),
      coingeckoAssetPlatformId: s.optional(s.string()),
      _keysMap: {
        coingeckoAssetPlatformId: "coingecko_asset_platform_id",
      },
    },
    { additionalProperties: s.json() },
  );
