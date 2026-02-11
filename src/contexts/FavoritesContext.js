import React, { createContext, useState, useEffect, useContext } from 'react';
import { getFavorites, saveFavorites } from '../utils/storage';

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    getFavorites().then(setFavorites);
  }, []);

  const addFavorite = async (verse) => {
    const id = `${verse.book.abbrev.pt}-${verse.chapter}-${verse.number}`;
    if (favorites.some((f) => f.id === id)) return;
    const item = {
      id,
      text: verse.text,
      bookName: verse.book.name,
      abbrev: verse.book.abbrev.pt,
      chapter: verse.chapter,
      number: verse.number,
      savedAt: Date.now(),
    };
    const updated = [item, ...favorites];
    setFavorites(updated);
    await saveFavorites(updated);
  };

  const removeFavorite = async (id) => {
    const updated = favorites.filter((f) => f.id !== id);
    setFavorites(updated);
    await saveFavorites(updated);
  };

  const isFavorite = (abbrev, chapter, number) => {
    return favorites.some((f) => f.id === `${abbrev}-${chapter}-${number}`);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}
