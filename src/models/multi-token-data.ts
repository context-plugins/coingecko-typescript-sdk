import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includedMultiTokenDataSchema, type IncludedMultiTokenData } from "./included-multi-token-data.js";
import { tokenItemSchema, type TokenItem } from "./token-item.js";

export type MultiTokenData = {
  data: TokenItem[];
  /** Included top pool data, present when include=top_pools is specified */
  included?: IncludedMultiTokenData[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiTokenDataSchema: Schema<MultiTokenData> = s.object<MultiTokenData>(
  {
    data: s.array(s.lazy(() => tokenItemSchema)),
    included: s.optional(s.array(s.lazy(() => includedMultiTokenDataSchema))),
  },
  { additionalProperties: s.json() },
);
