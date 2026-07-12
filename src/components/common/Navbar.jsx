import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Navbar = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Si NO está autenticado, mostrar solo login/register
  if (!isAuthenticated) {
    return (
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/login">
            <i className="bi bi-book me-2"></i>
            Biblioteca Digital
          </Link>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/login">
                  <i className="bi bi-box-arrow-in-right me-1"></i>
                  Iniciar Sesión
                </Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/register">
                  <i className="bi bi-person-plus me-1"></i>
                  Registrarse
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }

  // Si ESTÁ autenticado, mostrar menú completo
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/dashboard">
          <i className="bi bi-book me-2"></i>
          Biblioteca Digital
        </Link>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/dashboard">
                <i className="bi bi-speedometer2 me-1"></i> Dashboard
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/autores">
                <i className="bi bi-person me-1"></i> Autores
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/libros">
                <i className="bi bi-book me-1"></i> Libros
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/prestamos">
                <i className="bi bi-arrow-left-right me-1"></i> Préstamos
              </Link>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-2">
            <span className="text-white">
              <i className="bi bi-person-circle me-1"></i>
              {user?.nombre || 'Usuario'}
            </span>
            <button 
              className="btn btn-outline-light btn-sm"
              onClick={handleLogout}
            >
              <i className="bi bi-box-arrow-right me-1"></i>
              Salir
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
