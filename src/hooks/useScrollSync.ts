import { useEffect, useRef, useCallback } from 'react';

export function useScrollSync(
  sourceRef: React.RefObject<HTMLDivElement | null>,
  targetRef: React.RefObject<HTMLDivElement | null>,
  enabled: boolean = true
) {
  const isScrolling = useRef(false);
  const scrollTimeout = useRef<number | null>(null);

  const handleScroll = useCallback(() => {
    if (!enabled || !sourceRef.current || !targetRef.current || isScrolling.current) {
      return;
    }

    const source = sourceRef.current;
    const target = targetRef.current;

    const percentage = source.scrollTop / (source.scrollHeight - source.clientHeight);

    if (isNaN(percentage) || !isFinite(percentage)) {
      return;
    }

    isScrolling.current = true;

    target.scrollTop = percentage * (target.scrollHeight - target.clientHeight);

    if (scrollTimeout.current) {
      clearTimeout(scrollTimeout.current);
    }

    scrollTimeout.current = window.setTimeout(() => {
      isScrolling.current = false;
    }, 50);
  }, [sourceRef, targetRef, enabled]);

  useEffect(() => {
    const source = sourceRef.current;
    if (!source) return;

    source.addEventListener('scroll', handleScroll);
    return () => {
      source.removeEventListener('scroll', handleScroll);
      if (scrollTimeout.current) {
        clearTimeout(scrollTimeout.current);
      }
    };
  }, [sourceRef, handleScroll]);
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}

import { useState } from 'react';

export function useLocalStorage<T>(key: string, initialValue: T): [T, (value: T) => void] {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T) => {
    try {
      setStoredValue(value);
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue];
}
