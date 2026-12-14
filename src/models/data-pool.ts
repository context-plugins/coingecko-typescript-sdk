import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { attributesDataPoolSchema, type AttributesDataPool } from "./attributes-data-pool.js";
import {
  relationshipsWithNetworkSchema,
  type RelationshipsWithNetwork,
} from "./relationships-with-network.js";

export type DataPool = {
  /** Pool identifier */
  id: string;
  /** Resource type */
  type: string;
  attributes: AttributesDataPool;
  /** Related resources */
  relationships: RelationshipsWithNetwork;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataPoolSchema: Schema<DataPool> = s.object<DataPool>(
  {
    id: s.string(),
    type: s.string(),
    attributes: attributesDataPoolSchema,
    relationships: relationshipsWithNetworkSchema,
  },
  { additionalProperties: s.json() },
);
