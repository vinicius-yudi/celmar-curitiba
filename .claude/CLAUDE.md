# CLAUDE.md — Celmar Curitiba

Responda sempre em português brasileiro.

Todas as decisões seguem: **DRY**, **KISS**, **YAGNI**.

## Comandos

```bash
bun dev          # Dev server na porta 3000
bun build        # Build de produção
bun lint         # ESLint
bun typecheck    # tsc --noEmit
```

## Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion · React Hook Form · Zod · Resend

## Estrutura de Pastas

```
src/
├── app/              # App Router — páginas e layouts
├── components/
│   ├── ui/           # Átomos reutilizáveis
│   ├── layout/       # Header, Footer, NavMenu, Cursor
│   ├── home/         # Seções exclusivas da Home
│   ├── sobre/        # Seções da página Sobre
│   ├── ambientes/    # Componentes de ambiente
│   ├── materiais/    # Componentes de materiais
│   └── contato/      # Componentes de contato
├── hooks/            # Hooks reutilizáveis
└── lib/
    ├── constants/    # Todo conteúdo textual e dados
    ├── schemas/      # Schemas Zod
    ├── types/        # Tipos TypeScript
    └── utils/        # Funções utilitárias
```

## Regras de Código

- Sem `any` — tipagem explícita sempre
- Early return como padrão
- Zero comentários desnecessários
- Componentes máximo ~150 linhas — extrair se ultrapassar
- Nunca usar ternários (nem em JSX, nem em lógica)
- Sem strings literais em JSX — vêm de `src/lib/constants/`
- Sem objetos, arrays ou funções inline em props
- Tailwind é a única fonte de estilo (sem CSS solto)
- `cn()` de `@/lib/utils/cn` para classes condicionais
- Nunca usar `console.log`
- Nunca usar `var`; preferir `const`
- Funções com no máximo 2 parâmetros; se precisar de mais, usar objeto de opções

## JSX

- Sempre usar `key` em listas
- Componentes devem ser puros
- Renderização condicional via `if` ou `&&`, nunca ternário

## Imports

Ordem obrigatória (separar grupos com linha em branco):

1. React / Next.js
2. Bibliotecas externas
3. Alias internos (`@/`)
4. Relativos

## Estilo Visual

- Tokens de design via CSS custom properties em `src/app/globals.css`
- Paleta principal: `--color-bg`, `--color-gold`, `--color-text`, `--color-text-muted`
- Tipografia: DM Serif Display (headings), Inter (corpo)
- GrainOverlay no root layout para textura de fundo

## Animações

- Variantes Framer Motion reutilizáveis em `src/lib/constants/animations.ts`
- Usar `useScrollReveal` hook para reveal no scroll
- Padrão LINE_REVEAL: wrapper `overflow-hidden` por linha

## Dados e Conteúdo

- Todo texto visível em `src/lib/constants/`
- Tipos em `src/lib/types/`
- Schemas Zod em `src/lib/schemas/`
- Nunca importar de `pages` em `shared` (equivalente: nunca importar de `app/` em `components/`)
