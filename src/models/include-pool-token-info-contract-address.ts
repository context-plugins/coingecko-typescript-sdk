import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludePoolTokenInfoContractAddress = {
  Pool: "pool",
} as const;
export type IncludePoolTokenInfoContractAddress =
  | (typeof IncludePoolTokenInfoContractAddress)[keyof typeof IncludePoolTokenInfoContractAddress]
  | (string & {});

export const includePoolTokenInfoContractAddressSchema: EnumSchema<IncludePoolTokenInfoContractAddress> =
  s.enumOf<IncludePoolTokenInfoContractAddress>(IncludePoolTokenInfoContractAddress);
