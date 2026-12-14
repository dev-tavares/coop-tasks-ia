# Configurar login Google

O app inicia Google OAuth pelo Supabase Auth. A configuração é feita nos painéis Google Cloud e Supabase.

1. No Google Cloud, crie um cliente OAuth do tipo **Aplicação Web** e configure a tela de consentimento. Em modo de teste, adicione as contas Google permitidas como testadoras.
2. Adicione `http://localhost:5173` como origem JavaScript e, quando existir, o domínio publicado do app.
3. No Supabase, abra **Authentication → Sign In / Providers → Google** e copie o callback exibido.
4. Adicione esse callback em **Authorized redirect URIs** do cliente OAuth do Google.
5. Copie Client ID e Client Secret do Google para as configurações do provedor Google no Supabase e habilite-o.
6. No Supabase, inclua na lista de redirect URLs as origens local e publicada e a URL de Codespaces usada para testar, se aplicável.
7. Confirme que `.env` contém `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY` do projeto.
8. Reinicie `npm run dev` e teste **Continuar com Google**.

Não coloque o Client Secret do Google ou uma chave `sb_secret_...` no frontend, em `.env` do frontend ou no Git. O app usa apenas a chave publicável.

Referências: [Login Google no Supabase](https://supabase.com/docs/guides/auth/social-sign-in/auth-google) e [URLs de redirecionamento](https://supabase.com/docs/guides/auth/redirect-urls).
