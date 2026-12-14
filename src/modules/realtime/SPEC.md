# Realtime — especificação

## Objetivo e limites

Propagar alterações relevantes a clientes conectados e recuperar sincronização após interrupção. Módulos de domínio validam e persistem mudanças; Realtime transporta notificações e estado de conexão.

## Requisitos

### REALTIME-001 — Receber atualização publicada

**Entrada:** evento conforme contrato público. **Saída:** notificação aos assinantes autorizados.

**Critérios:**
- [ ] Evento é associado ao escopo correto.
- [ ] Cliente não recebe eventos de ambiente sem autorização.
- [ ] Evento repetido não causa corrupção de estado no consumidor.
- [ ] Falha de transporte não reverte a alteração persistida.

**Cenários:** entrega; escopo incorreto; duplicata; transporte indisponível.

### REALTIME-002 — Reconectar e recuperar dados

**Entrada:** conexão interrompida e estado necessário à retomada. **Saída:** conexão restabelecida e cliente sincronizado.

**Critérios:**
- [ ] Estado de conexão é observável pelo cliente.
- [ ] Reconexão tenta recuperar-se de interrupção transitória.
- [ ] Após reconexão, alterações perdidas são recuperadas ou dados atuais são consultados pela interface de domínio.
- [ ] A recuperação respeita autorização vigente.

**Cenários:** interrupção breve; falha prolongada; atualização durante desconexão; sessão revogada.

## Dependências, estados e erros

Dependências: Shared e contratos públicos de módulos de domínio. Estados: desconectado, conectando, conectado e recuperando. Provedor, ordenação e garantias de entrega dependem da stack. Erros de conexão devem ser observáveis e recuperáveis sem expor dados de outros ambientes.
