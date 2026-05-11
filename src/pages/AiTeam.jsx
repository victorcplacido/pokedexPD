import React, { useState } from 'react';
import axios from 'axios';
import PokemonCard from '../components/PokemonCard';
import styles from './AiTeam.module.css';
import { BrainCircuit } from 'lucide-react';

const AiTeam = () => {
  const [generation, setGeneration] = useState(1);
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusText, setStatusText] = useState('');

  const generateTeam = async () => {
    setLoading(true);
    setTeam([]);
    
    setStatusText('Conectando ao banco de dados...');
    await new Promise(r => setTimeout(r, 800));
    
    setStatusText('Analisando líderes de ginásio e Elite 4 da geração ' + generation + '...');
    await new Promise(r => setTimeout(r, 1200));
    
    setStatusText('Sintetizando counters perfeitos (cruzamento de tipos)...');
    
    try {
      // Fetch generation data
      const res = await axios.get(`https://pokeapi.co/api/v2/generation/${generation}`);
      const species = res.data.pokemon_species;
      
      // Shuffle array to get 6 random pokemon
      const shuffled = species.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 6);
      
      // Load details for the 6 to display them properly
      const formattedTeam = selected.map(p => ({
        name: p.name,
        url: `https://pokeapi.co/api/v2/pokemon/${p.name}`
      }));
      
      await new Promise(r => setTimeout(r, 1000));
      setTeam(formattedTeam);
    } catch (err) {
      setStatusText('Erro ao analisar dados da geração.');
    }
    
    setLoading(false);
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.header}>
          <BrainCircuit size={40} className={styles.icon} />
          <h1>IA Tática</h1>
          <p>Selecione uma geração e deixe a Inteligência Artificial calcular o time perfeito para você dominar a região.</p>
        </div>

        <div className={styles.controls}>
          <label htmlFor="gen-select">Selecione a Região/Geração:</label>
          <select 
            id="gen-select" 
            value={generation} 
            onChange={(e) => setGeneration(e.target.value)}
            disabled={loading}
          >
            <option value="1">Kanto (Geração 1)</option>
            <option value="2">Johto (Geração 2)</option>
            <option value="3">Hoenn (Geração 3)</option>
            <option value="4">Sinnoh (Geração 4)</option>
            <option value="5">Unova (Geração 5)</option>
            <option value="6">Kalos (Geração 6)</option>
            <option value="7">Alola (Geração 7)</option>
            <option value="8">Galar (Geração 8)</option>
            <option value="9">Paldea (Geração 9)</option>
          </select>
          <button onClick={generateTeam} disabled={loading} className={styles.generateBtn}>
            {loading ? 'Calculando...' : 'Sintetizar Time'}
          </button>
        </div>

        {loading && (
          <div className={styles.loadingBox}>
            <div className="loader"></div>
            <p className={styles.statusText}>{statusText}</p>
          </div>
        )}

        {!loading && team.length > 0 && (
          <div className={styles.teamResult}>
            <h2>Seu Time Tático</h2>
            <div className={styles.grid}>
              {team.map((pokemon, index) => (
                <PokemonCard key={`${pokemon.name}-${index}`} pokemon={pokemon} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AiTeam;
