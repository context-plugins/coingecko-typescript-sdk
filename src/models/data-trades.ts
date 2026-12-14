import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesDataSchema, type AttributesData } from "./attributes-data.js";

export type DataTrades = {
  /** Trade identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesData;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataTradesSchema: Schema<DataTrades> = s.object<DataTrades>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataSchema,
  },
  { additionalProperties: s.json() },
);
