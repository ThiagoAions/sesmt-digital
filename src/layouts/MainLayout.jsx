import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

export default function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="gradient-hero py-4 px-4 sm:px-8 shadow-md text-white flex justify-between items-center">
        
        {/* LADO ESQUERDO: Identidade do Sistema */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm shadow-inner shrink-0">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
          </div>
          <h1 className="text-lg sm:text-xl font-bold leading-tight tracking-wide">
            SESMT Digital <span className="hidden md:inline font-normal opacity-80">| Gestão de EPIs</span>
          </h1>
        </div>
        
        {/* LADO DIREITO: Identidade do Usuário e Ações */}
        <div className="flex items-center gap-4">
          
          {user && (
            <div className="hidden sm:flex items-center gap-3 border-r border-white/20 pr-4">
              {/* Textos alinhados à direita */}
              <div className="flex flex-col text-right">
                <span className="text-sm font-bold text-white leading-none mb-1">{user.name}</span>
                <span className="text-xs text-white/80 font-medium leading-none">{user.role}</span>
              </div>
              
              {/* Foto de Perfil (Avatar) */}
              <img 
                /* Se não houver foto do Monday, gera uma imagem com as iniciais do usuário */
                src={user.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0D8ABC&color=fff&bold=true`} 
                alt={`Foto de ${user.name}`} 
                className="w-10 h-10 rounded-full border-2 border-white/30 object-cover shadow-sm bg-white/10"
              />
            </div>
          )}

          {/* Botão de Logout */}
          <button 
            onClick={handleLogout}
            title="Sair do Sistema"
            className="text-sm font-medium bg-white/10 hover:bg-destructive hover:text-white px-3 py-2 sm:px-4 sm:py-2 rounded-lg transition-colors flex items-center gap-2 border border-white/10 hover:border-destructive"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            <span className="hidden md:inline">Sair</span>
          </button>
        </div>

      </header>
      
      <main className="flex-1 w-full p-4 sm:p-6">
        <Outlet /> 
      </main>
    </div>
  );
}