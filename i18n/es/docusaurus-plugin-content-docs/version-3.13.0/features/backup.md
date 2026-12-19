---
title: Copias de seguridad
description: "Las copias de seguridad de RaidProtect guardan la estructura de tu servidor de Discord (canales, roles, permisos, ajustes, emojis) y la restauran en unos clics tras un raid o un error."
---

Una **copia de seguridad** guarda la estructura de tu servidor en un momento dado: categorías, canales, roles, permisos de los canales, ajustes del servidor, emojis, stickers y sonidos. Tras un raid, una cuenta del staff hackeada o un error de manipulación, la restauras desde Discord: RaidProtect vuelve a crear lo que falta, o deja todo el servidor como estaba.

## ⚙️ Abrir las copias de seguridad {#open}

1. Ejecuta el comando `/backup`, o el [comando `/settings`](../setup.md#settings) y luego la pestaña “**Utilidades**”.
2. En `/settings`, haz clic en “**Configurar**” junto a “**Copias de seguridad**”.

El menú lista las copias de seguridad del servidor, con el nombre de cada una, su fecha, su número de canales y de roles, su identificador (como `b_4J3`) y la persona que la creó. Un icono sigue al nombre de una copia cuando el servidor ha cambiado desde entonces. El menú también indica [quién puede restaurar](#access) y el [historial de restauraciones](#history).

Crear y renombrar una copia de seguridad requiere el permiso “**Administrador**”. Eliminarla está reservado a quienes pueden [restaurarla](#access).

## 💾 Crear una copia de seguridad {#create}

1. En `/backup`, haz clic en “**Crear**”.
2. Ponle un nombre, o deja el campo vacío para que se llame “Copia de seguridad”: su fecha se muestra siempre al lado.

Una copia de seguridad se conserva hasta que la elimines.

**Límites:** 1 copia de seguridad sin Premium, 5 con [Premium](/es/premium). Una vez alcanzado el límite, elimina una copia para crear otra.

| Se guarda en una copia | No se guarda |
| --- | --- |
| Categorías y canales, con sus permisos (overrides) | Los mensajes |
| Roles, con sus permisos y su orden | Los miembros y sus roles |
| Ajustes del servidor (nombre, notificaciones, canales del sistema...) | La propiedad del servidor |
| Emojis, stickers y sonidos | Los archivos que Discord ya no conserva |

RaidProtect no copia las imágenes: un emoji, un sticker, un sonido o el icono del servidor vuelve mientras Discord conserve su archivo original. Si no, el resultado de la restauración lo indica.

## 🔎 El detalle de una copia de seguridad {#card}

Haz clic en “**Abrir**” junto a una copia para ver su fecha, la persona que la creó y su contenido (categorías, canales, roles).

La parte “**Desde esta copia**” cuenta lo que ha cambiado en el servidor desde entonces: canales y roles creados, eliminados o modificados, ajustes del servidor modificados, orden de los canales o de los roles cambiado, emojis, stickers y sonidos modificados.

Tres botones:

- “**Restaurar**” abre la [vista previa de la restauración](#restore), en modo “**Recrear y restablecer**”. Un miembro que no puede restaurar ve el motivo encima de la copia, y el botón aparece desactivado.
- “**Renombrar**” cambia su nombre.
- “**Eliminar**” la quita, tras una confirmación. Una copia eliminada no se puede recuperar. Solo quienes pueden restaurar tienen este botón.

## ♻️ Restaurar una copia de seguridad {#restore}

Una restauración siempre empieza con una **vista previa**: RaidProtect compara el servidor con la copia y lista lo que va a hacer, sin modificar nada.

### Tres modos {#modes}

Elige el modo en el menú “**Modo**” de la vista previa:

| Modo | Lo que hace RaidProtect |
| --- | --- |
| **Recrear lo que falta** | Vuelve a crear las categorías, canales, roles, emojis, stickers y sonidos eliminados. No se elimina ni se renombra nada: lo que se creó desde la copia se conserva. |
| **Recrear y restablecer** | Recrea lo que falta y deja lo que existe como en la copia: nombres, permisos, orden de los canales y de los roles, ajustes del servidor. No se elimina nada. |
| **Reemplazar el servidor** | Alinea el servidor con la copia: recrea lo que falta, deja como antes lo que se modificó, elimina lo que se creó desde entonces y restablece el orden de los canales y de los roles. El icono, el banner y las imágenes del servidor también vuelven. |

Para reemplazar el servidor, copia su nombre y luego haz clic en “**Confirmar**”, o en “**Dejar el servidor como está**” para renunciar.

:::danger
Un reemplazo no se puede deshacer. Un canal eliminado pierde sus mensajes, y un rol eliminado se retira a sus miembros.
:::

### Restaurar solo una parte {#partial}

En la vista previa, el menú “**Elementos**” limita la restauración a los roles, canales y categorías que elijas. Un canal arrastra consigo su categoría. El resto del servidor no se toca.

Los emojis, stickers, sonidos e imágenes del servidor solo vuelven con una restauración completa.

### Lo que señala la vista previa {#blocked}

Antes de lanzar nada, la vista previa indica lo que no podrá hacerse:

- un rol situado por encima del rol de RaidProtect no se puede recrear, modificar ni eliminar. Sube el rol de RaidProtect y luego haz clic en “**Actualizar**”;
- un rol situado por encima de tu rol más alto no puede ser recreado, modificado ni eliminado por ti. El propietario del servidor, o un miembro situado más arriba, puede hacerlo;
- los roles de RaidProtect conservan sus permisos actuales y nunca se eliminan;
- el rol de un bot, de una integración o de los boosts no se recrea: solo lo crea Discord;
- un servidor de comunidad conserva siempre su canal de reglas y el de actualizaciones;
- RaidProtect no da un permiso que él mismo no tiene, ni retira un permiso que no tiene;
- si algunos canales ajustan “**Gestionar permisos**” en sus overrides, RaidProtect necesita el permiso “**Administrador**”: Discord solo permite hacerlo a un administrador. Dáselo al rol de RaidProtect en Ajustes del servidor > Roles y vuelve a lanzar la vista previa.

La vista previa también avisa cuando un rol recreado o modificado va a recibir permisos peligrosos, y sobre todo cuando son **todos los miembros del servidor** (@everyone) quienes los reciben. Continúa solo si sabes de dónde vienen esos permisos.

También indica cuándo un canal recreado estará vacío y qué ajustes de RaidProtect seguirán a lo recreado.

### Los ajustes de RaidProtect siguen {#rewire}

Cuando se recrea un canal o un rol usado por RaidProtect, el ajuste que lo apuntaba pasa a la versión recreada: rol de jail o rol de silencio de las [sanciones](./sanctions.mdx), canales de los [logs](./logs.md), canal y rol del [captcha](./captcha.md), roles y canales ignorados por el [anti-spam](./anti-spam.mdx) y el [automod](./automod.md), y los demás. El resultado indica cuántos ajustes han seguido.

Si el canal del captcha había desaparecido, el captcha se desactivó: vuelve a activarlo en `/settings`.

### Durante la restauración {#progress}

RaidProtect hace aproximadamente un cambio por segundo, paso a paso: roles, categorías y canales, permisos de los canales, orden, ajustes del servidor, y luego emojis, stickers y sonidos. La restauración continúa si cierras el mensaje. El resumen llega en el mensaje (14 minutos como máximo) y en el canal de los [logs de RaidProtect](./moderation.mdx#logs), con el detalle de lo que se hizo: roles y canales recreados, dejados como antes o eliminados, orden restablecido...

- “**Cancelar la restauración**” la detiene. Lo que ya se hizo se queda.
- Solo una restauración a la vez por servidor.
- Las restauraciones pasan por una cola común, donde los servidores Premium van primero.
- Sin Premium, una restauración cada 10 minutos. Con [Premium](/es/premium), sin espera.

Si Discord rechaza varios cambios seguidos (un permiso retirado a RaidProtect, por ejemplo), la restauración se detiene. El resultado lista los fallos y su motivo: corrige lo que bloquea y vuelve a lanzar la vista previa para encontrar lo que queda.

## 🔐 Quién puede restaurar {#access}

Una restauración recrea, modifica o elimina canales y roles. Por defecto, **solo el propietario del servidor** puede lanzar una.

El propietario puede abrirla a los administradores desde “**Quién puede restaurar**”, en `/backup`:

| Opción | Quién restaura |
| --- | --- |
| **Solo el propietario** | Nadie más que el propietario. Es el ajuste por defecto. |
| **Los administradores** | El propietario y todos los administradores del servidor. |

:::warning
Una cuenta de administrador hackeada podría reemplazar el servidor por una copia de seguridad. Abre la restauración solo a administradores de confianza.
:::

Quienes pueden restaurar una copia de seguridad son también los únicos que pueden eliminarla.

## 📜 Historial de restauraciones {#history}

El botón “**Historial**” de `/backup` muestra las 10 últimas restauraciones del servidor, de la más reciente a la más antigua: la copia y el modo usados, el número de cambios hechos y de fallos, la persona que la lanzó y cuándo.

Cada restauración tiene un identificador (como `r_8KQ2ZD`), incluido en el motivo de los cambios del registro de auditoría de Discord.

Los [logs del servidor](./logs.md) anotan cada copia de seguridad creada o eliminada. Las restauraciones van al canal de los [logs de RaidProtect](./moderation.mdx#logs).
