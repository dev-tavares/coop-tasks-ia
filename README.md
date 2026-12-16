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

Para desenvolvimento local, copie `.env.example` para `.env` e preencha a URL e a chave publicável do projeto. Ative `VITE_GOOGLE_OAUTH_ENABLED=true` somente depois de configurar Google OAuth no Supabase, seguindo [este guia](docs/auth/google-oauth-setup.md). Nunca coloque chaves de serviço no cliente.

## Comandos

- `npm run dev` inicia o servidor local.
- `npm run build` valida tipos e gera a versão de produção em `dist/`.
- `npm run lint` verifica o código da aplicação.
- `npm test` executa os testes automatizados; passe o caminho para limitar ao módulo, por exemplo `npm test -- src/modules/tasks/service.test.ts`.
- `npm run check:architecture` verifica imports internos entre módulos e dependências circulares.
- `npm run preview` serve localmente a versão compilada.

Consulte [AGENTS.md](AGENTS.md) para arquitetura, regras de contribuição e documentação por módulo.
Veja o [diagnóstico e passo a passo para finalizar o Coop Tasks](docs/pendencias.md).
Consulte [preparação para publicação](docs/release/deploy.md) para configuração e validações antes do deploy.
