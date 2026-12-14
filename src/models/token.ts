import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Token = {
  /** Chainlist's chain ID */
  chainId: number;
  /** Token contract address */
  address: string;
  /** Token name */
  name: string;
  /** Token symbol */
  symbol: string;
  /** Token decimals */
  decimals: number;
  /** Token image URL */
  logoUri: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const tokenSchema: Schema<Token> = s.object<Token>(
  {
    chainId: s.float64(),
    address: s.string(),
    name: s.string(),
    symbol: s.string(),
    decimals: s.float64(),
    logoUri: s.string(),
    _keysMap: {
      logoUri: "logoURI",
    },
  },
  { additionalProperties: s.json() },
);
