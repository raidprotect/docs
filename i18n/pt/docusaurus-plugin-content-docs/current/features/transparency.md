---
title: "Transparência da moderação no Discord"
heading: "Transparência: mostrar a sua moderação aos membros"
sidebar_label: Transparência
description: "Mostre aos seus membros como seu servidor Discord é moderado: resumos regulares, sanções publicadas em um canal e o comando /transparency."
keywords: ["punições públicas", "anunciar bans", "mostrar punições", "registro público", "transparência"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Em um servidor Discord, seus membros não veem o que a sua equipe de moderação faz. A **Transparência** do RaidProtect mostra isso a eles, sem que você precise escrever nenhum relatório.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Para que serve:** mostrar aos seus membros quantas sanções são aplicadas, quais, e por quem, se você quiser.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Moderação', 'Transparência']} />

</InBrief>

## <BotIcon name="Info" />Como funciona a Transparência? {#working}

Ela tem três partes, que você pode combinar:

| Parte | O que seus membros veem |
|---|---|
| [Resumos periódicos](#recaps) | Um resumo em números da moderação, publicado em intervalos regulares em um canal. |
| [Modlog público](#modlog) | Cada ação de moderação, uma a uma, em um canal. |
| [Comando `/transparency`](#command) | O último relatório, exibido sob demanda. |

## <BotIcon name="Settings" />Configurar a Transparência {#config}

1. Execute o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Moderação**”.
3. Clique em “**Configurar**” ao lado de “**Transparência**”.

A tela dá acesso aos “**Resumos periódicos**”, ao “**Modlog público**” e à alternância do “**Comando /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Resumos periódicos {#recaps}

Um resumo é um panorama em números das ações de moderação, publicado automaticamente em um canal na frequência escolhida. Ele contém:

- o **número total de ações de moderação** no período;
- o detalhe por tipo de sanção (banimentos, softbans, expulsões, timeouts, mutes, jails, avisos e outras ações);
- o número de **golpes bloqueados pelo [ScamLens](./scam-images.md)**;
- a divisão entre ações **automáticas** e ações **da equipe**.

### Criar um resumo {#create-recap}

<SettingsPath to={['Moderação', 'Transparência', 'Resumos periódicos']} />

1. Clique em “**Adicionar**” ao lado de um espaço livre.
2. A tela do novo resumo se abre: defina a **frequência**, o **canal** de publicação, eventualmente um cargo a **mencionar**, e depois clique em “**Ativar**” à direita do título.

Para voltar a um resumo mais tarde, clique em “**Editar**” ao lado dele na lista.

<Settings start="recaps" />

Um novo resumo é criado desativado. Por padrão, ele é semanal e publicado por volta das 08:00 no canal do modlog público.

As frequências disponíveis são: **Semanal**, **A cada duas semanas**, **Mensal**, **Trimestral** e **Anual**. Dois resumos de mesma frequência não podem ser publicados no mesmo canal.

Na tela de um resumo, você também pode:

- “**Renomear**” o resumo (deixe o campo vazio para voltar ao nome da frequência);
- definir seu “**Horário**” de publicação (veja abaixo);
- clicar em “**Alimentar /transparency**” para torná-lo a fonte do [comando `/transparency`](#command);
- “**Excluir**”.

Você tem direito a **1 resumo**, ou **5** com <PremiumTag /> (por exemplo, um resumo semanal para a equipe e um resumo mensal público).

### Horário de publicação {#recap-schedule}

1. Na tela de um resumo, clique em “**Horário**”.
2. Na janela, escolha o “**Horário de publicação**” (horário local, de `00:00` a `23:00`).

<SettingsModal name="recapSchedule" />

| Versão | Momento de publicação |
|---|---|
| Gratuita | Dentro de uma faixa de 12 h a partir do horário escolhido |
| <PremiumTag /> | Perto do horário escolhido, com margem de 1 h |

O horário escolhido segue o **fuso horário do servidor**, lembrado sob a linha “**Horário**”. Ele é definido uma só vez para todo o servidor:

<SettingsPath to={['Geral', 'Fuso horário']} />

Clique em “**Editar**” e depois escolha seu deslocamento em “**Fuso horário (UTC)**”, ou digite um “**Fuso horário personalizado**” como `Europe/Paris`, que tem prioridade e trata o horário de verão automaticamente.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog público {#modlog}

O modlog público publica **cada ação de moderação** em um canal visível para seus membros, apenas com as informações que você escolher exibir.

<SettingsPath to={['Moderação', 'Transparência', 'Modlog público']} />

1. Selecione um canal, ou clique em “**Criar um para mim**” (o RaidProtect cria o canal `public-modlog`, somente leitura para `@everyone`).
2. Em “**Informações exibidas**”, escolha: “**Motivo**”, “**Moderador**”, “**Duração**”, “**Membro punido**” (padrão: Motivo e Duração).
3. Em “**Sanções publicadas**”, escolha: “**Manuais (equipe)**” e/ou “**Automáticas (RaidProtect)**” (padrão: as duas).
4. Clique em “**Ativar**” à direita do título da tela.

<Settings start="modlog" />

Quando a ação é automática e a exibição do moderador está ativada, o modlog indica “RaidProtect” no lugar do nome do moderador.

As mensagens do modlog não notificam ninguém: nem o membro punido nem o moderador recebem menção.

## <BotIcon name="Search" />O comando `/transparency` {#command}

<Command name="/transparency" />

Qualquer membro pode usá-lo para consultar o **último relatório de transparência**, o do último período encerrado. Só ele vê a resposta.

- O comando deve ser ativado com a alternância “**Comando /transparency**” da tela Transparência.
- Se você tiver vários resumos, o botão “**Alimentar /transparency**” em um resumo o designa como a fonte usada pelo comando. Esse resumo é marcado com uma ⭐ na lista.

## Perguntas frequentes {#faq}

### Como mostrar as sanções aos membros no Discord?

Ative o [modlog público](#modlog): o RaidProtect publica cada ação de moderação no canal que você escolher, com as informações que você marcar. Para mostrar só números, programe um [resumo periódico](#recaps).

### A Transparência é gratuita?

Sim. A versão gratuita inclui 1 resumo, publicado em uma faixa de 12 horas. O [Premium](/premium) permite programar 5, publicados com margem de 1 hora.

### O membro sancionado recebe uma notificação do modlog público?

Não. As mensagens do modlog não mencionam nem o membro sancionado nem o moderador.

### Quantos resumos posso programar?

Apenas um na versão gratuita, até cinco com o [Premium](/premium).

### A que horas o resumo é publicado?

No horário que você escolher, no fuso horário do servidor definido na aba “**Geral**” de `/settings`. Na versão gratuita, a publicação ocorre dentro de uma faixa de 12 horas a partir desse horário; com o Premium, com uma hora de margem.

### Meus membros veem quem os sancionou?

Somente se você marcar “**Moderador**” nas informações exibidas do modlog público. Para uma ação automática, o modlog indica então RaidProtect.
