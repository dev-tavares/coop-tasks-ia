# Realtime — instruções para agentes

- **Responsabilidade:** assinar mudanças Postgres, expor conexão e remover assinaturas.
- **Arquivos:** `service.ts`, `index.ts`, `service.test.ts` e `SPEC.md`.
- **Dependências autorizadas:** Shared (cliente Supabase); módulos de domínio chamam a interface pública deste módulo.
- **Interface pública:** `subscribeToTableChanges` recebe canal/tabela/filtro e callbacks; `mapRealtimeStatus` mapeia o estado do SDK.
- **Regras:** evento é invalidação, não estado da verdade; consumidor recarrega via consulta RLS depois de entrar ou reconectar.
- **Limitações:** não contém regras de Tasks ou Household, não guarda estado de negócio e não promete entrega exactly-once.
- **Testes isolados:** `npm test -- src/modules/realtime/service.test.ts`.
- **Documentação relacionada:** [mapa de módulos](../../../docs/architecture/modules.md), [ADR-005](../../../docs/decisions/ADR-005-tarefas-e-tempo-real.md), [validação ponta a ponta](../../../docs/work-items/WI-INTEGRATION-001.md).
