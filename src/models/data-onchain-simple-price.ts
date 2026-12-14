import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesDataOnchainSimplePriceSchema,
  type AttributesDataOnchainSimplePrice,
} from "./attributes-data-onchain-simple-price.js";

export type DataOnchainSimplePrice = {
  /** Request ID */
  id: string;
  /** Response type */
  type: string;
  attributes: AttributesDataOnchainSimplePrice;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataOnchainSimplePriceSchema: Schema<DataOnchainSimplePrice> = s.object<DataOnchainSimplePrice>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataOnchainSimplePriceSchema,
  },
  { additionalProperties: s.json() },
);
