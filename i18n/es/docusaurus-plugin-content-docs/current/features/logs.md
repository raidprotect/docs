---
title: "Logs de Discord: sigue todo lo que pasa en tu servidor"
heading: "Logs: saber quién hizo qué en tu servidor"
sidebar_label: Logs del servidor
description: "Descubre quién eliminó un mensaje, creó un canal o cambió un rol en tu servidor de Discord: los logs de RaidProtect anotan cada acción y a su autor."
keywords: ["historial de mensajes", "mensaje borrado", "mensaje editado", "registro", "quién borró", "vigilar", "canal de voz"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Ha desaparecido un mensaje, un canal ha cambiado de nombre, un miembro ha perdido su rol: ¿quién lo ha hecho? Los **logs del servidor** de RaidProtect guardan constancia de lo que pasa en tu servidor de Discord: quién creó un canal, cambió un rol, eliminó un mensaje o desconectó a un miembro de un canal de voz. Cada log empieza por su autor («@mod ha creado el canal #general.») y muestra el antes y el después de una modificación.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Para qué sirve:** saber quién hizo qué, y cuándo, en tu servidor.
- <BotIcon name="ChannelText" />**Cómo se organiza:** los logs se clasifican en 5 familias, y eliges un canal para cada una.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Moderación', 'Logs del servidor']} />

</InBrief>

## <BotIcon name="Settings" />Configurar los logs {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Moderación**”.
3. Haz clic en “**Configurar**” junto a “**Logs del servidor**”.
4. Elige un canal para cada familia. El [formato de los logs](#format) se ajusta en la parte superior de la misma pantalla.

Cada familia reúne varios tipos de logs. Abre una familia para ajustarlos uno por uno, con dos listas:

- **Tipos enviados**: desmarca un tipo para no enviarlo a ningún sitio.
- **Tipos en otro canal**: da un canal aparte a un tipo. Un tipo sin canal aparte sigue el canal de su familia.

Puedes usar **3 canales de logs distintos**, o **15** con <PremiumTag />. Sin Premium, solo los 3 primeros canales reciben logs: los demás quedan en pausa y sus ajustes se conservan.

Los logs del propio RaidProtect (canales “**General**”, “**Moderación**” y “**Captcha**”) se ajustan aparte, en <SettingsPath to={['Utilidades', 'Logs de RaidProtect']} />. Se explican junto con los [logs de moderación](./moderation.mdx#logs).

## <BotIcon name="Filter" />Familias de logs {#families}

| Familia | Lo que se registra |
| --- | --- |
| **Técnico (servidor, canales y roles)** | **Servidor:** sus modificaciones.<br />**Canales:** categorías, canales, canales de voz e hilos creados, modificados o eliminados, con sus permisos. Hilos a los que alguien se une o que abandona, o de los que se retira a un miembro. Nuevo orden de los canales, con los canales movidos (15 como máximo).<br />**Roles y webhooks:** sus cambios, y el nuevo orden de los roles.<br />**Bots e integraciones:** bots añadidos o retirados con su rol, integraciones.<br />**AutoMod de Discord:** sus reglas, con las palabras y expresiones añadidas o retiradas.<br />**Eventos programados:** sus cambios, y los miembros interesados <PremiumTag />. |
| **Miembros** | Llegadas (con la antigüedad de la cuenta) y salidas (con la fecha de llegada y los roles), invitaciones creadas o eliminadas, reglamento aceptado, roles añadidos o retirados, apodos, avatares, miembros inactivos retirados y boosts. |
| **Mensajes** | Mensajes eliminados, con quién los eliminó, mensajes modificados, eliminaciones masivas, mensajes fijados o desfijados. |
| **Voz** <PremiumTag /> | Llegadas, salidas con la duración de la sesión, cambios de canal, micrófono, sonido, cámara y pantalla compartida. Las acciones del staff (silenciar, ensordecer, mover, desconectar) van aparte, con su autor. Conferencias iniciadas, modificadas o terminadas, y miembros que toman la palabra o levantan la mano. |
| **Emojis y reacciones** | Emojis, stickers y sonidos del soundboard creados, modificados o eliminados. La imagen del emoji se muestra junto al log cuando se crea o se modifica. Las reacciones añadidas o retiradas <PremiumTag /> están desmarcadas por defecto. |

### Qué muestra un log {#content}

Un mensaje modificado muestra el antes y el después. Para un mensaje largo, solo se muestran las líneas cambiadas.

Los miembros mencionados en un log se muestran con su nombre, aunque no vean el canal de los logs o acaben de abandonar el servidor. Nunca reciben notificación. Las invitaciones se muestran como código, no como enlace clicable.

Cuando el autor de una acción ha dado un **motivo** (visible en el registro de auditoría de Discord), aparece en el log.

### Mensajes eliminados por RaidProtect {#raidprotect-deletions}

Los mensajes eliminados por el propio RaidProtect (anti-spam, HoneyPot, antiestafa, `/clear`) quedan en los logs del módulo correspondiente, sin duplicados. Cuando RaidProtect elimina un mensaje sin sanción, por ejemplo durante el [plazo previo a la sanción del HoneyPot](./honeypot.md#grace), el log del mensaje eliminado termina con la causa: `Honeypot (plazo de gracia antes de la sanción)`.

## <BotIcon name="Custom" />Formato de los logs {#format}

Elige el formato en “**Formato de los logs**”, en la parte superior de la pantalla de los logs del servidor.

| Formato | Visualización |
| --- | --- |
| **Por defecto** | La hora, el icono, las menciones con su nombre y luego el detalle. |
| **Recuadro** | Un recuadro de color por log, con su título y el detalle. |
| **Compacto** <PremiumTag /> | Una línea por log: la hora, el icono y las menciones. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Un servidor que pierde Premium vuelve al formato Por defecto. Su elección se conserva para cuando vuelva.

## <BotIcon name="Search" />Botones de los logs {#buttons}

Según el tipo de log, se muestran botones debajo:

| Botón | Qué hace |
| --- | --- |
| “**Ver el canal**”, “**Ver el mensaje**”, “**Ver el evento**”, “**Ver el emoji**” | Un enlace al elemento correspondiente. |
| “**Rol**” | Abre la ficha [`/roleinfo`](./utilities.mdx#roleinfo) del rol. |
| “**Canal**” | Abre la ficha [`/channel info`](./utilities.mdx#channel-info) del canal o del hilo. |
| “**Emoji**” | Abre la ficha [`/emojis info`](./utilities.mdx#emojis-info) del emoji. |
| “**Info del miembro**” | Abre la ficha de moderación del miembro ([`/modview`](./moderation.mdx)) en una ventana. Hace falta tener acceso al comando `/modview`. |

La ventana “**Info del miembro**” recoge los textos de la ficha. Para recibir la ficha entera en el chat, con sus botones, marca “**Enviarme la ficha completa, con sus acciones**” en la parte inferior de la ventana.

## <BotIcon name="Time" />Mensajes en memoria {#cache}

Para recuperar el contenido de un mensaje eliminado, RaidProtect guarda los mensajes recientes en memoria: **30 minutos** en la versión gratuita, **24 horas** con [Premium](/premium). Para ello, activa la [caché de mensajes](./utilities.mdx#message-cache) en la pestaña “**Utilidades**”. Ya lo está si el [anti-spam](./anti-spam.mdx) o los [reportes](./reports.md) están activos. Pasado ese tiempo, el log indica que el contenido no se ha conservado. El mismo plazo vale para [`/snipe`](./moderation.mdx#snipe), la parte snipe de `/modview` y la casilla “**Mensajes en el servidor**” de los [reportes](./reports.md).

Con <PremiumTag />, los archivos adjuntos de los mensajes eliminados también se copian en el log: 10 MB por archivo, 100 MB por servidor. Los más antiguos se sustituyen primero.

## Preguntas frecuentes {#faq}

### ¿Cómo saber quién eliminó un mensaje en Discord?

En los [logs del servidor](#config), elige un canal para la familia “**Mensajes**”. Cada mensaje eliminado se anota allí, con la persona que lo eliminó. Su contenido se muestra si la [caché de mensajes](#cache) está activa y el mensaje tiene menos de 30 minutos, o menos de 24 horas con [Premium](/premium).

### ¿Cómo activar los logs en un servidor de Discord?

Usa `/settings`, abre la pestaña “**Moderación**” y haz clic en “**Configurar**” junto a “**Logs del servidor**”. Después elige un canal para cada familia de logs.

### ¿Por qué el contenido de un mensaje eliminado no aparece en los logs?

O bien la [caché de mensajes](#cache) estaba desactivada, o bien el mensaje era demasiado antiguo: RaidProtect los guarda 30 minutos, o 24 horas con [Premium](/premium). El log indica entonces que su contenido no se ha conservado.

### ¿Cómo saber quién desconectó a un miembro de un canal de voz?

La familia “**Voz**”, reservada a [Premium](/premium), anota las acciones del staff con su autor: silenciar, ensordecer, mover o desconectar a un miembro.

### ¿Los logs de Discord de RaidProtect son gratuitos?

Sí, con 3 canales de logs distintos y 30 minutos de mensajes en memoria. [Premium](/premium) pasa a 15 canales y 24 horas, y añade los logs de voz, las reacciones, el formato Compacto y la copia de los archivos adjuntos eliminados.
