import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseSchema, type Base } from "./base.js";
import { quoteSchema, type Quote } from "./quote.js";

export type Meta = {
  /** Base token metadata */
  base?: Base;
  /** Quote token metadata */
  quote?: Quote;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const metaSchema: Schema<Meta> = s.object<Meta>(
  {
    base: s.optional(s.lazy(() => baseSchema)),
    quote: s.optional(s.lazy(() => quoteSchema)),
  },
  { additionalProperties: s.json() },
);
