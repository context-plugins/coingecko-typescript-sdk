import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { baseTokenSchema, type BaseToken } from "./base-token.js";
import { dexSchema, type Dex } from "./dex.js";
import { networkSchema, type Network } from "./network.js";
import { quoteTokenSchema, type QuoteToken } from "./quote-token.js";

/** Related resources */
export type RelationshipsWithNetwork = {
  baseToken?: BaseToken;
  quoteToken?: QuoteToken;
  network?: Network;
  dex?: Dex;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const relationshipsWithNetworkSchema: Schema<RelationshipsWithNetwork> =
  s.object<RelationshipsWithNetwork>(
    {
      baseToken: s.optional(s.lazy(() => baseTokenSchema)),
      quoteToken: s.optional(s.lazy(() => quoteTokenSchema)),
      network: s.optional(s.lazy(() => networkSchema)),
      dex: s.optional(s.lazy(() => dexSchema)),
      _keysMap: {
        baseToken: "base_token",
        quoteToken: "quote_token",
      },
    },
    { additionalProperties: s.json() },
  );
