---
title: Logs del servidor
description: "Los logs de RaidProtect siguen todo lo que pasa en tu servidor de Discord: canales, roles, miembros, mensajes, voz, emojis y reacciones, con el autor de cada acción."
---

Los **logs del servidor** guardan un registro de lo que pasa en tu servidor: quién creó un canal, cambió un rol, eliminó un mensaje o desconectó a un miembro de un canal de voz. Cada log empieza por su autor («@modo ha creado el canal #general.») y muestra el antes y el después de una modificación.

## ⚙️ Configurar los logs {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Moderación**”.
3. Haz clic en “**Configurar**” junto a “**Logs del servidor**”.
4. Elige un canal para cada familia. El [formato de los logs](#format) se ajusta en la parte superior de la misma pantalla.

Abre una familia para ajustar sus tipos, con dos listas:

- **Tipos enviados**: desmarca un tipo para no enviarlo a ningún sitio.
- **Tipos en otro canal**: da un canal aparte a un tipo. Un tipo sin canal aparte sigue el canal de su familia.

**Límites:** 3 canales de logs distintos en la versión gratuita, 15 con [Premium](/es/premium). Sin Premium, solo los 3 primeros canales reciben los logs: los demás quedan en pausa y sus ajustes se conservan.

Los logs del propio RaidProtect (canales “**General**”, “**Moderación**” y “**Captcha**”) se ajustan aparte, en la pestaña “**Utilidades**” > “**Logs RaidProtect**”: ver los [logs de moderación](./moderation.mdx#logs).

## 📚 Familias de logs {#families}

| Familia | Lo que se registra |
| --- | --- |
| **Técnica (servidor, canales y roles)** | Modificaciones del servidor. Categorías, canales, canales de voz e hilos creados, modificados, eliminados, a los que se une o que abandona un miembro, o de los que se retira a un miembro, permisos incluidos, y nuevo orden de los canales (con los canales movidos, 15 como máximo). Roles (y su nuevo orden) y webhooks. Bots añadidos o retirados con su rol, integraciones, reglas del AutoMod de Discord (con las palabras y expresiones añadidas o retiradas) y eventos programados. Los miembros interesados en un evento están reservados a [Premium](/es/premium). |
| **Miembros** | Llegadas (con la antigüedad de la cuenta) y salidas (con la fecha de llegada y los roles), invitaciones creadas o eliminadas, reglamento aceptado, roles añadidos o retirados, apodos, avatares, miembros inactivos retirados y boosts. |
| **Mensajes** | Mensajes eliminados, con quién los eliminó, mensajes modificados, eliminaciones masivas, mensajes fijados o desfijados. |
| **Voz** <span className="badge-premium">Premium</span> | Llegadas, salidas con la duración de la sesión, cambios de canal, micrófono, sonido, cámara y pantalla compartida. Las acciones del equipo (silenciar, ensordecer, mover, desconectar) van aparte, con su autor. Escenarios iniciados, modificados o terminados, y miembros que toman la palabra o levantan la mano. |
| **Emojis y reacciones** | Emojis, stickers y sonidos de la soundboard creados, modificados o eliminados. La imagen del emoji se muestra junto al log cuando se crea o se modifica. Las reacciones añadidas o retiradas están reservadas a [Premium](/es/premium) y desmarcadas por defecto. |

Un mensaje modificado muestra el antes y el después. Para un mensaje largo, solo se muestran las líneas cambiadas.

Los miembros mencionados en un log se muestran con su nombre, aunque no vean el canal de los logs o acaben de abandonar el servidor. Nunca reciben notificación. Las invitaciones se muestran como código, no como enlace clicable.

Cuando el autor de una acción ha dado una **razón** (visible en el registro de auditoría de Discord), aparece en el log. Los logs relacionados con un rol tienen un botón “**Rol**” que abre su ficha [`/roleinfo`](./utilities.mdx#roleinfo), los relacionados con un canal o un hilo un botón “**Canal**” hacia [`/channel info`](./utilities.mdx#channel-info), y los relacionados con un emoji un botón “**Emoji**” hacia [`/emojis info`](./utilities.mdx#emojis-info).

Los mensajes eliminados por el propio RaidProtect (anti-spam, HoneyPot, anti-estafa, `/clear`) se quedan en los logs del módulo correspondiente, sin duplicados. Cuando RaidProtect elimina un mensaje sin sanción, durante el [plazo antes de la sanción del HoneyPot](./honeypot.md#grace) por ejemplo, el log del mensaje eliminado termina con la causa: `Honeypot (plazo de gracia antes de la sanción)`.

## 🎨 Formato de los logs {#format}

Elige el formato en “**Formato de los logs**”, en la parte superior de la pantalla de los logs del servidor.

| Formato | Visualización |
| --- | --- |
| **Por defecto** | La hora, el icono, las menciones con su nombre y luego el detalle. |
| **Recuadro** | Un recuadro de color por log, con su título y el detalle. |
| **Compacto** <span className="badge-premium">Premium</span> | Una línea por log: la hora, el icono y las menciones. |

Un servidor que pierde Premium vuelve al formato Por defecto. Su elección se conserva para cuando vuelva.

## 🔘 Botones de los logs {#buttons}

Según el tipo de log, se adjuntan botones: “**Ver el canal**”, “**Ver el mensaje**”, “**Ver el evento**”, “**Ver el emoji**” (enlaces) e “**Info del miembro**”. “**Info del miembro**” abre la ficha de moderación del miembro ([`/modview`](./moderation.mdx)) en una ventana que reproduce sus textos; la casilla “**Enviarme la ficha completa, con sus acciones**”, al final de la ventana, reenvía la ficha entera al chat, con sus botones. Hay que tener acceso al comando `/modview`.

## 💾 Mensajes en memoria {#cache}

Para recuperar el contenido de un mensaje eliminado, RaidProtect guarda los mensajes recientes en memoria: **30 minutos** en la versión gratuita, **24 horas** con [Premium](/es/premium). Pasado ese tiempo, el log indica que el contenido no se ha conservado. La misma ventana vale para [`/snipe`](./moderation.mdx#snipe), la parte snipe de `/modview` y la casilla “**Mensajes en el servidor**” de los [reportes](./reports.md).

Con Premium, los archivos adjuntos de los mensajes eliminados también se copian en el log (10 MB por archivo, 100 MB por servidor, los más antiguos se reemplazan primero).
