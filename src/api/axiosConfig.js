	import axios from 'axios';

// Configuración base para cada API
export const authApi = axios.create({
  baseURL: import.meta.env.VITE_API_AUTH || 'http://localhost:3004',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const autoresApi = axios.create({
  baseURL: import.meta.env.VITE_API_AUTORES || 'http://localhost:3005',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const librosApi = axios.create({
  baseURL: import.meta.env.VITE_API_LIBROS || 'http://localhost:3006',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const prestamosApi = axios.create({
  baseURL: import.meta.env.VITE_API_PRESTAMOS || 'http://localhost:3007',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para añadir token a todas las peticiones
const addAuthInterceptor = (apiInstance) => {
  apiInstance.interceptors.request.use(
    (config) => {
      const token = localStorage.getItem('token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );
};

// Aplicar interceptor a todas las APIs
addAuthInterceptor(autoresApi);
addAuthInterceptor(librosApi);
addAuthInterceptor(prestamosApi);

// Interceptor para manejar errores de autenticación
const handleAuthError = (apiInstance) => {
  apiInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
      return Promise.reject(error);
    }
  );
};

handleAuthError(autoresApi);
handleAuthError(librosApi);
handleAuthError(prestamosApi);
