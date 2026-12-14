import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderPublicTreasuryTransactionHistory = {
  DateDesc: "date_desc",
  DateAsc: "date_asc",
  HoldingNetChangeDesc: "holding_net_change_desc",
  HoldingNetChangeAsc: "holding_net_change_asc",
  TransactionValueUsdDesc: "transaction_value_usd_desc",
  TransactionValueUsdAsc: "transaction_value_usd_asc",
  AverageCostDesc: "average_cost_desc",
  AverageCostAsc: "average_cost_asc",
} as const;
export type OrderPublicTreasuryTransactionHistory =
  | (typeof OrderPublicTreasuryTransactionHistory)[keyof typeof OrderPublicTreasuryTransactionHistory]
  | (string & {});

export const orderPublicTreasuryTransactionHistorySchema: EnumSchema<OrderPublicTreasuryTransactionHistory> =
  s.enumOf<OrderPublicTreasuryTransactionHistory>(OrderPublicTreasuryTransactionHistory);
