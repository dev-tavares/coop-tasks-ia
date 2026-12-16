# Pendências após a v0.1.0

[Resultados da versão](release/v0.1.0.md) · [Roadmap](roadmap.md) · [Publicação](release/deploy.md)

## Antes da próxima migração

- [ ] Comparar as quatro migrações locais com as três versões registradas no Supabase. A tabela de perfis existe sem entrada correspondente e as versões das outras migrações diferem. Conferir o esquema antes de ajustar o histórico para evitar recriar objetos.
- [ ] Revisar os privilégios das cinco [funções SECURITY DEFINER](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable) conforme o [ADR-006](decisions/ADR-006-autorizacao-no-banco.md). O acesso autenticado é intencional. Verificar a autorização de cada operação com um não membro.
- [ ] Conferir se há autenticação por senha habilitada no provedor. O app usa Google e o Supabase sinalizou [proteção contra senhas vazadas desativada](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection).

## Validação com contas de teste

Usar ambiente isolado para cenários que alteram dados. Preservar as contas e tarefas reais. Registrar resultados em [WI-AUTH-001](work-items/WI-AUTH-001.md) e [WI-INTEGRATION-001](work-items/WI-INTEGRATION-001.md).

- [x] Sair e entrar novamente com Google. O usuário confirmou o fluxo em produção.
- [ ] Recarregar após sair, confirmar que a tela de entrada permanece e verificar o comportamento do serviço ao repetir o logout sem sessão.
- [ ] Tentar ler e alterar o perfil alheio. Confirmar que usuários anônimos e membros de outro espaço não acessam tarefas, eventos ou operações privadas.
- [ ] Testar convite inválido, expirado e reutilizado. Disputar a última vaga com duas contas e confirmar uma única aceitação.
- [ ] Concluir simultaneamente nos dois dispositivos. Confirmar que a primeira autoria e o instante permanecem.
- [ ] Desconectar um dispositivo, editar, mover e excluir tarefas no outro e reconectar. Conferir lista e progresso nas duas datas. Repetir exclusão com ambos online para verificar o filtro de eventos.
- [ ] Remover apenas os dados temporários criados para os testes.

## Interface e sincronização

- [ ] Trocar datas rapidamente com rede lenta. Impedir que uma resposta antiga substitua o dia atual.
- [ ] Conferir a contagem de membros na tela do criador após a aceitação. Permitir corrigir ou descartar convites inválidos.
- [ ] Conferir identificação do criador e de quem concluiu, títulos longos, teclado virtual, foco e contraste em celular, tablet e desktop.
