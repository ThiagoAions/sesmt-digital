import { useState, useEffect } from 'react';

export default function InputCPF({ value: valueProp = '', onChange, className = '', ...props }) {
  // Mantém um estado interno para o input reagir instantaneamente
  const [value, setValue] = useState(valueProp);

  // Sincroniza caso o valor mude externamente (ex: se o sistema limpar o formulário)
  useEffect(() => { 
    setValue(valueProp); 
  }, [valueProp]);

  const handle = (e) => {
    // 1. Remove tudo que não for número
    let v = e.target.value.replace(/\D/g, '');
    
    // 2. Aplica a máscara: 000.000.000-00
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    
    // 3. Atualiza o estado visual
    setValue(v);
    
    // 4. Devolve o valor formatado para a tela que está usando este componente
    if (onChange) {
      onChange(v);
    }
  };

  return (
    <input
      type="text"
      value={value}
      onChange={handle}
      maxLength={14}
      className={`w-full px-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary transition-colors ${className}`}
      placeholder="000.000.000-00"
      {...props}
    />
  );
}