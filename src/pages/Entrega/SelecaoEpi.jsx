import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Button from '../../components/ui/Button';
import CardEpi from '../../components/ui/CardEpi';
import { buscarCatalogoEpis } from '../../services/api'; // 📦 Importamos a API

export default function SelecaoEpi() {
  const navigate = useNavigate();
  const location = useLocation();
  const cpf = location.state?.cpf || '';
  
  // 1. O ARRAY CHUMBADO SUMIU! Agora começamos com um array vazio.
  const [listaEpisDisponiveis, setListaEpisDisponiveis] = useState([]);
  const [carregandoCatalogo, setCarregandoCatalogo] = useState(true);
  const [episSelecionados, setEpisSelecionados] = useState([]);

  // 2. BUSCA AUTOMÁTICA: Assim que a tela abre, ele vai buscar o estoque no n8n/Monday
  useEffect(() => {
    const carregarEstoque = async () => {
      try {
        const dados = await buscarCatalogoEpis();
        setListaEpisDisponiveis(dados);
      } catch (error) {
        alert("Erro ao carregar o catálogo de EPIs do servidor.");
      } finally {
        setCarregandoCatalogo(false);
      }
    };
    carregarEstoque();
  }, []);

  // 3. ATUALIZAÇÃO: Agora nós guardamos o "nome" do EPI junto, para a próxima tela não precisar adivinhar!
  const toggleEpi = (epiClicado) => {
    setEpisSelecionados((prev) => {
      const existe = prev.find(item => item.id === epiClicado.id);
      if (existe) return prev.filter(item => item.id !== epiClicado.id);
      
      // Guardamos o id, o motivo nulo, E o nome do item!
      return [...prev, { id: epiClicado.id, nome: epiClicado.nome, motivo: null }];
    });
  };

  const setMotivo = (id, motivo) => {
    setEpisSelecionados((prev) =>
      prev.map(item => item.id === id ? { ...item, motivo } : item)
    );
  };

  const todosValidados = episSelecionados.length > 0 && episSelecionados.every(item => item.motivo !== null);

  const handleAvancar = () => {
    if (!todosValidados) { alert('Selecione o motivo para todos os itens marcados.'); return; }
    navigate('/entrega/assinatura', { state: { episSelecionados, cpf } });
  };

  return (
    <div className="max-w-3xl mx-auto mt-8 animate-fade-in">
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6">
        ← Voltar para Busca
      </Button>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-elegant">
        <div className="mb-6 pb-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">Seleção de Materiais</h2>
          <p className="text-muted-foreground mt-1">
            Selecione os itens e justifique o motivo da entrega.
          </p>
        </div>

        {/* MENSAGEM DE CARREGAMENTO */}
        {carregandoCatalogo ? (
          <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
            <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin mb-4"></div>
            <p className="font-medium animate-pulse">Sincronizando estoque com o Monday.com...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 mb-8">
            {listaEpisDisponiveis.map((epi) => {
              const selecao = episSelecionados.find(item => item.id === epi.id);
              return (
                <CardEpi
                  key={epi.id}
                  epi={epi}
                  isSelected={!!selecao}
                  motivo={selecao?.motivo}
                  onToggle={() => toggleEpi(epi)} // Agora mandamos o EPI inteiro para a função!
                  onSetMotivo={setMotivo}
                />
              );
            })}
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-border">
          <div className="text-sm">
            <span className="font-medium text-foreground">Itens selecionados: </span>
            <span className="text-primary font-bold text-lg">{episSelecionados.length}</span>
          </div>
          <Button onClick={handleAvancar} disabled={!todosValidados || carregandoCatalogo} className={`${!todosValidados ? 'cursor-not-allowed' : ''}`}>
            Avançar para Assinatura
          </Button>
        </div>
      </div>
    </div>
  );
}