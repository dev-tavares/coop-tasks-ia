# Coop Tasks — Guia para agentes

## Ponto de entrada

Leia este arquivo primeiro. O Coop Tasks é um checklist compartilhado para casais. Cada pessoa usa seu celular para consultar e atualizar tarefas, vendo o que foi feito e o que falta. O README atual resume esse objetivo.

Stack aprovada em `docs/decisions/ADR-002-stack-inicial.md`: React + TypeScript + Vite, Supabase (PostgreSQL, Auth e Realtime), interface responsiva e npm. Use o cliente Supabase pela interface pública de Shared. Nunca inclua chaves privilegiadas no cliente.

## Objetivo de arquitetura

Construir um monólito modular organizado por domínio, simples de manter e testar. Facilitar trabalho de agentes com contexto reduzido: localizar o módulo, ler apenas sua especificação e dependências pertinentes, fazer uma mudança pequena e validar os critérios relacionados.

Não introduza microsserviços, camadas ou abstrações sem necessidade concreta. Não crie diretórios vazios. Use `Shared` somente para recursos realmente comuns, sem regras de negócio.

## Mapa de módulos

| Módulo | Responsabilidade |
|---|---|
| `Authentication` | Cadastro, login, logout e sessões. Recuperação de acesso depende de aprovação de escopo. |
| `Users` | Perfil, nome de exibição, identificação visual e consulta de dados do usuário. |
| `Household` | Ambiente compartilhado, convites, membros, associação e autorização de acesso. |
| `Tasks` | Criar, editar, excluir, concluir e reabrir tarefas; consulta por data, autoria e progresso diário. |
| `Realtime` | Conexão, eventos, sincronização, reconexão e recuperação após perda de conexão. |
| `Shared` | Infraestrutura, configuração, utilitários, erros comuns e componentes genuinamente reutilizados. |

Especificações funcionais devem ficar em `src/modules/<modulo>/SPEC.md`. Instruções locais ficam em `src/modules/<modulo>/AGENTS.md`. O mapa de dependências entre módulos deve ficar em `docs/architecture/modules.md`. Cada módulo expõe uma interface pública, indicada por seu `index` ou equivalente da stack.

## Limites e contratos

- Um módulo importa outro somente pela interface pública deste.
- Não importe arquivos internos de outro módulo.
- Registre dependências autorizadas em `docs/architecture/modules.md` e no `AGENTS.md` do módulo consumidor.
- Evite ciclos e duplicação de regras de negócio.
- Avalie consumidores antes de alterar um contrato público.
- Mantenha regras de domínio no módulo responsável. `Shared` não decide políticas de negócio.
- Adicione verificações automatizadas de dependências se a stack escolhida oferecer uma opção simples e útil.
- Para comportamentos ainda ausentes de `SPEC.md`/ADR, não invente regra de produto: registre decisão ou questão antes de codificar. Decisões iniciais de Household e Tasks estão nos ADRs 004 e 005.

## Como localizar e implementar uma tarefa

1. Leia este guia e identifique o módulo pelo domínio afetado.
2. Leia o `AGENTS.md` e o `SPEC.md` desse módulo.
3. Consulte apenas interfaces e documentação das dependências necessárias.
4. Localize o identificador permanente do requisito e seus critérios de aceitação.
5. Faça a menor alteração coerente dentro do módulo responsável.
6. Verifique impactos nos contratos públicos e nos consumidores relevantes.
7. Execute os testes aplicáveis à mudança, incluindo o teste isolado do módulo quando disponível.
8. Atualize especificações, instruções e item de trabalho se o comportamento ou escopo mudou.
9. Registre no resumo da tarefa o que mudou e quais validações foram executadas.

Evite ler o repositório inteiro sem necessidade, refatorar áreas alheias, alterar arquivos não relacionados, formatar o projeto todo, adicionar dependências sem justificativa ou reescrever comportamento funcional fora do escopo. Não declare concluído um critério que não foi verificado.

## Requisitos e rastreamento

Use identificadores estáveis por domínio, por exemplo `AUTH-001`, `USER-001`, `HOUSEHOLD-001`, `TASK-001` e `REALTIME-001`. Uma vez publicado, não reutilize um identificador, mesmo que o requisito seja removido. Cada requisito deve ter critérios verificáveis e cenários de teste na especificação do módulo.

Itens pequenos de desenvolvimento ficam em `docs/work-items/WI-<DOMÍNIO>-<NÚMERO>.md` e usam prefixo `WI-` para não colidir com IDs permanentes de requisitos. Cada item informa identificador, objetivo, módulo responsável, requisitos relacionados, dependências, escopo, critérios de aceitação, testes necessários e estado. Estados permitidos: `TODO`, `IN_PROGRESS`, `BLOCKED`, `DONE`. Só marque `DONE` após verificar os critérios aplicáveis.

## Testes e validação

Planeje testes unitários ou de serviço isolados por módulo, testes de integração entre contratos e testes dos fluxos principais. Inclua validações de isolamento de dados entre ambientes compartilhados e alterações simultâneas nas operações afetadas. Não exija subir a aplicação inteira se o teste isolado cobrir o comportamento.

Comandos disponíveis: `npm install`, `npm run dev`, `npm run build`, `npm run lint`, `npm test`, `npm run check:architecture` e `npm run preview`. Vitest permite executar um módulo por caminho, por exemplo `npm test -- src/modules/tasks/service.test.ts`.

## Documentação e decisões

- Mantenha este arquivo conciso como índice e contexto global. Detalhes de comportamento pertencem aos `SPEC.md` dos módulos.
- Cada módulo mantém seu `AGENTS.md` com responsabilidade, arquivos relevantes, dependências permitidas, interface pública, limites e testes locais, sem copiar este guia.
- `docs/architecture/modules.md` descreve dependências e contratos entre módulos.
- `docs/work-items/` contém trabalho rastreável e incremental.
- `docs/decisions/` contém ADRs com contexto, problema, alternativas, decisão, justificativa e consequências.
- Atualize documentação junto com mudanças de requisitos, contratos, comandos ou decisões. Prefira corrigir a fonte existente a duplicar informação.

## Roadmap proposto

1. Documentação e arquitetura.
2. Estrutura inicial do projeto.
3. Autenticação.
4. Usuários.
5. Ambiente compartilhado.
6. Gerenciamento de tarefas.
7. Interface principal.
8. Sincronização em tempo real.
9. Testes de integração e revisão.
10. Preparação para publicação.

Cada etapa deve ter critérios de conclusão registrados antes de ser considerada pronta. A ordem pode respeitar dependências, mantendo entregas pequenas e verificáveis.

## Estado atual e decisões pendentes

- O README descreve o produto como checklist de tarefas para casais com atualização compartilhada.
- Stack aprovada e aplicação funcional implementada. `.env.example` documenta variáveis; `.env` local nunca deve ser commitado.
- Migrações SQL do Supabase ficam em `supabase/migrations/`; confira RLS, grants, RPCs e publicação Realtime após migrações. RPCs `SECURITY DEFINER` intencionais e warnings esperados estão documentados em ADR-006.
- A recuperação de acesso está fora do escopo até aprovação explícita.
- A direção é monólito modular. O scaffold usa React + TypeScript + Vite e separa código por módulos em `src/modules/`.
- Regras iniciais de tarefas e Realtime estão em `docs/decisions/ADR-005-tarefas-e-tempo-real.md` e `src/modules/tasks/SPEC.md`.
- OAuth requer credenciais de cliente fornecidas pelo Google Cloud; nunca guarde o Client Secret no frontend.
