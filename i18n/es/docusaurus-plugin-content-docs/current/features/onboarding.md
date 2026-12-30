---
title: "Mensaje de bienvenida de Discord y roles automáticos"
heading: "Llegadas: dar la bienvenida y filtrar a los nuevos miembros"
sidebar_label: Llegadas y bienvenida
description: "Da la bienvenida a los nuevos miembros de tu servidor de Discord con un mensaje y una tarjeta, dales un rol automático y filtra las cuentas recientes."
keywords: ["bienvenida", "mensaje de bienvenida", "mensaje de despedida", "rol automático", "autorole", "antigüedad de cuenta", "cuentas nuevas", "foto de perfil"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Un nuevo miembro que llega a tu servidor de Discord debe sentirse esperado y recibir el rol adecuado, sin que nadie del equipo tenga que ocuparse. RaidProtect le envía un **mensaje de bienvenida** con una tarjeta a su nombre y le da sus **roles automáticos**. También controla los **bots** añadidos y mantiene a raya las **cuentas creadas para la ocasión**, muy usadas en los [raids](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Para qué sirve:** dar la bienvenida a cada nuevo miembro, darle sus roles y rechazar las cuentas demasiado recientes.
- <BotIcon name="Time" />**Por defecto:** ningún mensaje de bienvenida mientras no elijas un canal.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Llegadas']} />, junto al [captcha](./captcha.md) y al [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />¿Qué pasa cuando llega un miembro? {#working}

RaidProtect primero comprueba la cuenta y después le da la bienvenida. Por eso una cuenta rechazada no recibe ni rol automático ni mensaje de bienvenida.

1. **Controla la llegada.** Se aplican el [modo raid](./raid-mode.md#action), la [antigüedad mínima de la cuenta](#minage) y luego el [captcha](./captcha.md), si están activos.
2. **Da la bienvenida al miembro.** Una vez admitido, el miembro recibe sus [roles automáticos](#autorole) y su [mensaje de bienvenida](#welcome-message).

## <BotIcon name="ChannelText" />Mensaje de bienvenida {#welcome-message}

El mensaje de bienvenida se envía al canal que elijas cuando un miembro es admitido en el servidor. Contiene tu texto, si has escrito uno, y una **tarjeta de bienvenida** generada para cada miembro: su avatar, «Bienvenido a» seguido del nombre del servidor, y su número de miembro, sin contar los bots.

<Settings start="welcome" />

### Activar el mensaje de bienvenida {#welcome-config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Mensaje de bienvenida**”.
4. En “**Canal de bienvenida**”, elige el canal de texto donde se enviará el mensaje. Elegir un canal activa el mensaje.

El canal de bienvenida no puede ser el del captcha, el del jail, el del HoneyPot ni el del DISCON. Si se elimina el canal, el ajuste se vacía.

El interruptor de arriba a la derecha de la pantalla activa o desactiva el mensaje de bienvenida. Una vista previa del mensaje se muestra bajo la pantalla y se actualiza con cada modificación.

El botón “**Quitar el canal**”, mostrado bajo el selector cuando hay un canal elegido, lo retira: el mensaje ya no se publica en público, y solo queda activa la tarjeta de bienvenida de la [Activity del captcha](./captcha.md#activity).

:::info
Para detectar los bots, RaidProtect necesita el permiso **Gestionar servidor**. Sin él, la pantalla del mensaje de bienvenida te avisa, y el número de la tarjeta, igual que `{server.human_count}`, también cuentan los bots.
:::

### Texto y variables {#welcome-text}

<SettingsPath to={['Llegadas', 'Mensaje de bienvenida', 'Contenido del mensaje', 'Texto']} />

Escribe tu mensaje en “**Mensaje 1**” (400 caracteres como máximo por mensaje) y confirma. Deja todos los campos vacíos para enviar solo la tarjeta: el mensaje sale entonces sin texto, y la tarjeta y los [botones](#welcome-buttons) se muestran solos, sin la barra de color.

<SettingsModal name="welcomeText" />

**Varios mensajes elegidos al azar:** rellena también “**Mensaje 2**” para variar la bienvenida. Cada llegada recibe uno de los mensajes rellenados, elegido al azar, y la vista previa de la pantalla muestra el primero. Tienes 2 mensajes en la versión gratuita y 4 con [Premium](/premium) (“**Mensaje 3 (Premium)**” y “**Mensaje 4 (Premium)**”).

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

<SettingsPath to={['Llegadas', 'Mensaje de bienvenida', 'Contenido del mensaje', 'Apariencia']} />

El botón “**Apariencia**” abre una ventana con dos ajustes:

<SettingsModal name="welcomeLook" />

| Ajuste | Opciones |
|---|---|
| “**Formato del mensaje**” | “**Embed**” *(por defecto)*: el formato clásico, el texto y la tarjeta en un embed. “**Componentes V2**”: el texto, la tarjeta y los botones en un solo bloque, con el nuevo diseño de Discord. |
| “**Fondo de la tarjeta**” | “**RaidProtect**” *(por defecto)*: el degradado de RaidProtect. “**Liso claro**” o “**Liso oscuro**”: un fondo liso, sin degradado. “**Color personalizado**” (<PremiumTag />): el color que elijas, con el selector de colores “**Color del fondo (premium)**”. |

Sin Premium, un color personalizado no se guarda, pero tus demás elecciones sí.

### Opciones {#welcome-mention}

<SettingsPath to={['Llegadas', 'Mensaje de bienvenida', 'Opciones']} />

La línea “**Opciones**” resume las opciones del mensaje. Haz clic en “**Ajustar**” para cambiarlas en una ventana:

<SettingsModal name="welcomeOptions" />

- “**Mencionar al miembro**”, marcada por defecto: su mención le notifica cuando se publica su mensaje de bienvenida. Solo menciona a los recién llegados, nunca a `@everyone` ni a los roles.
- “**Eliminar la bienvenida si el miembro se va pronto**”, desmarcada por defecto: si el miembro abandona el servidor en los 30 minutos siguientes (24 horas con el [Premium](/premium)), se elimina su mensaje de bienvenida. Las salidas en grupo, por ejemplo tras un raid, se tratan juntas.

### Botones {#welcome-buttons}

<SettingsPath to={['Llegadas', 'Mensaje de bienvenida', 'Gestionar los botones']} />

Puedes añadir bajo el mensaje botones que llevan a un canal del servidor, por ejemplo “Leer el reglamento”. Elige “**Añadir botón**”, ponle un nombre y elige el canal al que enlazar.

También puedes darle un **emoji**: un emoji estándar, o un emoji de este servidor (`<:nombre:id>`, `:nombre:` o su ID). Un emoji no válido no impide guardar: el botón se crea sin emoji.

Para modificar o eliminar un botón, selecciónalo en la misma lista.

Si tu servidor tiene una guía del servidor (Server Guide) con acciones, “**Gestionar los botones**” también ofrece “**Añadir desde la guía del servidor**” («Retoma las acciones de tu guía de servidor»). Una ventana “**Botones de la guía del servidor**” lista las acciones de la guía: cada acción marcada se convierte en un botón hacia su canal, con su título y su emoji. Un botón ya presente para el mismo canal se reemplaza. El total respeta el límite de abajo: si se supera, no se guarda nada y un mensaje indica el máximo.

**Límites:** 2 botones en la versión gratuita, 4 botones en la versión [Premium](/premium). Si el Premium caduca, solo se siguen mostrando los 2 primeros botones.

### Color <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dale tu color al mensaje de bienvenida: la barra de la izquierda y la tarjeta toman el mismo tono.

En “**Contenido del mensaje**”, haz clic en “**Color**” y elige un color de la lista o el tuyo con “**Color personalizado**”.

Si no eliges nada, el mensaje toma el color de tu [bot personalizado](/premium) o, si no, el color predeterminado.

</PremiumCard>

### Afluencia y raids {#welcome-raid}

- **Agrupación:** cuando muchos miembros llegan a la vez, las llegadas se agrupan para no inundar el canal.
- **Pausa durante un raid:** mientras el [modo raid](./raid-mode.md) de RaidProtect o el [Bloqueo de acceso](./join-lock.mdx) estén activos, no se envía ningún mensaje de bienvenida.

## <BotIcon name="Role" />Roles automáticos {#autorole}

Los roles automáticos se dan a cada nuevo miembro desde su llegada, o tras superar el [captcha](./captcha.md) si está activo. Sustituyen al antiguo rol automático del captcha, cuyo ajuste se ha recuperado automáticamente.

<SettingsPath to={['Llegadas', 'Roles automáticos']} />

Selecciona uno o varios roles. Para quitar todos los roles automáticos, haz clic en “**Restablecer**”.

<Settings start="autorole" />

**Límites:** 3 roles en la versión gratuita, 10 roles en la versión [Premium](/premium).

**Elige roles sin permisos:** un rol dado al llegar no debería conceder ningún poder. RaidProtect rechaza:

- los roles gestionados por una integración;
- los roles situados por encima del suyo o del tuyo;
- los roles que dan un permiso de moderación;
- el rol no verificado del captcha.

Te avisa si un rol elegido gana permisos más tarde. Cuando un rol elegido tiene permisos rechazados, el recuadro de error ofrece un botón “**Quitar estos permisos**” (“**Corregir @rol**” si hay varios roles) que los quita por ti. Las condiciones son las mismas que para el [Rol de Etiqueta](./tag-role.md): permiso **Gestionar roles**, rol situado más arriba, y ningún permiso que tú mismo no tengas.

:::warning
Si tu servidor usa otro bot para su rol automático, es posible que dé el rol antes del captcha. Sustitúyelo por los roles automáticos de RaidProtect.
:::

## <BotIcon name="Bots" />Llegada de bots {#bots}

El **antibot** de RaidProtect controla los bots que se unen a tu servidor.

<SettingsPath to={['Llegadas', 'Bots']} />

- **Roles de los bots:** se dan a cada bot nada más llegar, **en lugar de** los [roles automáticos](#autorole). Sin rol elegido, los bots reciben los roles automáticos. **Límites:** 1 rol en la versión gratuita, 15 con [Premium](/premium).
- **Expulsar bots no autorizados:** todo bot añadido es expulsado, salvo que haya sido [autorizado](#bypass-bot) antes. Desactivado por defecto.
- **Gestión de la llegada de bots:** quién puede activar o desactivar la expulsión, y autorizar un bot con `/bypass bot`.

| Gestión de la llegada de bots | Quién puede hacerlo |
|---|---|
| “**Solo el propietario**” | El propietario del servidor. |
| “**Administradores autenticados**” | Los miembros con el permiso Administrador y una sesión del [Authentication Manager](./authentication-manager.mdx) abierta en el servidor. |
| “**Administradores**” | Los miembros con el permiso Administrador, sin sesión. |

Por defecto, es solo el propietario en los servidores que ya tenían RaidProtect, y los administradores autenticados en los nuevos. El propietario del servidor siempre puede, y solo él cambia este ajuste.

Para los roles de los bots, RaidProtect rechaza los roles gestionados por una integración, los situados por encima del suyo o del tuyo y los que dan el permiso **Administrador**. Un rol con un permiso de moderación se acepta, con un aviso: resérvalo para bots de confianza.

### Autorizar un bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Este comando sigue la [gestión de la llegada de bots](#bots): por defecto, hay que ser el propietario del servidor o un administrador autenticado. Sustituye `[bot]` por el bot que quieras autorizar: podrá unirse al servidor **una vez**, en los 10 minutos siguientes, sin ser expulsado. Sin bot, el comando enumera los bots autorizados en ese momento. Cada autorización se anota en tus logs.

:::info
RaidProtect necesita el permiso “**Expulsar miembros**” y un rol por encima del del bot para expulsarlo. Si no, el log lo indica y el bot se queda.
:::

## <BotIcon name="Calendar" />Antigüedad mínima de la cuenta {#minage}

Los raids suelen usar cuentas creadas justo antes. Exige una antigüedad mínima para las cuentas de Discord de los nuevos miembros: las cuentas demasiado recientes se expulsan o se ponen en espera. El filtro se aplica en cada llegada, no solo durante un raid.

<SettingsPath to={['Llegadas', 'Antigüedad mínima de la cuenta']} />

1. En “**Antigüedad mínima de la cuenta**”, elige 2 horas, 12 horas, 1 día o 2 días, o un “**Valor personalizado**” (por ejemplo `0y 3d 1h`, 10 años como máximo).
2. En “**Acción**”, elige qué les pasa a las cuentas demasiado recientes.

Para desactivar el filtro, haz clic en “**Restablecer**”. RaidProtect necesita el permiso `KICK_MEMBERS`.

<Settings start="minage" />

### Acciones {#minage-action}

| Acción | Efecto sobre una cuenta demasiado reciente |
|---|---|
| “**Expulsar**” (por defecto) | Se expulsa en cada intento mientras su cuenta sea demasiado reciente. |
| “**Cuarentena hasta la antigüedad requerida**” | Entra sin ver nada del servidor (mediante el [rol Jail](./sanctions.mdx#jail)), y sale de su cuarentena en cuanto tiene la edad requerida, en la fecha indicada. |
| “**Retener en la entrada**” | Queda bloqueada en un [captcha](./captcha.md) que solo puede resolver una vez alcanzada la edad. |

La cuenta recibe un mensaje privado con la fecha en la que tendrá acceso al servidor. Las expulsiones, las cuarentenas y los baneos se anotan en el canal de logs.

Dos acciones requieren otro ajuste:

- “**Cuarentena hasta la antigüedad requerida**” requiere un rol Jail, configurado en la pestaña “**Moderación**” > “**Sanciones**”. Sin él, RaidProtect te propone configurarlo o elegir en su lugar “**Banear hasta la antigüedad requerida**”: la cuenta sale del servidor y su baneo se levanta automáticamente en la fecha correcta.
- “**Retener en la entrada**” requiere un [captcha](./captcha.md) activo.

### Autorizar una cuenta demasiado reciente {#bypass-minage}

<Command name="/bypass minage [user]" />

Sustituye `[user]` por el [ID](../guides/id.mdx) del miembro: tiene 10 minutos para unirse al servidor sin ser bloqueado por la antigüedad requerida. Sin usuario, el comando muestra la lista de usuarios autorizados en ese momento.

El comando también levanta la cuarentena de una cuenta demasiado reciente. `/unjail` no la levanta: indica el comando que hay que usar.

## Preguntas frecuentes {#faq}

### ¿Cómo poner un mensaje de bienvenida en Discord?

Con RaidProtect, usa `/settings`, abre la pestaña “**Llegadas**” y haz clic en “**Configurar**” junto a “**Mensaje de bienvenida**”. Elige un canal: el mensaje queda activado, con un texto por defecto y una tarjeta a nombre del miembro. Después puedes cambiar el [texto](#welcome-text), la [apariencia](#welcome-look) y los [botones](#welcome-buttons).

### ¿Cómo dar un rol automáticamente a los nuevos miembros en Discord?

En `/settings`, abre la pestaña “**Llegadas**”, haz clic en “**Configurar**” junto a “**Roles automáticos**” y selecciona los roles. Cada nuevo miembro los recibe nada más llegar, o tras superar el [captcha](./captcha.md) si está activo.

### ¿Por qué no se envía el mensaje de bienvenida?

Comprueba que el interruptor esté activado y que haya un canal elegido: si el canal se eliminó, el ajuste se vacía. Con un captcha, el mensaje solo sale una vez superado el captcha. También se pausa durante un raid o un [Bloqueo de acceso](./join-lock.mdx).

### ¿Cómo impedir que se añadan bots a un servidor de Discord?

Activa “**Expulsar bots no autorizados**” en los ajustes de la [llegada de bots](#bots): todo bot añadido es expulsado, salvo que lo hayas autorizado antes con `/bypass bot [bot]`.

### ¿El mensaje de bienvenida es gratuito?

Sí, con la tarjeta, 2 mensajes al azar y 2 botones. [Premium](/premium) pasa a 4 mensajes y 4 botones, y añade el color del mensaje y un color personalizado para el fondo de la tarjeta.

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
