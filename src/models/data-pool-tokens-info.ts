import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesWithSymbolSchema, type AttributesWithSymbol } from "./attributes-with-symbol.js";
import {
  relationshipsDataPoolTokensInfoSchema,
  type RelationshipsDataPoolTokensInfo,
} from "./relationships-data-pool-tokens-info.js";

export type DataPoolTokensInfo = {
  /** Token identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesWithSymbol;
  relationships: RelationshipsDataPoolTokensInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPoolTokensInfoSchema: Schema<DataPoolTokensInfo> = s.object<DataPoolTokensInfo>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesWithSymbolSchema,
    relationships: relationshipsDataPoolTokensInfoSchema,
  },
  { additionalProperties: s.json() },
);
