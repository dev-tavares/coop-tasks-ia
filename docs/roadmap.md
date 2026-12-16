# Roadmap

| Etapa | Entrega | Critério de conclusão |
|---|---|---|
| 01 | Documentação e arquitetura | **Concluída:** módulos, requisitos iniciais, limites, itens, ADRs e stack registrados. |
| 02 | Estrutura inicial | **Concluída:** scaffold React + TypeScript + Vite; shell responsivo; cliente Supabase isolado em Shared; `.env.example`; scripts de desenvolvimento, build, lint e preview. Credenciais reais ficam para a integração. |
| 03 | Autenticação | **Em validação** — primeiro acesso Google e persistência após recarregar confirmados. Falta validar logout e novo login. |
| 04 | Usuários | **Concluída:** serviço, formulário, testes e tabela `user_profiles` com RLS/grants aplicados. A validação entre duas sessões está na etapa 09. |
| 05 | Ambiente compartilhado | **Concluída:** criação, convite de uso único, aceitação, interface e funções transacionais/RLS implantadas; build, lint, testes locais e configuração remota conferidos. Teste ponta a ponta com duas contas e concorrência ficou rastreado na etapa 09. |
| 06 | Tarefas | **Concluída:** CRUD diário, autoria de conclusão, concorrência no banco, progresso e RLS implementados; migração aplicada. Testes comportamentais autenticados ficam na etapa 09. |
| 07 | Interface principal | **Concluída:** perfil, Household e checklist diário responsivos; estados de carregamento, vazio, erro e progresso implementados. |
| 08 | Tempo real | **Concluída:** assinatura Postgres Changes, estado da conexão, consulta após inscrição/reconexão; publicação da tabela aplicada. Sessões reais serão testadas na etapa 09. |
| 09 | Integração e revisão | **Em andamento** — perfil, espaço e conclusão validados com uma conta. Faltam convite, sincronização, isolamento, concorrência e reconexão conforme WI-INTEGRATION-001. |
| 10 | Preparação para publicação | **Concluída:** build de produção, variáveis, validações, segurança, configuração de SPA e procedimento pré/pós-deploy documentados em `docs/release/deploy.md`. Conectar hospedagem/domínio é operação posterior de publicação. |

Etapas são incrementais. Revisar dependências e critérios antes de iniciar cada uma.
