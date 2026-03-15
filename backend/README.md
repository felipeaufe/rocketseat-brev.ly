# Backend - Brev.ly

API responsável por gerenciar o encurtamento de URLs, redirecionamento e exportação de links em CSV.

## Tecnologias

- TypeScript
- Fastify
- Drizzle ORM
- PostgreSQL
- Vitest

## Pré-requisitos

- Node.js 20+
- pnpm
- Docker e Docker Compose

## Variáveis de ambiente

As variáveis abaixo são validadas em `src/env.ts`:

```env
PORT=3333
CORS_ORIGINS=http://localhost:5173
NODE_ENV=development

DATABASE_URL=postgresql://docker:docker@localhost:5432/brevly

CLOUDFLARE_ACCOUNT_ID=
CLOUDFLARE_ACCESS_KEY_ID=
CLOUDFLARE_SECRET_ACCESS_KEY=
CLOUDFLARE_BUCKET_NAME=
CLOUDFLARE_BUCKET_URL=
```

Crie o arquivo `.env` na pasta `backend` com os valores do seu ambiente.

## Subindo infraestrutura local (PostgreSQL)

Na pasta `backend`, execute:

```bash
pnpm run docker:up
```

Esse comando sobe o Postgres via `docker-compose.yml` na porta `5432`.

## Instalando dependências

```bash
pnpm install
```

## Banco de dados

Gerar migration:

```bash
pnpm run db:generate
```

Aplicar migrations (script obrigatório `db:migrate`):

```bash
pnpm run db:migrate
```

Abrir Drizzle Studio:

```bash
pnpm run db:studio
```

## Executando a API em desenvolvimento

```bash
pnpm run dev
```

API disponível em: `http://localhost:3333`

Swagger UI: `http://localhost:3333/docs`

## Testes

```bash
pnpm run test
pnpm run test:watch
```

## Build

```bash
pnpm run build
```

## Checklist de requisitos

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
