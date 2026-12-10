# clone-tabnews-ia

Clone do [TabNews](https://tabnews.com.br), site de conteúdos sobre tecnologia e programação, construído com a ajuda de agentes de IA para implementar os recursos dele.

## Stack

- Next.js 16 com App Router
- React 19

## Comandos

- `npm run dev`: inicia o servidor de desenvolvimento
- `npm run build`: gera o build de produção
- `npm start`: serve o build de produção
- `npm run services:up`: sobe o PostgreSQL local no Docker (credenciais em `.env.development`)
- `npm test`: sobe o banco, gera o build e roda os testes com Vitest

## Regras

- Toda rota (página ou API) precisa de um teste E2E em `tests/`, que faz a requisição ao servidor real (`next start`) e usa o banco de dados real, sem mocks.
