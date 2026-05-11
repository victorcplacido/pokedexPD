import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import PokemonDetails from './pages/PokemonDetails';
import AiTeam from './pages/AiTeam';

function App() {
  return (
    <FavoritesProvider>
      <Router>
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
          <Header />
          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/ai-team" element={<AiTeam />} />
              <Route path="/pokemon/:name" element={<PokemonDetails />} />
            </Routes>
          </main>
        </div>
      </Router>
    </FavoritesProvider>
  );
}

export default App;
