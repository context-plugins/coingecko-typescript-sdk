import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IncludeTokensInfoRecentUpdated = {
  Network: "network",
} as const;
export type IncludeTokensInfoRecentUpdated =
  | (typeof IncludeTokensInfoRecentUpdated)[keyof typeof IncludeTokensInfoRecentUpdated]
  | (string & {});

export const includeTokensInfoRecentUpdatedSchema: EnumSchema<IncludeTokensInfoRecentUpdated> =
  s.enumOf<IncludeTokensInfoRecentUpdated>(IncludeTokensInfoRecentUpdated);
