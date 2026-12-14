# Tasks — instruções para agentes

- **Responsabilidade:** ciclo de vida, consulta, autoria e progresso de tarefas.
- **Arquivos:** `SPEC.md`; interface pública no `index` ou equivalente.
- **Dependências permitidas:** Authentication para identidade, Household para autorização, Shared para infraestrutura.
- **Interface pública:** casos de uso e consultas de tarefas; eventos são publicados por contrato.
- **Regras:** verificar pertencimento via Household; registrar autoria no servidor; cálculo de progresso pertence a Tasks.
- **Limites:** não gerencia usuários, membros ou transporte de tempo real.
- **Testes:** framework ainda não configurado; ao adotá-lo, cobrir isolamento, autoria e atualizações concorrentes.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md).
