# WI-AUTH-001 — Login Google e sessão

- **Identificador do item:** WI-AUTH-001.

- **Objetivo:** entregar login com Google, sessão e logout.
- **Módulo responsável:** Authentication.
- **Requisitos relacionados:** AUTH-001, AUTH-002, AUTH-003.
- **Dependências:** Shared; provedor Google habilitado no Supabase.
- **Escopo:** início OAuth Google, retorno à app, sessão e logout.
- **Critérios de aceitação:** login com Google; redirects autorizados; logout e mensagens de falha; segredo protegido.
- **Testes necessários:** início OAuth, erro do provedor e logout.
- **Status:** IN_PROGRESS.
- O Vite carregou `VITE_GOOGLE_OAUTH_ENABLED=true`. Os três testes isolados de autenticação passaram.
- O Supabase confirmou `external.google=true` e respondeu à autorização com HTTP 302 para o Google e o callback deste projeto.
- **Validação local:** `npm run build`, `npm run lint` e `npm test -- src/modules/authentication/service.test.ts`.
- O usuário confirmou acesso após recarregar. O Supabase registrou uma identidade Google com nome, e-mail e sessão. Falta confirmar logout, novo login e retorno com convite.
