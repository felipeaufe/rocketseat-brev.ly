# Frontend - Brev.ly

Aplicação web SPA responsável por criar, listar e gerenciar links encurtados, consumindo a API do projeto.

## Tecnologias

- TypeScript
- React 19
- Vite
- React Hook Form + Zod
- Zustand
- Tailwind CSS

## Pré-requisitos

- Node.js 20+
- pnpm
- Backend em execução

## Variáveis de ambiente

Este frontend lê as variáveis abaixo (validadas em `src/env.ts`):

```env
VITE_APP_URL=http://localhost:5173
VITE_API_URL=http://localhost:3333
```

Crie um arquivo `.env` na pasta `frontend` com esse conteúdo ajustando os valores conforme seu ambiente.

## Executando em desenvolvimento

Na pasta `frontend`, execute:

```bash
pnpm install
pnpm dev
```

Aplicação disponível em: `http://localhost:5173`

## Build e preview

```bash
pnpm build
pnpm preview
```

## Scripts disponíveis

- `pnpm dev`: inicia o servidor de desenvolvimento do Vite.
- `pnpm build`: gera build de produção.
- `pnpm preview`: sobe servidor local para validar build.
- `pnpm lint`: executa lint.

## Rotas da aplicação

- `/`: cadastro e listagem de links.
- `/:url-encurtada`: busca slug e redireciona para URL original.
- `*`: página 404.

## Checklist de requisitos

- [x] Deve ser possível criar um link.
- [x] Não deve ser possível criar um link com encurtamento mal formatado.
- [x] Não deve ser possível criar um link com encurtamento já existente.
- [x] Deve ser possível deletar um link.
- [x] Deve ser possível obter a URL original por meio do encurtamento.
- [x] Deve ser possível listar todas as URL's cadastradas.
- [x] Deve ser possível incrementar a quantidade de acessos de um link.
- [x] Deve ser possível baixar um CSV com o relatório dos links criados.
- [x] Aplicação SPA React com Vite.
- [x] Interface fiel ao Figma.
- [x] Boa UX (empty states, loading, bloqueio de ações por estado).
- [x] Responsividade para desktop e mobile.

## Referência

- Iconografia: https://phosphoricons.com/
