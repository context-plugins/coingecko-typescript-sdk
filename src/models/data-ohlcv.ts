import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesDataOhlcvSchema, type AttributesDataOhlcv } from "./attributes-data-ohlcv.js";

export type DataOhlcv = {
  /** Request ID */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataOhlcv;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOhlcvSchema: Schema<DataOhlcv> = s.object<DataOhlcv>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataOhlcvSchema,
  },
  { additionalProperties: s.json() },
);
