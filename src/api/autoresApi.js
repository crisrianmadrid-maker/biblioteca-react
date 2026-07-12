import { autoresApi } from './axiosConfig';

export const autoresService = {
  // Obtener todos los autores
  getAll: () => autoresApi.get('/autores'),
  
  // Obtener autor por ID
  getById: (id) => autoresApi.get(`/autores/${id}`),
  
  // Crear autor
  create: (data) => autoresApi.post('/autores', data),
  
  // Actualizar autor
  update: (id, data) => autoresApi.put(`/autores/${id}`, data),
  
  // Eliminar autor
  delete: (id) => autoresApi.delete(`/autores/${id}`),
  
  // Buscar autores
  search: (termino) => autoresApi.get(`/autores/buscar?q=${termino}`),
};
