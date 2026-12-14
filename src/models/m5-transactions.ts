import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type M5Transactions = {
  buys?: number;
  sells?: number;
  buyers?: number;
  sellers?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const m5TransactionsSchema: Schema<M5Transactions> = s.object<M5Transactions>(
  {
    buys: s.optional(s.int()),
    sells: s.optional(s.int()),
    buyers: s.optional(s.int()),
    sellers: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
