"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useSyncExternalStore,
} from "react";
import type { Locale } from "@/types/museum";

type MuseumContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  visitedRooms: string[];
  markRoomVisited: (slug: string) => void;
  quizScore: number | null;
  setQuizScore: (score: number) => void;
};

const MuseumContext = createContext<MuseumContextValue | null>(null);

const LOCALE_STORAGE_KEY = "humanity2046-locale";
const VISITED_STORAGE_KEY = "humanity2046-visited-rooms";
const QUIZ_STORAGE_KEY = "humanity2046-quiz-score";
const STORE_EVENT = "humanity2046-store-update";

const EMPTY_ROOMS: string[] = [];
let cachedVisitedRaw: string | null = null;
let cachedVisitedParsed: string[] = EMPTY_ROOMS;

function subscribeToStore(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return saved === "en" ? "en" : "fr";
  } catch {
    return "fr";
  }
}

function getVisitedSnapshot(): string[] {
  try {
    const raw = window.localStorage.getItem(VISITED_STORAGE_KEY);
    if (raw === cachedVisitedRaw) return cachedVisitedParsed;
    cachedVisitedRaw = raw;
    if (!raw) {
      cachedVisitedParsed = EMPTY_ROOMS;
      return cachedVisitedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedVisitedParsed = Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === "string")
      : EMPTY_ROOMS;
    return cachedVisitedParsed;
  } catch {
    return EMPTY_ROOMS;
  }
}

function getQuizSnapshot(): number | null {
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (raw === null) return null;
    const num = Number(raw);
    return Number.isNaN(num) ? null : num;
  } catch {
    return null;
  }
}

export function MuseumProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(
    subscribeToStore,
    getLocaleSnapshot,
    () => "fr"
  );

  const visitedRooms = useSyncExternalStore<string[]>(
    subscribeToStore,
    getVisitedSnapshot,
    () => EMPTY_ROOMS
  );

  const quizScore = useSyncExternalStore<number | null>(
    subscribeToStore,
    getQuizSnapshot,
    () => null
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "fr" ? "en" : "fr");
  }, [locale, setLocale]);

  const markRoomVisited = useCallback((slug: string) => {
    const current = getVisitedSnapshot();
    if (current.includes(slug)) return;
    const next = [...current, slug];
    try {
      window.localStorage.setItem(VISITED_STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const setQuizScore = useCallback((score: number) => {
    try {
      window.localStorage.setItem(QUIZ_STORAGE_KEY, String(score));
      window.dispatchEvent(new Event(STORE_EVENT));
    } catch {
      // Ignore storage errors
    }
  }, []);

  return (
    <MuseumContext.Provider
      value={{
        locale,
        setLocale,
        toggleLocale,
        visitedRooms,
        markRoomVisited,
        quizScore,
        setQuizScore,
      }}
    >
      {children}
    </MuseumContext.Provider>
  );
}

export function useMuseum() {
  const ctx = useContext(MuseumContext);
  if (!ctx) {
    throw new Error("useMuseum must be used within MuseumProvider");
  }
  return ctx;
}
