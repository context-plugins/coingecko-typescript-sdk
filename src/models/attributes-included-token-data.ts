import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  priceChangePercentageAttributesSchema,
  type PriceChangePercentageAttributes,
} from "./price-change-percentage-attributes.js";
import { transactionsAttributesSchema, type TransactionsAttributes } from "./transactions-attributes.js";
import { volumeUsdVariantOassusSchema, type VolumeUsdVariantOassus } from "./volume-usd-variant-oassus.js";

export type AttributesIncludedTokenData = {
  baseTokenPriceUsd?: string;
  baseTokenPriceNativeCurrency?: string;
  quoteTokenPriceUsd?: string;
  quoteTokenPriceNativeCurrency?: string;
  baseTokenPriceQuoteToken?: string;
  quoteTokenPriceBaseToken?: string;
  address?: string;
  name?: string;
  poolCreatedAt?: string;
  tokenPriceUsd?: string;
  fdvUsd?: string | null;
  marketCapUsd?: string | null;
  priceChangePercentage?: PriceChangePercentageAttributes;
  transactions?: TransactionsAttributes;
  volumeUsd?: VolumeUsdVariantOassus;
  reserveInUsd?: string;
  lastTradeTimestamp?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const attributesIncludedTokenDataSchema: Schema<AttributesIncludedTokenData> =
  s.object<AttributesIncludedTokenData>(
    {
      baseTokenPriceUsd: s.optional(s.string()),
      baseTokenPriceNativeCurrency: s.optional(s.string()),
      quoteTokenPriceUsd: s.optional(s.string()),
      quoteTokenPriceNativeCurrency: s.optional(s.string()),
      baseTokenPriceQuoteToken: s.optional(s.string()),
      quoteTokenPriceBaseToken: s.optional(s.string()),
      address: s.optional(s.string()),
      name: s.optional(s.string()),
      poolCreatedAt: s.optional(s.string()),
      tokenPriceUsd: s.optional(s.string()),
      fdvUsd: s.optionalNullable(s.string()),
      marketCapUsd: s.optionalNullable(s.string()),
      priceChangePercentage: s.optional(s.lazy(() => priceChangePercentageAttributesSchema)),
      transactions: s.optional(s.lazy(() => transactionsAttributesSchema)),
      volumeUsd: s.optional(s.lazy(() => volumeUsdVariantOassusSchema)),
      reserveInUsd: s.optional(s.string()),
      lastTradeTimestamp: s.optional(s.string()),
      _keysMap: {
        baseTokenPriceUsd: "base_token_price_usd",
        baseTokenPriceNativeCurrency: "base_token_price_native_currency",
        quoteTokenPriceUsd: "quote_token_price_usd",
        quoteTokenPriceNativeCurrency: "quote_token_price_native_currency",
        baseTokenPriceQuoteToken: "base_token_price_quote_token",
        quoteTokenPriceBaseToken: "quote_token_price_base_token",
        poolCreatedAt: "pool_created_at",
        tokenPriceUsd: "token_price_usd",
        fdvUsd: "fdv_usd",
        marketCapUsd: "market_cap_usd",
        priceChangePercentage: "price_change_percentage",
        volumeUsd: "volume_usd",
        reserveInUsd: "reserve_in_usd",
        lastTradeTimestamp: "last_trade_timestamp",
      },
    },
    { additionalProperties: s.json() },
  );
