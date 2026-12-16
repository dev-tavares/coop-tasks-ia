# Roadmap

[Produção](https://coop-tasks-ia.vercel.app/) · [Resultados da v0.1.0](release/v0.1.0.md) · [Pendências](pendencias.md)

| Etapa | Entrega | Critério de conclusão |
|---|---|---|
| 01 | Documentação e arquitetura | **Concluída:** módulos, requisitos iniciais, limites, itens, ADRs e stack registrados. |
| 02 | Estrutura inicial | **Concluída:** scaffold React + TypeScript + Vite; shell responsivo; cliente Supabase isolado em Shared; `.env.example`; scripts de desenvolvimento, build, lint e preview. Credenciais reais ficam para a integração. |
| 03 | Autenticação | **Em validação** — primeiro acesso Google, persistência, logout e novo login confirmados. Resta verificar o comportamento com a sessão já encerrada. |
| 04 | Usuários | **Concluída:** serviço, formulário, testes e tabela `user_profiles` com RLS/grants aplicados. A validação entre duas sessões está na etapa 09. |
| 05 | Ambiente compartilhado | Convite aceito e espaço com dois membros confirmados. Corridas de aceitação ficam na etapa 09. |
| 06 | Tarefas | Criação, conclusão, reabertura, exclusão e progresso confirmados pelo casal. Validar edição de data e operações simultâneas. |
| 07 | Interface principal | **Concluída:** perfil, Household e checklist diário responsivos; estados de carregamento, vazio, erro e progresso implementados. |
| 08 | Tempo real | Atualização entre dispositivos confirmada pelo casal. Validar recuperação após desconexão. |
| 09 | Integração e revisão | **Em andamento** — fluxo principal com duas contas confirmado. Ver [WI-INTEGRATION-001](work-items/WI-INTEGRATION-001.md). |
| 10 | Publicação | **Concluída** — aplicativo publicado na Vercel com Google e Supabase. Ver [guia operacional](release/deploy.md). |

Etapas são incrementais. Revisar dependências e critérios antes de iniciar cada uma.
