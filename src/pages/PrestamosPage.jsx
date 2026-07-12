import React from 'react';
import NuevoPrestamo from '../components/prestamos/NuevoPrestamo';
import PrestamosList from '../components/prestamos/PrestamosList';

const PrestamosPage = () => {
  return (
    <div className="container mt-4">
      <h2 className="mb-4">
        <i className="bi bi-arrow-left-right me-2"></i>
        Gestión de Préstamos
      </h2>
      
      <div className="row">
        <div className="col-lg-4">
          <NuevoPrestamo />
        </div>
        <div className="col-lg-8">
          <PrestamosList soloMisPrestamos />
        </div>
      </div>
    </div>
  );
};

export default PrestamosPage;
