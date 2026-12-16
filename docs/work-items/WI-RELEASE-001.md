# WI-RELEASE-001 — Preparação para publicação

- **Identificador do item:** WI-RELEASE-001.
- **Objetivo:** deixar build e procedimento de deploy reproduzíveis sem expor credenciais.
- **Módulo responsável:** Shared / aplicação.
- **Requisitos relacionados:** Etapa 10 do roadmap; SHARED-001.
- **Dependências:** stack Vite/Supabase; domínio e provedor serão definidos na operação de publicação.
- **Escopo:** instruções de variáveis, build, validação, configuração de SPA, OAuth, RLS e pós-deploy.
- **Critérios de aceitação:** procedimento documentado; segredos privilegiados excluídos do cliente/Git; build e verificações automatizadas executáveis.
- **Testes necessários:** build, lint, testes automatizados e verificação arquitetural.
- **Status:** DONE.
- **Validação:** `docs/release/deploy.md`; `npm run build`, `npm run lint`, `npm test` e `npm run check:architecture` aprovados.
- **Nota operacional:** conectar domínio/host e configurar OAuth requer acesso às contas externas; isso não faz parte da preparação técnica concluída.
