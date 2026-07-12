import React, { useState, useEffect } from 'react';
import { prestamosService } from '../../api/prestamosApi';
import { librosService } from '../../api/librosApi';
import Alert from '../common/Alert';
import LoadingSpinner from '../common/LoadingSpinner';

const NuevoPrestamo = ({ onSuccess }) => {
  const [libros, setLibros] = useState([]);
  const [selectedLibro, setSelectedLibro] = useState('');
  const [fechaDevolucion, setFechaDevolucion] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  useEffect(() => {
    cargarLibrosDisponibles();
  }, []);

  const cargarLibrosDisponibles = async () => {
    setLoading(true);
    try {
      const response = await librosService.getDisponibles();
      setLibros(response.data.data || []);
    } catch (err) {
      setError('Error al cargar los libros disponibles');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // 🔥 CORRECCIÓN: Ahora enviamos id_usuario
  // ============================================
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!selectedLibro) {
      setError('Debes seleccionar un libro');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      // Obtener el usuario del localStorage
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const id_usuario = userData.id_usuario || 4; // Si no hay, usa 4 (Angel Lopez)
      
      console.log('👤 Usuario ID:', id_usuario);
      console.log('📚 Libro ID:', selectedLibro);
      
      const data = {
        id_usuario: parseInt(id_usuario),
        id_libro: parseInt(selectedLibro),
        fecha_devolucion: fechaDevolucion || undefined
      };
      
      console.log('📦 Enviando datos:', data);
      
      const response = await prestamosService.create(data);
      console.log('✅ Respuesta:', response.data);
      
      setSuccess('Préstamo registrado correctamente');
      
      setSelectedLibro('');
      setFechaDevolucion('');
      
      await cargarLibrosDisponibles();
      
      if (onSuccess) onSuccess();
      
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      console.error('❌ Error:', err);
      const mensaje = err.response?.data?.mensaje || 'Error al crear el préstamo';
      setError(mensaje);
      setTimeout(() => setError(null), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title">📌 Nuevo Préstamo</h5>
        
        {error && <Alert message={error} type="danger" onClose={() => setError(null)} />}
        {success && <Alert message={success} type="success" onClose={() => setSuccess(null)} />}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="libro" className="form-label">
              Seleccionar Libro *
            </label>
            <select
              id="libro"
              className="form-select"
              value={selectedLibro}
              onChange={(e) => setSelectedLibro(e.target.value)}
              required
            >
              <option value="">-- Selecciona un libro --</option>
              {libros.map((libro) => (
                <option key={libro.id_libro} value={libro.id_libro}>
                  {libro.titulo} - {libro.autor} (Disponibles: {libro.disponibles})
                </option>
              ))}
            </select>
            {libros.length === 0 && (
              <div className="text-warning mt-2">
                No hay libros disponibles para préstamo
              </div>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="fechaDevolucion" className="form-label">
              Fecha de Devolución (opcional)
            </label>
            <input
              type="date"
              id="fechaDevolucion"
              className="form-control"
              value={fechaDevolucion}
              onChange={(e) => setFechaDevolucion(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <small className="text-muted">
              Si no se especifica, será en 7 días
            </small>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary w-100"
            disabled={submitting || libros.length === 0}
          >
            {submitting ? (
              <>
                <span className="spinner-border spinner-border-sm me-2"></span>
                Registrando...
              </>
            ) : (
              <>
                <i className="bi bi-plus-circle me-2"></i>
                Registrar Préstamo
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default NuevoPrestamo;
