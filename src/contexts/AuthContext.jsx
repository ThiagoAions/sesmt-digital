import { createContext, useContext, useState, useEffect } from 'react';

// Criamos o contexto
const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Quando o sistema abre, ele verifica se o usuário já tinha logado antes (salvo no navegador)
  useEffect(() => {
    const storagedUser = localStorage.getItem('@SESMT:user');
    const storagedToken = localStorage.getItem('@SESMT:token');

    if (storagedUser && storagedToken) {
      setUser(JSON.parse(storagedUser));
    }
    setLoading(false);
  }, []);

  // Função que será chamada pela tela de Login
  const login = async (email, password) => {
    // ⚠️ Aqui no futuro chamaremos a api.js para falar com o n8n/Monday
    // Por enquanto, vamos fazer um Mock (simulação) para você testar a tela:
    
    if (email.includes('@') && password) {
      const mockUser = {
        name: 'Técnico SESMT',
        email: email,
        role: email.includes('rh') ? 'RH' : 'SESMT', // Brincadeira simples de permissão
      };
      
      setUser(mockUser);
      localStorage.setItem('@SESMT:user', JSON.stringify(mockUser));
      localStorage.setItem('@SESMT:token', 'token-falso-para-teste-mvp');
      
      return true; // Sucesso
    }
    return false; // Falha
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('@SESMT:user');
    localStorage.removeItem('@SESMT:token');
  };

  return (
    <AuthContext.Provider value={{ signed: !!user, user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook personalizado para facilitar o uso nas telas
export function useAuth() {
  return useContext(AuthContext);
}