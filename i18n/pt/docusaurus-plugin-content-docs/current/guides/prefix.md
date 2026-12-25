---
title: "Comandos por prefixo no Discord"
sidebar_label: Comandos por mensagem
description: "Digite ?ban ou ?mute em um canal Discord: ative os comandos por prefixo do RaidProtect, escolha o prefixo e configure as permissões."
keywords: ["ponto de exclamação", "sem slash", "comandos antigos", "prefixo", "comandos de texto"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Você prefere digitar `?ban` em um canal em vez de preencher um comando slash? O RaidProtect também aceita comandos por prefixo no Discord, chamados de **comandos por mensagem** nas configurações dele.

<Anchor id="disabled" />Por padrão, eles ficam desativados e só os comandos slash (`/`) funcionam. Estes continuam disponíveis mesmo com um prefixo.

## <BotIcon name="Settings" />Escolher o prefixo {#config}

1. Use o [comando `/settings`](../setup.md#settings).
2. Na aba “**Geral**”, clique em “**Editar**” ao lado de “**Comandos por mensagem**”.
3. Escolha um prefixo na lista (`?`, `!`, `>` ou `$`), ou digite o seu em “**Prefixo personalizado**” (no máximo três caracteres, tem prioridade sobre a lista).
4. Marque “**Delinvoke**” se você quiser que o RaidProtect exclua a mensagem que contém o comando assim que a ler.

Para desligar os comandos por mensagem, escolha “**Desativado**” na mesma lista.

<SettingsModal name="prefix" />

:::tip
Evite um prefixo já usado por outro bot do seu servidor: os comandos deles entrariam em conflito.
:::

## <BotIcon name="SupportsCommand" />Comandos disponíveis com um prefixo {#activated}

A tabela usa o prefixo `?`: troque-o pelo seu. As [regras de escrita](../commands.mdx#prefix) (ordem das opções, duração, motivo) estão na lista de comandos.

| Comando | Outros nomes |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Aplicar as permissões dos comandos {#permissions}

No Discord, **Configurações do servidor → Integrações → RaidProtect** permite autorizar ou proibir cada comando por cargo, membro ou canal. Mas o Discord só aplica essas permissões aos comandos slash.

Uma opção do RaidProtect as estende aos comandos por mensagem e às sanções do menu “**Sancionar**” (clique direito em um membro):

<SettingsPath to={['Geral', 'Permissões']} />

Clique em “**Editar**” e depois marque “**Aplicar as permissões das integrações**”.

<SettingsModal name="permissions" />

Um membro autorizado a usar `/ban` poderá então banir a partir do menu “**Sancionar**”, e um membro a quem `/ban` é proibido não poderá mais usar `?ban`. A opção está desativada por padrão.

:::warning
O menu **Integrações** do Discord só está disponível no aplicativo para PC e na Web, não no celular.
:::

## Perguntas frequentes {#faq}

### Como escrever um comando com prefixo no Discord?

Digite o prefixo, o nome do comando e depois as opções na ordem, sem o nome delas. Por exemplo, `?warn @membro você infringiu de novo a regra 3 do servidor`: tudo o que vem depois do membro vira o motivo.

### Qual é a diferença entre um comando slash e um comando por prefixo?

Com um comando slash, o Discord sugere cada opção em uma interface: você não precisa memorizar nada. Um comando por prefixo é escrito em uma mensagem comum: é preciso conhecer a sintaxe, mas ele é mais rápido no teclado.

### Todos os comandos do RaidProtect funcionam com um prefixo?

Não, só os da [tabela acima](#activated). Os outros, como `/sanctions`, `/modview`, `/snipe` ou `/audit`, só são usados em slash.
