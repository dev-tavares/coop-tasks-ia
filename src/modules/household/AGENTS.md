# Household — instruções para agentes

- **Responsabilidade:** ambientes para duas pessoas, convites, associação, consulta de membros e autorização de acesso.
- **Arquivos:** `SPEC.md`, `service.ts`, `HouseholdScreen.tsx` e a migração em `supabase/migrations/`.
- **Dependências permitidas:** Authentication para identidade e Shared para Supabase.
- `HouseholdScreen` recebe `household` (espaço atual ou null) e `refresh` para atualizar o estado em App após criação ou aceite.
- **Interface pública:** `index.ts` exporta a tela, operações de ambiente e `getMemberNames`. A RPC sem argumentos só retorna IDs e nomes do ambiente da sessão.
- **Regras:** limite de duas pessoas; convite de uso único, válido por sete dias. Banco verifica autorização e concorrência.
- **Limites:** não autentica contas nem implementa tarefas.
- **Testes:** `npm run test -- src/modules/household/service.test.ts`; integração RLS após aplicar migração.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md), [ADR-004](../../../docs/decisions/ADR-004-household-inicial.md).
