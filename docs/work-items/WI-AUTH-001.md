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
- **Resultado local:** fluxo OAuth Google implementado. Configuração nos painéis externos ainda pendente.
- **Validação local:** `npm run build`, `npm run lint` e `npm run test -- src/modules/authentication/service.test.ts`.
