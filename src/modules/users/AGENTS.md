# Users — instruções para agentes

- **Responsabilidade:** perfil, nome de exibição, identificação visual e consulta de dados.
- **Arquivos:** `SPEC.md`, `service.ts`, `ProfileScreen.tsx` e `index.ts`.
- **Dependências permitidas:** interface pública de Authentication para identidade; interface pública de Shared para Supabase.
- `ProfileScreen` comunica o nome persistido via `onSaved` opcional.
- **Interface pública:** `getMyProfile`, `saveMyProfile`, `getInitials` e `ProfileScreen` exportados por `index.ts`.
- **Regras:** obtenha o usuário autenticado por `useAuth`; este módulo é dono dos dados de perfil. RLS deve validar o mesmo `user_id`.
- **Limites:** não gerencia credenciais, Household ou tarefas.
- **Testes:** `npm run test -- src/modules/users/service.test.ts`.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md); migração de banco em `supabase/migrations/`.
