import React from 'react';
import { Link } from 'react-router-dom';
import '../CSS/NotFound.css';

const NotFound = () => {
  return (
    <div className="notfound-container">
      <div className="notfound-content">
        <h1 className="notfound-title">pailas</h1>
        <h2 className="notfound-subtitle">tuki tuki lulu</h2>
        <p className="notfound-text">
          eso no existe vro.
        </p>
        
        <div className="notfound-buttons">
          <Link to="/" className="notfound-btn secondary">
            Ir al Inicio
          </Link>
        </div>
      </div>
      
    </div>
  );
};

export default NotFound;