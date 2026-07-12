import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { librosService } from '../api/librosApi';
import { autoresService } from '../api/autoresApi';
import { prestamosService } from '../api/prestamosApi';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DashboardPage = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalLibros: 0,
    totalAutores: 0,
    prestamosActivos: 0,
    librosDisponibles: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarEstadisticas();
  }, []);

  const cargarEstadisticas = async () => {
    try {
      const [librosRes, autoresRes, prestamosRes] = await Promise.all([
        librosService.getAll(),
        autoresService.getAll(),
        prestamosService.getActivos()
      ]);

      const libros = librosRes.data.data || [];
      const disponibles = libros.filter(l => l.disponibles > 0);

      setStats({
        totalLibros: libros.length,
        totalAutores: autoresRes.data.data?.length || 0,
        prestamosActivos: prestamosRes.data.data?.length || 0,
        librosDisponibles: disponibles.length
      });
    } catch (error) {
      console.error('Error cargando estadísticas:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col-12">
          <h2 className="mb-4">
            <i className="bi bi-speedometer2 me-2"></i>
            Dashboard
          </h2>
          <p className="text-muted">
            Bienvenido, <strong>{user?.nombre}</strong>
          </p>
        </div>
      </div>

      <div className="row g-4">
        <div className="col-md-3">
          <div className="card bg-primary text-white shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-book me-2"></i>
                Total Libros
              </h5>
              <h2 className="display-4">{stats.totalLibros}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-success text-white shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-check-circle me-2"></i>
                Disponibles
              </h5>
              <h2 className="display-4">{stats.librosDisponibles}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-warning text-white shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-arrow-left-right me-2"></i>
                Préstamos Activos
              </h5>
              <h2 className="display-4">{stats.prestamosActivos}</h2>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card bg-info text-white shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-person me-2"></i>
                Autores
              </h5>
              <h2 className="display-4">{stats.totalAutores}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5 className="card-title">
                <i className="bi bi-info-circle me-2"></i>
                Acciones Rápidas
              </h5>
              <div className="d-flex gap-2 flex-wrap">
                <a href="/libros" className="btn btn-outline-primary">
                  <i className="bi bi-plus-circle me-1"></i> Agregar Libro
                </a>
                <a href="/autores" className="btn btn-outline-success">
                  <i className="bi bi-plus-circle me-1"></i> Agregar Autor
                </a>
                <a href="/prestamos" className="btn btn-outline-warning">
                  <i className="bi bi-plus-circle me-1"></i> Nuevo Préstamo
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
