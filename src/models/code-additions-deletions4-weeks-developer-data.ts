import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Code additions and deletions in 4 weeks */
export type CodeAdditionsDeletions4WeeksDeveloperData = {
  additions?: number;
  deletions?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeAdditionsDeletions4WeeksDeveloperDataSchema: Schema<CodeAdditionsDeletions4WeeksDeveloperData> =
  s.object<CodeAdditionsDeletions4WeeksDeveloperData>(
    {
      additions: s.optional(s.float64()),
      deletions: s.optional(s.float64()),
    },
    { additionalProperties: s.json() },
  );
