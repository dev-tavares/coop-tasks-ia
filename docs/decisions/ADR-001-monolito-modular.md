# ADR-001 — Monólito modular por domínio

- **Status:** Aceita como direção arquitetural. Stack pendente.
- **Contexto:** Coop Tasks é um checklist compartilhado para casais e precisa evoluir com manutenção simples e contexto de leitura pequeno para agentes.
- **Problema:** Separar responsabilidades sem introduzir infraestrutura e custo operacional desnecessários.
- **Alternativas consideradas:** Monólito organizado por domínio; aplicação sem fronteiras explícitas; serviços distribuídos.
- **Decisão:** Adotar monólito modular com Authentication, Users, Household, Tasks, Realtime e Shared. Cada módulo expõe contrato público e mantém suas regras. Dependências são documentadas e não podem formar ciclos.
- **Justificativa:** Mantém implantação simples e permite localizar, testar e alterar funcionalidades por domínio.
- **Consequências:** Contratos públicos precisam ser mantidos; testes devem cobrir módulos isolados e integrações relevantes. A stack definirá os mecanismos concretos. Não criar camadas sem necessidade.
