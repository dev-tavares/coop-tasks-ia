# WI-INTEGRATION-001 — Validação de Household e isolamento

- **Identificador do item:** WI-INTEGRATION-001.
- **Objetivo:** validar os fluxos compartilhados e as políticas de acesso com sessões autenticadas distintas.
- **Módulo responsável:** Integração (Household, Users e Authentication).
- **Requisitos relacionados:** HOUSEHOLD-001, HOUSEHOLD-002, HOUSEHOLD-003, USER-001, USER-002, TASK-001, TASK-002, TASK-004, TASK-005, REALTIME-001, REALTIME-002.
- **Dependências:** Google OAuth configurado no Supabase; duas contas de teste; etapas 05, 06 e 08 implantadas.
- **Escopo:** criar ambiente, emitir e aceitar convite, validar limites, acesso permitido/negado, uso repetido/concorrente de convite, isolamento de perfis/ambientes e sincronização de tarefas.
- **Critérios de aceitação:** duas sessões autenticadas concluem os fluxos; membro acessa apenas seu Household; não membro e usuário anônimo não obtêm dados; convites e conclusões concorrentes preservam invariantes; reconexão recupera estado; nenhuma conta ou dado de teste permanece ao final.
- **Testes necessários:** integração ponta a ponta com duas contas e verificação de limpeza dos dados de teste.
- **Status:** IN_PROGRESS.
- A primeira conta salvou o perfil, criou o espaço e concluiu uma tarefa. O usuário confirmou a persistência após recarregar. O banco confirmou vínculo de proprietário, autoria da criação e da conclusão e horário de conclusão.
- O casal confirmou convite e sincronização de tarefas e progresso em produção. A consulta ao Supabase confirmou convite aceito e espaço com dois membros.
- Restam os cenários de isolamento, concorrência e recuperação descritos em [pendências](../pendencias.md).
