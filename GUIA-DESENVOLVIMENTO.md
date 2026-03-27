# 📖 Guia de Desenvolvimento - SESMT Digital

**Última atualização:** Março 2026  
**Versão:** 0.1.1 (Desenvolvimento)  
**Status:** Em construção 🚧

---

## 1️⃣ Visão Geral do Projeto

### Objetivo
Sistema web para **gestão de EPIs (Equipamentos de Proteção Individual) e uniformes** com fluxos de entrega e devolução, integrado ao sistema SOC via n8n com assinatura digital.

### Stack Técnico
| Ferramenta | Versão | Propósito |
|-----------|--------|----------|
| **React** | 19.2.0 | Framework UI |
| **Vite** | 7.3.1 | Build tool & dev server (HMR) |
| **React Router DOM** | 7.13.1 | Navegação entre rotas |
| **Tailwind CSS** | 3.4.19 | Styling utilitário com design tokens |
| **react-signature-canvas** | 1.1.0-alpha.2 | Captura de assinatura |
| **PostCSS** | 8.5.6 | Processamento CSS (@layer, @keyframes) |

### Arquitetura
```
app/
├── 🎨 Design System (global.css + tailwind.config.js)
├── 🧭 Router (App.jsx)
├── 📐 Layout Principal (MainLayout.jsx)
└── 📄 Páginas (pages/)
    ├── Fluxo Entrega
    ├── Fluxo Devolução
    ├── Painel RH
    └── Home
```

---

## 2️⃣ Estrutura de Pastas

```
sesmt-digital/
├── src/
│   ├── main.jsx                    # Entry point (puxa global.css)
│   ├── App.jsx                     # Configuração de rotas
│   ├── index.css                   # Estilos iniciais (pode ser limpado)
│   ├── App.css                     # CSS antigo (pode ser deletado)
│   │
│   ├── 📐 layouts/
│   │   └── MainLayout.jsx          # Header com degradê + Outlet
│   │
│   ├── 📄 pages/
│   │   ├── Home.jsx                # Tela inicial com botões principais
│   │   ├── Entrega/
│   │   │   ├── BuscaColaborador.jsx        # CPF input
│   │   │   ├── SelecaoEpi.jsx              # Checkboxes de EPIs
│   │   │   └── AssinaturaEntrega.jsx       # SignatureCanvas + Term
│   │   ├── Devolucao/
│   │   │   └── FormularioDevolucao.jsx      # Busca + checklist + assinatura (unificado)
│   │   └── PainelRH/
│   │       └── ConsultaDesligamento.jsx    # [EM CONSTRUÇÃO]
│   │
│   ├── ⚙️ services/
│   │   └── api.js                  # [VAZIO] Integração com n8n
│   │
│   ├── 🎨 styles/
│   │   └── global.css              # Design system completo
│   │
│   ├── 📦 components/              # UI library e componentes reutilizáveis
│   │   ├── sesmt/                 # namespace de negócio (vazio por enquanto)
│   │   └── ui/                    # botões, inputs e cards genéricos
│   │       ├── Button.jsx         # variante `primary`,`secondary`,`ghost` etc
│   │       ├── InputCPF.jsx       # campo com máscara/validação de CPF
│   │       └── CardEpi.jsx        # cartão de seleção de EPI com motivo
│   │
│   └── 📊 assets/                  # Imagens, ícones, etc
│
├── 🔧 Configurações
│   ├── vite.config.js              # Config Vite + plugin React
│   ├── tailwind.config.js           # Theme extend (cores, fonts)
│   ├── postcss.config.js            # Tailwind + Autoprefixer
│   ├── eslint.config.js             # Regras de linting
│   │
├── 📋 package.json                  # Dependências
├── index.html                       # Template HTML
└── .gitignore
```

---

## 3️⃣ Design System

### 🎨 Paleta de Cores (global.css)

