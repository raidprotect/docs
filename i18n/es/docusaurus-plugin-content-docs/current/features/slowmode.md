---
title: "Slowmode automático en Discord: frena un canal"
heading: "Slowmode preventivo: frenar un canal que se desborda"
sidebar_label: Slowmode preventivo
description: "El slowmode preventivo ajusta solo el modo lento de tus canales de Discord: sube cuando los mensajes se encadenan demasiado rápido y baja con la calma."
keywords: ["modo lento", "slowmode", "ralentizar el chat", "demasiados mensajes", "canal muy rápido"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un anuncio, un directo, una oleada de nuevos miembros o el comienzo de un [raid](/learn/discord-raid), y el canal avanza demasiado rápido para leerlo. El **slowmode preventivo** de RaidProtect ajusta entonces automáticamente el [modo lento](./moderation.mdx#slowmode) de tus canales de Discord: sube cuando un canal se desboca y baja cuando se calma. Tus moderadores ya no tienen que ajustarlo a mano.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Para qué sirve:** mantener legible un canal cuando llegan muchos mensajes, sin sancionar a nadie.
- <BotIcon name="Filter" />**Por defecto:** 30 mensajes por minuto, con un modo lento entre 0 segundos y 2 minutos.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Protección', 'Slowmode preventivo']} />

</InBrief>

## <BotIcon name="Time" />¿Cómo funciona el slowmode preventivo? {#working}

Un modo lento fijo molesta a todo el mundo cuando el canal está tranquilo, y puede no bastar cuando se desboca. Por eso RaidProtect lo adapta al número de mensajes realmente enviados.

1. **Fijas un ritmo.** Para cada canal regulado, eliges cuántos mensajes por minuto puede recibir (30 por defecto).
2. **El modo lento sube.** En cuanto el canal supera ese ritmo, aumentamos de inmediato el tiempo entre dos mensajes de un mismo miembro.
3. **Baja de nuevo.** Cuando el canal se calma, el modo lento vuelve poco a poco al mínimo.

El modo lento se mantiene siempre entre el **slowmode mínimo** y el **slowmode máximo** que hayas fijado para el canal. En el registro de auditoría de Discord, cada cambio lleva el motivo «Slowmode automático».

## <BotIcon name="Settings" />Configurar el slowmode preventivo {#config}

### Añadir un canal regulado {#add}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Protección**”.
3. Haz clic en “**Configurar**” junto a “**Slowmode preventivo**”.
4. Haz clic en “**Añadir**” junto a un espacio libre.
5. Elige el canal: de texto, de anuncios, de voz o de conferencia.

<Settings start="slowmode" />

Puedes regular **6 canales** por servidor. En un canal de voz, el modo lento se aplica a su chat de texto integrado.

:::warning Permiso requerido
RaidProtect debe tener el permiso `Gestionar canales` en cada canal regulado.
:::

### Ajustar un canal {#channel}

<SettingsPath to={['Protección', 'Slowmode preventivo']} />

Haz clic en “**Editar**” junto al canal y elige el “**Ritmo de mensajes**”, el “**Slowmode mínimo**” y el “**Slowmode máximo**”.

<Settings start="slowmodeChannel" />

| Ajuste | Valores propuestos | Por defecto |
|---|---|---|
| **Ritmo de mensajes** | de 5 a 120 mensajes por minuto | 30 mensajes / min |
| **Slowmode mínimo** | de 0 a 10 segundos | 0 segundos (sin mínimo) |
| **Slowmode máximo** | de 5 segundos a 10 minutos | 2 minutos |

Para un valor que no esté en la lista, haz clic en “**Personalizar**” e introduce tus propios valores (por ejemplo `40` mensajes por minuto, un mínimo de `0s`, un máximo de `2m 30s`). El modo lento no puede superar las 6 horas, el límite de Discord.

<SettingsModal name="slowmodeCustom" />

Desde la pantalla de un canal, también puedes:

- **cortar o reanudar la regulación** con el interruptor de arriba a la derecha. Cortarla devuelve el modo lento del canal a 0;
- **copiar estos ajustes** a todos tus canales regulados con “**Aplicar a todos los canales regulados**”;
- **liberar el espacio** con “**Eliminar**”.

## <BotIcon name="ChannelText" />Ajustar el modo lento a mano con /slowmode {#manual}

Si un moderador usa el [comando `/slowmode`](./moderation.mdx#slowmode) en un canal regulado, se aplica su valor y la **regulación automática se desactiva** en ese canal. Un mensaje lo indica. Para reanudarla, reactívala desde la pantalla del canal en `/settings`.

## Preguntas frecuentes {#faq}

### ¿Cómo poner un slowmode automático en Discord?

Con un servidor [Premium](/premium), abre `/settings`, pestaña “**Protección**”, luego “**Slowmode preventivo**”, y [añade un canal](#add). RaidProtect ajusta después el modo lento según el número de mensajes por minuto.

### ¿El slowmode preventivo es gratuito?

No, está reservado a los servidores [Premium](/premium). El [comando `/slowmode`](./moderation.mdx#slowmode), que ajusta el modo lento de un canal a mano, no se ve afectado.

### ¿Cuál es la duración máxima del slowmode en Discord?

6 horas entre dos mensajes: es el límite de Discord. Con el slowmode preventivo, eliges el máximo de cada canal, 2 minutos por defecto.

### ¿Qué diferencia hay entre el slowmode preventivo y el anti-spam?

El [anti-spam](./anti-spam.mdx) sanciona a los miembros que hacen spam. El slowmode preventivo no sanciona a nadie: ralentiza todo un canal cuando el ritmo global se vuelve demasiado alto, para mantener una conversación legible.

### ¿Cuántos canales se pueden regular?

Hasta 6 canales por servidor, cada uno con su ritmo de mensajes, su mínimo y su máximo.

### ¿Qué pasa si ajusto el modo lento a mano?

El comando `/slowmode` aplica tu valor y desactiva la regulación automática de ese canal. Puedes reactivarla en `/settings`, pestaña “**Protección**”, “**Slowmode preventivo**”.
