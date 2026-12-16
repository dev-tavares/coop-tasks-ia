# Preparação e publicação

## Estado

O app é uma SPA estática gerada pelo Vite. Build local é validado por `npm run build`; saída em `dist/`. Preparação técnica concluída. Nenhum provedor de hospedagem ou domínio está ligado ao repositório, então a publicação operacional ainda não foi feita.

## Configuração necessária

1. No ambiente de build do host, definir `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`; após habilitar o provedor, definir também `VITE_GOOGLE_OAUTH_ENABLED=true`.
2. Ativar Google em Supabase Auth e configurar Client ID/Secret criados no Google Cloud. Manter o Secret somente no Supabase.
3. Configurar o callback do Supabase nos redirects do Google Cloud.
4. Adicionar a origem local e a origem final HTTPS do app na allowlist de redirects do Supabase.
5. Configurar o host para fallback de rotas SPA para `index.html`.
6. Rodar `npm ci`, `npm run lint`, `npm run check:architecture`, `npm test` e `npm run build` no processo de publicação.
7. Conferir as migrações implantadas, RLS, grants e os avisos do Supabase. Nunca expor `service_role` ou `sb_secret_...` no cliente.
8. Após ter duas contas de teste autenticadas, concluir `WI-INTEGRATION-001`; remover os dados de teste.

## Pós-publicação

- Confirmar login e logout Google na origem HTTPS publicada.
- Criar perfil e Household; testar convite e aceitação com duas contas.
- Criar, concluir, reabrir e excluir tarefa; verificar atualização em outro cliente e após reconexão.
- Confirmar isolamento por Household e pelo usuário de perfil.
- Guardar domínio, redirects, origem de deploy e procedimento de rollback no ambiente operacional do projeto.

## Bloqueios atuais

- Google ativo no Supabase. Validar o retorno na origem publicada.
- Falta domínio ou serviço de hospedagem conectado para publicar `dist/`.
- A integração ainda precisa de duas sessões reais.
