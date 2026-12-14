# Realtime — instruções para agentes

- **Responsabilidade:** conexão, recebimento de eventos, sincronização, reconexão e recuperação.
- **Arquivos:** `SPEC.md`; interface pública no `index` ou equivalente.
- **Dependências permitidas:** Shared e contratos públicos dos módulos produtores/consumidores.
- **Interface pública:** assinar eventos tipados, acompanhar conexão e solicitar recuperação conforme contrato.
- **Regras:** eventos não substituem validação de autorização nem persistência da fonte de verdade.
- **Limites:** não contém regra de tarefa ou Household.
- **Testes:** framework ainda não configurado; ao adotá-lo, cobrir desconexão, reconexão, duplicidade e recuperação.
- **Relacionado:** [mapa de módulos](../../../docs/architecture/modules.md).
