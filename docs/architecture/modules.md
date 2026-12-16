# Mapa de módulos

Este documento registra os limites, contratos e dependências efetivos da aplicação.

| Módulo | Dono das regras | Interface pública planejada | Dependências permitidas |
|---|---|---|---|
| Authentication | Cadastro, credenciais e sessão | operações de autenticação e consulta de sessão | Shared |
| Users | Perfil e identidade visual | consultar e atualizar perfil próprio | Authentication, Shared |
| Household | Ambiente de duas pessoas, convites, membros e autorização | operações de ambiente, associação e `getMemberNames` | Authentication, Shared |
| Tasks | Ciclo de vida e progresso de tarefas | casos de uso, tela e consultas de tarefas | Authentication (identidade), Household (política no banco), Shared, Realtime |
| Realtime | Transporte de eventos, conexão e recuperação | assinatura genérica de mudanças e estado de conexão | Shared |
| Shared | Infraestrutura e utilidades sem domínio | cliente Supabase, marca, ícones, mascotes e diálogos | bibliotecas externas |

`App.tsx` reúne identidade, perfil próprio e membros. Entrega os nomes por ID a `TasksScreen` e ao cabeçalho em `Settings.tsx`. Tokens e fontes locais ficam em `src/index.css`, composição responsiva em `src/App.css`.

## Regras

- Consumir outro módulo apenas pela interface pública (`index` ou equivalente).
- Não importar caminhos internos de outro módulo.
- `Realtime` transporta eventos; a regra e a persistência da alteração pertencem ao módulo de domínio produtor.
- `Household` é a fonte da autorização de pertencimento. `Tasks` aplica a autorização no banco por `private.is_household_member`; não importa código interno do módulo.
- `Authentication` identifica a sessão. `Household` decide acesso ao ambiente compartilhado.
- Shared não conhece nem decide regras de Authentication, Users, Household, Tasks ou Realtime.
- Dependências efetivas e exceções devem ser atualizadas aqui. Evitar ciclos.

## Decisões e implantação

- ADRs: [monólito modular](../decisions/ADR-001-monolito-modular.md), [stack](../decisions/ADR-002-stack-inicial.md), [Google OAuth](../decisions/ADR-003-autenticacao-google.md), [Household](../decisions/ADR-004-household-inicial.md), [Tasks/Realtime](../decisions/ADR-005-tarefas-e-tempo-real.md) e [autorização no banco](../decisions/ADR-006-autorizacao-no-banco.md).
- Migrações ficam em `supabase/migrations/`. Após cada implantação, conferir RLS, grants, RPCs e publicação Realtime.
- Helper de autorização fica no schema `private`. RPCs públicos de escrita são `SECURITY DEFINER` intencionais, com `search_path` vazio, execução negada a `anon`/`public`, checagem de identidade e autorização de Household.
