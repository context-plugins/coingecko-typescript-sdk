import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * Learn how to [set up your API key](https://docs.coingecko.com/docs/setting-up-your-api-key)
   *
   * @remarks
   * Unset, it is read from `COIN_GECKO_HEADER_AUTH`.
   */
  readonly headerAuth?: SecretProvider | undefined;
  /**
   * Learn how to [set up your API key](https://docs.coingecko.com/docs/setting-up-your-api-key)
   *
   * @remarks
   * Unset, it is read from `COIN_GECKO_QUERY_AUTH`.
   */
  readonly queryAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
