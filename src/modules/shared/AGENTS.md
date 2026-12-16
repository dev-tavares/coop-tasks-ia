# Shared — instruções para agentes

- **Responsabilidade:** recursos técnicos usados por mais de um módulo, como configuração, persistência compartilhada, utilitários e erros comuns.
- **Arquivos:** `SPEC.md`, `index.ts` `supabase.ts`, `BottomSheet.tsx`, `Icon.tsx` e `CoupleMascot.tsx` com `mascot.css`.
- **Dependências permitidas:** bibliotecas externas necessárias.
- **Interface pública:** `getSupabaseClient`, `Brand`, `Icon`, `BottomSheet` e `CoupleMascot`, exportados por `index.ts`.
- **Regras:** confirmar uso compartilhado antes de mover algo para cá; manter o módulo sem regras de domínio.
- **Limites:** não criar conveniência genérica prematura nem concentrar casos de uso.
- **Testes:** `npm test -- src/modules/shared`. Verificar diálogos com teclado e movimento reduzido.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md).
