import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataPoolTokensInfoSchema, type DataPoolTokensInfo } from "./data-pool-tokens-info.js";
import { includedPoolTokensInfoSchema, type IncludedPoolTokensInfo } from "./included-pool-tokens-info.js";

export type PoolTokensInfo = {
  data: DataPoolTokensInfo[];
  /** Included pool data, present when include=pool is specified */
  included?: IncludedPoolTokensInfo[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const poolTokensInfoSchema: Schema<PoolTokensInfo> = s.object<PoolTokensInfo>(
  {
    data: s.array(s.lazy(() => dataPoolTokensInfoSchema)),
    included: s.optional(s.array(s.lazy(() => includedPoolTokensInfoSchema))),
  },
  { additionalProperties: s.json() },
);
