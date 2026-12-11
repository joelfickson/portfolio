import { hasSanityConfig } from "../env";
import { client } from "./client";

export async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}) {
  if (!hasSanityConfig) {
    return null as T | null;
  }

  return client.fetch<T>(query, params);
}

export async function fetchSanityList<T>(query: string, params: Record<string, unknown> = {}) {
  const result = await fetchSanity<T[]>(query, params);
  return result ?? [];
}
