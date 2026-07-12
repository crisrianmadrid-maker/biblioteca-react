import React from 'react';

const PrestamoItem = ({ prestamo, onDevolver }) => {
  const fechaFormateada = (fecha) => {
    if (!fecha) return 'N/A';
    return new Date(fecha).toLocaleDateString('es-MX');
  };

  return (
    <tr>
      <td>#{prestamo.id_prestamo}</td>
      <td>
        <strong>{prestamo.libro_titulo}</strong>
        <br />
        <small className="text-muted">{prestamo.isbn}</small>
      </td>
      <td>{prestamo.usuario_nombre || 'Usuario'}</td>
      <td>{fechaFormateada(prestamo.fecha_prestamo)}</td>
      <td>
        {prestamo.fecha_devolucion_real 
          ? fechaFormateada(prestamo.fecha_devolucion_real)
          : fechaFormateada(prestamo.fecha_devolucion_esperada)
        }
      </td>
      <td>
        <span className={`badge bg-${prestamo.estado === 'prestado' ? 'warning' : 'success'}`}>
          {prestamo.estado === 'prestado' ? 'Prestado' : 'Devuelto'}
        </span>
      </td>
      <td>
        {prestamo.estado === 'prestado' && (
          <button 
            className="btn btn-sm btn-success"
            onClick={() => onDevolver(prestamo.id_prestamo)}
          >
            <i className="bi bi-arrow-return-left"></i> Devolver
          </button>
        )}
      </td>
    </tr>
  );
};

export default PrestamoItem;
