import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributesDataOhlcv = {
  /** OHLCV data as [timestamp, open, high, low, close, volume] arrays */
  ohlcvList: number[][];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesDataOhlcvSchema: Schema<AttributesDataOhlcv> = s.object<AttributesDataOhlcv>(
  {
    ohlcvList: s.array(s.array(s.float64())),
    _keysMap: {
      ohlcvList: "ohlcv_list",
    },
  },
  { additionalProperties: s.json() },
);
