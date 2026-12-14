import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includedTokenDataSchema, type IncludedTokenData } from "./included-token-data.js";
import { tokenItemSchema, type TokenItem } from "./token-item.js";

export type TokenData = {
  data: TokenItem;
  /** Included top pool data, present when include=top_pools is specified */
  included?: IncludedTokenData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenDataSchema: Schema<TokenData> = s.object<TokenData>(
  {
    data: tokenItemSchema,
    included: s.optional(s.array(s.lazy(() => includedTokenDataSchema))),
  },
  { additionalProperties: s.json() },
);
