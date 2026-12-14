# ADR-004 — Regras iniciais do Household

- **Status:** Aceita para a primeira versão.
- **Contexto:** O produto compartilha tarefas entre duas pessoas. O módulo precisa de limites claros para ambiente, convite e autorização.
- **Problema:** Definir o comportamento mínimo sem acrescentar papéis ou fluxos administrativos prematuros.
- **Alternativas consideradas:** Limite aberto de membros; grupo de duas pessoas; convites reutilizáveis ou sem expiração.
- **Decisão:** Cada conta pode participar de um Household por vez. O Household aceita duas pessoas. Qualquer membro pode criar um convite de uso único com validade de sete dias. Criação, aceitação e limite de membros são transacionais no banco. Os dados só são visíveis a membros autenticados por RLS. Saída e remoção de membros não entram nesta etapa.
- **Justificativa:** Corresponde ao uso de casal descrito no produto e torna a concorrência de convites verificável.
- **Consequências:** Alterar o limite ou permitir múltiplos ambientes exige migração de banco e revisão das políticas. Convites perdidos podem ser recriados até que o Household seja preenchido.
