# WI-TASK-002 — Editar e excluir tarefas

- **Identificador do item:** WI-TASK-002.

- **Objetivo:** alterar ou excluir tarefas com autorização e consistência.
- **Módulo responsável:** Tasks.
- **Requisitos relacionados:** TASK-002.
- **Dependências:** Household, [ADR-005](../decisions/ADR-005-tarefas-e-tempo-real.md).
- **Escopo:** edição, exclusão conforme política aprovada e tratamento de conflito.
- **Critérios de aceitação:** critérios de TASK-002 atendidos sem alteração parcial indevida.
- **Testes necessários:** edição válida/inválida; não membro; tarefa inexistente; operações concorrentes.
- **Status:** DONE.
- **Resultado:** edição de título/data e exclusão definitiva limitadas por RLS a membros do Household; campos de autoria não são atualizáveis pelo cliente.
- **Validação:** build, lint e testes Vitest concluídos; autorização comportamental entre contas fica na etapa 09.
