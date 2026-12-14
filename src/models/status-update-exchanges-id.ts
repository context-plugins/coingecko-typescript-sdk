import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSchema, type Project } from "./project.js";

export type StatusUpdateExchangesId = {
  /** Status update description */
  description?: string;
  /** Status update category */
  category?: string;
  /** Status update creation time */
  createdAt?: string;
  /** Status update user */
  user?: string;
  /** Status update user title */
  userTitle?: string;
  /** Whether status update is pinned */
  pin?: boolean;
  /** Project information */
  project?: Project;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statusUpdateExchangesIdSchema: Schema<StatusUpdateExchangesId> =
  s.object<StatusUpdateExchangesId>(
    {
      description: s.optional(s.string()),
      category: s.optional(s.string()),
      createdAt: s.optional(s.string()),
      user: s.optional(s.string()),
      userTitle: s.optional(s.string()),
      pin: s.optional(s.boolean()),
      project: s.optional(s.lazy(() => projectSchema)),
      _keysMap: {
        createdAt: "created_at",
        userTitle: "user_title",
      },
    },
    { additionalProperties: s.json() },
  );
