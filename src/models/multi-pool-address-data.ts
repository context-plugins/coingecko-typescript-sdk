import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { includedSchema, type Included } from "./included.js";
import { poolAddressItemSchema, type PoolAddressItem } from "./pool-address-item.js";

export type MultiPoolAddressData = {
  data: PoolAddressItem[];
  /** Included related resources, present when include parameter is specified */
  included?: Included[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const multiPoolAddressDataSchema: Schema<MultiPoolAddressData> = s.object<MultiPoolAddressData>(
  {
    data: s.array(s.lazy(() => poolAddressItemSchema)),
    included: s.optional(s.array(s.lazy(() => includedSchema))),
  },
  { additionalProperties: s.json() },
);
