# WI-INTEGRATION-001 — Validação de Household e isolamento

- **Identificador do item:** WI-INTEGRATION-001.
- **Objetivo:** validar os fluxos compartilhados e as políticas de acesso com sessões autenticadas distintas.
- **Módulo responsável:** Integração (Household, Users e Authentication).
- **Requisitos relacionados:** HOUSEHOLD-001, HOUSEHOLD-002, HOUSEHOLD-003, USER-001, USER-002.
- **Dependências:** Google OAuth configurado no Supabase; duas contas de teste; etapa 05 implantada.
- **Escopo:** criar ambiente, emitir e aceitar convite, validar limites, acesso permitido/negado, uso repetido/concorrente de convite e isolamento de perfis/ambientes.
- **Critérios de aceitação:** duas sessões autenticadas concluem o fluxo; membro acessa apenas seu Household; não membro e usuário anônimo não obtêm dados; convites expirados, repetidos e concorrentes não criam associações inválidas; nenhuma conta de teste ou dado temporário permanece ao final.
- **Testes necessários:** integração ponta a ponta com duas contas e verificação de limpeza dos dados de teste.
- **Status:** TODO.
- **Observação:** a etapa 05 foi entregue com testes locais e implantação/configuração remota verificadas. Este item cobre a validação comportamental com identidades reais, prevista para a etapa 09.
