import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** NFT collection all time highs change percentage */
export type AthChangePercentage = {
  nativeCurrency?: number;
  usd?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athChangePercentageSchema: Schema<AthChangePercentage> = s.object<AthChangePercentage>(
  {
    nativeCurrency: s.optional(s.float64()),
    usd: s.optional(s.float64()),
    _keysMap: {
      nativeCurrency: "native_currency",
    },
  },
  { additionalProperties: s.json() },
);
