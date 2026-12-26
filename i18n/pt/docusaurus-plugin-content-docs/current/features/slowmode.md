---
title: "Slowmode automático do Discord: desacelere um canal"
heading: "Slowmode preventivo: desacelerar um canal que dispara"
sidebar_label: Slowmode preventivo
description: "O slowmode preventivo ajusta sozinho o modo lento dos seus canais Discord: sobe quando as mensagens se acumulam rápido demais e desce quando tudo se acalma."
keywords: ["modo lento", "slowmode", "desacelerar o chat", "muitas mensagens", "chat muito rápido"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Um anúncio, uma live, uma enxurrada de novos membros ou o início de um [raid](/learn/discord-raid), e o canal rola rápido demais para ser lido. O **slowmode preventivo** do RaidProtect ajusta então automaticamente o [modo lento](./moderation.mdx#slowmode) dos seus canais Discord: ele sobe quando um canal dispara e desce quando se acalma. Seus moderadores não precisam mais ajustá-lo à mão.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Para que serve:** manter um canal legível quando chegam muitas mensagens, sem sancionar ninguém.
- <BotIcon name="Filter" />**Padrão:** 30 mensagens por minuto, com um modo lento entre 0 segundo e 2 minutos.
- <BotIcon name="Settings" />**Onde configurar:** <SettingsPath to={['Proteção', 'Slowmode preventivo']} />

</InBrief>

## <BotIcon name="Time" />Como funciona o slowmode preventivo? {#working}

Um modo lento fixo atrapalha todo mundo quando o canal está calmo, e pode não bastar quando ele dispara. Por isso o RaidProtect o adapta ao número de mensagens realmente enviadas.

1. **Você define um ritmo.** Para cada canal regulado, você escolhe quantas mensagens por minuto ele pode receber (30 por padrão).
2. **O modo lento sobe.** Assim que o canal ultrapassa esse ritmo, aumentamos na hora o intervalo entre duas mensagens de um mesmo membro.
3. **Ele desce.** Quando o canal se acalma, o modo lento volta aos poucos ao mínimo.

O modo lento fica sempre entre o **slowmode mínimo** e o **slowmode máximo** que você definiu para o canal. No registro de auditoria do Discord, cada mudança traz o motivo “Slowmode automático”.

## <BotIcon name="Settings" />Configurar o slowmode preventivo {#config}

### Adicionar um canal regulado {#add}

1. Use o [comando `/settings`](../setup.md#settings).
2. Abra a aba “**Proteção**”.
3. Clique em “**Configurar**” ao lado de “**Slowmode preventivo**”.
4. Clique em “**Adicionar**” ao lado de um espaço livre.
5. Escolha o canal: de texto, de anúncios, de voz ou de palco.

<Settings start="slowmode" />

Você pode regular **6 canais** por servidor. Para um canal de voz, o modo lento se aplica ao chat de texto integrado dele.

:::warning Permissão necessária
O RaidProtect deve ter a permissão `Gerenciar canais` em cada canal regulado.
:::

### Ajustar um canal {#channel}

<SettingsPath to={['Proteção', 'Slowmode preventivo']} />

Clique em “**Editar**” ao lado do canal, depois escolha o “**Ritmo de mensagens**”, o “**Slowmode mínimo**” e o “**Slowmode máximo**”.

<Settings start="slowmodeChannel" />

| Configuração | Valores propostos | Padrão |
|---|---|---|
| **Ritmo de mensagens** | de 5 a 120 mensagens por minuto | 30 mensagens / min |
| **Slowmode mínimo** | de 0 a 10 segundos | 0 segundo (sem mínimo) |
| **Slowmode máximo** | de 5 segundos a 10 minutos | 2 minutos |

Para um valor que não esteja na lista, clique em “**Personalizar**” e informe seus próprios valores (por exemplo `40` mensagens por minuto, um mínimo de `0s`, um máximo de `2m 30s`). O modo lento não pode ultrapassar 6 horas, o limite do Discord.

<SettingsModal name="slowmodeCustom" />

Na tela de um canal, você também pode:

- **desligar ou religar a regulação** com o interruptor no canto superior direito. Desligá-la volta o modo lento do canal a 0;
- **copiar esses ajustes** para todos os seus canais regulados com “**Aplicar a todos os canais regulados**”;
- **liberar o espaço** com “**Excluir**”.

## <BotIcon name="ChannelText" />Ajustar o modo lento à mão com /slowmode {#manual}

Se um moderador usa o [comando `/slowmode`](./moderation.mdx#slowmode) em um canal regulado, o valor dele é aplicado e a **regulação automática é desativada** nesse canal. Uma mensagem avisa. Para retomá-la, reative-a na tela do canal em `/settings`.

## Perguntas frequentes {#faq}

### Como colocar um slowmode automático no Discord?

Com um servidor [Premium](/premium), abra `/settings`, aba “**Proteção**”, depois “**Slowmode preventivo**”, e [adicione um canal](#add). O RaidProtect ajusta então o modo lento conforme o número de mensagens por minuto.

### O slowmode preventivo é gratuito?

Não, ele é reservado aos servidores [Premium](/premium). O [comando `/slowmode`](./moderation.mdx#slowmode), que ajusta à mão o modo lento de um canal, não é afetado.

### Qual é a duração máxima do slowmode no Discord?

6 horas entre duas mensagens: é o limite do Discord. Com o slowmode preventivo, você escolhe o máximo de cada canal, 2 minutos por padrão.

### Qual a diferença entre o slowmode preventivo e o anti-spam?

O [anti-spam](./anti-spam.mdx) sanciona os membros que fazem spam. O slowmode preventivo não sanciona ninguém: ele desacelera todo um canal quando o fluxo global fica alto demais, para manter uma conversa legível.

### Quantos canais podem ser regulados?

Até 6 canais por servidor, cada um com seu ritmo de mensagens, seu mínimo e seu máximo.

### O que acontece se eu ajustar o modo lento à mão?

O comando `/slowmode` aplica o seu valor e desativa a regulação automática desse canal. Você pode reativá-la em `/settings`, aba “**Proteção**”, “**Slowmode preventivo**”.
