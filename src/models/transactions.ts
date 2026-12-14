import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { h1Schema, type H1 } from "./h1.js";
import { m5TransactionsSchema, type M5Transactions } from "./m5-transactions.js";

/** Transaction counts over various timeframes */
export type Transactions = {
  m5?: M5Transactions;
  m15?: M5Transactions;
  m30?: M5Transactions;
  h1?: H1;
  h6?: H1;
  h24?: H1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const transactionsSchema: Schema<Transactions> = s.object<Transactions>(
  {
    m5: s.optional(s.lazy(() => m5TransactionsSchema)),
    m15: s.optional(s.lazy(() => m5TransactionsSchema)),
    m30: s.optional(s.lazy(() => m5TransactionsSchema)),
    h1: s.optional(s.lazy(() => h1Schema)),
    h6: s.optional(s.lazy(() => h1Schema)),
    h24: s.optional(s.lazy(() => h1Schema)),
  },
  { additionalProperties: s.json() },
);
