import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputCPF from '../../components/ui/InputCPF'; // 📦 Importando nosso novo componente!

export default function BuscaColaborador() {
  const [cpf, setCpf] = useState('');
  const navigate = useNavigate();

  // 🧹 Olha que limpeza! Cadê aquela função gigante de Regex? Sumiu!
  // O componente InputCPF cuida de tudo sozinho agora.

  const handleSearch = (e) => {
    e.preventDefault();
    if (cpf.length === 14) {
      // AQUI: Enviamos o CPF escondido para a próxima tela
      navigate('/entrega/selecao', { state: { cpf } }); 
    } else {
      alert('Por favor, digite um CPF completo.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-8 animate-fade-in">
      
      <button 
        onClick={() => navigate('/')} 
        className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors mb-6 font-medium"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Voltar ao Menu Principal
      </button>

      <div className="bg-card border border-border rounded-2xl p-8 shadow-elegant">
        
        <div className="mb-8 text-center">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
              <circle cx="9" cy="7" r="4"></circle>
              <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-foreground">Identificar Colaborador</h2>
          <p className="text-muted-foreground mt-2 text-sm">
            Digite o CPF para iniciar o registro no SOC.
          </p>
        </div>

        <form onSubmit={handleSearch} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              CPF do Funcionário
            </label>
            
            {/* ✨ Usando o componente com apenas 1 linha! */}
            <InputCPF 
              value={cpf} 
              onChange={setCpf} 
              required 
            />
            
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-primary-foreground font-semibold py-3 px-4 rounded-xl hover:bg-primary/90 transition-colors shadow-soft"
          >
            Buscar Cadastro
          </button>
        </form>

      </div>
    </div>
  );
}