#### Light Mode (Padrão)
```css
:root {
  /* Backgrounds */
  --background: 210 20% 98%;        /* Branco levemente cinzento */
  --foreground: 220 25% 10%;        /* Cinza escuro para texto */
  
  /* Primary - Azul corporativo */
  --primary: 215 80% 25%;           /* #1a3a66 Botões, destaques */
  --primary-foreground: 0 0% 100%;  /* Branco texto */
  
  /* Secondary - Verde segurança */
  --secondary: 160 45% 40%;         /* #2d8056 Devolução, sucesso */
  --secondary-foreground: 0 0% 100%;
  
  /* Status */
  --success: 142 70% 35%;           /* Verde brilhante */
  --destructive: 0 72% 51%;         /* Vermelho para erros */
  --warning: 38 92% 50%;            /* Laranja */
  --info: 200 85% 45%;              /* Azul info */
  
  /* Componentes */
  --muted: 210 15% 93%;             /* Cinza claro backgrounds */
  --border: 214 20% 85%;            /* Bordas padrão */
  --ring: 215 80% 25%;              /* Focus ring = primary */
}

/* Dark mode existe mas não é usado atualmente */
.dark { ... }
```

### 📝 Tipografia
```javascript
// tailwind.config.js
fontFamily: {
  sans: ['Inter', 'sans-serif'],           // Corpo + UI
  serif: ['Playfair Display', 'serif'],    // Títulos h1-h6
}
```

**Pesos utilizados:**
- `font-light (300)` - Textos secundários
- `font-normal (400)` - Corpo padrão
- `font-medium (500)` - Labels, ênfase leve
- `font-semibold (600)` - Subheadings
- `font-bold (700)` - Títulos h2, h3

### 🎯 Componentes CSS (@layer components)

#### Gradientes
```css
.gradient-hero {
  /* Usado no MainLayout header */
  background: linear-gradient(135deg, 
    hsl(215 80% 25%) 0%,    /* Azul */
    hsl(210 85% 35%) 50%,   /* Azul + Verde */
    hsl(160 45% 40%) 100%   /* Verde */
  );
}

.gradient-card {
  /* Cards com degradê sutil */
  background: linear-gradient(180deg, 
    hsl(var(--card)) 0%, 
    hsl(210 20% 96%) 100%
  );
}
```

#### Sombras
```css
.shadow-elegant {  /* Cards principais */
  box-shadow: 0 4px 20px -4px rgba(..., 0.12), 
              0 8px 40px -8px rgba(..., 0.08);
}

.shadow-soft {     /* Botões, inputs */
  box-shadow: 0 2px 8px -2px rgba(..., 0.08);
}
```

#### Animações
```css
.animate-fade-in {     /* Opacity 0 → 1 */
  animation: fadeIn 0.4s ease-out;
}

.animate-slide-up {    /* Translatey +16px → 0 + fade */
  animation: slideUp 0.5s ease-out;
}
```

#### Status Badges
```css
.status-badge {
  @apply inline-flex items-center px-3 py-1 rounded-full text-xs font-medium;
}

.status-recebida { @apply bg-blue-100 text-blue-800; }
.status-em_analise { @apply bg-yellow-100 text-yellow-800; }
/* ... 11 outras variações */
```

---

## 4️⃣ Roteamento & Navegação

### Estrutura de Rotas (App.jsx)

```jsx
BrowserRouter
  └── Routes
      └── Route (element: MainLayout)
          ├── /                              → Home.jsx
          │
          ├── /entrega                       → BuscaColaborador.jsx
          ├── /entrega/selecao               → SelecaoEpi.jsx
          ├── /entrega/assinatura            → AssinaturaEntrega.jsx
          │
          ├── /devolucao                     → FormularioDevolucao.jsx (fluxo unificado)
          │
          └── /rh/consulta                   → ConsultaDesligamento.jsx
```

### Fluxos de Usuário

#### ✅ Fluxo Entrega (IMPLEMENTADO)
```
HOME (/)
  ↓ [Link to="/entrega"]
BUSCA COLABORADOR (/entrega)
  ├─ Input: CPF formatado (xxx.xxx.xxx-xx)
  ├─ Validação: length === 14
  └─ navigate('/entrega/selecao')
     ↓
SELEÇÃO EPIs (/entrega/selecao)
  ├─ Checkboxes de 6 EPIs em grid 1col → 2cols
  ├─ Estado: episSelecionados[] (IDs)
  ├─ Validação: min 1 item
  └─ navigate('/entrega/assinatura')
     ↓
ASSINATURA (/entrega/assinatura)
  ├─ Termo jurídico (Art. 462 CLT)
  ├─ SignatureCanvas (h-48 → h-64)
  ├─ Validação: !isEmpty()
  ├─ Output: Base64 PNG
  └─ navigate('/') [Home]
```

