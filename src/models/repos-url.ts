import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Repository URL */
export type ReposUrl = {
  /** GitHub repository URL */
  github?: string[];
  /** Bitbucket repository URL */
  bitbucket?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const reposUrlSchema: Schema<ReposUrl> = s.object<ReposUrl>(
  {
    github: s.optional(s.array(s.string())),
    bitbucket: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
