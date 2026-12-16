# WI-USER-001 — Perfil do usuário

- **Identificador do item:** WI-USER-001.
- **Objetivo:** permitir consultar e editar o nome de exibição do próprio usuário.
- **Módulo responsável:** Users.
- **Requisitos relacionados:** USER-001, USER-002.
- **Dependências:** Authentication, Shared e Supabase Auth configurado.
- **Escopo:** serviço, tela de perfil, iniciais visuais, tabela com RLS e testes do serviço.
- **Critérios de aceitação:** requisitos implementados; leitura e escrita limitadas ao usuário autenticado; entradas inválidas não persistem.
- **Testes necessários:** validar nome, iniciais, consulta do perfil próprio e rejeição de entrada inválida; testar RLS no Supabase remoto após aplicar migração.
- **Status:** DONE.
- **Validação local:** `npm run build`, `npm run lint` e `npm test -- --run` aprovados (15 testes na suíte atual).
- **Validação remota:** tabela `public.user_profiles` existe; RLS está ativa; políticas SELECT/INSERT/UPDATE restringem `user_id` a `auth.uid()`; `anon` não tem SELECT e `authenticated` tem SELECT/INSERT/UPDATE.
- **Validação final entre contas:** planejada na etapa 09 em `WI-INTEGRATION-001`; requer OAuth ativo e duas sessões autenticadas.
