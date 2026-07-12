import React, { useState, useEffect } from 'react';

const LibroForm = ({ autores, initialData, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    titulo: '',
    isbn: '',
    id_autor: '',
    disponibles: 1,
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setFormData({
        titulo: initialData.titulo || '',
        isbn: initialData.isbn || '',
        id_autor: initialData.id_autor || '',
        disponibles: initialData.disponibles || 1,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'disponibles' ? parseInt(value) || 0 : value
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.titulo.trim()) newErrors.titulo = 'El título es requerido';
    if (!formData.isbn.trim()) newErrors.isbn = 'El ISBN es requerido';
    if (!formData.id_autor) newErrors.id_autor = 'Debes seleccionar un autor';
    if (formData.disponibles < 0) newErrors.disponibles = 'Los disponibles no pueden ser negativos';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        titulo: formData.titulo.trim(),
        isbn: formData.isbn.trim(),
        id_autor: parseInt(formData.id_autor),
        disponibles: parseInt(formData.disponibles) || 1,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="row">
        <div className="col-md-6 mb-3">
          <label htmlFor="titulo" className="form-label">Título *</label>
          <input
            type="text"
            id="titulo"
            name="titulo"
            className={`form-control ${errors.titulo ? 'is-invalid' : ''}`}
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Ej: Cien años de soledad"
          />
          {errors.titulo && <div className="invalid-feedback">{errors.titulo}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="isbn" className="form-label">ISBN *</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            className={`form-control ${errors.isbn ? 'is-invalid' : ''}`}
            value={formData.isbn}
            onChange={handleChange}
            placeholder="Ej: 978-84-376-0494-7"
          />
          {errors.isbn && <div className="invalid-feedback">{errors.isbn}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="id_autor" className="form-label">Autor *</label>
          <select
            id="id_autor"
            name="id_autor"
            className={`form-select ${errors.id_autor ? 'is-invalid' : ''}`}
            value={formData.id_autor}
            onChange={handleChange}
          >
            <option value="">Selecciona un autor</option>
            {autores.map(autor => (
              <option key={autor.id_autor} value={autor.id_autor}>
                {autor.nombre}
              </option>
            ))}
          </select>
          {errors.id_autor && <div className="invalid-feedback">{errors.id_autor}</div>}
        </div>

        <div className="col-md-6 mb-3">
          <label htmlFor="disponibles" className="form-label">Cantidad Disponible</label>
          <input
            type="number"
            id="disponibles"
            name="disponibles"
            className={`form-control ${errors.disponibles ? 'is-invalid' : ''}`}
            value={formData.disponibles}
            onChange={handleChange}
            min="0"
          />
          {errors.disponibles && <div className="invalid-feedback">{errors.disponibles}</div>}
        </div>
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

export default LibroForm;
