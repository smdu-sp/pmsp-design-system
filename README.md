# PMSP Design System

Biblioteca de componentes unificada e reutilizável da **Secretaria Municipal de Urbanismo e Licenciamento (SMUL) / Prefeitura de São Paulo**, desenvolvida com **React 19**, **Next.js 15**, **TypeScript**, **Tailwind CSS v4** e documentada com **Storybook 10** (`@storybook/nextjs-vite`).

Atende os quatro ecossistemas institucionais: **Core**, **CIPA SMUL**, **Intranet SMUL** e **Sistema-CAF**.

---

## 🛠️ Stack Tecnológica

- **Core**: React 19, TypeScript 5, Next.js 15
- **Estilização**: Tailwind CSS v4 (`@tailwindcss/postcss`) com tokens semânticos em `@theme`
- **Documentação**: Storybook 10 (`@storybook/nextjs-vite`, `@storybook/addon-a11y`, `@storybook/addon-docs`, `@storybook/addon-themes`)
- **UI, Animação & OCR**:
  - `@radix-ui/react-slot`, `class-variance-authority`, `clsx`, `tailwind-merge`
  - `lucide-react` (Iconografia)
  - `framer-motion`, `sonner` e `tesseract.js` (módulo CIPA / Campanhas)
- **Qualidade & Empacotamento**: ESLint, Vitest + Testing Library e `tsup` (build da biblioteca em `dist/`)

---

## 📁 Estrutura de Diretórios

```text
psmp-design-system/
├── .storybook/                   # Configuração do Storybook (main, preview, manager)
├── public/                       # Assets estáticos (logos e cartazes CIPA)
├── src/
│   ├── components/
│   │   ├── core/                 # Primitivas compartilhadas (Button, Input, Modal, Alert, etc.)
│   │   ├── cipa/                 # Módulo CIPA SMUL (Header, AlertBanner, Campanhas, OCR)
│   │   ├── intranet/             # Módulo Intranet SMUL (Header, Sidebar, Card, Post, EventCard)
│   │   ├── sistema-caf/          # Módulo Sistema-CAF (CafHeader, CafCard, CafTable)
│   │   └── index.ts              # Barrel central de exportação
│   ├── stories/
│   │   ├── docs/                 # Introdução, Design Tokens, Acessibilidade, Iconografia
│   │   ├── core/                 # Core/Layout, Core/UI, Core/Form, Core/Feedback
│   │   ├── cipa/                 # CIPA/Layout, CIPA/UI, CIPA/Campanhas
│   │   ├── intranet/             # Intranet/Layout, Intranet/UI, Intranet/Feed
│   │   └── sistema-caf/          # Sistema-CAF/Layout, Sistema-CAF/UI
│   ├── styles/
│   │   └── globals.css           # Tailwind CSS v4 (@theme tokens + .dark + .high-contrast)
│   ├── utils/                    # Utilitários, CVA variants e módulos CIPA (OCR, datas, a11y)
│   └── pages/                    # Vitrine Next.js Pages Router
├── package.json
├── tsup.config.ts
└── vitest.config.ts
```

---

## 🚀 Scripts Disponíveis

| Comando | Descrição |
| :--- | :--- |
| `npm run storybook` | Inicia o Storybook em `http://localhost:6006` |
| `npm run build-storybook` | Gera a versão estática do Storybook em `storybook-static/` |
| `npm run build:lib` | Compila a biblioteca para distribuição em `dist/` (ESM, CJS e `.d.ts`) |
| `npm run typecheck` | Valida tipagem TypeScript (`tsc --noEmit`) |
| `npm run lint` | Executa análise estática com ESLint |
| `npm test` | Executa testes unitários com Vitest |
| `npm run dev` / `npm run build` | Desenvolvimento e build da vitrine Next.js |

---

## 📦 Uso dos Componentes

Todos os componentes podem ser importados pelo ponto central ou pelos sub-entrypoints de módulo:

```tsx
import {
  Button,
  Alert,
  CipaHeader,
  CipaCampaignCard,
  IntranetHeader,
  CafTable,
} from "psmp-design-system";
import "psmp-design-system/styles";
```

Entrypoints dedicados por módulo também estão disponíveis (`psmp-design-system/core`, `psmp-design-system/cipa`, `psmp-design-system/intranet`, `psmp-design-system/sistema-caf`).
