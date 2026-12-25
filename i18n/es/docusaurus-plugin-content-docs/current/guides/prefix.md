---
title: "Comandos con prefijo en Discord"
sidebar_label: Comandos por mensajes
description: "Escribe ?ban o ?mute en un canal de Discord: activa los comandos con prefijo de RaidProtect, elige el prefijo y ajusta los permisos."
keywords: ["signo de exclamación", "sin slash", "comandos antiguos", "prefijo", "comandos de texto"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

¿Prefieres escribir `?ban` en un canal en lugar de rellenar un comando slash? RaidProtect también acepta los comandos con prefijo en Discord, llamados **comandos por mensajes** en sus ajustes.

<Anchor id="disabled" />Por defecto están desactivados y solo funcionan los comandos slash (`/`). Estos siguen disponibles aunque haya un prefijo.

## <BotIcon name="Settings" />Elegir el prefijo {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. En la pestaña “**General**”, haz clic en “**Editar**” junto a “**Comandos por mensaje**”.
3. Elige un prefijo en la lista (`?`, `!`, `>` o `$`), o escribe el tuyo en “**Prefijo personalizado**” (tres caracteres como máximo, prioritario sobre la lista).
4. Marca “**Delinvoke**” si quieres que RaidProtect elimine el mensaje que contiene el comando en cuanto lo haya leído.

Para desactivar los comandos por mensajes, elige “**Desactivado**” en la misma lista.

<SettingsModal name="prefix" />

:::tip
Evita un prefijo que ya use otro bot de tu servidor: sus comandos entrarían en conflicto.
:::

## <BotIcon name="SupportsCommand" />Comandos disponibles con un prefijo {#activated}

La tabla usa el prefijo `?`: sustitúyelo por el tuyo. Las [reglas de escritura](../commands.mdx#prefix) (orden de las opciones, duración, motivo) están en la lista de comandos.

| Comando | Otros nombres |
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

## <BotIcon name="Key" />Aplicar los permisos de comandos {#permissions}

En Discord, **Ajustes del servidor → Integraciones → RaidProtect** te permite autorizar o prohibir cada comando por rol, miembro o canal. Pero Discord solo aplica esos permisos a los comandos slash.

Una opción de RaidProtect los extiende a los comandos por mensajes y a las sanciones del menú “**Sancionar**” (clic derecho en un miembro):

<SettingsPath to={['General', 'Permisos']} />

Haz clic en “**Modificar**” y marca “**Aplicar los permisos de las integraciones**”.

<SettingsModal name="permissions" />

Un miembro autorizado a usar `/ban` podrá entonces banear desde el menú “**Sancionar**”, y un miembro al que se le prohíba `/ban` ya no podrá usar `?ban`. La opción está desactivada por defecto.

:::warning
El menú **Integraciones** de Discord solo está disponible en la aplicación de escritorio y en la web, no en móvil.
:::

## Preguntas frecuentes {#faq}

### ¿Cómo escribir un comando con prefijo en Discord?

Escribe el prefijo, el nombre del comando y después sus opciones en orden, sin su nombre. Por ejemplo, `?warn @miembro has vuelto a incumplir la regla 3 del servidor`: todo lo que sigue al miembro pasa a ser el motivo.

### ¿Qué diferencia hay entre un comando slash y uno con prefijo?

Con un comando slash, Discord te propone cada opción en una interfaz: no tienes que memorizar nada. Un comando con prefijo se escribe en un mensaje normal: hay que conocer la sintaxis, pero es más rápido con el teclado.

### ¿Todos los comandos de RaidProtect funcionan con un prefijo?

No, solo los de la [tabla de arriba](#activated). Los demás, como `/sanctions`, `/modview`, `/snipe` o `/audit`, solo se usan con slash.
