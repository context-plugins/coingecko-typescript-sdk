import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesWithSymbolSchema, type AttributesWithSymbol } from "./attributes-with-symbol.js";

export type TokenInfoItem = {
  /** Token identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesWithSymbol;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenInfoItemSchema: Schema<TokenInfoItem> = s.object<TokenInfoItem>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesWithSymbolSchema,
  },
  { additionalProperties: s.json() },
);
