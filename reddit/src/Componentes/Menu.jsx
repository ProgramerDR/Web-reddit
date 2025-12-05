import React from 'react';
import { Link } from 'react-router-dom';
import uno from '../img/uno.jpg';
import '../CSS/Menu.css';

const Menu = () => {
  return (
    <header className="menu"> 
      
      <h1 className='titulomenu'>Share App</h1>
      
      <div className="menu-botones">
        <Link to="/principal" className="boton-principal">
          Principal
        </Link>
        
        <Link to="/perfil" className="perfilmenu">
          <img className='imagenmenu' src={uno} alt="perfil" />
          <p className="perfiltexto">Mi perfil</p>
        </Link>
      </div>

    </header>
  );
};

export default Menu;