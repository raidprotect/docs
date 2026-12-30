---
title: "Mudar o idioma do RaidProtect"
sidebar_label: Idioma
description: "Mude o idioma do RaidProtect no seu servidor Discord: 30 idiomas, incluindo o português, ou o do seu servidor, seguido automaticamente."
keywords: ["traduzir", "inglês", "francês", "mudar idioma", "em português"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

O RaidProtect fala todos os idiomas do Discord. Você escolhe o que seus membros veem nas mensagens públicas dele, ou o deixa seguir o idioma do seu servidor.

- **Mensagens públicas** (logs, captcha, denúncias…): aparecem no idioma escolhido para o servidor.
- **Mensagens privadas ou temporárias**: aparecem no idioma da pessoa que usa o bot, que ela pode [escolher sozinha](#me).

## <BotIcon name="Settings" />Mudar o idioma do bot {#change}

1. Use o [comando `/settings`](./setup.md#settings).
2. Na aba “**Geral**”, clique em “**Editar**” ao lado de “**Idioma**”.
3. Escolha o idioma desejado, depois confirme. Os idiomas de alfabeto latino estão na primeira lista, os outros na segunda, “**Outros idiomas**”.

<SettingsModal name="lang" />

A mudança é imediata e aparece nos logs do servidor.

### Seguir o idioma do servidor {#follow}

A primeira opção, “**Seguir o idioma do servidor**”, usa o idioma principal definido nas configurações de Comunidade do Discord. É a configuração padrão.

## <BotIcon name="User" />Escolher o idioma das suas respostas {#me}

<Command name="/me" />

Por padrão, o RaidProtect responde a você no idioma do seu aplicativo do Discord. Para mudar, use `/me` e escolha um idioma na lista. Ele vale para as suas respostas em todos os servidores e não muda nada para os outros membros.

Para voltar à configuração inicial, escolha “**Seguir o idioma do Discord**”.

## <BotIcon name="Language" />Idiomas disponíveis {#supported}

| Lista | Idiomas |
|---|---|
| **Alfabeto latino** | Francês, inglês, espanhol, alemão, português do Brasil, italiano, turco, vietnamita, indonésio, tcheco, dinamarquês, croata, lituano, húngaro, holandês, norueguês, polonês, romeno, finlandês, sueco |
| “**Outros idiomas**” | Japonês, chinês simplificado, chinês tradicional, coreano, russo, ucraniano, búlgaro, grego, hindi, tailandês |

Um membro que usa o inglês britânico ou o espanhol da América Latina recebe o inglês ou o espanhol.

Falta um idioma? [Sugira-o ou vote](https://suggestions.raidprotect.bot) nos que já são propostos.

## Perguntas frequentes {#faq}

### Como colocar o RaidProtect em português?

Em `/settings`, aba “**Geral**”, clique em “**Editar**” ao lado de “**Idioma**”, depois escolha o português. Você também pode escolher o idioma durante a instalação, com `/setup`.

### Por que o bot me responde em um idioma diferente do servidor?

As respostas privadas ou temporárias aparecem no idioma da pessoa que usa o bot, não no do servidor. Só as mensagens públicas seguem o idioma escolhido em `/settings`. Para escolher o seu, use [`/me`](#me).
