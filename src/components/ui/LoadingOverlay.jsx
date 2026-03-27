export default function LoadingOverlay({ isVisible, mensagem = "Processando..." }) {
  if (!isVisible) return null;

  return (
    // Fundo escuro com desfoque (backdrop-blur) que trava a tela inteira (z-50)
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-card p-8 rounded-2xl shadow-2xl flex flex-col items-center gap-5 max-w-sm w-full mx-4 animate-slide-up">
        
        {/* Spinner animado girando */}
        <div className="w-14 h-14 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
        
        <div className="text-center">
          <h3 className="text-lg font-bold text-foreground">{mensagem}</h3>
          <p className="text-sm text-muted-foreground mt-1">Por favor, não feche o aplicativo.</p>
        </div>
        
      </div>
    </div>
  );
}