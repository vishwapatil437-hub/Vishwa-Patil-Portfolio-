'use client';

import { useCallback, useMemo, useSyncExternalStore } from 'react';

const CUSTOM_STORAGE_EVENT = 'portfolio-local-storage-change';

function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(CUSTOM_STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(CUSTOM_STORAGE_EVENT, callback);
  };
}

export function useLocalStorageValue<T>(
  storageKey: string,
  defaultValue: T,
  mergeStored: (defaults: T, parsed: unknown) => T
): {
  value: T;
  isCustomized: boolean;
  setValue: (next: T) => void;
  resetValue: () => void;
} {
  const rawString = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return window.localStorage.getItem(storageKey);
      } catch {
        return null;
      }
    },
    () => null
  );

  const value = useMemo(() => {
    if (!rawString) return defaultValue;
    try {
      const parsed: unknown = JSON.parse(rawString);
      return mergeStored(defaultValue, parsed);
    } catch {
      return defaultValue;
    }
  }, [rawString, defaultValue, mergeStored]);

  const setValue = useCallback(
    (next: T) => {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(next));
        window.dispatchEvent(new Event(CUSTOM_STORAGE_EVENT));
      } catch {
        // Ignore storage quota / private mode failures gracefully
      }
    },
    [storageKey]
  );

  const resetValue = useCallback(() => {
    try {
      window.localStorage.removeItem(storageKey);
      window.dispatchEvent(new Event(CUSTOM_STORAGE_EVENT));
    } catch {
      // Ignore storage errors gracefully
    }
  }, [storageKey]);

  return {
    value,
    isCustomized: rawString !== null,
    setValue,
    resetValue,
  };
}
