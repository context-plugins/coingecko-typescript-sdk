import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesIncludedSchema, type AttributesIncluded } from "./attributes-included.js";

export type Included = {
  id?: string;
  type?: string;
  attributes?: AttributesIncluded;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedSchema: Schema<Included> = s.object<Included>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => attributesIncludedSchema)),
  },
  { additionalProperties: s.json() },
);
