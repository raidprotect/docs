---
title: "Cambiar el idioma de RaidProtect"
sidebar_label: Idioma
description: "Cambia el idioma de RaidProtect en tu servidor de Discord: 30 idiomas, entre ellos el español, o el de tu servidor con seguimiento automático."
keywords: ["traducir", "inglés", "francés", "cambiar idioma", "en español"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect habla todos los idiomas de Discord. Tú eliges el que ven tus miembros en sus mensajes públicos, o dejas que siga el idioma de tu servidor.

- **Mensajes públicos** (logs, captcha, reportes…): se muestran en el idioma elegido para el servidor.
- **Mensajes privados o temporales**: se muestran en el idioma de la persona que usa el bot, que puede [elegirlo ella misma](#me).

## <BotIcon name="Settings" />Cambiar el idioma del bot {#change}

1. Ejecuta el [comando `/settings`](./setup.md#settings).
2. En la pestaña “**General**”, haz clic en “**Editar**” junto a “**Idioma**”.
3. Elige el idioma que quieras y confirma. Los idiomas de alfabeto latino están en la primera lista, los demás en la segunda, “**Otros idiomas**”.

<SettingsModal name="lang" />

El cambio es inmediato y aparece en los logs del servidor.

### Seguir el idioma del servidor {#follow}

La primera opción, “**Seguir el idioma del servidor**”, recupera el idioma principal definido en los ajustes de Comunidad de Discord. Es el ajuste por defecto.

## <BotIcon name="User" />Elegir el idioma de tus respuestas {#me}

<Command name="/me" />

Por defecto, RaidProtect te responde en el idioma de tu aplicación de Discord. Para cambiarlo, ejecuta `/me` y elige un idioma de la lista. Se aplica a tus respuestas en todos los servidores y no cambia nada para los demás miembros.

Para volver al ajuste inicial, elige “**Seguir el idioma de Discord**”.

## <BotIcon name="Language" />Idiomas disponibles {#supported}

| Lista | Idiomas |
|---|---|
| **Alfabeto latino** | Francés, inglés, español, alemán, portugués brasileño, italiano, turco, vietnamita, indonesio, checo, danés, croata, lituano, húngaro, neerlandés, noruego, polaco, rumano, finlandés, sueco |
| “**Otros idiomas**” | Japonés, chino simplificado, chino tradicional, coreano, ruso, ucraniano, búlgaro, griego, hindi, tailandés |

Un miembro que usa inglés británico o español de Latinoamérica recibe inglés o español.

¿Falta un idioma? [Sugiérelo o vota](https://suggestions.raidprotect.bot) por los que ya se han propuesto.

## Preguntas frecuentes {#faq}

### ¿Cómo poner RaidProtect en español?

En `/settings`, pestaña “**General**”, haz clic en “**Editar**” junto a “**Idioma**” y elige el español. También puedes elegir el idioma durante la instalación, con `/setup`.

### ¿Por qué el bot me responde en un idioma distinto al del servidor?

Las respuestas privadas o temporales se muestran en el idioma de la persona que usa el bot, no en el del servidor. Solo los mensajes públicos siguen el idioma elegido en `/settings`. Para elegir el tuyo, ejecuta [`/me`](#me).
