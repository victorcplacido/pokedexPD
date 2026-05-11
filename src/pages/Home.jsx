import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPokemons, getPokemonsByGeneration, getAllPokemons } from '../services/api';
import PokemonCard from '../components/PokemonCard';
import { Search } from 'lucide-react';
import Fuse from 'fuse.js';
import styles from './Home.module.css';

const regions = [
  { id: 0, name: 'Todas as Regiões' },
  { id: 1, name: 'Kanto' },
  { id: 2, name: 'Johto' },
  { id: 3, name: 'Hoenn' },
  { id: 4, name: 'Sinnoh' },
  { id: 5, name: 'Unova' },
  { id: 6, name: 'Kalos' },
  { id: 7, name: 'Alola' },
  { id: 8, name: 'Galar' },
  { id: 9, name: 'Paldea' },
];

const Home = () => {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [suggestion, setSuggestion] = useState('');
  
  const [selectedRegion, setSelectedRegion] = useState(0);
  const [regionFullList, setRegionFullList] = useState([]); // Guarda todos da geração específica
  
  const offsetRef = useRef(0);
  const isFetching = useRef(false);
  const fuseRef = useRef(null);
  const navigate = useNavigate();

  // Load fuse.js index
  useEffect(() => {
    getAllPokemons().then(list => {
      fuseRef.current = new Fuse(list, { keys: ['name'], threshold: 0.3 });
    });
  }, []);

  const loadMore = async (reset = false) => {
    if (isFetching.current) return;
    isFetching.current = true;
    setLoading(true);

    if (reset) {
      offsetRef.current = 0;
      setPokemons([]);
    }

    try {
      if (selectedRegion === 0) {
        // Modo global com paginação remota
        const data = await getPokemons(20, offsetRef.current);
        setPokemons(prev => {
          if (reset) return data.results;
          const newResults = data.results.filter(p => !prev.some(existing => existing.name === p.name));
          return [...prev, ...newResults];
        });
        offsetRef.current += 20;
      } else {
        // Modo região com paginação local
        let list = regionFullList;
        if (reset) {
           list = await getPokemonsByGeneration(selectedRegion);
           setRegionFullList(list);
        }
        
        const nextBatch = list.slice(offsetRef.current, offsetRef.current + 20);
        setPokemons(prev => {
          if (reset) return nextBatch;
          return [...prev, ...nextBatch];
        });
        offsetRef.current += 20;
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
      isFetching.current = false;
    }
  };

  // Quando trocar a região, recarrega
  useEffect(() => {
    loadMore(true);
  }, [selectedRegion]);

  // Fuzzy search suggestions
  useEffect(() => {
    if (searchTerm.trim() && fuseRef.current) {
      const results = fuseRef.current.search(searchTerm);
      if (results.length > 0 && results[0].item.name !== searchTerm.toLowerCase().trim()) {
        setSuggestion(results[0].item.name);
      } else {
        setSuggestion('');
      }
    } else {
      setSuggestion('');
    }
  }, [searchTerm]);

  const filteredPokemons = pokemons.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSearchEnter = () => {
    const target = suggestion || searchTerm.trim();
    if (target) {
      navigate(`/pokemon/${target.toLowerCase()}`);
    }
  };

  const hasMoreLocal = selectedRegion !== 0 && offsetRef.current < regionFullList.length;
  const canLoadMore = selectedRegion === 0 || hasMoreLocal;

  return (
    <div className={styles.container}>
      <div className={styles.layoutWrapper}>
        
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarContent}>
            <h3>Regiões</h3>
            <div className={styles.regionList}>
              {regions.map(r => (
                <button 
                  key={r.id} 
                  className={`${styles.regionBtn} ${selectedRegion === r.id ? styles.regionActive : ''}`}
                  onClick={() => setSelectedRegion(r.id)}
                >
                  {r.name}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className={styles.content}>
          <div className={styles.header}>
            <h1>Pokédex</h1>
            <p>Explore o mundo Pokémon usando o menu de regiões ou faça uma busca direta.</p>
            
            <div className={styles.searchWrapper}>
              <div className={styles.searchContainer}>
                <Search size={20} className={styles.searchIcon} />
                <input 
                  type="text" 
                  className={styles.searchInput}
                  placeholder="Nome do Pokémon (Aperte Enter)..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearchEnter();
                  }}
                />
              </div>
              {suggestion && (
                <p className={styles.suggestionText}>
                  Você quis dizer: <strong onClick={() => navigate(`/pokemon/${suggestion}`)}>{suggestion}</strong>?
                </p>
              )}
            </div>
          </div>

          <div className={styles.grid}>
            {filteredPokemons.map((pokemon, index) => (
              <PokemonCard key={`${pokemon.name}-${index}`} pokemon={pokemon} />
            ))}
          </div>

          {loading && <div className="loader"></div>}

          {!loading && searchTerm === '' && canLoadMore && (
            <button className={styles.loadMoreBtn} onClick={() => loadMore(false)}>
              Carregar Mais
            </button>
          )}
        </main>
        
      </div>
    </div>
  );
};

export default Home;
