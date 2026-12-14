import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tokenInfoItemSchema, type TokenInfoItem } from "./token-info-item.js";

export type TokenInfo = {
  data: TokenInfoItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenInfoSchema: Schema<TokenInfo> = s.object<TokenInfo>(
  {
    data: tokenInfoItemSchema,
  },
  { additionalProperties: s.json() },
);
