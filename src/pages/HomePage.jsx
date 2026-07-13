import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const HomePage = () => {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        <div className="col-lg-6">
          <h1 className="display-4 fw-bold">
            <i className="bi bi-book text-primary me-2"></i>
            Biblioteca Digital
          </h1>
          <p className="lead mt-3">
            Sistema de gestión de préstamos de libros.
            Administra autores, libros y préstamos de manera fácil y eficiente.
          </p>
          
          {isAuthenticated ? (
            <div className="mt-4">
              <p className="fs-5">
                <i className="bi bi-person-circle me-2 text-primary"></i>
                Bienvenido, <strong>{user?.nombre}</strong>
              </p>
              <Link to="/autores" className="btn btn-primary btn-lg me-2">
                <i className="bi bi-person me-2"></i>
                Ver Autores
              </Link>
              <Link to="/libros" className="btn btn-success btn-lg me-2">
                <i className="bi bi-book me-2"></i>
                Ver Libros
              </Link>
              <Link to="/prestamos" className="btn btn-warning btn-lg">
                <i className="bi bi-arrow-left-right me-2"></i>
                Ver Préstamos
              </Link>
            </div>
          ) : (
            <div className="mt-4">
              <Link to="/login" className="btn btn-primary btn-lg me-2">
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Iniciar Sesión
              </Link>
              <Link to="/register" className="btn btn-outline-primary btn-lg">
                <i className="bi bi-person-plus me-2"></i>
                Registrarse
              </Link>
            </div>
          )}
        </div>
        
        <div className="col-lg-6 text-center">
          <div className="bg-light rounded-4 p-4 shadow-sm">
            <i className="bi bi-collection text-primary" style={{ fontSize: '8rem' }}></i>
            <div className="row mt-4">
              <div className="col-4">
                <div className="border rounded-3 p-2">
                  <i className="bi bi-person text-primary" style={{ fontSize: '2rem' }}></i>
                  <p className="mb-0 small">Autores</p>
                </div>
              </div>
              <div className="col-4">
                <div className="border rounded-3 p-2">
                  <i className="bi bi-book text-success" style={{ fontSize: '2rem' }}></i>
                  <p className="mb-0 small">Libros</p>
                </div>
              </div>
              <div className="col-4">
                <div className="border rounded-3 p-2">
                  <i className="bi bi-arrow-left-right text-warning" style={{ fontSize: '2rem' }}></i>
                  <p className="mb-0 small">Préstamos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
