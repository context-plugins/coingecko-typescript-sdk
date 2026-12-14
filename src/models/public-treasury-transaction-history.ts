import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { transactionSchema, type Transaction } from "./transaction.js";

export type PublicTreasuryTransactionHistory = {
  transactions: Transaction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const publicTreasuryTransactionHistorySchema: Schema<PublicTreasuryTransactionHistory> =
  s.object<PublicTreasuryTransactionHistory>(
    {
      transactions: s.array(s.lazy(() => transactionSchema)),
    },
    { additionalProperties: s.json() },
  );
