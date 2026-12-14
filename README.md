# Coop Tasks

Checklist compartilhado para casais. Cada pessoa pode consultar e atualizar tarefas pelo celular.

## Requisitos

- Node.js 22.12 ou superior
- npm

## Desenvolvimento local

```sh
npm install
npm run dev
```

O shell visual inicial funciona sem credenciais. Para integrar Supabase, copie `.env.example` para `.env` e preencha a URL e a chave publicável do projeto. Nunca coloque chaves de serviço no cliente.

## Comandos

- `npm run dev` inicia o servidor local.
- `npm run build` valida tipos e gera a versão de produção em `dist/`.
- `npm run lint` verifica o código da aplicação.
- `npm run preview` serve localmente a versão compilada.

Consulte [AGENTS.md](AGENTS.md) para arquitetura, regras de contribuição e documentação por módulo.
