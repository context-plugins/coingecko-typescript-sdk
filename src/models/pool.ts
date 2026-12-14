import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataPoolSchema, type DataPool } from "./data-pool.js";
import { includedPoolSchema, type IncludedPool } from "./included-pool.js";

export type Pool = {
  data: DataPool[];
  /** Included related resources, present when include parameter is specified */
  included?: IncludedPool[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const poolSchema: Schema<Pool> = s.object<Pool>(
  {
    data: s.array(s.lazy(() => dataPoolSchema)),
    included: s.optional(s.array(s.lazy(() => includedPoolSchema))),
  },
  { additionalProperties: s.json() },
);
