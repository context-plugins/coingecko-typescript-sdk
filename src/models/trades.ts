import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataTradesSchema, type DataTrades } from "./data-trades.js";

export type Trades = {
  data: DataTrades[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tradesSchema: Schema<Trades> = s.object<Trades>(
  {
    data: s.array(s.lazy(() => dataTradesSchema)),
  },
  { additionalProperties: s.json() },
);
