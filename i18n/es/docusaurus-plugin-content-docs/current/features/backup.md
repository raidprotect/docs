---
title: "Copia de seguridad de servidor de Discord: crear y restaurar"
heading: "Copias de seguridad: restaurar tu servidor tras un problema"
sidebar_label: Copias de seguridad
description: "Haz copias de seguridad de tu servidor de Discord con RaidProtect, restáuralo tras un raid y deshaz los cambios de un miembro en unos clics."
keywords: ["backup", "restaurar servidor", "recuperar canal borrado", "canales eliminados", "nuke", "servidor destruido", "moderador traidor", "copiar servidor", "deshacer"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

¿Un raid, una [cuenta del staff hackeada](/learn/hacked-account) o un error de manipulación? Con la copia de seguridad de RaidProtect, dejas tu servidor de Discord como estaba, sin rehacerlo todo a mano.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Para qué sirve:** recuperar tus canales, tus roles y sus permisos después de un raid o de un error.
- <BotIcon name="Time" />**Por defecto:** una copia automática te permite remontarte 2 días. Empieza con tu primer `/backup`.
- <BotIcon name="Settings" />**Dónde encontrarla:** `/backup`, o <SettingsPath to={['Utilidades', 'Copias de seguridad']} />

</InBrief>

| Tu situación | Qué hacer |
| --- | --- |
| Un miembro [lo ha roto todo](/learn/discord-nuke), o se ha eliminado un canal por error | [Volver atrás](#undo): solo se deshacen los cambios elegidos. |
| Todo el servidor está afectado | [Restaurar una copia de seguridad](#restore): el servidor recupera el estado de un día concreto. |
| Preparas un cambio importante | [Crea una copia de seguridad](#create) antes de empezar. |

## <BotIcon name="Info" />¿Cómo funciona? {#working}

RaidProtect guarda dos cosas por ti:

- **El estado del servidor** de hace 2 días: es la [copia automática](#automatic). Empieza con tu primer `/backup`.
- **Cada cambio hecho desde entonces**, con su autor y su fecha: es lo que permite [volver atrás](#undo). No hay que activar nada.

Puedes añadir tus propias copias. RaidProtect nunca restaura nada por su cuenta: una **vista previa** muestra lo que va a cambiar y nada se mueve hasta que confirmes.

<Command name="/backup" />

Todo ocurre en este comando. Haz clic en los botones para probar:

<Settings start="backup" />

## <BotIcon name="Backup" />Crear una copia de seguridad {#create}

1. En `/backup`, haz clic en “**Crear**”.
2. Ponle un nombre y envíalo.

Se guarda hasta que la elimines. Tienes derecho a **1 copia**, o a **5** con <PremiumTag />.

| Se guarda | No se guarda |
| --- | --- |
| Categorías, canales y sus permisos | Los mensajes |
| Roles, sus permisos y su orden | Los miembros y sus roles |
| Ajustes del servidor | |
| Emojis, stickers y sonidos | |

### El detalle de una copia {#card}

Haz clic en “**Abrir**” para ver lo que contiene una copia y lo que ha cambiado en el servidor desde entonces. El menú “**…**” permite renombrarla o eliminarla.

## <BotIcon name="Time" />La copia automática {#automatic}

Hay una por servidor. Avanza cada día, para que siempre tengas un estado reciente a mano, aunque nunca hayas creado una copia.

**Abre `/backup` una vez ahora mismo**: es lo que la pone en marcha.

| | Sin Premium | <PremiumTag /> |
| --- | --- | --- |
| Puedes remontarte a | 2 días | 30 días |

- No cuenta en tu límite de copias.
- Si RaidProtect es expulsado durante un raid, la recuperas al volver a invitarlo. Solo funciona si `/backup` ya se había abierto una vez.
- Si se abre por primera vez después de un raid, muestra igualmente el servidor de antes de los cambios de los últimos 2 días (30 con Premium).

<details>
<summary>¿Por qué el menú muestra “En preparación”?</summary>

RaidProtect está leyendo tu servidor, justo después de abrir `/backup` por primera vez. Espera unos instantes y vuelve a abrir el menú.

</details>

## <BotIcon name="Rollback" />Volver atrás {#undo}

Volver atrás deshace **solo los cambios que elijas**. El resto del servidor no se mueve.

1. En `/backup`, abre la “**Copia automática**”.
2. Si hace falta, filtra por miembro, por periodo o por tipo, y haz clic en “**Ver los cambios**”.
3. Marca los cambios que quieras deshacer. Con un filtro, ya están marcados.
4. Haz clic en “**Ver la vista previa**” para comprobar lo que va a cambiar.
5. Haz clic en “**Volver atrás**”.

<Settings start="backupAuto" />

### Tras una cuenta hackeada {#undo-member}

1. **Quítale los permisos al miembro, o banéalo.** Si no, puede volver a empezar mientras RaidProtect repara.
2. En “**Filtrar por miembro**”, elige su cuenta.
3. En “**Filtrar por periodo**”, indica cuándo empezó todo.

Todo lo que ha cambiado desde entonces ya está marcado: solo queda revisar la vista previa.

### Los filtros {#undo-filters}

Los tres filtros se combinan. Para un periodo concreto, haz clic en “**Elegir fechas…**” y escribe, por ejemplo, `14/12 18:00` o `ayer 18:00`.

Al volver atrás se deshacen **500 cambios como máximo**. Si hay más, lanza una segunda vez, o [restaura una copia de seguridad](#restore).

### Lo que se puede deshacer {#undo-kinds}

| Se puede deshacer | No se puede deshacer |
| --- | --- |
| Canales, categorías y roles creados, eliminados o modificados | Mensajes eliminados |
| Ajustes del servidor | Miembros expulsados o baneados |
| Emojis, stickers, sonidos, webhooks y eventos | Bots e integraciones retirados |
| Roles dados o quitados a un miembro, apodos | Invitaciones, hilos y reglas de AutoMod eliminados |
| Bots, invitaciones, hilos y reglas de AutoMod añadidos | |

:::warning
Un canal recreado vuelve **sin sus mensajes**. Un [webhook](/learn/discord-webhook) recreado cambia de dirección: sustituye la antigua en todos los sitios donde la usabas.
:::

<details>
<summary>¿Un cambio marcado no aparece en la vista previa?</summary>

La vista previa indica cuántos cambios se dejan de lado y por qué:

- el servidor ya está como antes;
- el canal o el rol modificado ya no existe: marca también su eliminación para recuperarlo;
- el rol está por encima del de RaidProtect: sube el rol de RaidProtect y haz clic en “**Actualizar**”;
- falta información para deshacerlo.

</details>

<details>
<summary>¿La lista de cambios está vacía?</summary>

RaidProtect lee los cambios en el registro de auditoría de Discord: necesita el permiso “**Ver el registro de auditoría**”. No hace falta activar los [logs](./logs.md).

</details>

## <BotIcon name="Refresh" />Restaurar una copia de seguridad {#restore}

1. En `/backup`, haz clic en “**Abrir**” junto a una copia y luego en “**Restaurar**”.
2. Elige un [modo](#modes).
3. Lee la vista previa y confirma.

<Settings start="backupRestore" />

### ¿Qué modo elegir? {#modes}

| Modo | Recrea lo que falta | Deja como estaba lo que ha cambiado | Elimina lo que es nuevo |
| --- | :---: | :---: | :---: |
| **Recrear lo que falta** | Sí | No | No |
| **Recrear y restablecer** | Sí | Sí | No |
| **Reemplazar el servidor** | Sí | Sí | Sí |

Si tienes dudas, quédate con “**Recrear y restablecer**”: no se elimina nada.

:::danger
“**Reemplazar el servidor**” no se puede deshacer. Un canal eliminado pierde sus mensajes, y un rol eliminado se quita a sus miembros. Por eso RaidProtect te pide copiar el nombre del servidor antes de empezar.
:::

### Restaurar solo una parte {#partial}

En la vista previa, el menú “**Elementos**” permite elegir solo algunos roles, canales o categorías. Los emojis, stickers, sonidos e imágenes del servidor solo vuelven con una restauración completa.

<details>
<summary>¿La vista previa dice que un elemento no se puede restaurar?</summary>

| Lo que lo bloquea | Qué hacer |
| --- | --- |
| El rol está por encima del de RaidProtect | Sube el rol de RaidProtect y haz clic en “**Actualizar**”. |
| El rol está por encima del tuyo | Pídeselo al propietario, o a un miembro situado más arriba. |
| RaidProtect no tiene el permiso que debe devolver | Dáselo al rol de RaidProtect. |
| Un canal tiene “**Gestionar permisos**” | Da el permiso “**Administrador**” a RaidProtect: Discord lo exige. |
| Es el rol de un bot o de los boosts | Nada: solo Discord puede recrearlo. |

RaidProtect nunca elimina sus propios roles, ni el canal de reglas y el de actualizaciones de un servidor de comunidad.

</details>

<details>
<summary>¿La vista previa habla de permisos peligrosos?</summary>

Un rol va a recibir permisos sensibles, a veces incluso **todos los miembros del servidor** (`@everyone`). Continúa solo si sabes de dónde vienen.

</details>

<details>
<summary>¿Un emoji o una imagen no ha vuelto?</summary>

RaidProtect no copia las imágenes. Vuelven mientras Discord conserve el archivo original. Si no, el resultado te lo dice.

</details>

## <BotIcon name="Activity" />Durante la operación {#progress}

RaidProtect hace los cambios uno a uno. Puedes cerrar el mensaje: todo continúa y el resumen llega a los [logs de RaidProtect](./moderation.mdx#logs). También puedes cancelar, pero lo que ya se ha hecho se queda.

<details>
<summary>¿Por qué no empieza enseguida?</summary>

Solo se ejecuta una operación a la vez por servidor y se comparte una cola entre todos los servidores. Un servidor que ya ha hecho muchos cambios en una hora también espera un poco: la pantalla indica la hora de inicio y todo arranca sin ti. Los servidores [Premium](/premium) pasan delante y van más rápido.

</details>

<details>
<summary>¿Hay fallos en el resultado?</summary>

El resultado indica el motivo de cada fallo. Corrige lo que bloquea y vuelve a lanzar la vista previa: solo muestra lo que queda por hacer.

</details>

### Tus ajustes de RaidProtect siguen {#rewire}

¿Se ha eliminado y vuelto a crear un canal de logs o un rol de jail? RaidProtect usa la nueva versión, sin que tengas que ajustar nada. Única excepción: si el canal del [captcha](./captcha.md) había desaparecido, vuelve a activar el captcha en `/settings`.

## <BotIcon name="Key" />¿Quién puede restaurar? {#access}

Por defecto, **solo el propietario del servidor** puede restaurar, volver atrás o eliminar una copia. Puede autorizarlo a todos los administradores en `/backup` > “**Quién puede restaurar**”.

Los administradores siempre pueden crear una copia y ver la lista de cambios.

:::warning
Una cuenta de administrador hackeada podría reemplazar todo el servidor. Abre la restauración solo si confías en cada administrador.
:::

## <BotIcon name="AuditLogs" />Historial {#history}

El botón “**Historial**” de `/backup` muestra las 10 últimas restauraciones y vueltas atrás: quién, cuándo y el resultado. Los [logs del servidor](./logs.md) también anotan cada copia creada o eliminada.

## Preguntas frecuentes {#faq}

### ¿Cómo recuperar un canal de Discord eliminado?

Haz `/backup` y abre la “**Copia automática**”. Haz clic en “**Ver los cambios**”, marca la eliminación del canal, revisa la vista previa y haz clic en “**Volver atrás**”. El canal se recrea con sus permisos, pero sin sus mensajes. Puedes remontarte 2 días, 30 con [Premium](/premium). Por defecto, [solo el propietario del servidor](#access) puede hacerlo.

### ¿Se pueden recuperar los mensajes de un canal de Discord eliminado?

No. Una copia contiene los canales, los roles, los permisos y los ajustes del servidor, nunca los mensajes. Un canal recreado vuelve vacío.

### ¿Cómo hacer una copia de seguridad de mi servidor de Discord?

Haz `/backup`, haz clic en “**Crear**”, ponle un nombre a la copia y envíalo. Se guarda hasta que la elimines. Además, RaidProtect actualiza una copia automática cada día, en cuanto hayas abierto `/backup` una vez.

### ¿Qué hacer si una cuenta del staff ha sido hackeada?

Quítale primero los permisos al miembro, o banéalo. Después, en `/backup`, abre la “**Copia automática**” y filtra los cambios por ese miembro: puedes [deshacer todo lo que ha cambiado](#undo-member) sin tocar el resto del servidor.

### ¿La copia de seguridad del servidor es gratuita?

Sí. Tienes derecho a 1 copia creada por ti, además de la copia automática que remonta 2 días. Con [Premium](/premium), pasas a 5 copias y a 30 días, y tus operaciones pasan delante en la cola.
