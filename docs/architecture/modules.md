# Mapa de módulos

Este documento registra os limites e dependências planejados. A estrutura física final depende da stack aprovada.

| Módulo | Dono das regras | Interface pública planejada | Dependências permitidas |
|---|---|---|---|
| Authentication | Cadastro, credenciais e sessão | operações de autenticação e consulta de sessão | Shared |
| Users | Perfil e identidade visual | consultar e atualizar perfil próprio | Authentication, Shared |
| Household | Ambiente de duas pessoas, convites, membros e autorização | operações de ambiente e consulta de associação | Authentication, Shared |
| Tasks | Ciclo de vida e progresso de tarefas | casos de uso e consultas de tarefas | Authentication, Household, Shared |
| Realtime | Transporte de eventos, conexão e recuperação | assinatura/publicação de eventos tipados | contratos públicos dos produtores, Shared |
| Shared | Infraestrutura e utilidades sem domínio | configuração, persistência/conexões e erros comuns | bibliotecas externas |

## Regras

- Consumir outro módulo apenas pela interface pública (`index` ou equivalente).
- Não importar caminhos internos de outro módulo.
- `Realtime` transporta eventos; a regra e a persistência da alteração pertencem ao módulo de domínio produtor.
- `Household` é a fonte da autorização de pertencimento. `Tasks` aplica a autorização consultando sua interface.
- `Authentication` identifica a sessão. `Household` decide acesso ao ambiente compartilhado.
- Shared não conhece nem decide regras de Authentication, Users, Household, Tasks ou Realtime.
- Dependências efetivas e exceções devem ser atualizadas aqui. Evitar ciclos.

## Pontos que exigem decisão antes da implementação

Stack e persistência; estratégia de autenticação; quantidade e papéis de membros; validade e uso de convites; fuso horário e recorrência das tarefas; comportamento de exclusão; provedor e garantias de tempo real. Não codificar suposições sobre esses pontos sem especificação aprovada.
