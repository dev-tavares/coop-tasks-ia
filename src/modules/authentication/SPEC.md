# Authentication — especificação

## Objetivo e limites

Permitir que uma pessoa entre com a conta Google e encerre a sessão. O Supabase Auth mantém a sessão e identifica a pessoa. Autorização de acesso a ambientes pertence a Household. Perfil pertence a Users. Cadastro ocorre no primeiro login Google. Login por senha e recuperação de acesso não fazem parte do fluxo atual.

## Requisitos

### AUTH-001 — Criar conta com Google

**Entrada:** autorização da pessoa pela conta Google. **Saída:** conta Supabase criada no primeiro acesso e sessão autenticada.

**Critérios:**
- [x] Usuário que conclui o fluxo Google pela primeira vez recebe uma conta e sessão Supabase.
- [x] O nome e o e-mail retornados pelo provedor ficam disponíveis como metadados da identidade.
- [x] Falhas do provedor não expõem detalhes internos.

**Cenários:** primeiro acesso; retorno de usuário existente; consentimento cancelado; provedor indisponível.

### AUTH-002 — Iniciar sessão

**Entrada:** clique em Continuar com Google. **Saída:** redirecionamento OAuth e sessão autenticada após retorno.

**Critérios:**
- [x] O fluxo solicita o provedor Google.
- [x] O retorno usa a origem atual do app e preserva um convite; a allowlist correspondente está documentada.
- [x] A sessão é atualizada pelo listener público de Authentication após o retorno.
- [x] Falhas não revelam detalhes internos nem criam sessão.

**Cenários:** retorno bem-sucedido; cancelamento; redirect não autorizado; serviço indisponível.

### AUTH-003 — Encerrar sessão

**Entrada:** sessão atual. **Saída:** sessão encerrada.

**Critérios:**
- [ ] A sessão atual deixa de ser aceita após logout bem-sucedido.
- [ ] Repetir logout é tratado de modo seguro e previsível.
- [x] Logout do Supabase é exposto pelo módulo e erro é tratado sem detalhes internos.
- [x] Teste de serviço cobre logout.

**Cenários:** logout válido seguido de novo login (confirmado pelo usuário em produção) e logout com sessão ausente ou já encerrada.

## Dependências, estados e erros

Dependências: Shared e Supabase Auth com provedor Google habilitado. Estados: carregando sessão, sem sessão, redirecionando para Google, autenticado e erro. O SDK gerencia persistência e renovação da sessão. Erros exibidos ao usuário não incluem detalhes internos do provedor. Login por senha e recuperação de acesso ficam fora do escopo atual.

## Validação e configuração externa

Testes isolados: `npm test -- src/modules/authentication/service.test.ts`. O código e cliente local estão prontos; fluxo real de Google depende de Client ID/Secret e allowlist, detalhados em `docs/auth/google-oauth-setup.md`.
