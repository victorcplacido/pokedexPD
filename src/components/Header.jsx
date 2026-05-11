import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit } from 'lucide-react';
import PokeballIcon from './PokeballIcon';
import RedHouseIcon from './RedHouseIcon';
import styles from './Header.module.css';

const Header = () => {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src="https://raw.githubusercontent.com/PokeAPI/media/master/logo/pokeapi_256.png" alt="Pokédex" />
      </div>
      <nav className={styles.nav}>
        <Link to="/" className={location.pathname === '/' ? styles.active : ''}>
          <RedHouseIcon size={20} />
          <span>Início</span>
        </Link>
        <Link to="/favorites" className={location.pathname === '/favorites' ? styles.active : ''}>
          <PokeballIcon size={20} active={location.pathname === '/favorites'} />
          <span>Favoritos</span>
        </Link>
        <Link to="/ai-team" className={location.pathname === '/ai-team' ? styles.active : ''}>
          <BrainCircuit size={20} />
          <span>IA Tática</span>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
