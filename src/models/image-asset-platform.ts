import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Asset platform image URLs */
export type ImageAssetPlatform = {
  /** Thumbnail image URL */
  thumb?: string;
  /** Small image URL */
  small?: string;
  /** Large image URL */
  large?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageAssetPlatformSchema: Schema<ImageAssetPlatform> = s.object<ImageAssetPlatform>(
  {
    thumb: s.optional(s.string()),
    small: s.optional(s.string()),
    large: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
