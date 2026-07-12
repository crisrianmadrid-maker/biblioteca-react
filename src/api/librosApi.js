import { librosApi } from './axiosConfig';

export const librosService = {
  // Obtener todos los libros
  getAll: () => librosApi.get('/api/libros'),
  
  // Obtener libros disponibles
  getDisponibles: () => librosApi.get('/api/libros/disponibles'),
  
  // Obtener libro por ID
  getById: (id) => librosApi.get(`/api/libros/${id}`),
  
  // Crear libro
  create: (data) => librosApi.post('/api/libros', data),
  
  // Actualizar libro
  update: (id, data) => librosApi.put(`/api/libros/${id}`, data),
  
  // Eliminar libro
  delete: (id) => librosApi.delete(`/api/libros/${id}`),
};
