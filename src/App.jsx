import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Componentes
import Navbar from './components/common/Navbar';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import AutoresList from './components/autores/AutoresList';
import LibrosList from './components/libros/LibrosList';
import PrestamosPage from './pages/PrestamosPage';
import DashboardPage from './pages/DashboardPage';
import LoadingSpinner from './components/common/LoadingSpinner';

// Componente protegido
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
};

// Layout principal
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

function AppRoutes() {
  return (
    <Routes>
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
      
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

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
