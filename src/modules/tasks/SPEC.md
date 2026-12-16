# Tasks — especificação

## Objetivo e limites

Gerenciar tarefas compartilhadas, conclusão, autoria e progresso diário. Household é a fonte de autorização; o banco aplica essa regra por RLS. Realtime só invalida consultas e transporta estado de conexão.

## Requisitos

### TASK-001 — Criar tarefa

**Entrada:** Household, identidade autenticada, título e data local. **Saída:** tarefa persistida.

**Critérios:**
- [x] Título é obrigatório, aparado e limitado a 120 caracteres.
- [x] Data deve ser um dia válido no formato `YYYY-MM-DD`.
- [x] O criador é a identidade autenticada e o banco valida pertencimento ao Household.
- [x] Usuários anônimos e não membros não criam tarefas.

**Cenários:** criação válida; título vazio/longuíssimo; data inválida; sem sessão; não membro.

### TASK-002 — Editar e excluir tarefa

**Entrada:** tarefa, identidade e campos permitidos ou exclusão. **Saída:** tarefa atualizada ou removida.

**Critérios:**
- [x] Título e data podem ser editados por membro do Household.
- [x] Campos de autoria e conclusão não podem ser alterados pela edição comum.
- [x] Exclusão é definitiva, limitada a membros, e não altera tarefas de outro ambiente.
- [x] Entrada inválida não é persistida; inexistência ou falta de acesso retorna erro amigável.

**Cenários:** edição válida/inválida; não membro; inexistente; exclusão permitida/negada.

### TASK-003 — Consultar tarefas por data

**Entrada:** Household autorizado e data de calendário local. **Saída:** tarefas ordenadas por criação.

**Critérios:**
- [x] A consulta filtra pelo Household e data, com RLS limitando resultados a membros.
- [x] Data usa `YYYY-MM-DD` e não sofre conversão de fuso UTC.
- [x] Dia vazio retorna coleção vazia.

**Cenários:** dia com tarefas; dia vazio; data inválida; acesso negado.

### TASK-004 — Concluir tarefa

**Entrada:** tarefa e identidade autenticada. **Saída:** tarefa concluída.

**Critérios:**
- [x] A tarefa existe e o usuário pertence ao Household.
- [x] Estado passa a concluído e o servidor registra usuário e instante.
- [x] Conclusões repetidas são idempotentes e preservam a autoria da primeira.
- [x] Bloqueio de linha serializa chamadas concorrentes.
- [x] Progresso reflete a mudança na próxima consulta.
- [x] A atualização é publicada aos assinantes autorizados.

**Cenários:** conclusão válida; inexistente; não membro; repetida; duas conclusões simultâneas.

### TASK-005 — Reabrir tarefa

**Entrada:** tarefa concluída e identidade autorizada. **Saída:** tarefa pendente.

**Critérios:**
- [x] Apenas membro pode reabrir.
- [x] Reabertura limpa instante e autoria de conclusão; repetir a operação é seguro.
- [x] Progresso reflete a mudança na próxima consulta.

**Cenários:** reabertura válida; tarefa pendente; não membro; concorrência.

### TASK-006 — Calcular progresso diário

**Entrada:** tarefas da data autorizada. **Saída:** quantidade concluída, total e porcentagem inteira.

**Critérios:**
- [x] Progresso é `concluídas / total`, arredondado para porcentagem inteira.
- [x] Tarefas de outro Household não entram no cálculo.
- [x] Conclusão e reabertura alteram o resultado após atualizar a consulta.
- [x] Dia sem tarefas resulta em 0 de 0 e 0%.

**Cenários:** zero tarefas; todas pendentes; todas concluídas; parcial; isolamento.

### TASK-007 — Operar a lista diária no celular

- Abrir na data local, avançar, voltar, tocar na data e retornar a hoje. A lista e o progresso devem acompanhar a data escolhida.
- Verificar criação, edição e exclusão confirmada. Abrir ações pelos três pontos em A fazer e pelo nome em Feitas. Sem nome disponível usar Você ou Par.
- Concluir e reabrir devem mover a tarefa e atualizar total e mascotes. Exibir falhas de conexão e remover o aviso após reconexão.
- De 320 a 1440 px, verificar primeira tarefa visível, ausência de rolagem horizontal e última tarefa acessível acima de Nova tarefa.

## Dependências, estados e erros

Authentication fornece o usuário atual. Household é a fonte da regra de associação, aplicada no banco pelo helper privado `private.is_household_member`; Tasks não importa arquivos internos dele. Shared fornece o cliente Supabase. Realtime é consumido apenas pela interface pública de assinatura. Estados são pendente (`completed_at` nulo) e concluída (`completed_at` preenchido). Reabertura limpa autoria. Erros de validação, autenticação, autorização, inexistência e indisponibilidade são apresentados sem detalhes internos.

## Decisões

Sem recorrência; cada registro é uma tarefa de uma data local. Exclusão definitiva. O progresso não é persistido. Ver [ADR-005](../../../docs/decisions/ADR-005-tarefas-e-tempo-real.md).

## Validação

Testes isolados: `npm test -- src/modules/tasks/service.test.ts`. Testes comportamentais autenticados, concorrência real e isolamento entre duas contas: `docs/work-items/WI-INTEGRATION-001.md`.
