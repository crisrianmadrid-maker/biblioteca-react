import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AutorForm from './AutorForm';
import AutorItem from './AutorItem';
import Alert from '../common/Alert';
import LoadingSpinner from '../common/LoadingSpinner';

const API_URL = 'http://localhost:3005/api';

const AutoresList = () => {
  const [autores, setAutores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editando, setEditando] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const cargarAutores = async () => {
    setLoading(true);
    try {
      console.log('🔍 Cargando autores desde:', `${API_URL}/autores`);
      const response = await axios.get(`${API_URL}/autores`);
      console.log('✅ Respuesta:', response.data);
      setAutores(response.data.data || []);
      setError(null);
    } catch (err) {
      console.error('❌ Error:', err);
      setError('Error al cargar los autores');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarAutores();
  }, []);

  const handleCrear = async (data) => {
    try {
      await axios.post(`${API_URL}/autores`, data);
      await cargarAutores();
      setShowForm(false);
    } catch (err) {
      setError('Error al crear el autor');
    }
  };

  const handleActualizar = async (id, data) => {
    try {
      await axios.put(`${API_URL}/autores/${id}`, data);
      await cargarAutores();
      setEditando(null);
    } catch (err) {
      setError('Error al actualizar el autor');
    }
  };

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este autor?')) return;
    
    try {
      await axios.delete(`${API_URL}/autores/${id}`);
      await cargarAutores();
    } catch (err) {
      if (err.response?.status === 409) {
        setError('No se puede eliminar el autor porque tiene libros asociados');
      } else {
        setError('Error al eliminar el autor');
      }
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>📚 Gestión de Autores</h2>
        <button 
          className="btn btn-primary"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Cancelar' : '+ Nuevo Autor'}
        </button>
      </div>

      {error && <Alert message={error} type="danger" onClose={() => setError(null)} />}

      {showForm && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Nuevo Autor</h5>
            <AutorForm 
              onSubmit={handleCrear}
              onCancel={() => setShowForm(false)}
            />
          </div>
        </div>
      )}

      {editando && (
        <div className="card mb-4 shadow-sm">
          <div className="card-body">
            <h5 className="card-title">Editar Autor</h5>
            <AutorForm 
              initialData={editando}
              onSubmit={(data) => handleActualizar(editando.id_autor, data)}
              onCancel={() => setEditando(null)}
              isEditing
            />
          </div>
        </div>
      )}

      {autores.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No hay autores registrados</p>
        </div>
      ) : (
        <div className="row">
          {autores.map((autor) => (
            <AutorItem 
              key={autor.id_autor}
              autor={autor}
              onEdit={() => setEditando(autor)}
              onDelete={() => handleEliminar(autor.id_autor)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default AutoresList;
