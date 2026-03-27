import { useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import SignatureCanvas from 'react-signature-canvas';
import Button from '../../components/ui/Button';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import { submitEntrega } from '../../services/api';

export default function AssinaturaEntrega() {
  const navigate = useNavigate();
  const location = useLocation();
  
  const episSelecionados = location.state?.episSelecionados || [];
  const cpf = location.state?.cpf || '';
  
  const sigCanvas = useRef(null);
  const [erroAssinatura, setErroAssinatura] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const limparAssinatura = () => {
    sigCanvas.current.clear();
    setErroAssinatura(false);
  };

  const handleConcluir = async () => {
    if (sigCanvas.current.isEmpty()) { setErroAssinatura(true); return; }
    setIsSubmitting(true);

    try {
      const imagemAssinatura = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');
      
      await submitEntrega({
        cpf: cpf,
        episSelecionados: episSelecionados,
        assinatura: imagemAssinatura
      });

      alert('Entrega registrada com sucesso no sistema!');
      navigate('/');
    } catch (error) {
      console.error(error);
      alert('Erro ao comunicar com o servidor (n8n). Verifique sua conexão.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const dataAtual = new Date().toLocaleDateString('pt-BR');
  const temDesconto = episSelecionados.some(item => item.motivo === 'perda_dano');

  // 🧹 OLHA A LIMPEZA: Usamos diretamente o item.nome que veio da tela anterior!
  const itensComDesconto = episSelecionados
    .filter(item => item.motivo === 'perda_dano')
    .map(item => item.nome)
    .join(', ');

  const nomesItensRecebidos = episSelecionados
    .map(item => item.nome)
    .join(', ');

  return (
    <div className="max-w-3xl mx-auto mt-8 animate-fade-in pb-12">
      
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} className="mb-6">
        ← Voltar para Seleção de Itens
      </Button>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-elegant">
        
        <div className="mb-6 pb-4 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><path d="M16 13H8"></path><path d="M16 17H8"></path><polyline points="10 9 9 9 8 9"></polyline></svg>
            Termo de Responsabilidade
          </h2>
        </div>

        <div className="bg-muted/30 p-5 rounded-xl border border-border text-sm text-foreground leading-relaxed mb-6 text-justify">
          <p className="mb-3">
            Declaro ter recebido da empresa <strong>Contato Serviços de Conservação e Manutenção LTDA</strong>, para meu uso pessoal e exclusivo no trabalho, os seguintes Equipamentos de Proteção Individual (EPIs):
          </p>
          
          <p className="mb-4 font-semibold text-primary">
            {nomesItensRecebidos || "Nenhum item listado."}
          </p>

          <p className="mb-3">
            Comprometo-me a usá-los apenas para a finalidade a que se destinam, responsabilizando-me por sua guarda e conservação, e a devolvê-los quando do meu desligamento ou substituição.
          </p>

          <p className="font-semibold text-foreground/80">
            Estou ciente de que o extravio, dano por uso inadequado ou a não devolução dos itens implicará no desconto do valor correspondente em folha de pagamento, conforme previsto no Art. 462, § 1º da CLT.
          </p>
          
          <p className="mt-4 text-right text-muted-foreground font-medium italic">
            Manaus - AM, {dataAtual}
          </p>
        </div>

        {temDesconto && (
          <div className="mb-8 p-5 rounded-xl bg-destructive/10 border border-destructive/30 text-sm animate-slide-up">
            <strong className="text-destructive block mb-2 text-base">Atenção: Justificativa de Troca gera Desconto</strong>
            <p className="text-foreground">
              A entrega atual está sendo realizada para substituir os seguintes itens: <strong>{itensComDesconto}</strong>.
            </p>
            <p className="text-foreground mt-2">
              Como o motivo registrado para a substituição foi <strong>Perda ou Dano por Mau Uso</strong>, autorizo o desconto correspondente ao valor do(s) item(ns) substituído(s) em minha folha de pagamento ou rescisão.
            </p>
          </div>
        )}

        <div className="mb-6">
          <label className="block text-sm font-medium text-foreground mb-2">
            Assinatura do Colaborador:
          </label>
          
          <div className={`border-2 rounded-xl overflow-hidden bg-white ${erroAssinatura ? 'border-destructive ring-2 ring-destructive/20' : 'border-dashed border-border'}`}>
            <SignatureCanvas 
              ref={sigCanvas}
              penColor="black"
              canvasProps={{
                className: 'w-full h-48 sm:h-64 cursor-crosshair'
              }}
            />
          </div>
          
          {erroAssinatura && (
            <p className="text-destructive text-sm mt-2 font-medium">
              Por favor, assine o termo antes de concluir.
            </p>
          )}

          <div className="flex justify-end mt-2">
            <Button variant="ghost" size="sm" onClick={limparAssinatura} className="text-sm">
              Limpar quadro e assinar novamente
            </Button>
          </div>
        </div>

        <Button onClick={handleConcluir} className="w-full text-lg mt-8">
          Registrar Entrega
        </Button>

      </div>
      
      <LoadingOverlay isVisible={isSubmitting} mensagem="Registrando entrega..." />
    </div>
  );
}