import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AttributesDataDexesList = {
  /** DEX name */
  name: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesDataDexesListSchema: Schema<AttributesDataDexesList> =
  s.object<AttributesDataDexesList>(
    {
      name: s.string(),
    },
    { additionalProperties: s.json() },
  );
