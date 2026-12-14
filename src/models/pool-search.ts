import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataPoolSearchSchema, type DataPoolSearch } from "./data-pool-search.js";
import { includedPoolSearchSchema, type IncludedPoolSearch } from "./included-pool-search.js";

export type PoolSearch = {
  data: DataPoolSearch[];
  /** Included related resources, present when include parameter is specified */
  included?: IncludedPoolSearch[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const poolSearchSchema: Schema<PoolSearch> = s.object<PoolSearch>(
  {
    data: s.array(s.lazy(() => dataPoolSearchSchema)),
    included: s.optional(s.array(s.lazy(() => includedPoolSearchSchema))),
  },
  { additionalProperties: s.json() },
);
