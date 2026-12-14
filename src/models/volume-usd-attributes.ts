import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Volume in USD */
export type VolumeUsdAttributes = {
  h24?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const volumeUsdAttributesSchema: Schema<VolumeUsdAttributes> = s.object<VolumeUsdAttributes>(
  {
    h24: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
