import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Token list version */
export type Version = {
  /** Major version */
  major?: number;
  /** Minor version */
  minor?: number;
  /** Patch version */
  patch?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const versionSchema: Schema<Version> = s.object<Version>(
  {
    major: s.optional(s.float64()),
    minor: s.optional(s.float64()),
    patch: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
