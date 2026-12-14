import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkSchema, type Network } from "./network.js";

export type RelationshipsData = {
  network?: Network;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsDataSchema: Schema<RelationshipsData> = s.object<RelationshipsData>(
  {
    network: s.optional(s.lazy(() => networkSchema)),
  },
  { additionalProperties: s.json() },
);
