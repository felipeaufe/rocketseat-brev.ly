# Brev.ly

Aplicação full stack para encurtamento e gerenciamento de URLs, composta por:

- Frontend SPA em React + Vite.
- Backend API em Fastify + Drizzle + PostgreSQL.

## Objetivo do projeto

Este projeto implementa o desafio Brev.ly da Rocketseat, permitindo:

- Criar links encurtados.
- Listar links cadastrados.
- Redirecionar para URL original via slug.
- Remover links.
- Incrementar contagem de acessos.
- Exportar relatório CSV com links cadastrados.

## Estrutura do repositório

```text
.
├─ backend/   # API Fastify + Drizzle + Postgres
└─ frontend/  # SPA React + Vite
```

## Requisitos funcionais (referência do desafio)

### Frontend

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

### Backend

- [x] Deve ser possível criar um link.
- [x] Não deve ser possível criar um link com URL encurtada mal formatada.
- [x] Não deve ser possível criar um link com URL encurtada já existente.
- [x] Deve ser possível deletar um link.
- [x] Deve ser possível obter a URL original por meio da URL encurtada.
- [x] Deve ser possível listar todas as URL's cadastradas.
- [x] Deve ser possível incrementar a quantidade de acessos de um link.
- [x] Deve ser possível exportar os links criados em CSV.
- [x] O CSV deve ser acessível por CDN (Cloudflare R2/S3 compatível).
- [x] O nome do arquivo exportado deve ser aleatório e único.
- [x] A listagem para exportação deve ser performática.
- [x] O CSV deve conter URL original, URL encurtada, acessos e data de criação.

## Tecnologias

- Frontend: TypeScript, React, Vite, React Hook Form, Zod, Zustand, Tailwind CSS.
- Backend: TypeScript, Fastify, Drizzle ORM, PostgreSQL, Zod, Vitest.
- Infra: Docker Compose (PostgreSQL local).

## Como executar

- Para executar a API: veja `backend/README.md`.
- Para executar a aplicação web: veja `frontend/README.md`.

## Referências

- Desafio: https://docs-rocketseat.notion.site/Desafio-Fase-1-Brev-ly-1a8395da577080649fb5d515416e9e34
- Iconografia: https://phosphoricons.com/
