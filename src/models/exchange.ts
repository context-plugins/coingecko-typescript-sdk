import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Exchange = {
  /** Exchange ID */
  id: string;
  /** Exchange name */
  name: string;
  /** Exchange market type */
  marketType: string;
  /** Exchange thumb image URL */
  thumb: string;
  /** Exchange large image URL */
  large: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const exchangeSchema: Schema<Exchange> = s.object<Exchange>(
  {
    id: s.string(),
    name: s.string(),
    marketType: s.string(),
    thumb: s.string(),
    large: s.string(),
    _keysMap: {
      marketType: "market_type",
    },
  },
  { additionalProperties: s.json() },
);
