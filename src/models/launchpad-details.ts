import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Launchpad details for pump-style tokens */
export type LaunchpadDetails = {
  graduationPercentage?: number;
  completed?: boolean;
  completedAt?: string | null;
  migratedDestinationPoolAddress?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const launchpadDetailsSchema: Schema<LaunchpadDetails> = s.object<LaunchpadDetails>(
  {
    graduationPercentage: s.optional(s.float64()),
    completed: s.optional(s.boolean()),
    completedAt: s.optionalNullable(s.string()),
    migratedDestinationPoolAddress: s.optionalNullable(s.string()),
    _keysMap: {
      graduationPercentage: "graduation_percentage",
      completedAt: "completed_at",
      migratedDestinationPoolAddress: "migrated_destination_pool_address",
    },
  },
  { additionalProperties: s.json() },
);
