import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataWithIdSchema, type DataWithId } from "./data-with-id.js";

export type BaseToken = {
  data?: DataWithId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const baseTokenSchema: Schema<BaseToken> = s.object<BaseToken>(
  {
    data: s.optional(s.lazy(() => dataWithIdSchema)),
  },
  { additionalProperties: s.json() },
);
