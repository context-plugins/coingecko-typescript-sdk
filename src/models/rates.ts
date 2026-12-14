import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Rates = {
  /** Currency name */
  name: string;
  /** Currency unit symbol */
  unit: string;
  /** Exchange rate value relative to BTC */
  value: number;
  /** Currency type: crypto, fiat, or commodity */
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ratesSchema: Schema<Rates> = s.object<Rates>(
  {
    name: s.string(),
    unit: s.string(),
    value: s.float64(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
