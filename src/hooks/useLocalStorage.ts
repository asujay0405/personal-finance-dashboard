import { useEffect, useState } from "react";

/**
 * Keeps app state in localStorage while safely falling back to the provided
 * initial value when a stored value is missing or malformed.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved ? (JSON.parse(saved) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Browsers can disable storage; the in-memory experience still works.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
