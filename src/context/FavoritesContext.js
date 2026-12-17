// Dev 5 le remplace par la vraie version (avec AsyncStorage),
// en gardant les mêmes noms : favorites, addFavorite, removeFavorite, isFavorite.

import { createContext, useState } from 'react';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (pays) => setFavorites([...favorites, pays]);
  const removeFavorite = (code) => setFavorites(favorites.filter((f) => f.code !== code));
  const isFavorite = (code) => favorites.some((f) => f.code === code);

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}
