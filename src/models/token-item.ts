import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesTokenItemSchema, type AttributesTokenItem } from "./attributes-token-item.js";
import { relationshipsTokenItemSchema, type RelationshipsTokenItem } from "./relationships-token-item.js";

export type TokenItem = {
  /** Token identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesTokenItem;
  relationships: RelationshipsTokenItem;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenItemSchema: Schema<TokenItem> = s.object<TokenItem>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesTokenItemSchema,
    relationships: relationshipsTokenItemSchema,
  },
  { additionalProperties: s.json() },
);
