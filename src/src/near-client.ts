import { connect, keyStores, WalletConnection, Account, providers } from 'near-api-js';
import { LRUCache } from 'lru-cache';

export class NearClient {
  private connection: any;
  private provider: providers.JsonRpcProvider;
  private cache: LRUCache<string, any>;

  constructor() {
    const keyStore = new keyStores.InMemoryKeyStore();
    this.connection = connect({
      keyStore,
      networkId: 'mainnet',
      nodeUrl: 'https://rpc.mainnet.near.org',
      walletUrl: 'https://wallet.mainnet.near.org',
      helperUrl: 'https://helper.mainnet.near.org',
      explorerUrl: 'https://explorer.mainnet.near.org',
    });

    this.provider = new providers.JsonRpcProvider('https://rpc.mainnet.near.org');
    this.cache = new LRUCache<string, any>({
      max: 100,
      ttl: 300000, // 5 minutes
    });
  }

  async getAccount(accountId: string): Promise<Account> {
    const cacheKey = `account-${accountId}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    const account = new Account(this.connection.connection, accountId);
    this.cache.set(cacheKey, account);
    return account;
  }

  async viewFunction(
    contractId: string,
    methodName: string,
    args: Record<string, any> = {},
    accountId?: string
  ): Promise<any> {
    const cacheKey = `view-${contractId}-${methodName}-${JSON.stringify(args)}`;
    const cached = this.cache.get(cacheKey);
    if (cached) {
      return cached;
    }

    try {
      const result = await this.provider.query({
        request_type: 'view_function',
        account_id: contractId,
        method_name: methodName,
        args_base64: Buffer.from(JSON.stringify(args)).toString('base64'),
      }, 'final');

      const parsedResult = result?.result ? JSON.parse(Buffer.from(result.result).toString()) : null;
      this.cache.set(cacheKey, parsedResult);
      return parsedResult;
    } catch (error) {
      console.error(`Error calling viewFunction ${methodName} on ${contractId}:`, error);
      throw error;
    }
  }
}
