import axios from 'axios';

const api = axios.create({
  baseURL: 'https://pokeapi.co/api/v2/',
});

// Busca lista de Pokemons com paginação
export const getPokemons = async (limit = 20, offset = 0) => {
  const response = await api.get(`pokemon?limit=${limit}&offset=${offset}`);
  return response.data;
};

// Busca detalhes de um Pokemon pelo ID ou Nome
export const getPokemonDetails = async (idOrName) => {
  const response = await api.get(`pokemon/${idOrName}`);
  return response.data;
};

// Busca espécie para obter cadeia evolutiva e forms
export const getPokemonSpecies = async (idOrName) => {
  const response = await api.get(`pokemon-species/${idOrName}`);
  return response.data;
};

// Busca fraquezas baseadas no tipo
export const getTypeDetails = async (typeIdOrName) => {
  const response = await api.get(`type/${typeIdOrName}`);
  return response.data;
};

// Busca pokémons por geração
export const getPokemonsByGeneration = async (generationId) => {
  const response = await api.get(`generation/${generationId}`);
  // Extrai apenas o id do pokemon a partir da URL para poder ordenar corretamente (A API retorna fora de ordem as vezes)
  const species = response.data.pokemon_species.map(p => {
    const parts = p.url.split('/');
    const id = parseInt(parts[parts.length - 2], 10);
    return { name: p.name, url: `https://pokeapi.co/api/v2/pokemon/${p.name}`, id };
  });
  return species.sort((a, b) => a.id - b.id);
};

// Busca todos os nomes de pokemons para o Fuzzy Search
export const getAllPokemons = async () => {
  const response = await api.get(`pokemon?limit=10000`);
  return response.data.results;
};
