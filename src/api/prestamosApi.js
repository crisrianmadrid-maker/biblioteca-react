import { prestamosApi } from './axiosConfig';

export const prestamosService = {
  // Obtener todos los préstamos
  getAll: () => prestamosApi.get('/api/prestamos'),
  
  // Obtener mis préstamos
  getMisPrestamos: () => prestamosApi.get('/api/prestamos/mis-prestamos'),
  
  // Obtener préstamos activos
  getActivos: () => prestamosApi.get('/api/prestamos/activos'),
  
  // Crear préstamo
  create: (data) => prestamosApi.post('/api/prestamos', data),
  
  // Devolver libro
  devolver: (id) => prestamosApi.put(`/api/prestamos/${id}/devolver`),
};
