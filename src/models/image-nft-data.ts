import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** NFT collection image URLs */
export type ImageNftData = {
  small?: string;
  small2X?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const imageNftDataSchema: Schema<ImageNftData> = s.object<ImageNftData>(
  {
    small: s.optional(s.string()),
    small2X: s.optional(s.string()),
    _keysMap: {
      small2X: "small_2x",
    },
  },
  { additionalProperties: s.json() },
);
