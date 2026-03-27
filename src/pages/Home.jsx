import { Link } from 'react-router-dom';

export default function Home() {
  return (
    // Usamos a sua animação de slide-up para a tela entrar suavemente
    <div className="flex flex-col items-center justify-center py-10 animate-slide-up">
      
      {/* Cabeçalho da página */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-primary mb-4">
          Gestão de EPIs e Uniformes
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto">
          Selecione a operação desejada. O sistema irá guiar você pelos passos e registrará tudo automaticamente no SOC.
        </p>
      </div>

      {/* Grid com os dois botões gigantes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        
        {/* Cartão de Entrega (Azul) */}
        <Link 
          to="/entrega" 
          className="group flex flex-col items-center justify-center p-10 rounded-2xl bg-card border border-border shadow-elegant hover:-translate-y-2 hover:border-primary/50 transition-all duration-300"
        >
          {/* Círculo com o ícone (feito com SVG simples) */}
          <div className="w-24 h-24 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-3">Nova Entrega</h3>
          <p className="text-muted-foreground text-center">
            Registrar entrega de EPIs com coleta de assinatura digital.
          </p>
        </Link>

        {/* Cartão de Devolução (Verde) */}
        <Link 
          to="/devolucao" 
          className="group flex flex-col items-center justify-center p-10 rounded-2xl bg-card border border-border shadow-elegant hover:-translate-y-2 hover:border-secondary/50 transition-all duration-300"
        >
          {/* Círculo com o ícone */}
          <div className="w-24 h-24 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
              <polyline points="16 17 21 12 16 7"></polyline>
              <line x1="21" y1="12" x2="9" y2="12"></line>
            </svg>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-3">Devolução / Desligamento</h3>
          <p className="text-muted-foreground text-center">
            Realizar baixa de itens, checklist de estado e gerar termo legal.
          </p>
        </Link>

      </div>

      {/* Atalho rápido para o RH */}
      <div className="mt-16 text-center">
        <p className="text-sm text-muted-foreground mb-2">Equipe de Recursos Humanos?</p>
        <Link to="/rh/consulta" className="text-primary font-medium hover:underline inline-flex items-center gap-2">
          Acessar painel de homologação
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>
        </Link>
      </div>

    </div>
  );
}