#### ⚠️ Fluxo Devolução (PARCIAL)
```
HOME (/)
  ↓ [Link to="/devolucao"]
BUSCA COLABORADOR (/devolucao)
  ├─ Input: CPF formatado
  ├─ ❌ BUG: navigate('/entrega/selecao') ← DEVERIA SER '/devolucao/checklist'
  └─ [DEVERIA IR PARA]
     ↓
CHECKLIST DEVOLUÇÃO (/devolucao/checklist) [EM CONSTRUÇÃO]
ASSINATURA DEVOLUÇÃO (/devolucao/assinatura) [EM CONSTRUÇÃO]
```

#### ❓ Painel RH (NÃO IMPLEMENTADO)
```
HOME (/)
  ↓ [Link to="/rh/consulta"]
CONSULTA DESLIGAMENTO (/rh/consulta) [EM CONSTRUÇÃO]
```

---

## 5️⃣ Componentes Implementados

### � Biblioteca de UI (src/components/ui)
O projeto agora conta com componentes básicos que são usados por várias telas. Isso garante consistência visual e facilita alteração futura.

- **`Button.jsx`** – botão multi‑variante com estilos padronizados (primary/secondary/destructive/ghost/success).
- **`InputCPF.jsx`** – input de texto com máscara `000.000.000-00` e callback `onChange`.
- **`CardEpi.jsx`** – cartão interativo usado na seleção de EPIs, já inclui lógica de toggle e motivo.

Os próximos fluxos (p.ex. checklist de devolução, painel RH) devem juntar esses componentes em vez de reescrever markup.

### �📍 MainLayout.jsx
**Responsável:** Wrapper de todas as páginas com header reutilizável

```jsx
<div className="min-h-screen bg-background flex flex-col">
  <header className="gradient-hero">
    <!-- Escudo + Textos -->
  </header>
  <main className="flex-1 max-w-5xl mx-auto">
    <Outlet /> <!-- Páginas carregadas aqui -->
  </main>
</div>
```

**Estilos Chave:**
- `gradient-hero` - Degradê azul→verde
- `max-w-5xl` - Limite de largura (1280px)
- `min-h-screen` - Altura mínima da viewport

---

### 🏠 Home.jsx
**Responsável:** Tela inicial com navegação principal

**Estados:** Nenhum

**Props:** Nenhuma

**Funcionalidades:**
- Grid 1col → 2cols com botões "Nova Entrega" e "Devolução/Desligamento"
- Atalho RH na base
- Animação slide-up ao carregar

**Componentes Filhos:** Nenhum (apenas JSX puro)

---

### 💼 Fluxo Entrega

#### BuscaColaborador.jsx (Entrega)
**Path:** `/entrega`

**Estados:**
```jsx
const [cpf, setCpf] = useState('');
```

**Função Principal:**
```javascript
const handleCpfChange = (e) => {
  let valor = e.target.value;
  valor = valor.replace(/\D/g, "");                    // Remove non-digits
  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");      // 1º ponto
  valor = valor.replace(/(\d{3})(\d)/, "$1.$2");      // 2º ponto
  valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); // Traço
  setCpf(valor);
};

const handleSearch = (e) => {
  e.preventDefault();
  if (cpf.length === 14) navigate('/entrega/selecao');
  else alert('CPF incompleto');
};
```

**Máscara: `000.000.000-00`**

---

#### SelecaoEpi.jsx
**Path:** `/entrega/selecao`

**Estados:**
```jsx
const [episSelecionados, setEpisSelecionados] = useState([]);
```

**Dados Fictícios:**
```jsx
const listaEpisDisponiveis = [
  { id: 1, nome: 'Bota de Segurança...', ca: '12345', icone: '👢' },
  { id: 2, nome: 'Capacete...', ca: '67890', icone: '👷' },
  // ... 4 itens mais
];
```

