---
title: "Auditoria de segurança do Discord: verifique seu servidor"
heading: "Auditoria de segurança: encontrar as falhas do seu servidor"
sidebar_label: Auditoria de segurança
description: "Verifique a segurança do seu servidor Discord com /audit: uma nota de 0 a 100, a lista das falhas e um botão para corrigir a maioria delas."
keywords: ["servidor seguro", "verificar a segurança", "permissões perigosas", "brechas", "falhas de segurança", "diagnóstico"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Uma permissão a mais para `@everyone` ou um [cargo administrador sem proteção](/learn/least-privilege) basta para colocar um servidor Discord em perigo, e essas falhas passam facilmente despercebidas. A **auditoria de segurança** do RaidProtect analisa a configuração do seu servidor, lista as falhas e propõe corrigir a maioria delas com um clique.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Para que serve:** detectar os ajustes perigosos do seu servidor e corrigi-los.
- <BotIcon name="TrendingUp" />**Resultado:** uma pontuação de 0 a 100 e um grau, de S a E.
- <BotIcon name="SupportsCommand" />**Comando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Iniciar a auditoria de segurança {#working}

<Command name="/audit" />

Só você vê o relatório (resposta efêmera). O RaidProtect atribui ao seu servidor uma **pontuação global de 0 a 100**, acompanhada de um grau (de **S** a **E**) e de uma avaliação:

| Pontuação | Avaliação |
|---|---|
| 90 ou mais | **Excelente** |
| 70 ou mais | **Bom** |
| 40 ou mais | **A melhorar** |
| Menos de 40 | **Crítico** |

O relatório é dividido em três categorias, cada uma com sua própria pontuação: **Configuração do servidor**, **Cargos** e **Canais**.

- “**Detalhes**” mostra o resultado de cada verificação de uma categoria.
- “**Voltar**” retorna ao relatório.
- “**Atualizar**” reinicia a análise depois das suas modificações.

### Verificações realizadas {#checks}

As verificações **indicativas** aparecem no relatório, mas não influenciam a pontuação.

| Categoria | Contam na pontuação | Indicativas |
|---|---|---|
| **Configuração do servidor** | Nível de verificação, filtro de conteúdo explícito, autenticação em duas etapas (2FA) para a moderação, notificações padrão, alertas de raid | DM Lock (servidor público), número de bots |
| **Cargos** | Permissões de `@everyone`, cargos autoatribuíveis, cargos concedidos por convites, cargos administradores | Bots administradores |
| **Canais** | Permissões de canal para `@everyone`, permissões de canal redundantes | Permissões de expressão dos cargos de equipe, [webhooks](/learn/discord-webhook) antigos |

Alguns esclarecimentos sobre essas verificações:

- **DM Lock (servidor público)**: só aparece nos servidores de comunidade ou públicos.
- **Cargos autoatribuíveis**: são os cargos que um membro obtém sem moderador. O relatório indica a origem deles: boas-vindas do Discord, [cargo automático](./onboarding.md#autorole) do RaidProtect, boost, assinatura, integração ou cargo vinculado.
- **Permissões de expressão dos cargos de equipe**: um cargo com permissão de moderação que tem, em certos canais, permissões de expressão (escrever, falar…) já cobertas em outro lugar. Nós as mantemos, pois deixam a equipe falar durante um [`/lock`](./channel-lock.md) ou no nível 1 do [DISCON](./discon.md). Verifique se cada cargo listado é mesmo um cargo de equipe: caso contrário, ele escapa dos bloqueios.

### Quando a auditoria não vê tudo {#incomplete}

- **Permissão ausente:** se faltam ao RaidProtect permissões para funcionar corretamente, um aviso aparece além da pontuação. Uma verificação que exige uma permissão ausente (por exemplo Gerenciar webhooks) é indicada como não avaliada.
- **Canal invisível:** se o RaidProtect não vê certos canais, o relatório exibe um quadro “**Análise incompleta**”. Esses canais não são analisados e a pontuação considera apenas o restante.

## <BotIcon name="Custom" />Corrigir as falhas com um clique {#fix}

As verificações que podem ser corrigidas automaticamente exibem um botão “**Corrigir**”:

| Verificação | Correção aplicada |
|---|---|
| Nível de verificação | Passa o nível de verificação do servidor para **Médio** (“Médio” ou mais é validado, “Baixo” gera um aviso, “Nenhum” uma falha) |
| Filtro de conteúdo explícito | Ativa o filtro para **todos os membros** |
| Notificações padrão | Passa as notificações padrão para **apenas @menções** |
| Permissões de `@everyone` | Remove as permissões sensíveis do cargo `@everyone` |
| Permissões de canal redundantes | Abre a lista de canais a limpar e depois “**Corrigir tudo**” |

Para os **cargos administradores**, não existe correção automática: a auditoria propõe protegê-los com os botões “**Integrar**” ou “**Integrar tudo**”, que os adicionam ao [Authentication Manager](./authentication-manager.mdx).

:::warning
Para aplicar as correções, o RaidProtect deve possuir as permissões `Gerenciar servidor` e `Gerenciar cargos`.
:::

### Permissões de canal redundantes {#redundant}

Uma permissão de canal é **redundante** quando não muda nada: ela já é concedida no nível do servidor, já é concedida pela permissão `@everyone` do canal, ou é uma negação sem efeito. No dia em que você quiser mudá-la, será preciso editá-la em vários lugares para que ela realmente valha, e é fácil esquecer um.

A lista detalha, canal por canal, cada permissão e o motivo pelo qual ela é redundante:

- O botão “**Ignorar**” de um canal o retira da lista, da pontuação e de “**Corrigir tudo**”. Você pode restabelecê-lo a partir dos “**Itens ignorados**”.
- Corrigir uma categoria também corrige os canais sincronizados com ela.
- As permissões de um cargo **Administrador** são listadas à parte, em “**Sem efeito em um cargo Administrador**”: o Discord as ignora, e nós nunca as removemos, pois elas passarão a valer se esse cargo perder Administrador.

A análise leva em conta os bloqueios em andamento, por [`/lock`](./channel-lock.md) ou pelo [DISCON](./discon.md).

## <BotIcon name="Success" />Descartar um alerta voluntário {#ignore}

Certos alertas correspondem a escolhas assumidas: um cargo administrador de confiança, uma permissão deixada para `@everyone` com conhecimento de causa, etc.

1. Abra os “**Detalhes**” da categoria.
2. Clique em “**Marcar como OK**”.
3. Escolha o item, depois “**Ignorar**”.

Um alerta ignorado desaparece do relatório e deixa de pesar na sua pontuação. O botão “**Itens ignorados**” mostra a lista a qualquer momento: “**Restaurar**” recoloca um na análise, “**Restaurar tudo**” recoloca todos.

## Perguntas frequentes {#faq}

### Como saber se meu servidor Discord está bem protegido?

Execute o comando `/audit` do RaidProtect. Ele verifica a configuração do servidor, os cargos e os canais, depois dá uma pontuação de 0 a 100: a partir de 90 ela é excelente, abaixo de 40 é crítica. É preciso ter a permissão `Administrador`.

### Como proteger meu servidor Discord?

Comece pelas [configurações essenciais](/learn/secure-discord-server), que a auditoria verifica em parte: um nível de verificação “**Médio**” ou mais, o filtro de conteúdo explícito ativo para todos os membros, a autenticação em duas etapas exigida para a moderação e nenhuma permissão sensível para `@everyone`. Proteja depois seus cargos administradores com o [Authentication Manager](./authentication-manager.mdx).

### Quais permissões retirar de `@everyone` no Discord?

Todas as que servem para gerenciar ou moderar, pois cada membro do servidor se beneficia delas: Administrador, Gerenciar servidor, Gerenciar cargos, Gerenciar canais, Gerenciar webhooks, Gerenciar mensagens, Gerenciar threads, Gerenciar apelidos, Gerenciar expressões, Gerenciar eventos, Banir membros, Expulsar membros, Colocar membros em castigo, Ver o registro de auditoria e Mencionar `@everyone`. É o princípio do [menor privilégio](/learn/least-privilege). A auditoria as detecta na verificação “**Permissões de `@everyone`**”, e o botão “**Corrigir**” as retira. Ela também verifica as permissões dadas a `@everyone` canal por canal.

### Por que a auditoria exibe “Análise incompleta”?

O RaidProtect não vê certos canais do seu servidor. Eles não são analisados e a pontuação considera apenas o restante. Dê ao RaidProtect acesso a esses canais, depois clique em “**Atualizar**”.

### Por que o nível de verificação “Médio” basta?

O nível “Médio” já afasta as contas criadas há menos de 5 minutos, o que bloqueia a maioria das contas descartáveis. É, portanto, o nível que o botão “**Corrigir**” aplica.

### Por que a auditoria não retira as permissões de canal dos meus cargos administradores?

O Discord ignora as permissões de canal de um cargo que tem Administrador. Nós as listamos à parte sem removê-las: elas voltarão a valer se esse cargo perder Administrador.

### Posso excluir um canal da análise das permissões redundantes?

Sim: clique em “**Ignorar**” ao lado do canal na lista das permissões redundantes. Ele deixa de contar na pontuação e você pode restabelecê-lo a partir dos itens ignorados.
