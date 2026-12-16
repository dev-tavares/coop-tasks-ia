# Household — especificação

## Objetivo e limites

Gerenciar o ambiente que compartilha tarefas e determinar quais identidades podem acessá-lo. Autenticação pertence a Authentication; perfil pertence a Users.

## Requisitos

### HOUSEHOLD-001 — Criar ambiente

**Entrada:** identidade autenticada. **Saída:** ambiente criado e associação do criador.

**Critérios:**
- [ ] Usuário não autenticado não cria ambiente.
- [x] O criador torna-se membro do ambiente criado.
- [x] Restrições de quantidade de ambientes e membros são explícitas antes da implementação.
- [ ] Falha não deixa ambiente parcialmente criado.

**Cenários:** criação válida; usuário sem sessão; falha de persistência.

### HOUSEHOLD-002 — Convidar e aceitar membro

**Entrada:** ambiente, membro autorizado e convite. **Saída:** convite ou associação atualizada.

**Critérios:**
- [ ] Somente membro autorizado emite convite.
- [ ] Convite inválido, expirado ou já utilizado não cria associação.
- [x] Aceitação associa a identidade correta ao ambiente correto.
- [ ] Uso simultâneo do mesmo convite não cria associações duplicadas.

**Cenários:** convite válido; inválido; expirado; repetido; corrida de aceitação.

### HOUSEHOLD-003 — Autorizar acesso ao ambiente

**Entrada:** identidade e ambiente. **Saída:** permitido ou negado.

**Critérios:**
- [x] Membro ativo recebe autorização conforme política definida.
- [ ] Não membro não acessa dados do ambiente.
- [ ] A decisão é consistente para todos os consumidores.

**Cenários:** membro; não membro; ambiente inexistente; associação removida.

### HOUSEHOLD-004 — Identificar integrantes do mesmo espaço

`getMemberNames(client)` chama `household_display_names()` com a sessão atual e entrega nomes de exibição por ID. A tabela de perfis permanece privada. A migração `20261216000100_household_display_names.sql` limita a leitura por `private.is_household_member`, sem parâmetros de identidade ou espaço.

- Testar com dois casais. Cada membro recebe apenas os IDs e nomes do próprio espaço. Uma conta sem espaço recebe zero linhas e uma sessão anônima não pode executar a função.
- Perfis ausentes não geram linhas. Em erro da RPC, devolver mapa vazio e manter as tarefas utilizáveis.

## Dependências, estados e erros

Dependências: Authentication para identidade e Shared para Supabase. O Household aceita até duas pessoas; a conta pode participar de um ambiente por vez. Qualquer membro pode criar convite de uso único com validade de sete dias. Estados do convite: emitido, aceito ou expirado. Remoção de membro fica fora do escopo. RLS limita a consulta a membros e funções transacionais aplicam criação e aceitação com proteção contra concorrência. Erros distinguem não autenticado, não autorizado, convite inválido/expirado, ambiente cheio e conta já associada. Aplicar a migração `20261214000100_create_households.sql` antes do uso remoto.

## Validação

Testes isolados: `npm test -- src/modules/household/service.test.ts`. Duas contas, autorização negada e concorrência real: `docs/work-items/WI-INTEGRATION-001.md`.
