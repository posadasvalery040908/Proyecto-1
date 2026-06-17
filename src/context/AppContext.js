import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  const addFavorite = (plantId) => {
    if (!favorites.includes(plantId)) {
      setFavorites([...favorites, plantId]);
    }
  };

  const removeFavorite = (plantId) => {
    setFavorites(favorites.filter(id => id !== plantId));
  };

  const isFavorite = (plantId) => {
    return favorites.includes(plantId);
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
