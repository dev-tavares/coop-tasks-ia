# Tasks — especificação

## Objetivo e limites

Gerenciar tarefas compartilhadas, sua conclusão e o progresso diário. Household decide autorização. Realtime entrega mudanças aos clientes, mas não é fonte da regra nem do estado da tarefa.

## Requisitos

### TASK-001 — Criar tarefa

**Entrada:** ambiente, identidade autenticada e dados da tarefa. **Saída:** tarefa criada.

**Critérios:**
- [ ] Usuário autenticado e autorizado no ambiente.
- [ ] Dados obrigatórios são validados.
- [ ] Criador e ambiente ficam associados no servidor.
- [ ] Usuário sem acesso não cria tarefa no ambiente.

**Cenários:** criação válida; entrada inválida; sem sessão; não membro.

### TASK-002 — Editar e excluir tarefa

**Entrada:** identificador da tarefa, identidade e alteração ou comando de exclusão. **Saída:** estado atualizado.

**Critérios:**
- [ ] Tarefa inexistente retorna erro identificável.
- [ ] Apenas membro autorizado do ambiente pode alterar ou excluir.
- [ ] Entrada inválida não persiste alteração parcial.
- [ ] Exclusão segue política definida antes de implementação.

**Cenários:** edição válida; tarefa inexistente; não membro; concorrência; exclusão conforme política.

### TASK-003 — Consultar tarefas por data

**Entrada:** ambiente autorizado e data/período. **Saída:** tarefas correspondentes.

**Critérios:**
- [ ] Resultado contém apenas tarefas do ambiente autorizado.
- [ ] Limites de data e fuso horário têm comportamento documentado.
- [ ] Ambiente sem tarefas retorna coleção vazia.

**Cenários:** dia com tarefas; dia vazio; não membro; limites de data.

### TASK-004 — Concluir tarefa

**Entrada:** tarefa e identidade autenticada. **Saída:** tarefa concluída.

**Critérios:**
- [ ] A tarefa existe e usuário pertence ao ambiente.
- [ ] Estado passa a concluído.
- [ ] Identificador de quem concluiu e instante são registrados pelo servidor.
- [ ] Operações simultâneas não substituem indevidamente a autoria da primeira conclusão.
- [ ] Progresso diário reflete a conclusão.
- [ ] Mudança fica disponível para publicação em tempo real pelo contrato acordado.

**Cenários:** conclusão válida; tarefa inexistente; não membro; repetição; duas conclusões simultâneas.

### TASK-005 — Reabrir tarefa

**Entrada:** tarefa concluída e identidade autorizada. **Saída:** tarefa pendente.

**Critérios:**
- [ ] Apenas membro autorizado pode reabrir.
- [ ] Estado de conclusão e autoria anterior seguem política documentada.
- [ ] Progresso diário é recalculado.

**Cenários:** reabertura válida; tarefa pendente; não membro; concorrência.

### TASK-006 — Calcular progresso diário

**Entrada:** conjunto autorizado de tarefas e período. **Saída:** totais e proporção definidos.

**Critérios:**
- [ ] Numerador e denominador são definidos na regra do produto.
- [ ] Tarefas de outro ambiente não entram no cálculo.
- [ ] Conclusão ou reabertura atualiza o resultado.
- [ ] Dia sem tarefas tem resultado definido.

**Cenários:** nenhuma tarefa; todas pendentes; todas concluídas; alteração de estado; isolamento.

## Dependências, estados e erros

Dependências planejadas: Authentication, Household e Shared. Estados mínimos: pendente e concluída. Campos, recorrência, fuso, exclusão e definição matemática do progresso precisam de decisão. Erros distinguem validação, inexistência, autenticação, autorização e conflito concorrente.
