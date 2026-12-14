import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Coin image URL */
export type ImageWithLarge = {
  thumb?: string;
  small?: string;
  large?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageWithLargeSchema: Schema<ImageWithLarge> = s.object<ImageWithLarge>(
  {
    thumb: s.optional(s.string()),
    small: s.optional(s.string()),
    large: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
