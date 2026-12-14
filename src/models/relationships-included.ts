import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseTokenSchema, type BaseToken } from "./base-token.js";
import { dexSchema, type Dex } from "./dex.js";
import { quoteTokenSchema, type QuoteToken } from "./quote-token.js";

export type RelationshipsIncluded = {
  baseToken?: BaseToken;
  quoteToken?: QuoteToken;
  dex?: Dex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsIncludedSchema: Schema<RelationshipsIncluded> = s.object<RelationshipsIncluded>(
  {
    baseToken: s.optional(s.lazy(() => baseTokenSchema)),
    quoteToken: s.optional(s.lazy(() => quoteTokenSchema)),
    dex: s.optional(s.lazy(() => dexSchema)),
    _keysMap: {
      baseToken: "base_token",
      quoteToken: "quote_token",
    },
  },
  { additionalProperties: s.json() },
);
