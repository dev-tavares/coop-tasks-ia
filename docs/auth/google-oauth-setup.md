# Configurar login Google

O app inicia Google OAuth pelo Supabase Auth. A configuração é feita nos painéis Google Cloud e Supabase.

1. No Google Cloud, crie um cliente OAuth do tipo **Aplicação Web** e configure a tela de consentimento. Em modo de teste, adicione as contas Google permitidas como testadoras.
2. Adicione `http://localhost:5173` como origem JavaScript e, quando existir, o domínio publicado do app.
3. No Supabase, abra **Authentication → Sign In / Providers → Google**. O callback deste projeto é `https://tqqhwqylcccmsltsjdgb.supabase.co/auth/v1/callback`; confirme no painel antes de copiar.
4. Adicione esse callback em **Authorized redirect URIs** do cliente OAuth do Google.
5. Copie Client ID e Client Secret do Google para as configurações do provedor Google no Supabase e habilite-o.
6. No Supabase, inclua `http://localhost:5173/**` na lista de redirect URLs; acrescente a URL de Codespaces e a origem publicada HTTPS quando existirem.
7. `.env` local deste workspace já está configurado com a URL e a chave publicável do projeto. Em outro clone, copie `.env.example` e preencha `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`.
8. Depois de habilitar Google no Supabase, defina `VITE_GOOGLE_OAUTH_ENABLED=true` no `.env` e no ambiente de build publicado. Reinicie `npm run dev` e teste **Continuar com Google**.

Não coloque o Client Secret do Google ou uma chave `sb_secret_...` no frontend, em `.env` do frontend ou no Git. O app usa apenas a chave publicável.

## Estado atual

O login Google e o convite funcionaram em [produção](https://coop-tasks-ia.vercel.app/). Use essa origem como Site URL e origem JavaScript. Confira os retornos permitidos com e sem convite. Para as validações restantes, veja [WI-AUTH-001](../work-items/WI-AUTH-001.md).

Referências: [Login Google no Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) e [URLs de redirecionamento](https://supabase.com/docs/guides/auth/redirect-urls).
