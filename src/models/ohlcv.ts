import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataOhlcvSchema, type DataOhlcv } from "./data-ohlcv.js";
import { metaSchema, type Meta } from "./meta.js";

export type Ohlcv = {
  data: DataOhlcv;
  meta: Meta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ohlcvSchema: Schema<Ohlcv> = s.object<Ohlcv>(
  {
    data: dataOhlcvSchema,
    meta: metaSchema,
  },
  { additionalProperties: s.json() },
);
