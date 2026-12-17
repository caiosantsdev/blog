# Blog do Caio

> Blog técnico sobre desenvolvimento web, TypeScript, React e carreira dev. Construído com **Next.js 14**, **MDX**, **Tailwind CSS** e deploy na **Vercel**.

## 🚀 Stack

| Camada      | Tecnologia                       |
| ----------- | -------------------------------- |
| Framework   | Next.js 14 (App Router)          |
| Styling     | Tailwind CSS                     |
| Conteúdo    | MDX (Markdown + JSX)             |
| Linguagem   | TypeScript (strict mode)         |
| Deploy      | Vercel                           |
| CI/CD       | GitHub Actions                   |
| Testes      | Vitest + Testing Library         |
| Lint/Format | ESLint 9 (flat) + Prettier       |
| Git Hooks   | Husky + lint-staged + commitlint |

## 📁 Estrutura

```
blog/
├── app/
│   ├── blog/
│   │   ├── [slug]/page.tsx    # Post individual (SSG)
│   │   └── page.tsx           # Lista de posts
│   ├── globals.css            # Tailwind + prose styles
│   ├── layout.tsx             # Root layout + metadata
│   └── page.tsx               # Home (últimos 6 posts)
├── components/
│   ├── MDXContent.tsx         # Renderizador MDX customizado
│   └── PostCard.tsx           # Card de preview do post
├── content/posts/
│   ├── primeiro-post.mdx      # Post exemplo 1
│   └── segundo-post.mdx       # Post exemplo 2
├── lib/
│   ├── posts.ts               # Utilitários (gray-matter + fs)
│   └── posts.test.ts          # Testes unitários
├── public/                    # Assets estáticos
└── vitest.config.ts           # Config Vitest + React
```

## 🛠️ Scripts

```bash
npm run dev          # Servidor dev (localhost:3000)
npm run build        # Build produção (next build)
npm run start        # Servidor produção
npm run lint         # ESLint
npm run format       # Prettier check
npm run format:fix   # Prettier write
npm run test         # Vitest run
npm run test:watch   # Vitest watch
```

## ✍️ Criando Posts

1. Crie arquivo `.mdx` em `content/posts/`
2. Front matter obrigatório:

````mdx
---
title: 'Título do Post'
date: '2024-01-15'
description: 'Resumo para SEO e cards'
tags: ['TypeScript', 'React', 'Carreira']
---

## Conteúdo em Markdown

Suporte a **JSX** dentro do MDX:

```tsx
function Exemplo() {
  return <div>Código TypeScript</div>;
}
```
````

````

3. O post aparece automaticamente na home e em `/blog`

## 🧪 Testes

```bash
npm run test         # Roda todos os testes
npm run test:watch   # Watch mode
````

Cobertura: `lib/posts.ts` (getAllPosts, getPostBySlug, getPostSlugs)

## 🔧 CI/CD (GitHub Actions)

Workflow `.github/workflows/ci.yml` roda em push/PR:

- TypeScript type-check (`tsc --noEmit`)
- ESLint
- Prettier
- Vitest

## 🚀 Deploy Vercel

1. Conecte repo no [Vercel](https://vercel.com/new)
2. Framework: **Next.js** (auto-detect)
3. Build Command: `npm run build`
4. Output: `.next`
5. Deploy automático a cada push na `main`

## 📝 Convenções

- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:` etc.)
- **Branch**: `main` (protegida)
- **PR**: Obrigatório CI verde
- **Lint-staged**: Formata/linta só arquivos staged no commit

## 📄 Licença

MIT — Use livremente para seu portfolio.
