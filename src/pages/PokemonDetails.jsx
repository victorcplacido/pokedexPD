import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getPokemonDetails, getPokemonSpecies, getTypeDetails } from '../services/api';
import { ArrowLeft } from 'lucide-react';
import styles from './PokemonDetails.module.css';

const PokemonDetails = () => {
  const { name } = useParams();
  const navigate = useNavigate();
  
  const [details, setDetails] = useState(null);
  const [species, setSpecies] = useState(null);
  const [varieties, setVarieties] = useState([]);
  const [activeVariety, setActiveVariety] = useState('');
  
  const [weaknesses, setWeaknesses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isShiny, setIsShiny] = useState(false);

  useEffect(() => {
    const fetchBase = async () => {
      setLoading(true);
      try {
        const pkmn = await getPokemonDetails(name);
        const spec = await getPokemonSpecies(pkmn.species.name);
        
        setSpecies(spec);
        setVarieties(spec.varieties);
        setActiveVariety(pkmn.name);
        
      } catch (err) {
        console.error("Error fetching pokemon base data", err);
      }
    };
    fetchBase();
  }, [name]);

  useEffect(() => {
    if (!activeVariety) return;
    
    const fetchDetails = async () => {
      setLoading(true);
      try {
        const pkmn = await getPokemonDetails(activeVariety);
        setDetails(pkmn);
        
        if (pkmn.types.length > 0) {
          const typeData = await getTypeDetails(pkmn.types[0].type.name);
          const weakTo = typeData.damage_relations.double_damage_from.map(t => t.name);
          setWeaknesses(weakTo);
        }
      } catch (err) {
        console.error("Error fetching variety data", err);
      }
      setLoading(false);
    };
    fetchDetails();
  }, [activeVariety]);

  if (!details || (!details && loading)) return <div className="loader" style={{ marginTop: '100px' }}></div>;

  const mainType = details.types[0].type.name;
  
  let imageToUse = details.sprites.other['official-artwork'].front_default || details.sprites.front_default;
  if (isShiny) {
    imageToUse = details.sprites.other['official-artwork'].front_shiny || details.sprites.front_shiny;
  }

  const formatName = (str) => {
    return str.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  return (
    <div className={styles.wrapper} style={{ backgroundColor: `var(--type-${mainType})` }}>
      <button className={styles.backBtn} onClick={() => navigate(-1)}>
        <ArrowLeft size={24} color="white" />
      </button>

      <div className={styles.header}>
        <div className={styles.titleInfo}>
          <h1>{formatName(details.name)}</h1>
          <div className={styles.types}>
            {details.types.map(t => (
              <span key={t.type.name} className={styles.typeBadge}>{t.type.name}</span>
            ))}
          </div>
        </div>
        <span className={styles.idNumber}>#{String(details.id).padStart(3, '0')}</span>
      </div>

      <div className={styles.imageContainer}>
        {loading ? (
           <div className="loader" style={{ alignSelf: 'center' }}></div>
        ) : (
           <img src={imageToUse} alt={details.name} className={`${styles.image} fade-in`} />
        )}
      </div>

      <div className={`${styles.card} glass`}>
        {/* Varieties Selector */}
        {varieties.length > 1 && (
          <div className={styles.formSelectorScroll}>
            {varieties.map(v => {
               // Limpa os nomes para botões mais enxutos (ex: tira o nome base do pokemon e deixa só "Mega X")
               let label = formatName(v.pokemon.name);
               if (species && label.toLowerCase().startsWith(species.name.toLowerCase() + ' ')) {
                 label = label.substring(species.name.length + 1) || 'Normal';
               }
               return (
                <button 
                  key={v.pokemon.name}
                  className={activeVariety === v.pokemon.name ? styles.activeForm : ''} 
                  onClick={() => setActiveVariety(v.pokemon.name)}
                >
                  {label}
                </button>
               )
            })}
          </div>
        )}

        {/* Shiny Toggle */}
        <div className={styles.formSelector}>
          <button 
            className={!isShiny ? styles.activeForm : ''} 
            onClick={() => setIsShiny(false)}
          >
            Padrão
          </button>
          <button 
            className={isShiny ? styles.activeForm : ''} 
            onClick={() => setIsShiny(true)}
          >
            Shiny
          </button>
        </div>

        <div className={styles.measurements}>
          <div className={styles.measure}>
            <span className={styles.label}>Peso</span>
            <span className={styles.val}>{details.weight / 10} kg</span>
          </div>
          <div className={styles.measure}>
            <span className={styles.label}>Altura</span>
            <span className={styles.val}>{details.height / 10} m</span>
          </div>
        </div>

        <h3 className={styles.sectionTitle}>Status Base</h3>
        <div className={styles.stats}>
          {details.stats.map(stat => {
            const perc = (stat.base_stat / 255) * 100;
            return (
              <div key={stat.stat.name} className={styles.statRow}>
                <span className={styles.statName}>{stat.stat.name.replace('-', ' ')}</span>
                <span className={styles.statVal}>{stat.base_stat}</span>
                <div className={styles.statBarBg}>
                  <div 
                    className={styles.statBarFill} 
                    style={{ 
                      width: `${perc}%`, 
                      backgroundColor: perc > 50 ? 'var(--type-grass)' : 'var(--type-fire)' 
                    }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>

        {weaknesses.length > 0 && (
          <>
            <h3 className={styles.sectionTitle}>Fraquezas Principais</h3>
            <div className={styles.weaknesses}>
              {weaknesses.map(w => (
                <span key={w} className={styles.weakBadge} style={{ backgroundColor: `var(--type-${w})` }}>
                  {w}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PokemonDetails;
