---
title: Idioma
description: "Cambia el idioma de RaidProtect para adaptarlo a tu comunidad: el bot habla todos los idiomas de Discord o sigue el de tu servidor."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect te permite elegir el idioma utilizado por el bot para adaptarse lo mejor posible a tu comunidad de Discord.

**Mensajes públicos:** el idioma configurado se aplica a los mensajes públicos enviados por RaidProtect en tu servidor (logs, captcha, reportes, etc.).

**Mensajes efímeros:** los mensajes privados o temporales se siguen mostrando en el idioma del usuario que interactúa con el bot.

## 🌐 Lista de idiomas soportados {#supported}

- **Francés**
- **Inglés**
- **Español**
- **Alemán**
- **Portugués brasileño**
- **Italiano**
- **Turco**
- **Vietnamita**
- **Indonesio**
- **Checo**
- **Danés**
- **Croata**
- **Lituano**
- **Húngaro**
- **Neerlandés**
- **Noruego**
- **Polaco**
- **Rumano**
- **Finlandés**
- **Sueco**
- **Japonés**
- **Chino simplificado**
- **Chino tradicional**
- **Coreano**
- **Ruso**
- **Ucraniano**
- **Búlgaro**
- **Griego**
- **Hindi**
- **Tailandés**

Son todos los idiomas de Discord: un miembro que usa inglés británico o español de Latinoamérica recibe inglés o español.

## ⚙️ Cambiar el idioma del bot {#change}

1. Ejecuta el [comando `/settings`](./setup.md#settings).
2. En la pestaña “**General**”, haz clic en “**Editar**” junto a “**Idioma**”.
3. Elige el idioma deseado y confirma. Los idiomas de alfabeto latino están en la primera lista, los demás (japonés, chino, coreano, ruso, ucraniano, búlgaro, griego, hindi, tailandés) en la segunda, “**Otros idiomas**”.

<SettingsModal name="lang" />

El cambio es inmediato y aparece en los logs del servidor.

### Seguir el idioma del servidor {#follow}

La primera opción, “**Seguir el idioma del servidor**”, recupera el idioma principal definido en los ajustes de Comunidad de Discord. Es el ajuste por defecto.

:::info
El soporte lingüístico de RaidProtect está en constante evolución. [Sugiere](https://suggestions.raidprotect.bot) los idiomas que te gustaría ver en el bot o [vota](https://suggestions.raidprotect.bot) por los idiomas propuestos para que sean añadidos.
:::
