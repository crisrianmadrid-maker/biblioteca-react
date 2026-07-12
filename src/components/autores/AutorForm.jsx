import React, { useState, useEffect } from 'react';

const AutorForm = ({ initialData, onSubmit, onCancel, isEditing = false }) => {
  const [nombre, setNombre] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setNombre(initialData.nombre || '');
    }
  }, [initialData]);

  const validate = () => {
    const newErrors = {};
    if (!nombre.trim()) {
      newErrors.nombre = 'El nombre es requerido';
    } else if (nombre.trim().length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({ nombre: nombre.trim() });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="mb-3">
        <label htmlFor="nombre" className="form-label">
          Nombre del Autor
        </label>
        <input
          type="text"
          id="nombre"
          className={`form-control ${errors.nombre ? 'is-invalid' : ''}`}
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Ej: Gabriel García Márquez"
          autoFocus
        />
        {errors.nombre && (
          <div className="invalid-feedback">{errors.nombre}</div>
        )}
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {isEditing ? 'Actualizar' : 'Guardar'}
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancelar
        </button>
      </div>
    </form>
  );
};

export default AutorForm;
