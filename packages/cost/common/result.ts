/**
 * Common Result type for safe operations.
 * Inlined from packages/common/result for standalone use.
 */

export interface ResultError<K> {
  data: null;
  error: K;
}

export interface ResultSuccess<T> {
  data: T;
  error: null;
}

export type Result<T, K = string> = ResultSuccess<T> | ResultError<K>;

export function isError<T, K>(result: Result<T, K>): result is ResultError<K> {
  return result.error !== null;
}

export function isSuccess<T, K>(
  result: Result<T, K>
): result is ResultSuccess<T> {
  return result.error === null;
}

export function unwrap<T, K>(result: Result<T, K>): T {
  if (isError(result)) {
    throw new Error(JSON.stringify(result.error));
  }
  return result.data;
}

export function ok<T, K = string>(data: T): Result<T, K> {
  return { data, error: null };
}

export function err<T, K = string>(error: K): Result<T, K> {
  return { data: null, error };
}

export function resultMap<T, K, Z>(
  result: Result<T, K>,
  f: (data: T) => Z
): Result<Z, K> {
  if (isError(result)) {
    return result;
  }
  return { data: f(result.data), error: null };
}
