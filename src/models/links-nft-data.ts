import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** NFT collection links */
export type LinksNftData = {
  homepage?: string;
  twitter?: string;
  discord?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const linksNftDataSchema: Schema<LinksNftData> = s.object<LinksNftData>(
  {
    homepage: s.optional(s.string()),
    twitter: s.optional(s.string()),
    discord: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
