export default function CardEpi({
  epi,
  isSelected,
  motivo,
  onToggle,
  onSetMotivo,
}) {
  // Passamos as classes CSS completas para o Tailwind não se perder
  const opcoesMotivo = [
    { 
      key: 'primeira_entrega', 
      label: 'Nova Inclusão', 
      classeAtiva: 'bg-blue-600 text-white border-blue-600 shadow-md scale-105',
      classeInativa: 'hover:border-blue-400'
    },
    { 
      key: 'desgaste', 
      label: 'Troca Normal', 
      classeAtiva: 'bg-green-600 text-white border-green-600 shadow-md scale-105',
      classeInativa: 'hover:border-green-400'
    },
    { 
      key: 'perda_dano', 
      label: 'Perda / Dano', 
      classeAtiva: 'bg-red-600 text-white border-red-600 shadow-md scale-105',
      classeInativa: 'hover:border-red-400'
    },
  ];

  return (
    <div
      onClick={() => onToggle(epi.id)}
      className={`cursor-pointer border rounded-xl transition-all duration-200 overflow-hidden ${
        isSelected
          ? 'border-primary ring-1 ring-primary bg-primary/5 shadow-soft'
          : 'border-border hover:border-primary/50 hover:bg-muted/50'
      }`}
    >
      <div className="p-4 flex items-center gap-4">
        <div className="text-3xl bg-background rounded-lg p-2 shadow-sm border border-border">
          {epi.icone}
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-foreground text-sm leading-tight mb-1">
            {epi.nome}
          </h3>
          <span className="text-xs text-muted-foreground">CA: {epi.ca}</span>
        </div>
        <div
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
            isSelected
              ? 'border-primary bg-primary text-primary-foreground'
              : 'border-input'
          }`}
        >
          {isSelected && (
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          )}
        </div>
      </div>

      {isSelected && (
        <div className="px-4 pb-4 pt-2 border-t border-primary/20 bg-background/50 animate-slide-up">
          <p className="text-xs font-semibold text-foreground mb-2">
            Motivo da Entrega:
          </p>
          <div className="flex flex-wrap gap-2">
            {opcoesMotivo.map((opcao) => (
              <button
                key={opcao.key}
                onClick={(e) => {
                  e.stopPropagation(); // Trava o clique para não fechar o card
                  onSetMotivo(epi.id, opcao.key);
                }}
                className={`flex-1 px-3 py-2 rounded-lg text-xs font-bold transition-all border ${
                  motivo === opcao.key
                    ? opcao.classeAtiva
                    : `bg-background text-muted-foreground border-border ${opcao.classeInativa}`
                }`}
              >
                {opcao.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}