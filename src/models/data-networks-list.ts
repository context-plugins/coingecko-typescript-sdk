import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesDataNetworksListSchema,
  type AttributesDataNetworksList,
} from "./attributes-data-networks-list.js";

export type DataNetworksList = {
  /** Network identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataNetworksList;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataNetworksListSchema: Schema<DataNetworksList> = s.object<DataNetworksList>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataNetworksListSchema,
  },
  { additionalProperties: s.json() },
);
