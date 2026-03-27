import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import SignatureCanvas from 'react-signature-canvas';
import imageCompression from 'browser-image-compression';
import InputCPF from '../../components/ui/InputCPF';
import Button from '../../components/ui/Button';
import LoadingOverlay from '../../components/ui/LoadingOverlay';
import { submitDevolucao } from '../../services/api';

export default function FormularioDevolucao() {
  const navigate = useNavigate();
  const sigCanvas = useRef(null);
  
  const [cpf, setCpf] = useState('');
  const [formularioAberto, setFormularioAberto] = useState(false);
  const [erroAssinatura, setErroAssinatura] = useState(false);
  const [fotos, setFotos] = useState([]);
  const [comprimindo, setComprimindo] = useState(false);
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    return () => { fotos.forEach(f => URL.revokeObjectURL(f.preview)); };
  }, [fotos]);

  const [itensDevolucao, setItensDevolucao] = useState([
    { id: 1, nome: 'Bota de Segurança', estado: 'pendente' }, 
    { id: 2, nome: 'Capa de Chuva', estado: 'pendente' },
    { id: 3, nome: 'Fardamento Completo', estado: 'pendente' },
  ]);

  const handleBuscar = (e) => {
    e.preventDefault();
    if (cpf.length === 14) setFormularioAberto(true);
    else alert('Digite o CPF completo.');
  };

  const toggleEstadoItem = (id, novoEstado) => {
    setItensDevolucao(itensDevolucao.map(item => 
      item.id === id ? { ...item, estado: novoEstado } : item
    ));
  };

  const handleAdicionarFotos = async (e) => {
    const arquivosSelecionados = Array.from(e.target.files);
    if (arquivosSelecionados.length === 0) return;
    
    setComprimindo(true);
    const options = { maxSizeMB: 0.5, maxWidthOrHeight: 1024, useWebWorker: true };
    const novasFotos = [];

    for (const file of arquivosSelecionados) {
      try {
        const compressedFile = await imageCompression(file, options);
        novasFotos.push({
          id: Math.random().toString(36).substring(7),
          arquivo: compressedFile,
          preview: URL.createObjectURL(compressedFile)
        });
      } catch (error) {
        console.error("Erro na compressão:", error);
      }
    }

    setFotos(prev => [...prev, ...novasFotos]);
    setComprimindo(false);
    e.target.value = null;
  };

  const handleRemoverFoto = (idParaRemover) => {
    setFotos(prev => {
      const fotoRemovida = prev.find(f => f.id === idParaRemover);
      if (fotoRemovida) URL.revokeObjectURL(fotoRemovida.preview);
      return prev.filter(foto => foto.id !== idParaRemover);
    });
  };

  // ✨ AQUI ESTÁ A FUNÇÃO ÚNICA E CORRETA:
  const handleRegistrarDevolucao = async () => {
    if (sigCanvas.current.isEmpty()) { 
        setErroAssinatura(true); 
        return; 
    }
    if (itensDevolucao.some(item => item.estado === 'pendente')) {
        alert('Por favor, informe o status de todos os itens.'); 
        return;
    }

    setIsSubmitting(true);

    try {
        const assinaturaBase64 = sigCanvas.current.getTrimmedCanvas().toDataURL('image/png');

        // CHAMADA REAL PARA A API! (Vai usar o FormData por causa das fotos)
        await submitDevolucao({ 
            cpf, 
            itensDevolucao, 
            fotos, 
            assinaturaBase64 
        });

        alert('Devolução registrada com sucesso!');
        navigate('/');
    } catch (error) {
        console.error(error);
        alert('Erro ao enviar os dados da devolução para o servidor.');
    } finally {
        setIsSubmitting(false);
    }
  };

  const temDesconto = itensDevolucao.some(item => item.estado === 'desgastado' || item.estado === 'nao_devolvido');
  const itensComDesconto = itensDevolucao.filter(item => item.estado === 'desgastado' || item.estado === 'nao_devolvido').map(i => i.nome).join(', ');

  return (
    <div className="max-w-3xl mx-auto mt-8 animate-fade-in pb-12">
      <Button variant="ghost" size="sm" onClick={() => navigate('/')} className="mb-6">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
        Voltar ao Menu Principal
      </Button>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-elegant">
        
        <div className="mb-8 text-center border-b border-border pb-6">
          <h2 className="text-2xl font-bold text-foreground">Formulário de Devolução</h2>
          <p className="text-muted-foreground mt-2 text-sm">Preencha os dados abaixo e informe o estado exato dos itens pendentes.</p>
        </div>

        <form onSubmit={handleBuscar} className="mb-8 flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-foreground mb-2">CPF do Colaborador *</label>
            <InputCPF value={cpf} onChange={setCpf} disabled={formularioAberto} required />
          </div>
          {!formularioAberto && (
            <Button type="submit" variant="secondary" className="h-[52px]">
              Buscar
            </Button>
          )}
        </form>

        {formularioAberto && (
          <div className="space-y-8 animate-slide-up">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div><label className="block text-sm font-medium text-foreground mb-2">Nome Completo</label><input type="text" disabled value="João Silva Mendes" className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50" /></div>
              <div><label className="block text-sm font-medium text-foreground mb-2">Unidade</label><input type="text" disabled value="Obras - Base Manaus" className="w-full px-4 py-3 rounded-xl border border-input bg-muted/50" /></div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-foreground mb-4 border-b border-border pb-2">Itens Pendentes</h3>
              <div className="space-y-3">
                {itensDevolucao.map((item) => (
                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 border border-border rounded-xl bg-background gap-4">
                    <span className="font-medium text-foreground">{item.nome}</span>
                    <div className="flex flex-wrap gap-2 bg-muted p-1.5 rounded-lg w-full sm:w-auto">
                      <button onClick={() => toggleEstadoItem(item.id, 'bom')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${item.estado === 'bom' ? 'bg-green-600 text-white shadow-md scale-105' : 'text-muted-foreground hover:bg-background'}`}>Devolvido (OK)</button>
                      <button onClick={() => toggleEstadoItem(item.id, 'desgastado')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${item.estado === 'desgastado' ? 'bg-yellow-500 text-black shadow-md scale-105' : 'text-muted-foreground hover:bg-background'}`}>Danificado</button>
                      <button onClick={() => toggleEstadoItem(item.id, 'nao_devolvido')} className={`flex-1 sm:flex-none px-3 py-1.5 rounded-md text-xs sm:text-sm font-bold transition-all ${item.estado === 'nao_devolvido' ? 'bg-red-600 text-white shadow-md scale-105' : 'text-muted-foreground hover:bg-background'}`}>Não Devolv.</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className={`border-2 border-dashed rounded-2xl p-6 transition-colors ${temDesconto ? 'border-destructive/50 bg-destructive/5' : 'border-border bg-muted/10'}`}>
              <div className="text-center mb-4">
                <h4 className={`font-medium ${temDesconto ? 'text-destructive' : 'text-foreground'}`}>{temDesconto ? 'Obrigatório: Anexar Evidências' : 'Anexar Arquivos ou Fotos'}</h4>
                <label className="inline-flex mt-4 cursor-pointer items-center justify-center rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-soft hover:bg-primary/90 transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                  {comprimindo ? 'Processando...' : 'Escolher Imagens'}
                  <input type="file" multiple accept="image/*" onChange={handleAdicionarFotos} className="hidden" disabled={comprimindo} />
                </label>
              </div>
              {fotos.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 border-t border-border pt-6">
                  {fotos.map((foto) => (
                    <div key={foto.id} className="relative group rounded-xl overflow-hidden border border-border bg-white aspect-square shadow-sm">
                      <img src={foto.preview} alt="Anexo" className="w-full h-full object-cover" />
                      <button onClick={() => handleRemoverFoto(foto.id)} className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full shadow-md hover:bg-red-700 transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg></button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="pt-2">
              <label className="block text-sm font-medium text-foreground mb-2">Assinatura do Colaborador *</label>
              <div className={`border-2 rounded-xl overflow-hidden bg-white ${erroAssinatura ? 'border-destructive ring-2 ring-destructive/20' : 'border-dashed border-border'}`}>
                <SignatureCanvas ref={sigCanvas} penColor="black" canvasProps={{ className: 'w-full h-48 sm:h-64 cursor-crosshair' }} />
              </div>
              <div className="flex justify-end mt-2">
                <Button variant="ghost" size="sm" onClick={() => { sigCanvas.current.clear(); setErroAssinatura(false); }}>Limpar assinatura</Button>
              </div>
            </div>

            <Button onClick={handleRegistrarDevolucao} variant="secondary" className="w-full text-lg mt-8">
              Registrar Devolução
            </Button>
          </div>
        )}
      </div>

      <LoadingOverlay isVisible={isSubmitting} mensagem="Enviando dados e fotos..." />
    </div>
  );
}