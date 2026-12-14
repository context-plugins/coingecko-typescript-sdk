import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataGlobalDeFiSchema, type DataGlobalDeFi } from "./data-global-de-fi.js";

export type GlobalDeFi = {
  data: DataGlobalDeFi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const globalDeFiSchema: Schema<GlobalDeFi> = s.object<GlobalDeFi>(
  {
    data: dataGlobalDeFiSchema,
  },
  { additionalProperties: s.json() },
);
