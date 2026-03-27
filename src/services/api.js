// Puxa a URL segura que guardamos no .env.local
const API_URL = import.meta.env.VITE_API_URL;

/**
 * 1. Função para o RH e Devolução: Busca os dados reais do colaborador no SOC
 * Útil para a tela ConsultaDesligamento e FormularioDevolucao
 */
export const consultarColaborador = async (cpf) => {
  try {
    // Exemplo: Faz um GET para https://seu-n8n.com/webhook/colaborador?cpf=12345678900
    const response = await fetch(`${API_URL}/colaborador?cpf=${cpf.replace(/\D/g, '')}`, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      }
    });

    if (!response.ok) throw new Error('Colaborador não encontrado no SOC.');
    
    return await response.json();
  } catch (error) {
    console.error('Erro na consulta da API:', error);
    throw error;
  }
};

/**
 * 2. Função para o fluxo de Nova Entrega
 */
export const submitEntrega = async (dadosEntrega) => {
  try {
    // dadosEntrega contém: { cpf, episSelecionados, assinatura }
    const response = await fetch(`${API_URL}/entrega`, {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json' 
      },
      body: JSON.stringify(dadosEntrega)
    });

    if (!response.ok) throw new Error('Erro ao registrar a entrega no SOC.');
    
    return await response.json();
  } catch (error) {
    console.error('Erro ao enviar entrega:', error);
    throw error;
  }
};

/**
 * 3. Função para o fluxo de Devolução
 * Como temos imagens pesadas (fotos), a melhor prática para enviar pro n8n é usar o FormData (multipart/form-data)
 */
export const submitDevolucao = async (dadosDevolucao) => {
  try {
    // Montamos um formulário virtual para enviar os dados e os arquivos juntos
    const formData = new FormData();
    
    // Anexamos os textos e dados (CPF, itens, base64 da assinatura)
    formData.append('cpf', dadosDevolucao.cpf);
    formData.append('itensDevolucao', JSON.stringify(dadosDevolucao.itensDevolucao));
    formData.append('assinatura', dadosDevolucao.assinaturaBase64);

    // Anexamos as fotos comprimidas uma a uma
    if (dadosDevolucao.fotos && dadosDevolucao.fotos.length > 0) {
      dadosDevolucao.fotos.forEach((fotoItem, index) => {
        // fotoItem.arquivo é o Blob/File que saiu do browser-image-compression
        formData.append(`foto_${index}`, fotoItem.arquivo, `evidencia_${index}.jpg`);
      });
    }

    const response = await fetch(`${API_URL}/devolucao`, {
      method: 'POST',
      // IMPORTANTE: Quando usamos FormData, não passamos o 'Content-Type'. 
      // O próprio navegador calcula os limites do arquivo e coloca automaticamente!
      body: formData
    });

    if (!response.ok) throw new Error('Erro ao registrar a devolução no SOC.');
    
    return await response.json();
  } catch (error) {
    console.error('Erro ao enviar devolução:', error);
    throw error;
  }
};

export const buscarCatalogoEpis = async () => {
  try {
    // ⚠️ FUTURA CHAMADA REAL:
    // const response = await fetch(`${API_URL}/catalogo-epis`, { method: 'GET' });
    // if (!response.ok) throw new Error('Falha ao buscar EPIs');
    // return await response.json();

    // 🛠️ MOCK TEMPORÁRIO (Enquanto o n8n não está pronto):
    // Simulamos 1.5s de rede para você ver o efeito de carregamento
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Esse array simula exatamente o que o Monday.com vai nos devolver no futuro
    return [
      { id: 1, nome: 'Bota de Segurança em Couro', ca: '12345', icone: '👢' },
      { id: 2, nome: 'Capacete de Segurança', ca: '67890', icone: '👷' },
      { id: 3, nome: 'Luva de Vaqueta', ca: '11223', icone: '🧤' },
      { id: 4, nome: 'Protetor Auricular', ca: '44556', icone: '🎧' },
      { id: 5, nome: 'Camisa Uniforme', ca: 'N/A', icone: '👕' },
      { id: 6, nome: 'Óculos de Proteção', ca: '99887', icone: '🥽' },
    ];
  } catch (error) {
    console.error('Erro ao buscar catálogo de EPIs:', error);
    throw error;
  }
};