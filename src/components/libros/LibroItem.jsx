import React from 'react';

const LibroItem = ({ libro, onEdit, onDelete }) => {
  const getDisponibilidadColor = (disponibles) => {
    if (disponibles === 0) return 'danger';
    if (disponibles < 3) return 'warning';
    return 'success';
  };

  const getDisponibilidadTexto = (disponibles) => {
    if (disponibles === 0) return 'Sin stock';
    if (disponibles < 3) return 'Pocas unidades';
    return 'Disponible';
  };

  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title mb-0 text-truncate" style={{ maxWidth: '70%' }}>
              {libro.titulo}
            </h5>
            <span className={`badge bg-${getDisponibilidadColor(libro.disponibles)}`}>
              {getDisponibilidadTexto(libro.disponibles)} ({libro.disponibles})
            </span>
          </div>
          
          <div className="mt-2">
            <p className="card-text mb-1">
              <i className="bi bi-person me-2"></i>
              <strong>Autor:</strong> {libro.autor || 'Sin autor'}
            </p>
            <p className="card-text mb-1">
              <i className="bi bi-upc-scan me-2"></i>
              <strong>ISBN:</strong> {libro.isbn}
            </p>
            <p className="card-text mb-0">
              <i className="bi bi-hash me-2"></i>
              <strong>ID:</strong> {libro.id_libro}
            </p>
          </div>
        </div>
        <div className="card-footer bg-transparent d-flex gap-2">
          <button 
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(libro)}
          >
            <i className="bi bi-pencil"></i> Editar
          </button>
          <button 
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(libro.id_libro)}
          >
            <i className="bi bi-trash"></i> Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default LibroItem;
