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

## Dependências, estados e erros

Dependências externas são escolhidas junto com a stack e registradas em ADR quando relevantes. Não há estados de negócio neste módulo. Falhas técnicas devem ser tipadas/documentadas sem ocultar a causa nem dados sensíveis.
