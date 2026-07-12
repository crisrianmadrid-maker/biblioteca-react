import { authApi } from './axiosConfig';

export const authService = {
  // Login
  login: (email, password) => authApi.post('/auth/login', { email, password }),
  
  // Register
  register: (userData) => authApi.post('/auth/register', userData),
  
  // Obtener perfil
  getPerfil: () => authApi.get('/auth/perfil'),
};
