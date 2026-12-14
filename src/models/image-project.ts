import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Project image URLs */
export type ImageProject = {
  thumb?: string;
  small?: string;
  large?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageProjectSchema: Schema<ImageProject> = s.object<ImageProject>(
  {
    thumb: s.optional(s.string()),
    small: s.optional(s.string()),
    large: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
