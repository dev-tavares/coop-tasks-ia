# Shared — instruções para agentes

- **Responsabilidade:** recursos técnicos usados por mais de um módulo, como configuração, persistência compartilhada, utilitários e erros comuns.
- **Arquivos:** `SPEC.md`, `index.ts` e `supabase.ts`.
- **Dependências permitidas:** bibliotecas externas necessárias.
- **Interface pública:** `getSupabaseClient`, exportado por `index.ts`.
- **Regras:** confirmar uso compartilhado antes de mover algo para cá; manter o módulo sem regras de domínio.
- **Limites:** não criar conveniência genérica prematura nem concentrar casos de uso.
- **Testes:** framework ainda não configurado; cobrir configuração ausente e inicialização quando houver uso.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md).
