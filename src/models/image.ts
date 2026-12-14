import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Coin image URLs */
export type Image = {
  /** Thumbnail image URL */
  thumb?: string;
  /** Small image URL */
  small?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageSchema: Schema<Image> = s.object<Image>(
  {
    thumb: s.optional(s.string()),
    small: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
