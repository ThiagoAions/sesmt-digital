import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

export default function ProtectedRoute() {
  const { signed, loading } = useAuth();

  // Enquanto verifica o localStorage, mostra uma tela vazia para não piscar
  if (loading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">Carregando sistema...</div>;
  }

  // Se não estiver logado, manda pro /login
  if (!signed) {
    return <Navigate to="/login" replace />;
  }

  // Se estiver logado, deixa a rota normal seguir (O Outlet carrega as telas)
  return <Outlet />;
}