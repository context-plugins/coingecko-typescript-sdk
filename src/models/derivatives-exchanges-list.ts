import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type DerivativesExchangesList = {
  /** Derivatives exchange ID */
  id: string;
  /** Derivatives exchange name */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const derivativesExchangesListSchema: Schema<DerivativesExchangesList> =
  s.object<DerivativesExchangesList>(
    {
      id: s.string(),
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
