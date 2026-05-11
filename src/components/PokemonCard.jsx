import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getPokemonDetails } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';
import styles from './PokemonCard.module.css';
import PokeballIcon from './PokeballIcon';

const PokemonCard = ({ pokemon }) => {
  const [details, setDetails] = useState(null);
  const { isFavorite, toggleFavorite } = useFavorites();

  useEffect(() => {
    // A PokeAPI já nos dá a URL, podemos pegar o nome para buscar detalhes
    getPokemonDetails(pokemon.name).then(data => {
      setDetails(data);
    });
  }, [pokemon.name]);

  if (!details) return <div className={`${styles.cardPlaceholder} loader`}></div>;

  const mainType = details.types[0].type.name;
  const isFav = isFavorite(details.name);

  return (
    <div className={`${styles.card} fade-in`} style={{ backgroundColor: `var(--type-${mainType})` }}>
      <button 
        className={styles.favBtn} 
        onClick={(e) => {
          e.preventDefault();
          toggleFavorite(details);
        }}
      >
        <PokeballIcon size={24} active={isFav} />
      </button>

      <Link to={`/pokemon/${details.name}`} className={styles.cardLink}>
        <div className={styles.info}>
          <span className={styles.number}>#{String(details.id).padStart(3, '0')}</span>
          <h3 className={styles.name}>{details.name}</h3>
          <div className={styles.types}>
            {details.types.map(t => (
              <span key={t.type.name} className={styles.typeBadge}>{t.type.name}</span>
            ))}
          </div>
        </div>
        <div className={styles.imageContainer}>
          <img 
            src={details.sprites.other['official-artwork'].front_default || details.sprites.front_default} 
            alt={details.name} 
            className={styles.image}
            loading="lazy"
          />
        </div>
      </Link>
    </div>
  );
};

export default PokemonCard;
