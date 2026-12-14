import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributesDataNetworksList = {
  /** Network name */
  name: string;
  /** Corresponding CoinGecko asset platform ID */
  coingeckoAssetPlatformId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesDataNetworksListSchema: Schema<AttributesDataNetworksList> =
  s.object<AttributesDataNetworksList>(
    {
      name: s.string(),
      coingeckoAssetPlatformId: s.string(),
      _keysMap: {
        coingeckoAssetPlatformId: "coingecko_asset_platform_id",
      },
    },
    { additionalProperties: s.json() },
  );
