import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ui/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Login from './pages/Login'; // 📦 Nova tela

import BuscaColaboradorEntrega from './pages/Entrega/BuscaColaborador';
import SelecaoEpi from './pages/Entrega/SelecaoEpi';
import AssinaturaEntrega from './pages/Entrega/AssinaturaEntrega';
import FormularioDevolucao from './pages/Devolucao/FormularioDevolucao';
import ConsultaDesligamento from './pages/PainelRH/ConsultaDesligamento';

export default function App() {
  return (
    // O AuthProvider envolve o sistema todo
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          
          {/* Rota Pública (Livre) */}
          <Route path="/login" element={<Login />} />
          
          {/* Rotas Privadas (Trancadas pelo ProtectedRoute) */}
          <Route element={<ProtectedRoute />}>
            {/* O MainLayout entra aqui para o Header só aparecer se estiver logado */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              
              <Route path="/entrega" element={<BuscaColaboradorEntrega />} />
              <Route path="/entrega/selecao" element={<SelecaoEpi />} />
              <Route path="/entrega/assinatura" element={<AssinaturaEntrega />} />

              <Route path="/devolucao" element={<FormularioDevolucao />} />
              
              <Route path="/rh/consulta" element={<ConsultaDesligamento />} />
            </Route>
          </Route>

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}