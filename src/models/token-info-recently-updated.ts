import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  dataTokenInfoRecentlyUpdatedSchema,
  type DataTokenInfoRecentlyUpdated,
} from "./data-token-info-recently-updated.js";
import {
  includedTokenInfoRecentlyUpdatedSchema,
  type IncludedTokenInfoRecentlyUpdated,
} from "./included-token-info-recently-updated.js";

export type TokenInfoRecentlyUpdated = {
  data: DataTokenInfoRecentlyUpdated[];
  /** Included network data, present when include=network is specified */
  included?: IncludedTokenInfoRecentlyUpdated[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenInfoRecentlyUpdatedSchema: Schema<TokenInfoRecentlyUpdated> =
  s.object<TokenInfoRecentlyUpdated>(
    {
      data: s.array(s.lazy(() => dataTokenInfoRecentlyUpdatedSchema)),
      included: s.optional(s.array(s.lazy(() => includedTokenInfoRecentlyUpdatedSchema))),
    },
    { additionalProperties: s.json() },
  );
