# Roadmap

| Etapa | Entrega | Critério de conclusão |
|---|---|---|
| 01 | Documentação e arquitetura | **Concluída:** módulos, requisitos iniciais, limites, itens, ADRs e stack registrados. |
| 02 | Estrutura inicial | **Concluída:** scaffold React + TypeScript + Vite; shell responsivo; cliente Supabase isolado em Shared; `.env.example`; scripts de desenvolvimento, build, lint e preview. Credenciais reais ficam para a integração. |
| 03 | Autenticação | **Em andamento:** login Google, sessão, logout e testes locais. Falta configurar Google OAuth no Supabase e os redirects autorizados. |
| 04 | Usuários | **Implementada:** serviço, formulário e testes locais concluídos; tabela `user_profiles` existe no Supabase com RLS ativa, políticas de leitura/criação/edição por `auth.uid()` e grants conferidos. Falta validar isolamento em sessão autenticada com duas contas reais. |
| 05 | Ambiente compartilhado | **Concluída:** criação, convite de uso único, aceitação, interface e funções transacionais/RLS implantadas; build, lint, testes locais e configuração remota conferidos. Teste ponta a ponta com duas contas e concorrência ficou rastreado na etapa 09. |
| 06 | Tarefas | Ciclo de vida, consulta, autoria, conclusão e progresso validados. |
| 07 | Interface principal | Fluxos principais utilizáveis em telas móveis e critérios visuais/funcionais atendidos. |
| 08 | Tempo real | Atualização, reconexão e recuperação após desconexão validadas. |
| 09 | Integração e revisão | Fluxos ponta a ponta de Household e Users com duas contas, isolamento entre ambientes, convites concorrentes e fluxos principais verificados. |
| 10 | Preparação para publicação | Configuração, segurança operacional e procedimento de publicação documentados. |

Etapas são incrementais. Revisar dependências e critérios antes de iniciar cada uma.
