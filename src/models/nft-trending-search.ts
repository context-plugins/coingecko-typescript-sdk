import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dataNftSchema, type DataNft } from "./data-nft.js";

export type NftTrendingSearch = {
  /** NFT collection ID */
  id: string;
  /** NFT collection name */
  name: string;
  /** NFT collection symbol */
  symbol: string;
  /** NFT collection thumb image URL */
  thumb: string;
  /** NFT contract internal ID */
  nftContractId: number;
  /** NFT collection native currency symbol */
  nativeCurrencySymbol: string;
  /** NFT collection floor price in native currency */
  floorPriceInNativeCurrency: number;
  /** NFT collection floor price 24 hours percentage change */
  floorPrice24HPercentageChange: number;
  data: DataNft;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const nftTrendingSearchSchema: Schema<NftTrendingSearch> = s.object<NftTrendingSearch>(
  {
    id: s.string(),
    name: s.string(),
    symbol: s.string(),
    thumb: s.string(),
    nftContractId: s.int(),
    nativeCurrencySymbol: s.string(),
    floorPriceInNativeCurrency: s.float64(),
    floorPrice24HPercentageChange: s.float64(),
    data: dataNftSchema,
    _keysMap: {
      nftContractId: "nft_contract_id",
      nativeCurrencySymbol: "native_currency_symbol",
      floorPriceInNativeCurrency: "floor_price_in_native_currency",
      floorPrice24HPercentageChange: "floor_price_24h_percentage_change",
    },
  },
  { additionalProperties: s.json() },
);
