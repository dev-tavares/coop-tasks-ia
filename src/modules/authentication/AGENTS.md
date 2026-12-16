# Authentication — instruções para agentes

- **Responsabilidade:** login Google (incluindo criação no primeiro acesso), logout e gerenciamento de sessão.
- **Arquivos:** `SPEC.md`, `service.ts`, `AuthProvider.tsx` e `AuthenticationScreen.tsx`.
- **Dependências permitidas:** Shared. Users e Household não devem ser absorvidos por este módulo.
- **Interface pública:** exportações de `index.ts`: `AuthProvider`, `useAuth`, `AuthenticationScreen`, `signInWithGoogle` e `signOut`.
- **Regras:** identidade autenticada não implica autorização em um Household. Login é somente por Google no escopo atual. `VITE_GOOGLE_OAUTH_ENABLED` só ativa o botão após o provedor estar configurado no Supabase. Não coloque o segredo OAuth Google no cliente.
- **Limites:** não gerencia perfil, membros, convites ou tarefas.
- **Testes:** `npm run test -- src/modules/authentication/service.test.ts`.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md), [configuração Google OAuth](../../../docs/auth/google-oauth-setup.md), [ADR-003](../../../docs/decisions/ADR-003-autenticacao-google.md).
