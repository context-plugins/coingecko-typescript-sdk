import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesDataDexesListSchema, type AttributesDataDexesList } from "./attributes-data-dexes-list.js";

export type DataDexesList = {
  /** DEX identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataDexesList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataDexesListSchema: Schema<DataDexesList> = s.object<DataDexesList>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataDexesListSchema,
  },
  { additionalProperties: s.json() },
);
