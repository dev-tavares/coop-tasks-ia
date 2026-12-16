# WI-UI-001 — Nosso dia

- **Estado** — IN_PROGRESS. Implementação e validação local concluídas na branch `feature/cozy-redesign`. Falta validar com duas contas.
- **Objetivo** — abrir diretamente na lista diária para quem já tem espaço e reunir perfil, convites e saída nos avatares.
- **Responsáveis** — App e Tasks, com as interfaces de Shared, Household, Users, Authentication e Realtime.
- **Requisitos** — TASK-001 a TASK-007, SHARED-002, USER-001 e USER-002, HOUSEHOLD-001 a HOUSEHOLD-004 e AUTH-002.
- **Escopo** — telas responsivas, fontes locais, passarinhos SVG, diálogos e leitura restrita dos nomes de exibição. A sessão atual aparece em sálvia e o par em pêssego.
- **Critérios** — sem rolagem horizontal, controles principais de ao menos 44 px, última linha alcançável, ações em ambas as seções, progresso coerente e movimento reduzido. Conferir login, nomes e sincronização entre duas sessões.

## Evidências locais

Chrome com sessão, relógio, dados e eventos simulados. Capturas em pixels CSS com densidade 2×.

[320](../previews/320.png) · [360](../previews/360.png) · [390](../previews/390.png) · [430](../previews/430.png) · [768](../previews/768.png) · [1440](../previews/1440.png)

[Login](../previews/login.png) · [Convite](../previews/invite.png) · [Configurações](../previews/settings.png) · [Perfil](../previews/profile.png) · [Espaço](../previews/space.png) · [Criação](../previews/editor.png) · [Dia completo](../previews/hug.png)

- Nas seis larguras, a primeira tarefa ficou visível e a última pôde ser alcançada acima do botão. Testados troca de data, criação, edição, exclusão confirmada, conclusão, reabertura, Escape, redução de movimento, perda e retomada de conexão e saída.
- `npm test` com 27 testes, `npm run lint`, `npm run check:architecture`, `npm run build` e `git diff --check` passaram.
- PGlite descartável com cinco migrações, papéis locais e identidade simulada. Dois casais isolados, conta sem espaço sem resultados, execução anônima negada e leitura direta do perfil restrita ao titular.

## Validação pendente

Após aprovação, aplicar a migração de HOUSEHOLD-004 em ambiente de teste. Entrar com duas contas Google, salvar os nomes, gerar e aceitar convite. Conferir iniciais, autoria, alterações simultâneas e reconexão em dois celulares. Sem a função disponível, o app mantém a lista e usa uma identificação genérica para o par. Nenhuma implantação remota faz parte desta revisão.
