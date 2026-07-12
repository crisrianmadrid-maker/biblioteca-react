import React, { useState } from 'react';

const BuscadorLibros = ({ onBuscar }) => {
  const [termino, setTermino] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onBuscar(termino);
  };

  const handleClear = () => {
    setTermino('');
    onBuscar('');
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Buscar por título, ISBN o autor..."
          value={termino}
          onChange={(e) => setTermino(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          <i className="bi bi-search"></i> Buscar
        </button>
        {termino && (
          <button type="button" className="btn btn-secondary" onClick={handleClear}>
            <i className="bi bi-x"></i> Limpiar
          </button>
        )}
      </div>
    </form>
  );
};

export default BuscadorLibros;
