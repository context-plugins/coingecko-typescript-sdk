import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageProjectSchema, type ImageProject } from "./image-project.js";

/** Project information */
export type Project = {
  /** Project type */
  type?: string;
  /** Project ID */
  id?: string;
  /** Project name */
  name?: string;
  /** Project image URLs */
  image?: ImageProject;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectSchema: Schema<Project> = s.object<Project>(
  {
    type: s.optional(s.string()),
    id: s.optional(s.string()),
    name: s.optional(s.string()),
    image: s.optional(s.lazy(() => imageProjectSchema)),
  },
  { additionalProperties: s.json() },
);
