import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataOnchainSimplePriceSchema, type DataOnchainSimplePrice } from "./data-onchain-simple-price.js";

export type OnchainSimplePrice = {
  data: DataOnchainSimplePrice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const onchainSimplePriceSchema: Schema<OnchainSimplePrice> = s.object<OnchainSimplePrice>(
  {
    data: dataOnchainSimplePriceSchema,
  },
  { additionalProperties: s.json() },
);
