import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InputCPF from '../../components/ui/InputCPF';
import Button from '../../components/ui/Button';

export default function ConsultaDesligamento() {
  const navigate = useNavigate();
  const [cpf, setCpf] = useState('');
  
  const [statusBusca, setStatusBusca] = useState('idle');
  const [dadosColaborador, setDadosColaborador] = useState(null);

  // A regex saiu, agora só lidamos com a regra de negócio do RH:
  // Se o CPF mudar, nós "apagamos" o semáforo anterior.
  const handleMudancaCpf = (valorFormatado) => {
    setCpf(valorFormatado);
    if (statusBusca !== 'idle') {
      setStatusBusca('idle');
      setDadosColaborador(null);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (cpf.length < 14) {
      alert('Por favor, digite um CPF completo.');
      return;
    }

    setStatusBusca('loading');
    
    setTimeout(() => {
      if (cpf.endsWith('00')) {
        setStatusBusca('bloqueado');
        setDadosColaborador({
          nome: 'Carlos Eduardo Souza',
          matricula: '98765',
          setor: 'Manutenção',
          pendencias: ['Bota de Segurança em Couro', 'Capacete de Segurança']
        });
      } else {
        setStatusBusca('liberado');
        setDadosColaborador({
          nome: 'Ana Cláudia Martins',
          matricula: '12345',
          setor: 'Administrativo',
          pendencias: []
        });
      }
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto mt-8 animate-fade-in pb-12">
      
      <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-1"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Voltar ao Menu Principal
      </Button>

      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground">Painel de Homologação</h2>
        <p className="text-muted-foreground mt-2">
          Verifique o status de devolução de EPIs antes de seguir com o desligamento.
        </p>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-elegant mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="flex-1 w-full">
            <label className="block text-sm font-medium text-foreground mb-2">CPF do Colaborador *</label>
            {/* O InputCPF limpo com a nossa função que apaga o semáforo */}
            <InputCPF
              value={cpf}
              onChange={handleMudancaCpf}
              className="text-lg"
              required
            />
          </div>
          <Button
            type="submit"
            disabled={statusBusca === 'loading'}
            className="w-full md:w-auto h-[52px]"
          >
            {statusBusca === 'loading' ? (
              <span className="animate-pulse">Buscando...</span>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                Consultar Status
              </>
            )}
          </Button>
        </form>
      </div>

      {statusBusca === 'liberado' && dadosColaborador && (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 shadow-lg animate-slide-up">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-md shrink-0">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-green-800 mb-1">Liberado para Homologação</h3>
              <p className="text-green-700 font-medium">O colaborador não possui pendências de EPIs com o SESMT.</p>
              
              <div className="mt-4 bg-white/60 p-4 rounded-xl border border-green-100 grid grid-cols-2 gap-4 text-sm">
                <div><span className="block text-green-600/70 text-xs uppercase tracking-wider font-bold mb-1">Nome</span><strong className="text-green-900">{dadosColaborador.nome}</strong></div>
                <div><span className="block text-green-600/70 text-xs uppercase tracking-wider font-bold mb-1">Matrícula / Setor</span><strong className="text-green-900">{dadosColaborador.matricula} - {dadosColaborador.setor}</strong></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {statusBusca === 'bloqueado' && dadosColaborador && (
        <div className="bg-red-50 border border-red-200 rounded-2xl p-8 shadow-lg animate-slide-up">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-20 h-20 bg-red-600 rounded-full flex items-center justify-center shadow-md shrink-0 mx-auto md:mx-0 mt-2">
              <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-red-800 mb-1">Homologação Bloqueada</h3>
              <p className="text-red-700 font-medium">Há materiais de propriedade da empresa pendentes de devolução.</p>
              
              <div className="mt-4 bg-white/60 p-4 rounded-xl border border-red-100 text-sm mb-4">
                <span className="block text-red-600/70 text-xs uppercase tracking-wider font-bold mb-1">Colaborador</span>
                <strong className="text-red-900 text-base">{dadosColaborador.nome}</strong> ({dadosColaborador.setor})
              </div>

              <div>
                <span className="block text-red-600/70 text-xs uppercase tracking-wider font-bold mb-2">Itens Pendentes:</span>
                <ul className="space-y-2">
                  {dadosColaborador.pendencias.map((item, index) => (
                    <li key={index} className="flex items-center gap-2 text-red-900 bg-red-100/50 px-3 py-2 rounded-lg font-medium border border-red-200">
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-red-600"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}