**Lógica de Toggle:**
```jsx
const toggleEpi = (id) => {
  setEpisSelecionados((prev) => 
    prev.includes(id) 
      ? prev.filter(item => item !== id)
      : [...prev, id]
  );
};
```

**Grid Responsivo:**
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
  {/* Cards de EPI */}
</div>
```

**Validações:**
- Mínimo 1 EPI selecionado
- Desabilita botão "Avançar" se vazio

---

#### AssinaturaEntrega.jsx
**Path:** `/entrega/assinatura`

**Estados:**
```jsx
const sigCanvas = useRef({});
const [erroAssinatura, setErroAssinatura] = useState(false);
```

**Funcionalidades:**
```jsx
const limparAssinatura = () => {
  sigCanvas.current.clear();
  setErroAssinatura(false);
};

const handleConcluir = () => {
  if (sigCanvas.current.isEmpty()) {
    setErroAssinatura(true);
    return;
  }
  const imagemAssinatura = sigCanvas.current
    .getTrimmedCanvas()
    .toDataURL('image/png'); // Base64 PNG
  
  console.log("Assinatura:", imagemAssinatura);
  alert('Entrega registrada!');
  navigate('/');
};
```

**Componentes Utilizados:**
- `<SignatureCanvas>` - Canvas signature com penColor="black"
- Termo jurídico com data localizada
- Botão "Concluir Entrega" (bg-success)

---

### 📤 Fluxo Devolução

#### BuscaColaborador.jsx (Devolução)
**Path:** `/devolucao`

**⚠️ BUG CRÍTICO:**
```jsx
const handleSearch = (e) => {
  e.preventDefault();
  if (cpf.length === 14) {
    navigate('/entrega/selecao'); // ❌ ERRADO!
    // DEVERIA SER:
    // navigate('/devolucao/checklist');
  }
};
```

---

#### ChecklistDevolucao.jsx & AssinaturaDevolucao.jsx
**Status:** `<h2>Tela em Construção</h2>`

**Próximos Passos:**
1. Criar tabela/lista de itens a devolver
2. Checkboxes de estado (Bom, Danificado, Etc)
3. Assinatura digital similar à Entrega

---

## 6️⃣ Fluxo de Dados

### Estrutura de Dados Esperadas

#### Colaborador
```javascript
{
  cpf: "123.456.789-00",
  nome: "João Silva",     // Virá do SOC
  matricula: "12345",     // Virá do SOC
  departamento: "Obras"
}
```

#### EPI
```javascript
{
  id: 1,
  nome: "Bota de Segurança em Couro",
  ca: "12345",
  icone: "👢",
  categoria: "Calçado"
}
```

#### Entrega
```javascript
{
  id: "uuid-xxx",
  cpf: "123.456.789-00",
  episEntregues: [1, 2, 3],        // IDs dos EPIs
  assinatura: "data:image/png;...", // Base64
  dataEntrega: "2024-01-15",
  responsavel: "Maria",
  status: "entregue"
}
```

### Fluxo API (Não Implementado)

```
Frontend (React)
    ↓ POST /api/entrega
n8n (Webhook)
    ↓ Validações
SOC (Sistema)
    ↓ Salva registro
    ↑ POST response
Frontend
    → Tela sucesso
```

**Arquivo:** `src/services/api.js` (vazio)

---

## 7️⃣ Validações & Máscaras

### CPF InputMask
| Posição | Regra | Exemplo |
|---------|-------|---------|
| 0-2 | Dígitos | `123` |
| 3 | Ponto | `.` |
| 4-6 | Dígitos | `456` |
| 7 | Ponto | `.` |
| 8-10 | Dígitos | `789` |
| 11 | Traço | `-` |
| 12-13 | Dígitos | `00` |

**Total:** 14 caracteres (11 dígitos + 3 símbolos)

**Regex:**
```javascript
valor.replace(/\D/g, "")                           // Step 1: Remove não-números
     .replace(/(\d{3})(\d)/, "$1.$2")              // Step 2: Ponto 1
     .replace(/(\d{3})(\d)/, "$1.$2")              // Step 3: Ponto 2
     .replace(/(\d{3})(\d{1,2})$/, "$1-$2")        // Step 4: Traço
