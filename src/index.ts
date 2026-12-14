export { CoinGeckoClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Coins } from "./resources/coins.js";
export { Derivatives } from "./resources/derivatives.js";
export { Entities } from "./resources/entities.js";
export { Exchanges } from "./resources/exchanges.js";
export { GlobalApi } from "./resources/global-api.js";
export { Misc } from "./resources/misc.js";
export { Nfts } from "./resources/nfts.js";
export { Onchain } from "./resources/onchain.js";
export { PublicTreasuryApi } from "./resources/public-treasury-api.js";
export { SearchApi } from "./resources/search-api.js";
export { Simple } from "./resources/simple.js";

export { assetPlatformSchema, type AssetPlatform } from "./models/asset-platform.js";
export { athSchema, type Ath } from "./models/ath.js";
export { athChangePercentageSchema, type AthChangePercentage } from "./models/ath-change-percentage.js";
export { athDateSchema, type AthDate } from "./models/ath-date.js";
export { attributesSchema, type Attributes } from "./models/attributes.js";
export { attributesDataSchema, type AttributesData } from "./models/attributes-data.js";
export {
  attributesDataDexesListSchema,
  type AttributesDataDexesList,
} from "./models/attributes-data-dexes-list.js";
export {
  attributesDataNetworksListSchema,
  type AttributesDataNetworksList,
} from "./models/attributes-data-networks-list.js";
export { attributesDataOhlcvSchema, type AttributesDataOhlcv } from "./models/attributes-data-ohlcv.js";
export {
  attributesDataOnchainSimplePriceSchema,
  type AttributesDataOnchainSimplePrice,
} from "./models/attributes-data-onchain-simple-price.js";
export { attributesDataPoolSchema, type AttributesDataPool } from "./models/attributes-data-pool.js";
export {
  attributesDataPoolSearchSchema,
  type AttributesDataPoolSearch,
} from "./models/attributes-data-pool-search.js";
export {
  attributesDataTokenInfoRecentlyUpdatedSchema,
  type AttributesDataTokenInfoRecentlyUpdated,
} from "./models/attributes-data-token-info-recently-updated.js";
export { attributesIncludedSchema, type AttributesIncluded } from "./models/attributes-included.js";
export {
  attributesIncludedMultiTokenDataSchema,
  type AttributesIncludedMultiTokenData,
} from "./models/attributes-included-multi-token-data.js";
export {
  attributesIncludedPoolTokensInfoSchema,
  type AttributesIncludedPoolTokensInfo,
} from "./models/attributes-included-pool-tokens-info.js";
export {
  attributesIncludedTokenDataSchema,
  type AttributesIncludedTokenData,
} from "./models/attributes-included-token-data.js";
export {
  attributesIncludedTokenInfoRecentlyUpdatedSchema,
  type AttributesIncludedTokenInfoRecentlyUpdated,
} from "./models/attributes-included-token-info-recently-updated.js";
export { attributesTokenItemSchema, type AttributesTokenItem } from "./models/attributes-token-item.js";
export { attributesWithSymbolSchema, type AttributesWithSymbol } from "./models/attributes-with-symbol.js";
export {
  attributesWithSymbolWithCoingeckoAssetPlatformIdSchema,
  type AttributesWithSymbolWithCoingeckoAssetPlatformId,
} from "./models/attributes-with-symbol-with-coingecko-asset-platform-id.js";
export { baseSchema, type Base } from "./models/base.js";
export { baseTokenSchema, type BaseToken } from "./models/base-token.js";
export { buyVolumeUsdSchema, type BuyVolumeUsd } from "./models/buy-volume-usd.js";
export { categoriesDetailSchema, type CategoriesDetail } from "./models/categories-detail.js";
export { categoriesListSchema, type CategoriesList } from "./models/categories-list.js";
export { categorySchema, type Category } from "./models/category.js";
export {
  categoryTrendingSearchSchema,
  type CategoryTrendingSearch,
} from "./models/category-trending-search.js";
export {
  categoryCoinsCategoriesSchema,
  type CategoryCoinsCategories,
} from "./models/category-coins-categories.js";
export {
  codeAdditionsDeletions4WeeksSchema,
  type CodeAdditionsDeletions4Weeks,
} from "./models/code-additions-deletions4-weeks.js";
export {
  codeAdditionsDeletions4WeeksDeveloperDataSchema,
  type CodeAdditionsDeletions4WeeksDeveloperData,
} from "./models/code-additions-deletions4-weeks-developer-data.js";
export { coinSchema, type Coin } from "./models/coin.js";
export { coinTrendingSearchSchema, type CoinTrendingSearch } from "./models/coin-trending-search.js";
export { coinsContractAddressSchema, type CoinsContractAddress } from "./models/coins-contract-address.js";
export { coinsIdSchema, type CoinsId } from "./models/coins-id.js";
export { coinsIdHistorySchema, type CoinsIdHistory } from "./models/coins-id-history.js";
export { coinsIdTickersSchema, type CoinsIdTickers } from "./models/coins-id-tickers.js";
export { coinsListSchema, type CoinsList } from "./models/coins-list.js";
export { coinsMarketSchema, type CoinsMarket } from "./models/coins-market.js";
export { coinsMarketChartSchema, type CoinsMarketChart } from "./models/coins-market-chart.js";
export { communityDataSchema, type CommunityData } from "./models/community-data.js";
export {
  communityDataWithTelegramChannelUserCountSchema,
  type CommunityDataWithTelegramChannelUserCount,
} from "./models/community-data-with-telegram-channel-user-count.js";
export { companySchema, type Company } from "./models/company.js";
export { companyTreasurySchema, type CompanyTreasury } from "./models/company-treasury.js";
export { contentSchema, type Content } from "./models/content.js";
export { convertedLastSchema, type ConvertedLast } from "./models/converted-last.js";
export { convertedLastTickerSchema, type ConvertedLastTicker } from "./models/converted-last-ticker.js";
export {
  convertedLastTickerDerivativesExchangesIdSchema,
  type ConvertedLastTickerDerivativesExchangesId,
} from "./models/converted-last-ticker-derivatives-exchanges-id.js";
export { convertedVolumeSchema, type ConvertedVolume } from "./models/converted-volume.js";
export { convertedVolumeTickerSchema, type ConvertedVolumeTicker } from "./models/converted-volume-ticker.js";
export {
  convertedVolumeTickerDerivativesExchangesIdSchema,
  type ConvertedVolumeTickerDerivativesExchangesId,
} from "./models/converted-volume-ticker-derivatives-exchanges-id.js";
export { dataSchema, type Data } from "./models/data.js";
export { dataCategorySchema, type DataCategory } from "./models/data-category.js";
export { dataDexesListSchema, type DataDexesList } from "./models/data-dexes-list.js";
export { dataGlobalDeFiSchema, type DataGlobalDeFi } from "./models/data-global-de-fi.js";
export { dataItemSchema, type DataItem } from "./models/data-item.js";
export { dataNetworksListSchema, type DataNetworksList } from "./models/data-networks-list.js";
export { dataNftSchema, type DataNft } from "./models/data-nft.js";
export { dataOhlcvSchema, type DataOhlcv } from "./models/data-ohlcv.js";
export {
  dataOnchainSimplePriceSchema,
  type DataOnchainSimplePrice,
} from "./models/data-onchain-simple-price.js";
export { dataPoolSchema, type DataPool } from "./models/data-pool.js";
export { dataPoolSearchSchema, type DataPoolSearch } from "./models/data-pool-search.js";
export { dataPoolTokensInfoSchema, type DataPoolTokensInfo } from "./models/data-pool-tokens-info.js";
export {
  dataTokenInfoRecentlyUpdatedSchema,
  type DataTokenInfoRecentlyUpdated,
} from "./models/data-token-info-recently-updated.js";
export { dataTradesSchema, type DataTrades } from "./models/data-trades.js";
export { dataWithIdSchema, type DataWithId } from "./models/data-with-id.js";
export { derivativesExchangeSchema, type DerivativesExchange } from "./models/derivatives-exchange.js";
export {
  derivativesExchangesIdSchema,
  type DerivativesExchangesId,
} from "./models/derivatives-exchanges-id.js";
export {
  derivativesExchangesListSchema,
  type DerivativesExchangesList,
} from "./models/derivatives-exchanges-list.js";
export { derivativesTickerSchema, type DerivativesTicker } from "./models/derivatives-ticker.js";
export { detailPlatformsSchema, type DetailPlatforms } from "./models/detail-platforms.js";
export {
  detailPlatformsCoinsIdSchema,
  type DetailPlatformsCoinsId,
} from "./models/detail-platforms-coins-id.js";
export { developerDataSchema, type DeveloperData } from "./models/developer-data.js";
export {
  developerDataWithLast4WeeksCommitActivitySeriesSchema,
  type DeveloperDataWithLast4WeeksCommitActivitySeries,
} from "./models/developer-data-with-last4-weeks-commit-activity-series.js";
export { dexSchema, type Dex } from "./models/dex.js";
export { dexesListSchema, type DexesList } from "./models/dexes-list.js";
export { entitiesListSchema, type EntitiesList } from "./models/entities-list.js";
export { exchangeSchema, type Exchange } from "./models/exchange.js";
export { exchangeRatesSchema, type ExchangeRates } from "./models/exchange-rates.js";
export {
  exchangeVolumeChartSchema,
  type ExchangeVolumeChart,
} from "./models/unions/exchange-volume-chart.js";
export { exchangeExchangesSchema, type ExchangeExchanges } from "./models/exchange-exchanges.js";
export { exchangesIdSchema, type ExchangesId } from "./models/exchanges-id.js";
export { exchangesListSchema, type ExchangesList } from "./models/exchanges-list.js";
export { explorerSchema, type Explorer } from "./models/explorer.js";
export { floorPriceSchema, type FloorPrice } from "./models/floor-price.js";
export {
  floorPrice14DPercentageChangeSchema,
  type FloorPrice14DPercentageChange,
} from "./models/floor-price14-dpercentage-change.js";
export {
  floorPrice1YPercentageChangeSchema,
  type FloorPrice1YPercentageChange,
} from "./models/floor-price1-ypercentage-change.js";
export {
  floorPrice24HPercentageChangeSchema,
  type FloorPrice24HPercentageChange,
} from "./models/floor-price24-hpercentage-change.js";
export {
  floorPrice30DPercentageChangeSchema,
  type FloorPrice30DPercentageChange,
} from "./models/floor-price30-dpercentage-change.js";
export {
  floorPrice60DPercentageChangeSchema,
  type FloorPrice60DPercentageChange,
} from "./models/floor-price60-dpercentage-change.js";
export {
  floorPrice7DPercentageChangeSchema,
  type FloorPrice7DPercentageChange,
} from "./models/floor-price7-dpercentage-change.js";
export { globalSchema, type Global } from "./models/global.js";
export { globalDeFiSchema, type GlobalDeFi } from "./models/global-de-fi.js";
export { governmentSchema, type Government } from "./models/government.js";
export { governmentTreasurySchema, type GovernmentTreasury } from "./models/government-treasury.js";
export { gtScoreDetailsSchema, type GtScoreDetails } from "./models/gt-score-details.js";
export { h1Schema, type H1 } from "./models/h1.js";
export { holdersSchema, type Holders } from "./models/holders.js";
export { holdingSchema, type Holding } from "./models/holding.js";
export { holdingAmountChangeSchema, type HoldingAmountChange } from "./models/holding-amount-change.js";
export {
  holdingChangePercentageSchema,
  type HoldingChangePercentage,
} from "./models/holding-change-percentage.js";
export { icoDataSchema, type IcoData } from "./models/ico-data.js";
export { imageSchema, type Image } from "./models/image.js";
export { imageAssetPlatformSchema, type ImageAssetPlatform } from "./models/image-asset-platform.js";
export { imageAttributesSchema, type ImageAttributes } from "./models/image-attributes.js";
export { imageNftDataSchema, type ImageNftData } from "./models/image-nft-data.js";
export { imageProjectSchema, type ImageProject } from "./models/image-project.js";
export { imageWithLargeSchema, type ImageWithLarge } from "./models/image-with-large.js";
export { includedSchema, type Included } from "./models/included.js";
export {
  includedMultiTokenDataSchema,
  type IncludedMultiTokenData,
} from "./models/included-multi-token-data.js";
export { includedPoolSchema, type IncludedPool } from "./models/included-pool.js";
export { includedPoolSearchSchema, type IncludedPoolSearch } from "./models/included-pool-search.js";
export {
  includedPoolTokensInfoSchema,
  type IncludedPoolTokensInfo,
} from "./models/included-pool-tokens-info.js";
export { includedTokenDataSchema, type IncludedTokenData } from "./models/included-token-data.js";
export {
  includedTokenInfoRecentlyUpdatedSchema,
  type IncludedTokenInfoRecentlyUpdated,
} from "./models/included-token-info-recently-updated.js";
export { isHoneypotSchema, type IsHoneypot } from "./models/unions/is-honeypot.js";
export { itemSchema, type Item } from "./models/item.js";
export { launchpadDetailsSchema, type LaunchpadDetails } from "./models/launchpad-details.js";
export { linksSchema, type Links } from "./models/links.js";
export { linksNftDataSchema, type LinksNftData } from "./models/links-nft-data.js";
export { m5TransactionsSchema, type M5Transactions } from "./models/m5-transactions.js";
export { marketSchema, type Market } from "./models/market.js";
export { marketCapSchema, type MarketCap } from "./models/market-cap.js";
export {
  marketCap24HPercentageChangeSchema,
  type MarketCap24HPercentageChange,
} from "./models/market-cap24-hpercentage-change.js";
export { marketDataSchema, type MarketData } from "./models/market-data.js";
export {
  marketDataWithTotalValueLockedSchema,
  type MarketDataWithTotalValueLocked,
} from "./models/market-data-with-total-value-locked.js";
export { marketTickerSchema, type MarketTicker } from "./models/market-ticker.js";
export {
  marketTickerExchangesIdSchema,
  type MarketTickerExchangesId,
} from "./models/market-ticker-exchanges-id.js";
export { metaSchema, type Meta } from "./models/meta.js";
export { multiPoolAddressDataSchema, type MultiPoolAddressData } from "./models/multi-pool-address-data.js";
export { multiTokenDataSchema, type MultiTokenData } from "./models/multi-token-data.js";
export { nftDataSchema, type NftData } from "./models/nft-data.js";
export { nfTsListSchema, type NfTsList } from "./models/nf-ts-list.js";
export { netBuyVolumeUsdSchema, type NetBuyVolumeUsd } from "./models/net-buy-volume-usd.js";
export { networkSchema, type Network } from "./models/network.js";
export { networksListSchema, type NetworksList } from "./models/networks-list.js";
export { nftSchema, type Nft } from "./models/nft.js";
export { nftTrendingSearchSchema, type NftTrendingSearch } from "./models/nft-trending-search.js";
export { ohlcvSchema, type Ohlcv } from "./models/ohlcv.js";
export { onchainSimplePriceSchema, type OnchainSimplePrice } from "./models/onchain-simple-price.js";
export { pingServerSchema, type PingServer } from "./models/ping-server.js";
export { poolSchema, type Pool } from "./models/pool.js";
export { poolAddressDataSchema, type PoolAddressData } from "./models/pool-address-data.js";
export { poolAddressItemSchema, type PoolAddressItem } from "./models/pool-address-item.js";
export { poolSearchSchema, type PoolSearch } from "./models/pool-search.js";
export { poolTokensInfoSchema, type PoolTokensInfo } from "./models/pool-tokens-info.js";
export { poolRelationshipsSchema, type PoolRelationships } from "./models/pool-relationships.js";
export { priceChangePercentageSchema, type PriceChangePercentage } from "./models/price-change-percentage.js";
export {
  priceChangePercentageAttributesSchema,
  type PriceChangePercentageAttributes,
} from "./models/price-change-percentage-attributes.js";
export { projectSchema, type Project } from "./models/project.js";
export { publicInterestStatsSchema, type PublicInterestStats } from "./models/public-interest-stats.js";
export { publicTreasurySchema, type PublicTreasury } from "./models/unions/public-treasury.js";
export { publicTreasuryEntitySchema, type PublicTreasuryEntity } from "./models/public-treasury-entity.js";
export {
  publicTreasuryEntityChartSchema,
  type PublicTreasuryEntityChart,
} from "./models/public-treasury-entity-chart.js";
export {
  publicTreasuryTransactionHistorySchema,
  type PublicTreasuryTransactionHistory,
} from "./models/public-treasury-transaction-history.js";
export { quoteSchema, type Quote } from "./models/quote.js";
export { quoteTokenSchema, type QuoteToken } from "./models/quote-token.js";
export { ratesSchema, type Rates } from "./models/rates.js";
export { relationshipsSchema, type Relationships } from "./models/relationships.js";
export { relationshipsDataSchema, type RelationshipsData } from "./models/relationships-data.js";
export {
  relationshipsDataPoolTokensInfoSchema,
  type RelationshipsDataPoolTokensInfo,
} from "./models/relationships-data-pool-tokens-info.js";
export { relationshipsIncludedSchema, type RelationshipsIncluded } from "./models/relationships-included.js";
export {
  relationshipsTokenItemSchema,
  type RelationshipsTokenItem,
} from "./models/relationships-token-item.js";
export {
  relationshipsWithNetworkSchema,
  type RelationshipsWithNetwork,
} from "./models/relationships-with-network.js";
export { reposUrlSchema, type ReposUrl } from "./models/repos-url.js";
export { roiSchema, type Roi } from "./models/roi.js";
export { roiCoinsMarketSchema, type RoiCoinsMarket } from "./models/roi-coins-market.js";
export { searchSchema, type Search } from "./models/search.js";
export { sellVolumeUsdSchema, type SellVolumeUsd } from "./models/sell-volume-usd.js";
export { simplePriceSchema, type SimplePrice } from "./models/simple-price.js";
export { sparklineIn7DSchema, type SparklineIn7D } from "./models/sparkline-in7-d.js";
export { statusUpdateSchema, type StatusUpdate } from "./models/status-update.js";
export {
  statusUpdateExchangesIdSchema,
  type StatusUpdateExchangesId,
} from "./models/status-update-exchanges-id.js";
export { tickerSchema, type Ticker } from "./models/ticker.js";
export {
  tickerDerivativesExchangesIdSchema,
  type TickerDerivativesExchangesId,
} from "./models/ticker-derivatives-exchanges-id.js";
export { tickerExchangesIdSchema, type TickerExchangesId } from "./models/ticker-exchanges-id.js";
export {
  tickerWithoutCostToMoveUpUsdSchema,
  type TickerWithoutCostToMoveUpUsd,
} from "./models/ticker-without-cost-to-move-up-usd.js";
export { tokenSchema, type Token } from "./models/token.js";
export { tokenDataSchema, type TokenData } from "./models/token-data.js";
export { tokenInfoSchema, type TokenInfo } from "./models/token-info.js";
export { tokenInfoItemSchema, type TokenInfoItem } from "./models/token-info-item.js";
export {
  tokenInfoRecentlyUpdatedSchema,
  type TokenInfoRecentlyUpdated,
} from "./models/token-info-recently-updated.js";
export { tokenItemSchema, type TokenItem } from "./models/token-item.js";
export { tokenListsSchema, type TokenLists } from "./models/token-lists.js";
export { topPoolsSchema, type TopPools } from "./models/top-pools.js";
export { tradesSchema, type Trades } from "./models/trades.js";
export { transactionSchema, type Transaction } from "./models/transaction.js";
export { transactionsSchema, type Transactions } from "./models/transactions.js";
export {
  transactionsAttributesSchema,
  type TransactionsAttributes,
} from "./models/transactions-attributes.js";
export { trendingSearchSchema, type TrendingSearch } from "./models/trending-search.js";
export { Type, typeSchema } from "./models/type.js";
export { versionSchema, type Version } from "./models/version.js";
export { volume24HSchema, type Volume24H } from "./models/volume24-h.js";
export {
  volume24HPercentageChangeSchema,
  type Volume24HPercentageChange,
} from "./models/volume24-hpercentage-change.js";
export { volumeUsdSchema, type VolumeUsd } from "./models/volume-usd.js";
export { volumeUsdAttributesSchema, type VolumeUsdAttributes } from "./models/volume-usd-attributes.js";
export {
  volumeUsdVariantOassusSchema,
  type VolumeUsdVariantOassus,
} from "./models/volume-usd-variant-oassus.js";
export { Currency, currencySchema } from "./models/currency.js";
export { Days, daysSchema } from "./models/days.js";
export { DexPairFormat, dexPairFormatSchema } from "./models/dex-pair-format.js";
export { Duration, durationSchema } from "./models/duration.js";
export { Entity, entitySchema } from "./models/entity.js";
export { EntityType, entityTypeSchema } from "./models/entity-type.js";
export { Filter, filterSchema } from "./models/filter.js";
export { Include, includeSchema } from "./models/include.js";
export {
  IncludePoolTokenInfoContractAddress,
  includePoolTokenInfoContractAddressSchema,
} from "./models/include-pool-token-info-contract-address.js";
export { IncludeTickers, includeTickersSchema } from "./models/include-tickers.js";
export { IncludeTokens, includeTokensSchema } from "./models/include-tokens.js";
export {
  IncludeTokensInfoRecentUpdated,
  includeTokensInfoRecentUpdatedSchema,
} from "./models/include-tokens-info-recent-updated.js";
export { Interval, intervalSchema } from "./models/interval.js";
export { Locale, localeSchema } from "./models/locale.js";
export { Order, orderSchema } from "./models/order.js";
export { OrderCoinsCategories, orderCoinsCategoriesSchema } from "./models/order-coins-categories.js";
export { OrderCoinsIdTickers, orderCoinsIdTickersSchema } from "./models/order-coins-id-tickers.js";
export {
  OrderCompaniesPublicTreasury,
  orderCompaniesPublicTreasurySchema,
} from "./models/order-companies-public-treasury.js";
export {
  OrderDerivativesExchanges,
  orderDerivativesExchangesSchema,
} from "./models/order-derivatives-exchanges.js";
export {
  OrderExchangesIdTickers,
  orderExchangesIdTickersSchema,
} from "./models/order-exchanges-id-tickers.js";
export { OrderNftsList, orderNftsListSchema } from "./models/order-nfts-list.js";
export {
  OrderPublicTreasuryTransactionHistory,
  orderPublicTreasuryTransactionHistorySchema,
} from "./models/order-public-treasury-transaction-history.js";
export { Precision, precisionSchema } from "./models/precision.js";
export { Sort, sortSchema } from "./models/sort.js";
export {
  SortTopPoolsContractAddress,
  sortTopPoolsContractAddressSchema,
} from "./models/sort-top-pools-contract-address.js";
export { Status, statusSchema } from "./models/status.js";
export { Timeframe, timeframeSchema } from "./models/timeframe.js";

export {
  CoreError as CoinGeckoError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
