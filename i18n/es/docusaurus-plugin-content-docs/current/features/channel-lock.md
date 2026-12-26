---
title: "Bloquear un canal de Discord: /lock y /unlock"
heading: "Bloquear un canal o una categoría"
sidebar_label: Bloqueo de canales
description: "Bloquea un canal de Discord o una categoría entera con /lock: nadie puede escribir durante el tiempo que elijas o hasta que uses /unlock."
keywords: ["impedir escribir", "bloquear un canal", "cerrar un canal", "lock", "unlock", "solo lectura"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : oculta por el momento */}

¿Una discusión que se envenena, spam, un anuncio que debe seguir visible? Con `/lock` bloqueas un canal de Discord: los miembros pueden seguir leyéndolo, pero ya no escribir. Se reabre con `/unlock`, o solo tras la duración que elijas.

<InBrief>

- <BotIcon name="Locking" />**Para qué sirve:** impedir que los miembros escriban en un canal o una categoría, el tiempo necesario para devolver la calma.
- <BotIcon name="Time" />**Por defecto:** el canal queda bloqueado hasta `/unlock`, salvo que indiques una duración.
- <BotIcon name="SupportsCommand" />**Los comandos:** `/lock` y `/unlock`

</InBrief>

## <BotIcon name="Locking" />Bloquear un canal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect quita al rol `@everyone` el permiso de enviar mensajes en el canal y en sus hilos.

- **`[#channel]`**: la mención o el [identificador](../guides/id.mdx) del canal. Sin canal, bloqueamos aquel donde ejecutas el comando.
- **`[duration]`**: el canal se [desbloquea solo](#lock-duration) pasado ese plazo.
- **`[reason]`**: por qué se bloquea el canal (*limpieza del chat*, *anuncio importante*…).
- **`--silent`**: no se anuncia nada en el canal, solo tú recibes la confirmación.

El comando acepta canales de texto, de anuncios, de voz, foros, multimedia, de conferencia y categorías, pero no hilos. Un mismo canal solo puede bloquearse una vez cada 10 minutos.

:::warning
`/lock` solo actúa sobre `@everyone`. Si un rol que todo el mundo tiene posee el permiso explícito de escribir en este canal, sus miembros seguirán pudiendo hablar: quítale ese permiso.

En cambio, para los roles de tu equipo ese permiso es útil: el staff conserva la palabra durante un `/lock`. La [auditoría](./audit.md) ya no lo señala como redundante.
:::

### Bloqueo temporal {#lock-duration}

Añade una `[duration]`, por ejemplo `15m`, `1h` o `2d`, y RaidProtect **desbloquea el canal automáticamente**. No tienes que acordarte. La duración no puede superar la duración máxima de una sanción.

### Bloquear una categoría {#lock-category}

Indica una categoría en lugar del canal: todos sus canales visibles (excepto hilos) se bloquean de una vez, y `/unlock` sobre la categoría los desbloquea juntos.

Un canal que ya está cerrado a la escritura (reglas, anuncios) se deja tal cual, tanto al bloquear como al desbloquear. Cuando expira un bloqueo temporal de categoría, una sola línea de log nombra la categoría y el número de canales desbloqueados.

## <BotIcon name="Key" />Desbloquear un canal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect devuelve a `@everyone` los permisos de enviar mensajes tal como estaban antes del bloqueo. Puedes indicar un `[reason]` (*conversación reabierta*, *anuncio terminado*…). Con `--silent`, no se anuncia nada en el canal.

`/lock` y `/unlock` también [se pueden usar con prefijo](../guides/prefix.md). Para modificar los permisos del canal, RaidProtect necesita “**Gestionar canales**” y “**Gestionar roles**”.

## <BotIcon name="Settings" />Mostrar un candado en el nombre del canal {#config}

Con esta opción, `/lock` renombra el canal a `🔒-nombre-del-canal` y `/unlock` quita el candado. Tus miembros ven el estado del canal directamente en la lista. Está **desactivada por defecto**.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Utilidades**”.
3. Haz clic en “**Activar**” (o “**Desactivar**”) junto a “**Bloqueo de canal**”.

<Settings start="home:utilities" />

El cambio de nombre requiere el permiso “**Gestionar canales**”.

## Preguntas frecuentes {#faq}

### ¿Cómo bloquear un canal en Discord?

Escribe `/lock` en el canal que quieres cerrar, o `/lock #canal` desde otro canal. Los miembros ya no pueden escribir hasta que hagas `/unlock`. Hace falta el permiso “**Gestionar mensajes**”.

### ¿Cómo bloquear un canal de Discord temporalmente?

Añade una duración al comando, por ejemplo `/lock #general 1h`. RaidProtect desbloquea el canal solo al terminar.

### ¿Se puede bloquear otro canal distinto de aquel en el que estás?

Sí, indica el canal como primer argumento: `/lock #general 30m Raid en curso`.

### ¿Cómo bloquear varios canales a la vez?

Colócalos en una categoría y bloquea la categoría con `/lock`: todos sus canales visibles se bloquean de una vez. Para cortar la palabra en todo el servidor durante un ataque, pon mejor el [DISCON](./discon.md) en el nivel 1.

### ¿Por qué algunos miembros todavía pueden escribir en un canal bloqueado?

El bloqueo solo quita la palabra al rol `@everyone`. Un rol que tenga un permiso explícito para escribir en ese canal lo conserva.

### ¿Cómo añadir un candado al nombre de los canales bloqueados?

En `/settings`, pestaña Utilidades, activa “Bloqueo de canal”. La opción está desactivada por defecto.
