import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesDataPoolSearchSchema,
  type AttributesDataPoolSearch,
} from "./attributes-data-pool-search.js";
import {
  relationshipsWithNetworkSchema,
  type RelationshipsWithNetwork,
} from "./relationships-with-network.js";

export type DataPoolSearch = {
  /** Pool identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataPoolSearch;
  /** Related resources */
  relationships: RelationshipsWithNetwork;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPoolSearchSchema: Schema<DataPoolSearch> = s.object<DataPoolSearch>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataPoolSearchSchema,
    relationships: relationshipsWithNetworkSchema,
  },
  { additionalProperties: s.json() },
);
