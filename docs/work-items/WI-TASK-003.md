# WI-TASK-003 — Conclusão, reabertura e progresso

- **Identificador do item:** WI-TASK-003.

- **Objetivo:** concluir e reabrir tarefas e manter o progresso diário correto.
- **Módulo responsável:** Tasks.
- **Requisitos relacionados:** TASK-004, TASK-005, TASK-006.
- **Dependências:** Household, Realtime, [ADR-005](../decisions/ADR-005-tarefas-e-tempo-real.md).
- **Escopo:** transições de estado, autoria, instante, concorrência e cálculo do progresso.
- **Critérios de aceitação:** critérios relacionados atendidos; autoria simultânea não é sobrescrita indevidamente.
- **Testes necessários:** conclusão/reabertura; progresso vazio e preenchido; isolamento; concorrência.
- **Status:** DONE.
- **Resultado:** conclusão/reabertura transacionais com autoria e instante do servidor; primeira autoria preservada; progresso derivado; mudanças publicadas no Supabase Realtime.
- **Validação:** build, lint, testes locais e implantação de tabela/RPC/RLS/publicação conferidos. Concorrência e entrega com duas sessões ficam na etapa 09.
