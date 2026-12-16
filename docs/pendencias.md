# Coop Tasks — Diagnóstico e passo a passo para finalizar

Atualização após a revisão de 16/12/2026 — Google habilitado. Comece pelo primeiro login no passo 4. Os passos 1 a 3 servem para conferir a configuração se houver erro.

## Situação por etapa

O [roadmap](roadmap.md) registra oito etapas concluídas. A tabela abaixo destaca o que ainda precisa de comprovação em uso real.

| Etapa | Entrega | Situação na revisão |
|---|---|---|
| 01 | Documentação e arquitetura | Concluída |
| 02 | React, TypeScript e Vite | Concluída |
| 03 | Autenticação Google | Primeiro login e persistência confirmados. Falta conferir logout e novo login. |
| 04 | Perfil | Falta validar isolamento entre contas |
| 05 | Ambiente compartilhado | Falta validar convites e concorrência |
| 06 | Tarefas | Criação e conclusão pela mesma conta confirmadas. Falta validar autoria entre contas, acesso e alterações simultâneas. |
| 07 | Interface responsiva | Falta revisar as telas autenticadas |
| 08 | Tempo real | Falta verificar exclusões e reconexão em dois dispositivos |
| 09 | Integração e revisão | Fluxo com contas reais depende da etapa 03 |
| 10 | Preparação para publicação | Documentada. Aplicação ainda sem publicação confirmada |

Na revisão inicial, as cinco tabelas estavam com RLS ativa e a tabela `tasks` na publicação Realtime. Havia zero usuários e zero ambientes. Depois da configuração, o Supabase confirmou `external.google=true` e o Vite carregou a opção de login ativa.

## 1. Conferir o cliente no Google Cloud

**Responsável pelo projeto**

