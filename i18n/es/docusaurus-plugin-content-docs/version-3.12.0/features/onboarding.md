---
title: Llegadas y bienvenida
description: "La bienvenida de RaidProtect recibe a los nuevos miembros de tu servidor de Discord, les da sus roles y filtra las cuentas demasiado recientes."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

La **bienvenida** de RaidProtect se ocupa de los nuevos miembros de tu servidor de Discord desde su llegada: un **mensaje de bienvenida** con una tarjeta a su nombre, **roles automáticos** y una **edad mínima de la cuenta** que mantiene a raya las cuentas creadas para la ocasión, a menudo usadas en los [raids](/es/learn/discord-raid). Estos tres ajustes se encuentran en la pestaña “**Llegadas**” de `/settings`, junto al [captcha](./captcha.md) y el [Auto RaidMode](./raid-mode.md).

## ❓ ¿Cómo funciona? {#working}

Cuando un usuario se une a tu servidor, el [modo raid](./raid-mode.md#action), la [edad mínima de la cuenta](#minage) y luego el [captcha](./captcha.md) se aplican antes de su admisión. Una vez admitido, recibe sus [roles automáticos](#autorole) y su [mensaje de bienvenida](#welcome-message).

## 👋 Mensaje de bienvenida {#welcome-message}

El mensaje de bienvenida se envía al canal que elijas cuando un miembro es admitido en el servidor. Contiene una **tarjeta de bienvenida** generada para cada miembro (su avatar, “Bienvenido a” seguido del nombre del servidor, y su número de miembro, sin contar los bots), precedida de tu texto si has escrito uno. Para identificar los bots, RaidProtect necesita el permiso **Gestionar servidor**: sin él, la pantalla del mensaje de bienvenida te avisa, y tanto el número de la tarjeta como `{server.human_count}` cuentan también los bots.

<Settings start="welcome" />

### Activar el mensaje de bienvenida {#welcome-config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Mensaje de bienvenida**”.
4. En “**Canal de bienvenida**”, elige el canal de texto donde se enviará el mensaje. Elegir un canal activa el mensaje.

El botón “**Quitar el canal**”, mostrado bajo el selector cuando hay un canal elegido, lo retira: el mensaje ya no se publica en público, y solo queda activa la tarjeta de bienvenida de la [Activity del captcha](./captcha.md#activity).

El interruptor de arriba a la derecha de la pantalla activa o desactiva el mensaje de bienvenida. Una vista previa del mensaje se muestra bajo la pantalla y se actualiza con cada modificación.

:::info
El canal de bienvenida no puede ser el del captcha, el del jail, el del HoneyPot ni el del DISCON. Si se elimina el canal, el ajuste se vacía.
:::

### Texto y variables {#welcome-text}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Mensaje de bienvenida**”.
4. En “**Contenido del mensaje**”, haz clic en “**Texto**”.
5. Escribe tu mensaje en “**Mensaje 1**” (400 caracteres como máximo por mensaje) y confirma. Deja todos los campos vacíos para enviar solo la tarjeta: el mensaje sale entonces sin texto, y la tarjeta y los [botones](#welcome-buttons) se muestran solos, sin la barra de color.

<SettingsModal name="welcomeText" />

**Varios mensajes elegidos al azar:** rellena también “**Mensaje 2**” para variar la bienvenida. Cada llegada recibe uno de los mensajes rellenados, elegido al azar, y la vista previa de la pantalla muestra el primero. Tienes 2 mensajes en la versión gratuita y 4 con [Premium](/es/premium) (“**Mensaje 3 (Premium)**” y “**Mensaje 4 (Premium)**”).

Mientras nunca hayas configurado un texto, el mensaje usa el texto por defecto, “¡Bienvenido `{user.mention}` a **`{server.name}`**! 🎉”, en el idioma del servidor. Puedes usar estas variables:

| Variable | Se reemplaza por |
|---|---|
| `{user.mention}` | La mención del miembro |
| `{user.name}` | Su nombre de usuario |
| `{user.displayname}` | Su nombre visible |
| `{user.id}` | Su [identificador](../guides/id.mdx) |
| `{user.created}` | La fecha de creación de su cuenta, en relativo (por ejemplo «hace 3 años») |
| `{server.name}` | El nombre del servidor |
| `{server.member_count}` | El número de miembros del servidor |
| `{server.human_count}` | El número de miembros del servidor, sin los bots |
| `{server.id}` | El identificador del servidor |

:::tip
`{user.created}` ayuda a tu equipo a detectar de un vistazo una cuenta creada ese mismo día, por ejemplo: «Bienvenido `{user.mention}`, cuenta creada `{user.created}`.»
:::

### Apariencia {#welcome-look}

El botón “**Apariencia**”, en “**Contenido del mensaje**”, abre una ventana con dos ajustes:

<SettingsModal name="welcomeLook" />

| Ajuste | Opciones |
|---|---|
| “**Formato del mensaje**” | “**Embed**” *(por defecto)*: el formato clásico, el texto y la tarjeta en un embed. “**Componentes V2**”: el texto, la tarjeta y los botones en un solo bloque, con el nuevo diseño de Discord. |
| “**Fondo de la tarjeta**” | “**RaidProtect**” *(por defecto)*: el degradado de RaidProtect. “**Liso claro**” o “**Liso oscuro**”: un fondo liso, sin degradado. “**Color personalizado**” (**Premium**): el color que prefieras, con el selector de colores “**Color del fondo (premium)**”. |

Sin Premium, un color personalizado no se guarda, pero tus demás elecciones sí.

### Opciones {#welcome-mention}

La línea “**Opciones**” resume las opciones del mensaje. Haz clic en “**Ajustar**” para cambiarlas en una ventana:

<SettingsModal name="welcomeOptions" />

- “**Mencionar al miembro**”, marcada por defecto: su mención le notifica cuando se publica su mensaje de bienvenida. Solo menciona a los recién llegados, nunca a @everyone ni a los roles.
- “**Eliminar la bienvenida si el miembro se va pronto**”, desmarcada por defecto: si el miembro abandona el servidor en los 30 minutos siguientes (24 horas con el [Premium](/es/premium)), se elimina su mensaje de bienvenida. Las salidas en grupo, por ejemplo tras un raid, se tratan juntas.

### Botones {#welcome-buttons}

Puedes añadir bajo el mensaje botones que llevan a un canal del servidor, por ejemplo “Leer las normas”.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Mensaje de bienvenida**”.
4. En “**Gestionar los botones**”, elige “**Añadir un botón**”.
5. Dale un nombre al botón, elige el canal al que vincularlo y, si lo deseas, un **emoji**: un emoji estándar, o un emoji de este servidor (`<:nombre:id>`, `:nombre:` o su identificador). Un emoji no válido no impide guardar: el botón se crea sin emoji.

Para modificar o eliminar un botón, selecciónalo en la misma lista.

Si tu servidor tiene una guía del servidor (Server Guide) con acciones, “**Gestionar los botones**” también ofrece “**Añadir desde la guía del servidor**” («Retoma las acciones de tu guía de servidor»). Una ventana “**Botones de la guía del servidor**” lista las acciones de la guía: cada acción marcada se convierte en un botón hacia su canal, con su título y su emoji. Un botón ya presente para el mismo canal se reemplaza. El total respeta el límite de abajo: si se supera, no se guarda nada y un mensaje indica el máximo.

**Límites:** 2 botones en la versión gratuita, 4 botones en la versión [Premium](/es/premium). Si el Premium caduca, solo se siguen mostrando los 2 primeros botones.

### Color <span className="badge-premium">Premium</span> {#welcome-color}

Con el [Premium](/es/premium), haz clic en “**Color**” en “**Contenido del mensaje**” para elegir el color de la barra a la izquierda del mensaje: un color RaidProtect de la lista, o cualquier color con el selector de colores “**Color personalizado**”. Si lo cambias, sustituye al color de la lista. Sin elección, el mensaje adopta el color del apodo del bot si lo has [personalizado](/es/premium); si no, el color por defecto. La tarjeta de bienvenida se tiñe del mismo color.

### Afluencia y raids {#welcome-raid}

- **Agrupación:** cuando muchos miembros llegan a la vez, las llegadas se agrupan para no inundar el canal.
- **Pausa durante un raid:** mientras el [modo raid](./raid-mode.md) de RaidProtect o el [Bloqueo de acceso](./join-lock.mdx) estén activos, no se envía ningún mensaje de bienvenida.

## 🏷️ Roles automáticos {#autorole}

Los roles automáticos se dan a cada nuevo miembro desde su llegada, o tras superar el [captcha](./captcha.md) si está activo. Sustituyen al antiguo rol automático del captcha, cuyo ajuste se ha recuperado automáticamente.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Roles automáticos**”.
4. Selecciona uno o varios roles.

Para quitar todos los roles automáticos, haz clic en “**Restablecer**”.

<Settings start="autorole" />

**Límites:** 3 roles en la versión gratuita, 10 roles en la versión [Premium](/es/premium).

:::warning
Elige roles sin permisos: un rol dado al llegar no debería conceder ningún poder. RaidProtect rechaza los roles gestionados por una integración, los que están por encima del suyo o del tuyo, los que dan un permiso de moderación y el rol no verificado del captcha. Te avisa si un rol elegido gana permisos más tarde. Cuando un rol elegido tiene permisos rechazados, el recuadro de error ofrece un botón “**Quitar estos permisos**” (“**Corregir @rol**” si hay varios roles) que se los quita por ti, con las mismas condiciones que para el [Rol de Etiqueta](./tag-role.md): permiso **Gestionar roles**, rol situado más arriba y ningún permiso que tú mismo no tengas.
:::
:::info
Si tu servidor usa otro bot para su rol automático, es posible que dé el rol antes del captcha. Sustitúyelo por los roles automáticos de RaidProtect.
:::

## 🤖 Llegada de los bots {#bots}

Es el **antibot** de RaidProtect: controla los bots que se unen a tu servidor.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Bots**”.

- **Roles de los bots**: se dan a cada bot en cuanto llega, **en lugar** de los [roles automáticos](#autorole). Sin rol elegido, los bots reciben los roles automáticos. **Límites:** 1 rol en la versión gratuita, 15 con [Premium](/es/premium).
- **Expulsar los bots no autorizados**: todo bot añadido se expulsa, salvo si ha sido [autorizado](#bypass-bot) antes. Desactivado por defecto.
- **Gestión de la llegada de bots**: quién puede activar o desactivar la expulsión y autorizar un bot con `/bypass bot`: “**Solo el propietario**”, “**Administradores autenticados**” (permiso de Administrador y una sesión de [Authentication Manager](./authentication-manager.mdx) abierta en el servidor) o “**Administradores**” (basta con el permiso de Administrador). El propietario del servidor siempre puede, y solo él cambia este ajuste. Por defecto: solo el propietario en los servidores que ya tenían RaidProtect, administradores autenticados en los nuevos.

RaidProtect rechaza los roles gestionados por una integración, los que están por encima del suyo o del tuyo y los que dan el permiso **Administrador**. Un rol con un permiso de moderación se acepta, con una advertencia: resérvalo para bots de confianza.

### Autorizar un bot {#bypass-bot}

Usa el comando: ```/bypass bot [bot]```

Reemplaza `[bot]` con el bot que quieres autorizar: podrá unirse al servidor **una vez**, en los 10 minutos siguientes, sin ser expulsado. Sin bot, el comando lista los bots autorizados actualmente. Cada autorización se anota en tus logs.

:::info
RaidProtect necesita el permiso “**Expulsar miembros**” y un rol por encima del del bot para expulsarlo. Si no, el log lo indica y el bot se queda.
:::

## 🎂 Edad mínima de la cuenta {#minage}

Para reforzar la seguridad, puedes exigir una edad mínima a las cuentas de Discord de los nuevos miembros. Las cuentas creadas justo antes de un raid no pasan la puerta. El filtro se aplica en cada llegada.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Antigüedad mínima de la cuenta**”.
4. En “**Antigüedad mínima de la cuenta**”, elige 2 horas, 12 horas, 1 día o 2 días, o un “**Valor personalizado**” (por ejemplo `0a 3d 1h`, 10 años como máximo).
5. En “**Acción**”, elige qué ocurre con las cuentas demasiado recientes.

Para desactivar el filtro, haz clic en “**Restablecer**”. RaidProtect necesita el permiso `KICK_MEMBERS`.

<Settings start="minage" />

### Acciones {#minage-action}

| Acción | Efecto sobre una cuenta demasiado reciente |
|---|---|
| “**Expulsar**” (por defecto) | Se expulsa en cada intento mientras su cuenta sea demasiado reciente. |
| “**Cuarentena hasta la antigüedad requerida**” | Entra sin ver nada del servidor (mediante el [rol Jail](./sanctions.mdx#jail)), y sale de su cuarentena en cuanto tiene la edad requerida, en la fecha indicada. |
| “**Retener en la entrada**” | Queda bloqueada en un [captcha](./captcha.md) que solo puede resolver una vez alcanzada la edad. |

La cuenta recibe un mensaje privado con la fecha en la que tendrá acceso al servidor. Las expulsiones, las cuarentenas y los baneos se anotan en el canal de logs.

:::info
- “**Cuarentena hasta la antigüedad requerida**” requiere un Rol de Jail, configurado en la pestaña “**Moderación**” > “**Sanciones**”. Sin él, RaidProtect te propone configurarlo o recurrir a “**Banear hasta la antigüedad requerida**”: la cuenta sale del servidor y su baneo se levanta automáticamente en la fecha correcta.
- “**Retener en la entrada**” requiere un [captcha](./captcha.md) activo.
:::

### 🎫 Bypass de la edad mínima {#bypass-minage}

Usa el comando: ```/bypass minage [user]```

Reemplaza `[user]` con el [identificador](../guides/id.mdx) deseado; este dispondrá de 10 minutos para unirse al servidor sin quedar bloqueado por la edad requerida. También puedes usar el comando sin especificar un usuario para conocer la lista actual de usuarios con bypass. También levanta la cuarentena de una cuenta demasiado reciente. `/unjail` no la levanta: indica el comando que hay que usar.

## Preguntas frecuentes {#faq}

### ¿Cuándo se envía el mensaje de bienvenida?

Cuando el miembro es admitido: desde su llegada si el captcha no se aplica; si no, tras superar el captcha. No se envía durante un raid ni durante un Bloqueo de acceso.

### ¿Se puede quitar la tarjeta de bienvenida?

No, la tarjeta de bienvenida se adjunta a cada mensaje de bienvenida. En cambio, puedes cambiar su fondo en la [Apariencia](#welcome-look): el degradado de RaidProtect, un fondo liso claro u oscuro, o un color que elijas con el Premium.

### ¿Cuántos roles automáticos se pueden dar?

3 roles en la versión gratuita y 10 con el Premium. Los roles que tienen un permiso de moderación se rechazan.

### ¿Los roles automáticos se dan antes del captcha?

No. Cuando el captcha se aplica al miembro, sus roles automáticos se le dan tras superar el captcha.

### ¿Qué edad mínima elegir?

Un valor de unas horas a 1 día basta para descartar la mayoría de las cuentas creadas para un raid, sin molestar a los miembros reales. El [comando `/setup`](../setup.md) establece 6 horas por defecto.

### ¿Una cuenta demasiado reciente es baneada?

No, no por defecto: se expulsa en cada intento. También puedes ponerla en cuarentena hasta la edad requerida o retenerla tras el captcha. El baneo temporal es solo un recurso cuando el rol Jail no está configurado.
