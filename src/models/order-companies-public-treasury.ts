import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const OrderCompaniesPublicTreasury = {
  TotalHoldingsUsdDesc: "total_holdings_usd_desc",
  TotalHoldingsUsdAsc: "total_holdings_usd_asc",
} as const;
export type OrderCompaniesPublicTreasury =
  | (typeof OrderCompaniesPublicTreasury)[keyof typeof OrderCompaniesPublicTreasury]
  | (string & {});

export const orderCompaniesPublicTreasurySchema: EnumSchema<OrderCompaniesPublicTreasury> =
  s.enumOf<OrderCompaniesPublicTreasury>(OrderCompaniesPublicTreasury);
