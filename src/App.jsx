import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Componentes de Layout
import Navbar from './components/common/Navbar';

// Componentes de Autenticación
import Login from './components/auth/Login';
import Register from './components/auth/Register';

// Componentes de Páginas
import DashboardPage from './pages/DashboardPage';
import AutoresList from './components/autores/AutoresList';
import LibrosList from './components/libros/LibrosList';
import PrestamosPage from './pages/PrestamosPage';

// Componentes Comunes
import LoadingSpinner from './components/common/LoadingSpinner';

// ============================================
// COMPONENTE PARA RUTAS PROTEGIDAS
// ============================================
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) {
    return <LoadingSpinner message="Verificando autenticación..." />;
  }
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// ============================================
// LAYOUT PRINCIPAL (con Navbar)
// ============================================
const AppLayout = ({ children }) => {
  return (
    <>
      <Navbar />
      <main className="min-vh-100" style={{ paddingBottom: '60px' }}>
        {children}
      </main>
    </>
  );
};

// ============================================
// COMPONENTE PRINCIPAL DE RUTAS
// ============================================
function AppRoutes() {
  return (
    <Routes>
      {/* RUTAS PÚBLICAS */}
      <Route path="/" element={
        <AppLayout>
          <DashboardPage />
        </AppLayout>
      } />
      
      <Route path="/login" element={
        <AppLayout>
          <Login />
        </AppLayout>
      } />
      
      <Route path="/register" element={
        <AppLayout>
          <Register />
        </AppLayout>
      } />
      
      {/* RUTAS PROTEGIDAS (requieren autenticación) */}
      <Route path="/dashboard" element={
        <ProtectedRoute>
          <AppLayout>
            <DashboardPage />
          </AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/autores" element={
        <ProtectedRoute>
          <AppLayout>
            <AutoresList />
          </AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/libros" element={
        <ProtectedRoute>
          <AppLayout>
            <LibrosList />
          </AppLayout>
        </ProtectedRoute>
      } />
      
      <Route path="/prestamos" element={
        <ProtectedRoute>
          <AppLayout>
            <PrestamosPage />
          </AppLayout>
        </ProtectedRoute>
      } />
      
      {/* RUTA 404 - Redireccionar a inicio */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

// ============================================
// COMPONENTE PRINCIPAL APP
// ============================================
function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  );
}

export default App;
