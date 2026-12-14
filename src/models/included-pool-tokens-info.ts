import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  attributesIncludedPoolTokensInfoSchema,
  type AttributesIncludedPoolTokensInfo,
} from "./attributes-included-pool-tokens-info.js";

export type IncludedPoolTokensInfo = {
  id?: string;
  type?: string;
  attributes?: AttributesIncludedPoolTokensInfo;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const includedPoolTokensInfoSchema: Schema<IncludedPoolTokensInfo> = s.object<IncludedPoolTokensInfo>(
  {
    id: s.optional(s.string()),
    type: s.optional(s.string()),
    attributes: s.optional(s.lazy(() => attributesIncludedPoolTokensInfoSchema)),
  },
  { additionalProperties: s.json() },
);
