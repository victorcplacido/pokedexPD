import React from 'react';
import { useFavorites } from '../context/FavoritesContext';
import PokemonCard from '../components/PokemonCard';
import styles from './Home.module.css';

const Favorites = () => {
  const { favorites } = useFavorites();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Favoritos</h1>
        <p>Seus Pokémon guardados.</p>
      </div>

      {favorites.length === 0 ? (
        <p style={{ textAlign: 'center', marginTop: '50px', color: 'var(--text-muted)' }}>
          Você ainda não favoritou nenhum Pokémon.
        </p>
      ) : (
        <div className={styles.grid}>
          {favorites.map((pokemon, index) => (
            <PokemonCard key={`${pokemon.name}-${index}`} pokemon={pokemon} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;
