import React, { useState, useEffect } from 'react';
import { prestamosService } from '../api/prestamosApi';
import { librosService } from '../api/librosApi';
import Alert from '../components/common/Alert';
import LoadingSpinner from '../components/common/LoadingSpinner';

const PrestamosPage = () => {
  // Estados para préstamos
  const [prestamosActivos, setPrestamosActivos] = useState([]);
  const [historialPrestamos, setHistorialPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // Estados para nuevo préstamo
  const [libros, setLibros] = useState([]);
  const [selectedLibro, setSelectedLibro] = useState('');
  const [fechaDevolucion, setFechaDevolucion] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Obtener el ID del usuario autenticado
  const getUsuarioId = () => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    return userData.id_usuario || 1; // Si no hay, usa 1 (Francisco Delgado)
  };

  // Cargar datos al iniciar
  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setLoading(true);
    try {
      const id_usuario = getUsuarioId();
      console.log('👤 Cargando datos para usuario ID:', id_usuario);

      // Cargar préstamos del usuario
      const response = await prestamosService.getMisPrestamos();
      const todos = response.data.data || [];

      console.log('📋 Préstamos encontrados:', todos.length);

      // Separar activos e historial
      const activos = todos.filter(p => p.estado === 'prestado');
      const historial = todos.filter(p => p.estado === 'devuelto');

      setPrestamosActivos(activos);
      setHistorialPrestamos(historial);

      // Cargar libros disponibles
      const librosResponse = await librosService.getDisponibles();
      setLibros(librosResponse.data.data || []);

      setError(null);
    } catch (err) {
      console.error('❌ Error cargando datos:', err);
      setError('Error al cargar los datos');
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // SOLICITAR PRÉSTAMO
  // ============================================
  const handleSubmitPrestamo = async (e) => {
    e.preventDefault();
    
    if (!selectedLibro) {
      setError('Debes seleccionar un libro');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const id_usuario = getUsuarioId();
      
      console.log('📦 Enviando préstamo:', {
        id_usuario,
        id_libro: selectedLibro,
        fecha_devolucion: fechaDevolucion || 'Por defecto (7 días)'
      });
      
      const data = {
        id_usuario: parseInt(id_usuario),
        id_libro: parseInt(selectedLibro),
        fecha_devolucion: fechaDevolucion || undefined
      };
      
      await prestamosService.create(data);
      setSuccess('✅ Préstamo solicitado correctamente.');
      
      setSelectedLibro('');
      setFechaDevolucion('');
      
      // Recargar datos
      await cargarDatos();
      
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      console.error('❌ Error:', err);
      const mensaje = err.response?.data?.mensaje || 'Error al crear el préstamo';
      setError(mensaje);
      setTimeout(() => setError(null), 5000);
    } finally {
      setSubmitting(false);
    }
  };

  // ============================================
  // DEVOLVER PRÉSTAMO
  // ============================================
  const handleDevolver = async (id) => {
    if (!window.confirm('¿Confirmas la devolución de este libro?')) return;
    
    try {
      console.log('🔄 Devolviendo préstamo ID:', id);
      await prestamosService.devolver(id);
      setSuccess('✅ Libro devuelto correctamente');
      await cargarDatos();
      setTimeout(() => setSuccess(null), 5000);
    } catch (err) {
      console.error('❌ Error al devolver:', err);
      setError('Error al registrar la devolución');
      setTimeout(() => setError(null), 5000);
    }
  };

  // ============================================
  // FORMATEAR FECHAS
  // ============================================
  const formatearFecha = (fecha) => {
    if (!fecha) return '—';
    const d = new Date(fecha);
    return d.toLocaleDateString('es-MX', { 
      day: '2-digit', 
      month: '2-digit', 
      year: 'numeric' 
    });
  };

  const diasRestantes = (fecha) => {
    if (!fecha) return '';
    const hoy = new Date();
    const dev = new Date(fecha);
    const diff = Math.ceil((dev - hoy) / (1000 * 60 * 60 * 24));
    if (diff < 0) return ` (${Math.abs(diff)} días retraso)`;
    if (diff === 0) return ' (Hoy)';
    return ` (${diff} días)`;
  };

  if (loading) return <LoadingSpinner message="Cargando préstamos..." />;

  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        <i className="bi bi-arrow-left-right me-2 text-primary"></i>
        Gestión de Préstamos
      </h2>

      {error && <Alert message={error} type="danger" onClose={() => setError(null)} />}
      {success && <Alert message={success} type="success" onClose={() => setSuccess(null)} />}

      {/* ============================================
      FILA PRINCIPAL: FORMULARIO + PRÉSTAMOS ACTIVOS
      ============================================ */}
      <div className="row mb-4">
        {/* COLUMNA IZQUIERDA: Solicitar Préstamo */}
        <div className="col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-plus-circle me-2 text-success"></i>
                Solicitar Préstamo
              </h5>

              <form onSubmit={handleSubmitPrestamo}>
                <div className="mb-3">
                  <label htmlFor="libro" className="form-label fw-bold">
                    Seleccionar Libro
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
                      <i className="bi bi-exclamation-triangle me-1"></i>
                      No hay libros disponibles para préstamo
                    </div>
                  )}
                </div>

                <div className="mb-3">
                  <label htmlFor="fechaDevolucion" className="form-label fw-bold">
                    Fecha Devolución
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
                    <i className="bi bi-info-circle me-1"></i>
                    Déjalo en blanco para 7 días
                  </small>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-success w-100"
                  disabled={submitting || libros.length === 0}
                >
                  {submitting ? (
                    <>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Procesando...
                    </>
                  ) : (
                    <>
                      <i className="bi bi-check-circle me-2"></i>
                      Solicitar Préstamo
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: Préstamos Activos */}
        <div className="col-lg-7">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="card-title mb-0">
                  <i className="bi bi-clock-history me-2 text-warning"></i>
                  Mis Préstamos Activos
                </h5>
                <span className="badge bg-warning text-dark fs-6">
                  {prestamosActivos.length}
                </span>
              </div>
              <hr />
              
              {prestamosActivos.length === 0 ? (
                <p className="text-muted text-center py-3 mb-0">
                  <i className="bi bi-inbox me-2"></i>
                  No tienes préstamos activos
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Libro</th>
                        <th>ISBN</th>
                        <th>Fecha Préstamo</th>
                        <th>Fecha Devolución</th>
                        <th>Estado</th>
                        <th>Acción</th>
                      </tr>
                    </thead>
                    <tbody>
                      {prestamosActivos.map((prestamo) => (
                        <tr key={prestamo.id_prestamo}>
                          <td>#{prestamo.id_prestamo}</td>
                          <td>
                            <strong>{prestamo.libro_titulo}</strong>
                          </td>
                          <td>{prestamo.isbn}</td>
                          <td>{formatearFecha(prestamo.fecha_prestamo)}</td>
                          <td>
                            {formatearFecha(prestamo.fecha_devolucion_esperada)}
                            {diasRestantes(prestamo.fecha_devolucion_esperada)}
                          </td>
                          <td>
                            <span className="badge bg-warning text-dark">
                              <i className="bi bi-clock me-1"></i>
                              Prestado
                            </span>
                          </td>
                          <td>
                            <button 
                              className="btn btn-sm btn-outline-success"
                              onClick={() => handleDevolver(prestamo.id_prestamo)}
                            >
                              <i className="bi bi-arrow-return-left me-1"></i>
                              Devolver
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ============================================
      HISTORIAL DE PRÉSTAMOS
      ============================================ */}
      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <h5 className="card-title">
                  <i className="bi bi-archive me-2 text-secondary"></i>
                  Mi Historial de Préstamos
                </h5>
                <span className="badge bg-secondary">
                  {historialPrestamos.length}
                </span>
              </div>
              <hr />
              
              {historialPrestamos.length === 0 ? (
                <p className="text-muted text-center py-3 mb-0">
                  <i className="bi bi-inbox me-2"></i>
                  No hay préstamos en el historial
                </p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover mb-0">
                    <thead className="table-light">
                      <tr>
                        <th>ID</th>
                        <th>Libro</th>
                        <th>ISBN</th>
                        <th>Préstamo</th>
                        <th>Dev. Esperada</th>
                        <th>Dev. Real</th>
                        <th>Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historialPrestamos.map((prestamo) => (
                        <tr key={prestamo.id_prestamo}>
                          <td>#{prestamo.id_prestamo}</td>
                          <td>
                            <strong>{prestamo.libro_titulo}</strong>
                          </td>
                          <td>{prestamo.isbn}</td>
                          <td>{formatearFecha(prestamo.fecha_prestamo)}</td>
                          <td>{formatearFecha(prestamo.fecha_devolucion_esperada)}</td>
                          <td>{formatearFecha(prestamo.fecha_devolucion_real)}</td>
                          <td>
                            <span className="badge bg-success">
                              <i className="bi bi-check-circle me-1"></i>
                              Devuelto
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrestamosPage;
