# Users — especificação

## Objetivo e limites

Manter dados de perfil associados à identidade autenticada. Credenciais pertencem a Authentication; vínculos compartilhados pertencem a Household.

## Requisitos

### USER-001 — Consultar perfil

**Entrada:** identidade autenticada. **Saída:** dados de perfil permitidos.

**Critérios:**
- [x] A consulta retorna o perfil associado à identidade autenticada atual.
- [x] Conta sem perfil recebe resultado inicial `null` e pode completar o cadastro de perfil.
- [x] Uma pessoa não solicita perfil de outra pela interface pública.
- [x] Dados do perfil ficam limitados ao usuário proprietário por políticas RLS na migração.

**Cenários:** perfil existente; perfil inicial; acesso não autorizado.

### USER-002 — Atualizar perfil

**Entrada:** campos permitidos do perfil. **Saída:** perfil atualizado.

**Critérios:**
- [x] Apenas o nome de exibição é alterado pela interface pública.
- [x] Entrada inválida é rejeitada antes da persistência.
- [x] Atualização pertence à identidade autenticada.
- [x] Nome de exibição tem entre 1 e 40 caracteres após remover espaços externos.

**Cenários:** atualização válida; campo inválido; usuário não autenticado.

## Dependências, estados e erros

Dependências: Authentication (identidade atual) e Shared (cliente Supabase). O perfil inicial contém nome de exibição. A identificação visual é formada pelas iniciais do nome, sem armazenar um segundo campo. Estados: carregando, perfil existente, perfil inicial e erro. Leitura/escrita são restritas ao próprio usuário por RLS. Erros distinguem validação, autenticação e indisponibilidade sem expor detalhes internos. Aplicar `supabase/migrations/20261214000000_create_user_profiles.sql` antes de usar o perfil com um projeto remoto.

A leitura direta de perfis permanece restrita ao titular. Para mostrar o nome do parceiro, a aplicação consome somente a projeção de nomes de HOUSEHOLD-004.

## Validação

Testes isolados: `npm test -- src/modules/users/service.test.ts`. Isolamento comportamental com duas sessões: `docs/work-items/WI-INTEGRATION-001.md`.
