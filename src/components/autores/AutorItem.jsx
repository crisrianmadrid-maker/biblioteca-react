import React from 'react';

const AutorItem = ({ autor, onEdit, onDelete }) => {
  return (
    <div className="col-md-6 col-lg-4 mb-3">
      <div className="card shadow-sm h-100">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title mb-0">
              <i className="bi bi-person-fill me-2 text-primary"></i>
              {autor.nombre}
            </h5>
            <span className="badge bg-secondary">
              ID: {autor.id_autor}
            </span>
          </div>
        </div>
        <div className="card-footer bg-transparent d-flex gap-2">
          <button 
            className="btn btn-sm btn-outline-primary"
            onClick={() => onEdit(autor)}
          >
            <i className="bi bi-pencil"></i> Editar
          </button>
          <button 
            className="btn btn-sm btn-outline-danger"
            onClick={() => onDelete(autor.id_autor)}
          >
            <i className="bi bi-trash"></i> Eliminar
          </button>
        </div>
      </div>
    </div>
  );
};

export default AutorItem;
