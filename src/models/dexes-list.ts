import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataDexesListSchema, type DataDexesList } from "./data-dexes-list.js";

export type DexesList = {
  data: DataDexesList[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dexesListSchema: Schema<DexesList> = s.object<DexesList>(
  {
    data: s.array(s.lazy(() => dataDexesListSchema)),
  },
  { additionalProperties: s.json() },
);
