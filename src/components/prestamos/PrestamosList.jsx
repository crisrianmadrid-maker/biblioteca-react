import React, { useState, useEffect } from 'react';
import { prestamosService } from '../../api/prestamosApi';
import PrestamoItem from './PrestamoItem';
import Alert from '../common/Alert';
import LoadingSpinner from '../common/LoadingSpinner';

const PrestamosList = ({ soloMisPrestamos = false }) => {
  const [prestamos, setPrestamos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarPrestamos = async () => {
    setLoading(true);
    try {
      const response = soloMisPrestamos 
        ? await prestamosService.getMisPrestamos()
        : await prestamosService.getAll();
      setPrestamos(response.data.data || []);
      setError(null);
    } catch (err) {
      setError('Error al cargar los préstamos');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarPrestamos();
  }, [soloMisPrestamos]);

  const handleDevolver = async (id) => {
    if (!window.confirm('¿Confirmas la devolución de este libro?')) return;
    
    try {
      await prestamosService.devolver(id);
      await cargarPrestamos();
    } catch (err) {
      setError('Error al registrar la devolución');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>
          {soloMisPrestamos ? '📋 Mis Préstamos' : '📋 Todos los Préstamos'}
        </h4>
        <span className="badge bg-primary">
          Total: {prestamos.length}
        </span>
      </div>

      {error && <Alert message={error} type="danger" onClose={() => setError(null)} />}

      {prestamos.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">
            {soloMisPrestamos 
              ? 'No tienes préstamos activos' 
              : 'No hay préstamos registrados'}
          </p>
        </div>
      ) : (
        <div className="table-responsive">
          <table className="table table-hover shadow-sm">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                <th>Libro</th>
                <th>Usuario</th>
                <th>Fecha Préstamo</th>
                <th>Fecha Devolución</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {prestamos.map((prestamo) => (
                <PrestamoItem 
                  key={prestamo.id_prestamo}
                  prestamo={prestamo}
                  onDevolver={handleDevolver}
                />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default PrestamosList;

