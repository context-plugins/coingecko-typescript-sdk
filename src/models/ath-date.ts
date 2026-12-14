import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** NFT collection all time highs date */
export type AthDate = {
  nativeCurrency?: Date;
  usd?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const athDateSchema: Schema<AthDate> = s.object<AthDate>(
  {
    nativeCurrency: s.optional(s.dateTime()),
    usd: s.optional(s.dateTime()),
    _keysMap: {
      nativeCurrency: "native_currency",
    },
  },
  { additionalProperties: s.json() },
);
