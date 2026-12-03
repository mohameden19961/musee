"use client";

import { useSyncExternalStore } from "react";

/** Event fired on every local write; shared with MuseumProvider. */
export const STORE_EVENT = "humanity2046-store-update";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

const cache = new Map<string, { raw: string | null; value: unknown }>();

function read<T>(key: string, parse: (raw: string | null) => T): T {
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(key);
  } catch {
    raw = null;
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  const value = parse(raw);
  cache.set(key, { raw, value });
  return value;
}

/**
 * Reads a JSON value persisted in localStorage and re-renders when it changes
 * (in this tab or another). `parse` must be a stable, module-level function.
 */
export function useStoredValue<T>(
  key: string,
  parse: (raw: string | null) => T,
  serverValue: T
): T {
  return useSyncExternalStore(
    subscribe,
    () => read(key, parse),
    () => serverValue
  );
}

export function readStoredValue<T>(key: string, parse: (raw: string | null) => T): T {
  return read(key, parse);
}

export function writeStoredValue(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(STORE_EVENT));
  } catch {
    // Storage unavailable (private mode, quota): the museum still works, it just forgets.
  }
}

export function parseStringArray(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : [];
  } catch {
    return [];
  }
}