```

### Validações de Formulários

| Campo | Tipo | Validação |
|-------|------|-----------|
| CPF | text | length === 14 (com máscara) |
| EPIs | checkbox | min 1 selecionado |
| Assinatura | canvas | !isEmpty() |

---

## 8️⃣ Bugs & Problemas Conhecidos


---

### 🟡 [DESIGN] Cores não aplicadas em AssinaturaEntrega

**Arquivo:** `src/pages/Entrega/AssinaturaEntrega.jsx`

**Problema:**
```jsx
className="bg-success text-success-foreground" // ✅ Funciona via tailwind.config.js
```

Mas em global.css não existe `.status-success`, apenas variáveis CSS `:root`.

**Observação:** Está funcionando porque `tailwind.config.js` estende `--success` corretamente. Sem problema.

---

### 🟡 [INCOMPLETO] Serviço API vazio

**Arquivo:** `src/services/api.js`

**Problema:** Arquivo vazio, sem funções para integrar com n8n.

**Implementação futura:**
```javascript
export const submitEntrega = async (dados) => {
  const response = await fetch('https://seu-n8n.com/webhook/entrega', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(dados)
  });
  return response.json();
};
```

---

### 🟡 [NÃO IMPLEMENTADO] Telas vazias

| Tela | Arquivo | Status |
|------|---------|--------|
| Checklist Devolução | `src/pages/Devolucao/ChecklistDevolucao.jsx` | Placeholder |
| Assinatura Devolução | `src/pages/Devolucao/AssinaturaDevolucao.jsx` | Placeholder |
| Consulta Desligamento | `src/pages/PainelRH/ConsultaDesligamento.jsx` | Placeholder |

---

## 9️⃣ Como Estender o Projeto

### Criar Novo Componente Reutilizável

**Exemplo:** Button.jsx

```jsx
// filepath: src/components/ui/Button.jsx
export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  ...props 
}) {
  const variants = {
    primary: 'bg-primary text-primary-foreground hover:bg-primary/90',
    secondary: 'bg-secondary text-secondary-foreground hover:bg-secondary/90',
    destructive: 'bg-destructive text-destructive-foreground',
    ghost: 'hover:bg-muted text-foreground'
  };
  
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  return (
    <button 
      className={`
        rounded-xl font-semibold transition-all shadow-soft
        ${variants[variant]} ${sizes[size]}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
```

**Uso:**
```jsx
<Button variant="success" size="lg">
  Concluir
</Button>
```

### Exemplo: InputCPF
```jsx
// filepath: src/components/ui/InputCPF.jsx
import { useState, useEffect } from 'react';

export default function InputCPF({ value: valueProp = '', onChange, className = '', ...props }) {
  const [value, setValue] = useState(valueProp);

  useEffect(() => { setValue(valueProp); }, [valueProp]);

  const handle = (e) => {
    let v = e.target.value.replace(/\D/g, '');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    setValue(v);
    onChange && onChange(v);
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
```

**Uso:**
```jsx
import InputCPF from '../components/ui/InputCPF';

<InputCPF value={cpf} onChange={setCpf} required />
```

### Exemplo: CardEpi
```jsx
// filepath: src/components/ui/CardEpi.jsx
export default function CardEpi({ epi, isSelected, motivo, onToggle, onSetMotivo }) {
  return (
    <div onClick={() => onToggle(epi.id)} className={`cursor-pointer ...`}>/* ... */</div>
  );
}
```

**Uso:**
```jsx
{listaEpis.map(epi => (
  <CardEpi
    key={epi.id}
    epi={epi}
    isSelected={selectedIds.includes(epi.id)}
    motivo={getMotivo(epi.id)}
    onToggle={toggle}
    onSetMotivo={setMotivo}
  />
))}
```
---

### Adicionar Nova Rota

**Passo 1:** Criar página
```jsx
// filepath: src/pages/NovaSecao/Pagina.jsx
export default function Pagina() {
  return <div>Conteúdo</div>;
}
```

**Passo 2:** Importar em App.jsx
```jsx
import NovaSecao from './pages/NovaSecao/Pagina';
```

**Passo 3:** Registrar rota
```jsx
<Route element={<MainLayout />}>
  <Route path="/nova-secao" element={<Pagina />} />
</Route>
```

---

### Integrar com API

**Passo 1:** Implementar `src/services/api.js`
```javascript
export const submitEntrega = async (cpf, epiIds, assinatura) => {
  try {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/entrega`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cpf, epiIds, assinatura })
      }
    );
    if (!response.ok) throw new Error('Erro ao enviar');
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};
```

**Passo 2:** Usar em componente
```jsx
import { submitEntrega } from '../services/api';

