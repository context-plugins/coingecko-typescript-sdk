import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageAssetPlatformSchema, type ImageAssetPlatform } from "./image-asset-platform.js";

export type AssetPlatform = {
  /** Asset platform ID */
  id: string;
  /** Chainlist's chain ID */
  chainIdentifier: number | null;
  /** Chain name */
  name: string;
  /** Chain shortname */
  shortname: string;
  /** Chain native coin ID */
  nativeCoinId: string | null;
  /** Asset platform image URLs */
  image: ImageAssetPlatform;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetPlatformSchema: Schema<AssetPlatform> = s.object<AssetPlatform>(
  {
    id: s.string(),
    chainIdentifier: s.nullable(s.float64()),
    name: s.string(),
    shortname: s.string(),
    nativeCoinId: s.nullable(s.string()),
    image: imageAssetPlatformSchema,
    _keysMap: {
      chainIdentifier: "chain_identifier",
      nativeCoinId: "native_coin_id",
    },
  },
  { additionalProperties: s.json() },
);
