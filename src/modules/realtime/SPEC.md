# Realtime — especificação

## Objetivo e limites

Transportar eventos Postgres Changes e informar o estado de conexão. Não persiste dados nem contém regras de Tasks ou Household.

## Requisitos

### REALTIME-001 — Receber mudança publicada

**Entrada:** configuração pública de canal, tabela e filtro. **Saída:** callback de invalidação.

**Critérios:**
- [x] Eventos são recebidos por callback sem transportar regra de negócio.
- [x] A interface de domínio filtra por Household e RLS autoriza somente membros.
- [x] Evento repetido só dispara nova consulta e não altera dados localmente.
- [x] Falha de transporte não reverte a gravação no banco.

**Cenários:** evento recebido; escopo filtrado; evento duplicado; canal com falha.

### REALTIME-002 — Reconectar e recuperar dados

**Entrada:** interrupção e restauração do canal. **Saída:** estado observável e consulta atualizada.

**Critérios:**
- [x] Estados `connecting`, `connected` e `disconnected` são expostos.
- [x] Reconexão automática é delegada ao SDK Supabase.
- [x] Toda nova assinatura dispara consulta de recuperação no consumidor.
- [x] Consulta de recuperação usa as políticas RLS vigentes.
- [x] Desmontar o consumidor remove o canal.

**Cenários:** conexão inicial; interrupção; retorno; atualização durante desconexão; desmontagem.

## Dependências, estados e erros

Dependências: Shared para cliente Supabase. Estados são mapeados de `SUBSCRIBED`, `CHANNEL_ERROR`, `TIMED_OUT` e `CLOSED`. O SDK faz a reconexão; o domínio refaz sua consulta para recuperar eventos perdidos. Entrega de eventos não é garantia de persistência.

## Validação

Testes isolados: `npm test -- src/modules/realtime/service.test.ts`. Teste com duas sessões e reconexão autenticada: `docs/work-items/WI-INTEGRATION-001.md`.
