# ADR-005 — Regras iniciais de tarefas e sincronização

- **Status:** Aceita para a primeira versão.
- **Contexto:** O produto precisa de um checklist simples por dia, editável por duas pessoas e sincronizado sem introduzir recorrência ou uma camada de transporte própria.
- **Problema:** Definir semântica de data, exclusão, progresso, concorrência e transporte para implementar Tasks e Realtime.
- **Alternativas consideradas:** data UTC ou dia local; exclusão lógica ou definitiva; progresso persistido ou derivado; eventos de domínio próprios ou mudanças Postgres.
- **Decisão:** Cada registro representa uma tarefa em uma data de calendário local (`YYYY-MM-DD`), sem recorrência. Título obrigatório entre 1 e 120 caracteres. Exclusão é definitiva e permitida a qualquer membro do Household. Progresso é derivado de `concluídas / total`; dia vazio produz 0 de 0 e 0%. Conclusão é idempotente e preserva quem concluiu primeiro; reabertura limpa autoria e instante. Postgres Changes do Supabase notifica tarefas, e cada evento invalida/refaz a consulta autorizada.
- **Justificativa:** Mantém o modelo pequeno e as garantias de segurança/concorrência no banco. A data local como string evita deslocamento de dia por conversão de fuso.
- **Consequências:** Recorrência, exclusão recuperável, fusos configuráveis e progresso ponderado exigirão novos requisitos e revisão de esquema. Realtime é invalidação de consulta, não fonte da verdade nem garantia de entrega; a consulta após reconectar recupera o estado atual.
