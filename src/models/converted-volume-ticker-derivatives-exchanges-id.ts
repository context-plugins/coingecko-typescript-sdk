import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Derivative converted volume */
export type ConvertedVolumeTickerDerivativesExchangesId = {
  btc?: string;
  eth?: string;
  usd?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const convertedVolumeTickerDerivativesExchangesIdSchema: Schema<ConvertedVolumeTickerDerivativesExchangesId> =
  s.object<ConvertedVolumeTickerDerivativesExchangesId>(
    {
      btc: s.optional(s.string()),
      eth: s.optional(s.string()),
      usd: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