const handleConcluir = async () => {
  try {
    await submitEntrega(cpf, episIds, assinatura);
    navigate('/');
  } catch (error) {
    setErroAssinatura(true);
  }
};
```

---

## 🔟 Checklist de Desenvolvimento

### ✅ Entrega (Completo)
- [x] Busca por CPF com máscara
- [x] Seleção de EPIs em grid
- [x] Assinatura digital com termo
- [x] Navegação entre telas
- [x] Animações fade-in e slide-up

### ⏳ Devolução (Parcial)
- [x] Busca por CPF (copiar de Entrega)
- [ ] Corrigir navegação para `/devolucao/checklist`
- [ ] Implementar ChecklistDevolucao (tabela de itens)
- [ ] Implementar AssinaturaDevolucao (similar Entrega)

### ⏳ Painel RH (Não Iniciado)
- [ ] Implementar ConsultaDesligamento
- [ ] Dashboard com dados de desligamentos
- [ ] Filtros e exportação

### ⏳ Infra (Não Iniciado)
- [ ] Implementar `src/services/api.js`
- [ ] Conectar com n8n webhook
- [ ] Autenticação (JWT ou OAuth)
- [ ] Upload de arquivos/PDFs

### ✨ Melhorias (Nice to Have)
- [ ] Extrair componentes em `src/components`
- [ ] Adicionar testes unitários (vitest)
- [ ] TypeScript migration
- [ ] Dark mode suporte
- [ ] Offline mode com localStorage
- [ ] PWA (manifest.json)

---

## 1️⃣1️⃣ Scripts & Comandos

### Desenvolvimento
```bash
npm run dev       # Inicia Vite dev server (http://localhost:5173)
```

### Build
```bash
npm run build     # Compila para dist/
npm run preview   # Preview da build local
```

### Qualidade
```bash
npm run lint      # Executa ESLint
```

### Estrutura de Build
```
dist/
├── index.html
├── assets/
│   ├── index-xxx.js       # Bundle JS (minificado)
│   ├── index-xxx.css      # Bundle CSS (minificado)
│   └── shared-xxx.js      # Shared chunks
└── vite.svg
```

---

## 1️⃣2️⃣ Variáveis de Ambiente

**Criar arquivo:** `.env.local` (não commitado)

```env
VITE_API_URL=https://seu-n8n.com/webhook
VITE_APP_TITLE=SESMT - Gestão de EPIs
```

**Usar em código:**
```jsx
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## 1️⃣3️⃣ Troubleshooting

### "Estilos Tailwind não aparecem"

**Solução:**
1. Verificar se `src/styles/global.css` é importado em `src/main.jsx`
2. Limpar cache: `rm -rf node_modules/.vite`
3. Reiniciar dev server

---

### "Rota 404"

**Verificar:**
1. Rota está registrada em `src/App.jsx`?
2. Componente está importado?
3. Caminho está correto (case-sensitive)?

---

### "SignatureCanvas não funciona"

**Solução:**
```jsx
// Garantir que ref receba corretamente
const sigCanvas = useRef(null);

<SignatureCanvas ref={sigCanvas} />

// Depois usar:
sigCanvas.current.getTrimmedCanvas().toDataURL()
```

---

## 1️⃣4️⃣ Contato & Referências

### Arquivos Críticos para Manutenção
- `src/App.jsx` - Routes
- `src/layouts/MainLayout.jsx` - Header
- `src/styles/global.css` - Design tokens
- `tailwind.config.js` - Theme colors

### Documentação Externa
- [React Docs](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)
- [react-signature-canvas](https://github.com/akngs/react-signature-canvas)
