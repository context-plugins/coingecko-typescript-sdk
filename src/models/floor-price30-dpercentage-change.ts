import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** NFT collection floor price 30 days percentage change */
export type FloorPrice30DPercentageChange = {
  usd?: number;
  nativeCurrency?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const floorPrice30DPercentageChangeSchema: Schema<FloorPrice30DPercentageChange> =
  s.object<FloorPrice30DPercentageChange>(
    {
      usd: s.optional(s.float64()),
      nativeCurrency: s.optional(s.float64()),
      _keysMap: {
        nativeCurrency: "native_currency",
      },
    },
    { additionalProperties: s.json() },
  );
