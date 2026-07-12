import React, { useState, useEffect } from 'react';
import { librosService } from '../../api/librosApi';
import { autoresService } from '../../api/autoresApi';
import LibroForm from './LibroForm';
import LibroItem from './LibroItem';
import BuscadorLibros from './BuscadorLibros';
import Alert from '../common/Alert';
import LoadingSpinner from '../common/LoadingSpinner';

const LibrosList = () => {
  const [libros, setLibros] = useState([]);
  const [autores, setAutores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [editando, setEditando] = useState(null);

  const cargarLibros = async () => {
    setLoading(true);
    try {
      const response = await librosService.getAll();
      setLibros(response.data.data || []);
      setError(null);
    } catch (err) {
      setError('Error al cargar los libros');
    } finally {
      setLoading(false);
    }
  };

  const cargarAutores = async () => {
    try {
      const response = await autoresService.getAll();
      setAutores(response.data.data || []);
    } catch (err) {
      console.error('Error al cargar autores:', err);
    }
  };

  useEffect(() => {
    cargarLibros();
    cargarAutores();
  }, []);

  const handleCrear = async (data) => {
    try {
      await librosService.create(data);
      await cargarLibros();
      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.mensaje || 'Error al crear el libro');
    }
  };

  const handleActualizar = async (id, data) => {
    try {
      await librosService.update(id, data);
      await cargarLibros();
      setEditando(null);
    } catch (err) {
      setError('Error al actualizar el libro');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este libro?')) return;
    
    try {
      await librosService.delete(id);
      await cargarLibros();
    } catch (err) {
      if (err.response?.status === 409) {
        setError('No se puede eliminar el libro porque tiene préstamos activos');
      } else {
        setError('Error al eliminar el libro');
      }
    }
  };

  const handleBuscar = async (termino) => {
    if (!termino.trim()) {
      await cargarLibros();
      return;
    }
    
    // Para buscar, usamos el endpoint de libros con filtro
    try {
      const response = await librosService.getAll();
      const todos = response.data.data || [];
      const filtrados = todos.filter(libro => 
        libro.titulo.toLowerCase().includes(termino.toLowerCase()) ||
        libro.isbn.toLowerCase().includes(termino.toLowerCase()) ||
        (libro.autor && libro.autor.toLowerCase().includes(termino.toLowerCase()))
      );
      setLibros(filtrados);
    } catch (err) {
      setError('Error al buscar libros');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📖 Gestión de Libros</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancelar' : '+ Nuevo Libro'}
        </button>
      </div>

      <BuscadorLibros onBuscar={handleBuscar} />

      {error && <Alert message={error} type="danger" onClose={() => setError(null)} />}

      {showForm && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Nuevo Libro</h5>
            <LibroForm 
              autores={autores}
              onSubmit={handleCrear}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {editando && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Editar Libro</h5>
            <LibroForm 
              autores={autores}
              initialData={editando}
              onSubmit={(data) => handleActualizar(editando.id_libro, data)}
              onCancel={() => setEditando(null)}
              isEditing
            />
          </div>
        </div>
      )}

      {libros.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No hay libros registrados</p>
        </div>
      ) : (
        <div className="row">
          {libros.map((libro) => (
            <LibroItem 
              key={libro.id_libro}
              libro={libro}
              onEdit={() => setEditando(libro)}
              onDelete={() => handleEliminar(libro.id_libro)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default LibrosList;
