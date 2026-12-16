# Shared — especificação

## Objetivo e limites

Oferecer suporte técnico comum aos módulos quando houver necessidade concreta. Não é dono de requisitos de produto nem de regras de negócio.

## Requisitos

### SHARED-001 — Fornecer recursos técnicos compartilhados

**Entrada e saída:** dependem do recurso concreto adotado pela stack.

**Critérios:**
- [ ] Cada recurso exportado tem ao menos um consumidor real e contrato documentado.
- [ ] Nenhum recurso decide regras de Authentication, Users, Household, Tasks ou Realtime.
- [ ] Alterações preservam compatibilidade ou avaliam os consumidores afetados.
- [ ] Erros comuns mantêm contexto suficiente sem expor segredos.

**Cenários:** inicialização/configuração; propagação de erro; compatibilidade de consumidores.

### SHARED-002 — Identidade visual e diálogos

- `CoupleMascot` recebe total, quantidade concluída e percentual de Tasks. Verificar descanso sem tarefas, sono com zero concluídas, despertar até 25%, colaboração até 50%, animação acima de 50% e abraço quando todas estiverem concluídas. Arredondamento para 100% sozinho não basta.
- `BottomSheet` recebe título, conteúdo e ação de fechamento. Verificar foco contido, Escape, fundo e botão de fechar. Bloquear dispensa durante envio sinalizado por `busy`.
- Verificar com movimento reduzido que as poses continuam legíveis e o diálogo fecha sem aguardar animações.

## Dependências, estados e erros

Dependências externas são escolhidas junto com a stack e registradas em ADR quando relevantes. Não há estados de negócio neste módulo. Falhas técnicas devem ser tipadas/documentadas sem ocultar a causa nem dados sensíveis.
