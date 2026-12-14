import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Nft = {
  /** NFT collection ID */
  id: string;
  /** NFT collection name */
  name: string;
  /** NFT collection symbol */
  symbol: string;
  /** NFT collection thumb image URL */
  thumb: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nftSchema: Schema<Nft> = s.object<Nft>(
  {
    id: s.string(),
    name: s.string(),
    symbol: s.string(),
    thumb: s.string(),
  },
  { additionalProperties: s.json() },
);
