import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PingServer = {
  /** API server status message */
  geckoSays: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const pingServerSchema: Schema<PingServer> = s.object<PingServer>(
  {
    geckoSays: s.string(),
    _keysMap: {
      geckoSays: "gecko_says",
    },
  },
  { additionalProperties: s.json() },
);
