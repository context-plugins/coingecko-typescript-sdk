import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataNetworksListSchema, type DataNetworksList } from "./data-networks-list.js";

export type NetworksList = {
  data: DataNetworksList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networksListSchema: Schema<NetworksList> = s.object<NetworksList>(
  {
    data: s.array(s.lazy(() => dataNetworksListSchema)),
  },
  { additionalProperties: s.json() },
);
