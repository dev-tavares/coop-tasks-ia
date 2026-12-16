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
- Acesso Google, persistência após recarregar e aceitação de convite em produção confirmados. Após a v0.1.0, o usuário confirmou que saiu e entrou novamente com sucesso.
- Falta verificar a tela após recarregar sem sessão e a repetição do logout com a sessão já encerrada.
