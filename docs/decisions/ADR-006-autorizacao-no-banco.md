# ADR-006 — Autorização e RPCs transacionais no Supabase

- **Status:** Aceita.
- **Contexto:** RLS precisa verificar associação em Household; operações de criação/aceitação de convite e transições de tarefa devem ser transacionais e registrar identidade/horário no servidor.
- **Problema:** Consultas em cadeia pela aplicação não garantem isolamento nem resolvem concorrência entre solicitações simultâneas.
- **Alternativas consideradas:** autorização só no cliente; policies sem helper; RPCs `SECURITY INVOKER`; RPCs `SECURITY DEFINER` com privilégios restritos.
- **Decisão:** policies chamam `private.is_household_member`, com `search_path` vazio e grants limitados. RPCs de escrita ficam no schema público porque são chamadas pelo Supabase RPC, usam `SECURITY DEFINER` com `search_path` vazio, validam `auth.uid()` e associação ao Household e não podem ser executadas por `anon` ou `public`. Privilégios de tabela são mínimos e RLS permanece ativa.
- **Justificativa:** políticas centralizam o isolamento; bloqueios/updates SQL garantem transações e autoria confiável do servidor.
- **Consequências:** o Supabase Database Linter sinaliza como warning os RPCs `SECURITY DEFINER` intencionais por serem executáveis por `authenticated`. Revisar cada função com qualquer alteração; manter schema privado para helper de autorização e documentar os warnings esperados. Não remover o RLS nem expor schemas internos na API.
