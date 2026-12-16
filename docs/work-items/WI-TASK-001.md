# WI-TASK-001 — Criar e consultar tarefas

- **Identificador do item:** WI-TASK-001.

- **Objetivo:** criar tarefas em ambiente autorizado e consultá-las por data.
- **Módulo responsável:** Tasks.
- **Requisitos relacionados:** TASK-001, TASK-003.
- **Dependências:** Authentication, Household, Shared; [ADR-005](../decisions/ADR-005-tarefas-e-tempo-real.md).
- **Escopo:** criação, validação, autoria e consulta por data.
- **Critérios de aceitação:** requisitos relacionados atendidos; nenhum dado de outro ambiente é retornado.
- **Testes necessários:** criação válida/inválida; usuário sem acesso; consulta vazia e com resultados; isolamento.
- **Status:** DONE.
- **Resultado:** criação, validação do título/data, autoria pelo usuário de sessão e consulta diária implementadas; RLS aplicada no Supabase.
- **Validação:** build, lint e testes Vitest concluídos; verificação autenticada de duas contas fica na etapa 09.