1. Abra [Clientes OAuth](https://console.cloud.google.com/auth/clients), selecione o projeto e abra o cliente já criado.
2. Confirme o tipo **Aplicativo da Web**.
3. Em **Origens JavaScript autorizadas**, adicione as origens que serão usadas no desenvolvimento, uma por entrada.

   ```text
   http://localhost:5173
   https://effective-yodel-xq99p4vqpwg26q7p-5173.app.github.dev
   ```

   A segunda origem corresponde ao Codespace da revisão. Se o ambiente mudar, copie o endereço atual da porta 5173 na aba **Portas** e atualize também o passo 3.

4. Em **URIs de redirecionamento autorizados**, registre o callback do Supabase.

   ```text
   https://tqqhwqylcccmsltsjdgb.supabase.co/auth/v1/callback
   ```

5. Salve e tenha o Client ID e o Client Secret disponíveis para o próximo passo.
6. Em [Público-alvo](https://console.cloud.google.com/auth/audience), se o aplicativo estiver em modo de teste, adicione as duas contas Google em **Usuários de teste** e salve.

Consulte o [guia oficial do login Google](https://supabase.com/docs/guides/auth/social-sign-in/auth-google).

## 2. Habilitar Google no Supabase

**Responsável pelo projeto**

1. Abra [Authentication → Sign In / Providers](https://supabase.com/dashboard/project/tqqhwqylcccmsltsjdgb/auth/providers) e selecione **Google**.
2. Ative **Enable Sign in with Google**.
3. Preencha **Client IDs** e **Client Secret** com os valores do cliente Web.
4. Mantenha **Skip nonce checks** desativado e clique em **Save**.

Insira o segredo diretamente no painel do Supabase. Mantenha-o fora do chat, do frontend e do Git.

## 3. Configurar o retorno ao aplicativo

**Responsável pelo projeto**

1. Abra [Authentication → URL Configuration](https://supabase.com/dashboard/project/tqqhwqylcccmsltsjdgb/auth/url-configuration).
2. Em **Site URL**, use temporariamente a origem em que abrirá o aplicativo, sem o sufixo `/**`.
3. Em **Redirect URLs**, adicione individualmente os endereços de desenvolvimento usados no passo 1.

   ```text
   http://localhost:5173/**
   https://effective-yodel-xq99p4vqpwg26q7p-5173.app.github.dev/**
   ```

4. Salve. Confira o retorno pelo link de convite no passo 6.

O Google retorna ao callback do Supabase. O Supabase encaminha o navegador de volta ao Coop Tasks. Consulte o [guia de redirecionamentos](https://supabase.com/docs/guides/auth/redirect-urls).

## 4. Ativar e validar o login

**Agente e titular da conta**

- [x] Confirmar que `/auth/v1/settings` retorna `external.google=true`.
- [x] Ativar `VITE_GOOGLE_OAUTH_ENABLED=true` no ambiente local e confirmar que o Vite carregou a alteração.
- [ ] Abrir o app e clicar em **Continuar com Google**. O titular escolhe a conta e conclui o consentimento.
- [ ] Confirmar o retorno à tela autenticada, a criação da identidade no primeiro acesso e a persistência da sessão após recarregar.
- [ ] Sair, entrar novamente e verificar que cancelar o login não cria sessão nem revela detalhes internos.
- [ ] Registrar os resultados em [WI-AUTH-001](work-items/WI-AUTH-001.md) e atualizar o [guia de configuração](auth/google-oauth-setup.md).

## 5. Resolver pendências técnicas

**Agente de desenvolvimento**

| Prioridade | Pendência | Como verificar a correção |
|---|---|---|
| Alta | Há quatro migrações locais e três no histórico remoto, com versões diferentes. A tabela de perfis existe, mas sua criação não aparece no histórico remoto. | Comparar o esquema e as versões antes de reconciliar o histórico. Confirmar que a próxima implantação não tenta recriar tabelas existentes. |
| Alta | A assinatura filtra por ambiente e a tabela de tarefas usa a identidade de replicação padrão. | Revisar as [limitações de DELETE no Realtime](https://supabase.com/docs/guides/realtime/postgres-changes). Excluir em um dispositivo e confirmar que o outro remove a tarefa sem recarregar e sem receber dados de outro ambiente. |
| Alta | Respostas antigas podem substituir a lista ao mudar de data rapidamente. | Alternar entre dias com a rede lenta e confirmar que a lista e o progresso correspondem à última data selecionada. |
| Alta | A revisão anterior registrou cinco avisos de funções privilegiadas. | Reconsultar os avisos, conferir autorização, permissões e `search_path` conforme o [ADR-006](decisions/ADR-006-autorizacao-no-banco.md). |
| Média | Contagem de membros após aceitar um convite | Confirmar que a tela do criador passa de uma para duas pessoas sem recarregar. |
| Média | Convite inválido | Permitir corrigir ou cancelar a entrada sem sair da página. |
| Média | Autoria das tarefas | Mostrar quem criou e quem concluiu a tarefa, preservando a privacidade dos perfis. |
| Média | Documentação | Conferir as marcações em cada SPEC e item de trabalho com as evidências obtidas. |

## 6. Validar a integração com contas distintas

**Agente e titulares das contas** · [WI-INTEGRATION-001](work-items/WI-INTEGRATION-001.md)

Use dois dispositivos ou perfis de navegador separados. Para testar acesso externo ao casal e disputas pelo mesmo convite, use identidades de teste adicionais.

### Perfil e ambiente compartilhado

- [ ] Entrar com as contas A e B, salvar nomes distintos e confirmar a persistência após recarregar.
- [ ] Criar o espaço com A e gerar um convite. Abrir o link com B desconectada, entrar e aceitar.
- [ ] Confirmar que ambas veem dois membros e que nenhuma pode participar de outro ambiente simultaneamente.
- [ ] Testar convites inválidos, expirados e reutilizados. Em um ambiente com uma vaga, disputar o mesmo convite com duas contas e confirmar uma única aceitação.

### Tarefas e sincronização

- [ ] Criar uma tarefa com A. Conferir em B o título, o dia e a autoria.
- [ ] Editar o título e mover a tarefa de data. Conferir os dois dias nas duas telas.
- [ ] Concluir com B, verificar autoria e horário, reabrir e conferir o progresso diário.
- [ ] Concluir simultaneamente com A e B. Confirmar que a primeira autoria permanece nas duas telas.
- [ ] Desconectar B, alterar tarefas com A e reconectar B. Confirmar a recuperação das mudanças.
- [ ] Excluir uma tarefa e confirmar a remoção nos dois dispositivos.

### Isolamento

- [ ] Confirmar que A não consegue ler ou alterar o perfil de B pelas operações de perfil próprio.
- [ ] Confirmar que uma sessão anônima não obtém dados privados.
- [ ] Usar uma conta de outro ambiente para verificar que leitura, escrita, conclusão e eventos ficam restritos aos membros.
- [ ] Registrar resultados e remover somente as contas e os dados temporários criados para os testes.

## 7. Revisar a interface autenticada

**Agente de desenvolvimento**

- [ ] Conferir celulares pequenos e grandes, tablets e desktop.
- [ ] Testar teclado virtual aberto, títulos longos, edição de data e listas extensas.
- [ ] Revisar estados de carregamento, vazio, falha de rede e reconexão.
- [ ] Conferir contraste, navegação por teclado, foco e tamanho dos controles de toque.

Sugestão para avaliação visual — priorizar a lista diária no celular e deixar perfil e configurações em uma área secundária.

## 8. Consolidar testes e Git

**Agente de desenvolvimento**

A última execução registrada passou em 15 testes de serviço. A revisão encontrou a branch `main` um commit à frente da referência local `origin/main`, com o commit `a0fdd9a` e mudanças posteriores ainda sem commit, incluindo Tasks, Realtime e migrações.

1. Ampliar a cobertura de integração dos cenários do passo 6 e executar as verificações na raiz.

   ```sh
   npm run lint
   npm run check:architecture
   npm test
   npm run build
   git diff --check
   git status -sb
   ```

2. Revisar as alterações e os arquivos novos. Confirmar que o `.env` permanece fora do Git.
3. Registrar os resultados nos itens de trabalho e atualizar o roadmap com os critérios efetivamente verificados.
4. Organizar os commits, conferir o estado atualizado do remoto e sincronizar com o GitHub.

## 9. Publicar e validar em produção

**Agente e responsável pela hospedagem** · [Procedimento de publicação](release/deploy.md)

1. Escolher a hospedagem do frontend. A Vercel é uma opção sugerida. O backend continua no Supabase.
2. Conectar o repositório, configurar o build Vite com `npm run build`, saída em `dist/` e retorno das rotas da SPA para `index.html`.
3. Definir `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY` e, após ativar o provedor, `VITE_GOOGLE_OAUTH_ENABLED=true` no ambiente de build.
4. Gerar a versão publicada e obter sua origem HTTPS.
5. Adicionar essa origem às origens JavaScript do Google. Manter o callback do Supabase configurado no passo 1.
6. Atualizar **Site URL** e os retornos permitidos no Supabase. Usar caminhos exatos em produção e validar o retorno com convite.
7. Validar nos dois celulares o login, a sessão, o convite, a sincronização e o logout. Registrar a URL final e o procedimento para voltar à versão anterior.
