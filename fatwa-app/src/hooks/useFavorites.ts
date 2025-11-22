"use client";

import { useEffect, useMemo, useState } from "react";
import type { Fatwa } from "@/lib/types";

const STORAGE_KEY = "fatwa-favorites";

const loadFavorites = (): string[] => {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as string[];
    return [];
  } catch (error) {
    console.warn("Failed to load favorites", error);
    return [];
  }
};

export const useFavorites = (items: Fatwa[]) => {
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (fatwaId: string) => {
    setFavorites((prev) =>
      prev.includes(fatwaId)
        ? prev.filter((id) => id !== fatwaId)
        : [...prev, fatwaId],
    );
  };

  const favoriteItems = useMemo(
    () => items.filter((item) => favorites.includes(item.id)),
    [items, favorites],
  );

  return {
    favorites,
    favoriteItems,
    toggleFavorite,
    isFavorite: (fatwaId: string) => favorites.includes(fatwaId),
  };
};
