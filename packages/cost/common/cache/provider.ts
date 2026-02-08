/**
 * Cache provider interfaces for cross-package caching.
 * Inlined from packages/common/cache/provider for standalone use.
 */

export interface CacheResult<T, E> {
  data: T | null;
  error: E | null;
}

export interface TokenWithTTL<T> {
  value: T;
  ttl: number;
  expiresAt: number;
}

export interface CacheProvider {
  getAndStoreToken<T, K>(
    key: string,
    fn: () => Promise<CacheResult<TokenWithTTL<T>, K>>
  ): Promise<CacheResult<T, K>>;
}
