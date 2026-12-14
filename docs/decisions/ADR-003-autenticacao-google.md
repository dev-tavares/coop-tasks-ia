# ADR-003 — Autenticação somente com Google

- **Status:** Aceita.
- **Contexto:** O usuário escolheu login pela conta Google para simplificar o acesso ao Coop Tasks.
- **Problema:** Integrar login sem senha própria e evitar credenciais OAuth no cliente.
- **Alternativas consideradas:** E-mail e senha; login social por Google; oferecer ambos.
- **Decisão:** Usar Supabase Auth com Google OAuth como único método de login visível. O primeiro login cria a identidade Supabase. Manter sessão e logout pelo Supabase. Recuperação de acesso não se aplica ao fluxo inicial.
- **Justificativa:** Reutiliza Auth aprovado e delega credenciais ao provedor, com pouco código próprio.
- **Consequências:** É necessário configurar Client ID e Secret do Google no Supabase, callback no Google Cloud e URLs permitidas no Supabase. O secret fica apenas no Supabase. Contas antigas criadas somente com senha exigiriam estratégia de vinculação ou migração antes da troca em produção.
