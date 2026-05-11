import React, { createContext, useState, useEffect, useContext } from 'react';

const FavoritesContext = createContext();

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('pokedex_favorites');
    if (saved) {
      return JSON.parse(saved);
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('pokedex_favorites', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (pokemon) => {
    setFavorites(prev => {
      const isFavorite = prev.some(p => p.name === pokemon.name);
      if (isFavorite) {
        return prev.filter(p => p.name !== pokemon.name);
      } else {
        return [...prev, { name: pokemon.name, url: pokemon.url || `https://pokeapi.co/api/v2/pokemon/${pokemon.id}` }];
      }
    });
  };

  const isFavorite = (pokemonName) => {
    return favorites.some(p => p.name === pokemonName);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
