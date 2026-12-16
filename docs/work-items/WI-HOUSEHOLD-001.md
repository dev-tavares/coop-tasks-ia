# WI-HOUSEHOLD-001 — Ambiente e convite

- **Identificador do item:** WI-HOUSEHOLD-001.

- **Objetivo:** entregar criação do ambiente e associação segura de duas pessoas por convite.
- **Módulo responsável:** Household.
- **Requisitos relacionados:** HOUSEHOLD-001, HOUSEHOLD-002, HOUSEHOLD-003.
- **Dependências:** Authentication, Shared e migração Supabase aplicada.
- **Escopo:** criação, convite de uso único por 7 dias, aceitação e autorização RLS; sem implementação de tarefas.
- **Critérios de aceitação:** criação, convite/aceitação e autorização implementados; limite de membros e isolamento definidos no banco por constraints, funções transacionais e RLS.
- **Testes necessários:** testes locais dos serviços e conferência de implantação/permissões remotas; cenários ponta a ponta de duas contas e concorrência ficam para `WI-INTEGRATION-001` na etapa 09.
- **Status:** DONE.
- **Resultado local:** serviço, interface, migração transacional e RLS implementados.
- **Validação local:** `npm run build`, `npm run lint`, `npm test -- --run` e `npm run check:architecture` aprovados (15 testes na suíte atual).
- **Validação remota:** migração aplicada; as três tabelas existem com RLS ativa; RPCs de criação, convite e aceitação executáveis por `authenticated`, sem execução por `anon`.
- **Validação final ponta a ponta:** planejada para etapa 09 em `WI-INTEGRATION-001`; requer duas sessões autenticadas.
