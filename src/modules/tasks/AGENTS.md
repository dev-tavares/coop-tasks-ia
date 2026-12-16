# Tasks — instruções para agentes

- **Responsabilidade:** criar, consultar, editar, excluir, concluir e reabrir tarefas; calcular progresso da data.
- **Arquivos:** `service.ts` (validação e operações), `TasksScreen.tsx` (estado e sincronização), `DayOverview.tsx` (data e progresso), `TaskList.tsx` (listas e autoria), `TaskEditor.tsx` (ações e formulários), `index.ts` (interface), `service.test.ts` e `SPEC.md`.
- **Dependências autorizadas:** Authentication (identidade recebida por props), Household (política `is_household_member` no banco), Shared (cliente Supabase), Realtime (assinatura pública de mudanças).
- `TasksScreen` mantém a assinatura Realtime por espaço. Mudanças de data refazem apenas a consulta. Eventos e reconexões consultam a data atual.
- **Interface pública:** `index.ts` exporta tela, casos de uso, validações e contratos de tarefas.
- **Regras:** datas como dias locais `YYYY-MM-DD`; título aparado de 1 a 120 caracteres; autorização no banco; conclusão e reabertura por RPC transacional; progresso derivado.
- **Limitações:** sem recorrência, exclusão é definitiva, sem fuso configurável e sem regras de tarefas fora do Household.
- **Testes isolados:** `npm test -- src/modules/tasks/service.test.ts`.
- **Documentação relacionada:** [mapa de módulos](../../../docs/architecture/modules.md), [ADR-005](../../../docs/decisions/ADR-005-tarefas-e-tempo-real.md), [validação ponta a ponta](../../../docs/work-items/WI-INTEGRATION-001.md).
