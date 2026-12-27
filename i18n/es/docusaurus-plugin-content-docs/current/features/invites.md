---
title: "Invitaciones de Discord: seguimiento, límite y limpieza"
heading: "Invitaciones: seguirlas, crearlas y ordenarlas"
sidebar_label: Invitaciones
description: "Mira quién invita a tu servidor de Discord, crea invitaciones a medida y mantente por debajo del límite de 1000 con el comando /invites."
keywords: ["quién invitó a quién", "enlaces de invitación", "creador de invitación", "contador de invitaciones", "invite tracker", "borrar invitaciones"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un servidor de Discord no puede tener más de **1000 invitaciones**: al alcanzar ese número, nadie puede crear más, ni tus miembros ni tus socios. El comando `/invites` de RaidProtect te muestra cómo va tu servidor, quién crea las invitaciones y cuáles se usan de verdad. También crea invitaciones con ajustes que Discord no ofrece en su interfaz.

<InBrief>

- <BotIcon name="Invite" />**Para qué sirve:** seguir las invitaciones del servidor, crearlas a medida y eliminar las que ya no sirven.
- <BotIcon name="Settings" />**El comando:** `/invites`

</InBrief>

<Command name="/invites" />

Solo tú ves la respuesta, y no se menciona a nadie. RaidProtect también necesita el permiso **Gestionar servidor** para leer las invitaciones.

## <BotIcon name="Activity" />Estadísticas de las invitaciones {#stats}

El panel “**Invitaciones del servidor**” muestra el número de invitaciones del servidor sobre 1000. Cuando el servidor se acerca al límite, o lo ha alcanzado, un recuadro lo indica y recuerda eliminar las invitaciones innecesarias en Ajustes del servidor > Invitaciones.

<Settings start="invites" />

Debajo, la sección “**Estadísticas**” detalla:

| Estadística | Qué muestra |
|---|---|
| “**Caducidad**” | La proporción de invitaciones sin caducidad, en un indicador, el número de invitaciones con y sin caducidad, y cuántas caducan en las próximas 24 horas. |
| “**Usos**” | La proporción de invitaciones ya usadas, en un indicador, el total de usos y el número de invitaciones nunca usadas. |
| “**Las más usadas**” | Las 3 invitaciones más usadas, con su número de usos y su creador. La URL personalizada aparece en cuanto se ha usado al menos una vez. |
| “**Principales creadores**” | Los 3 miembros que han traído a más gente. Cada línea da las dos cifras: en negrita la de la clasificación, entre paréntesis la otra. El botón junto al título ordena bien “**Por personas invitadas**” *(por defecto, la suma de los usos de sus invitaciones)*, bien “**Por invitaciones**” creadas. |

### Gráfico de 15 días {#chart}

Un gráfico muestra las invitaciones creadas cada día durante los últimos 15 días, con el total, el periodo y el día del pico. Se lee en el registro de auditoría de Discord, así que las invitaciones eliminadas desde entonces también cuentan. Sin el permiso **Ver el registro de auditoría**, RaidProtect solo ve las invitaciones todavía activas, y el gráfico lo indica.

:::tip
¿Muchas invitaciones sin caducidad y nunca usadas? Son las que llenan el límite. Elimínalas en Ajustes del servidor > Invitaciones y crea mejor invitaciones que caduquen. El [límite automático](#auto-limit) <PremiumTag /> se encarga por ti.
:::

## <BotIcon name="Invite" />Crear una invitación {#create}

El botón “**Crear una invitación**”, junto al título del panel, abre un editor. Ajusta la invitación con sus menús y haz clic en “**Crear**”. El botón aparece en gris cuando el servidor ha alcanzado las 1000 invitaciones.

Necesitas el permiso **Crear invitación** en el canal elegido, y RaidProtect también lo necesita.

| Ajuste | Opciones |
|---|---|
| “**Canal**” | El canal al que llegan los invitados: de texto, de anuncios, de voz, de escenario, foro o multimedia. |
| “**Caducidad**” | 30 minutos, 1 hora, 6 horas, 12 horas, 1 día, 7 días *(por defecto)* o Nunca, o “**Personalizado**”: una duración de 1 minuto a 7 días, por ejemplo `2h30m` o `3d`. |
| “**Máximo de usos**” | Sin límite *(por defecto)*, 1, 5, 10, 25, 50 o 100 usos, o “**Personalizado**”: un número de 1 a 100. |
| “**Roles dados al llegar**” | Los roles que recibe un miembro que se une con esta invitación. |
| “**Membresía temporal**” | Si está activada, un miembro que llega con esta invitación es expulsado al desconectarse, salvo que haya recibido un rol mientras tanto. |
| “**Lista de usuarios**” | Opcional: solo estos usuarios podrán usar la invitación. Se rellena al hacer clic en “**Crear**”. |

**Lista de usuarios:** en la ventana que se abre al crear, pega [identificadores](../guides/id.mdx) separados por comas, o adjunta un archivo `.csv` o `.txt` con un identificador por línea, incluso para usuarios que no están en el servidor. Déjala vacía para que cualquiera pueda usarla. Discord aplica la lista en segundo plano: puede tardar unos instantes en surtir efecto.

Una vez creada la invitación, RaidProtect resume sus ajustes: canal, caducidad, usos, roles y lista de usuarios.

:::warning Roles rechazados
Una invitación nunca da un rol con un [permiso sensible](/learn/discord-permissions) (administrador, gestión, moderación…), aunque sea el propietario quien la crea: la [auditoría de seguridad](./audit.md) señalaría de inmediato una invitación así. El editor rechaza el rol y nombra los permisos en cuestión.
:::

## <BotIcon name="Filter" />Límite automático <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

El límite automático mantiene el servidor por debajo de las 1000 invitaciones de Discord. El miembro que quiere traer a un amigo a su canal de voz, tu equipo o tus socios siempre pueden crear una invitación, sin que nadie tenga que hacer limpieza.

En el panel de `/invites`, elige el límite en el selector de la sección “**Límite automático**”: “**Desactivado**” *(por defecto)*, 999, 990 o 950 invitaciones como máximo.

Por encima del límite, cada invitación nueva elimina una antigua, tanto si se creó con `/invites` como desde Discord o con otro bot:

- **Las más antiguas y las menos usadas se van primero.** Una invitación de 300 días y nunca usada se elimina mucho antes que una invitación de la misma edad usada 50 veces.
- **Nunca se eliminan**: la URL personalizada, una invitación de menos de un día, la invitación de RaidProtect para tu servidor y la que acaba de crearse.

Cada eliminación queda anotada en el registro de auditoría de Discord. Si tienes un canal de [logs](./logs.md) del servidor, RaidProtect resume allí cada pasada: las invitaciones eliminadas, y cuántas quedan por encima del límite por falta de invitaciones lo bastante antiguas.

¿El servidor ya supera el límite elegido? El panel lo indica: en la próxima creación, RaidProtect eliminará las más antiguas y las menos usadas para volver a él. Sin el permiso **Gestionar servidor**, no puede eliminar ninguna invitación, y el panel lo señala.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam de invitaciones {#antispam}

¿Un miembro crea muchas invitaciones en poco tiempo? El anti-spam puede encargarse. El ajuste se abre desde `/invites` o desde el anti-spam de `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Un miembro que crea demasiadas invitaciones en poco tiempo es sancionado, y las invitaciones que acaba de crear seguidas se eliminan.

</FeatureCard>

## <BotIcon name="Trash" />Prune de invitaciones <span className="badge-experiment">Experimento</span> {#prune}

El prune es una gran limpieza de invitaciones. Está en pruebas en algunos servidores. El botón “**Prune**”, bajo el panel, elimina de una vez las invitaciones que cumplen **todas** las condiciones elegidas:

| Condición | Qué selecciona |
|---|---|
| “**Creador de la invitación**” | “**Ha salido del servidor**”, “**Sin ningún rol**”, o “**Sin ningún rol de una lista**”: elige entonces los roles. Por defecto, “**Cualquier creador**”. |
| “**Canal de la invitación**” | Solo las invitaciones hacia ese canal. |
| “**Nunca usada**” | Las invitaciones que nunca se han usado. |
| “**Sin caducidad**” | Las invitaciones que nunca caducan. |
| “**Temporal**” | Las invitaciones con membresía temporal. |
| “**Antigüedad y usos**” | Las invitaciones con más de un número de días, o usadas más de un número de veces. |

“**Vista previa**” cuenta las invitaciones afectadas y muestra algunas, con su creador, sus usos y su canal. No se elimina nada antes del clic en “**Eliminar N invitaciones**”. La eliminación continúa aunque cierres el mensaje: el resumen llega al mensaje y a los logs del servidor. La URL personalizada nunca se elimina.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Frecuencia | Un prune por semana | Un prune por día |
| Invitaciones por prune | 100 como máximo: las menos usadas, luego las más antiguas | Sin límite |

## Preguntas frecuentes {#faq}

### ¿Cuántas invitaciones puede tener un servidor de Discord?

1000 como máximo. Usa `/invites` para ver cuántas tiene ya tu servidor y cuántas no se han usado nunca.

### ¿Cómo saber quién invita a más gente en un servidor de Discord?

Usa `/invites` y mira “**Principales creadores**”: la sección muestra a los 3 miembros que han traído a más gente. También puedes ordenarlos por número de invitaciones creadas.

### ¿Cómo crear una invitación de Discord que dé un rol?

En `/invites`, haz clic en “**Crear una invitación**”, elige los roles en “**Roles dados al llegar**” y haz clic en “**Crear**”. Los roles que tienen un permiso sensible se rechazan.

### ¿Cómo eliminar las invitaciones de Discord que sobran?

A mano, en Ajustes del servidor > Invitaciones. Con [Premium](/premium), el [límite automático](#auto-limit) elimina las más antiguas y las menos usadas cuando el servidor supera el número elegido.

### ¿Qué pasa cuando un servidor alcanza las 1000 invitaciones?

Discord rechaza cualquier invitación nueva: ni tus miembros, ni tu equipo, ni tus socios pueden crear más mientras no hayas eliminado algunas. `/invites` te avisa cuando te acercas al límite. Elimina las invitaciones innecesarias en Ajustes del servidor > Invitaciones, o activa el [límite automático](#auto-limit) para no alcanzarlo nunca más.

### ¿Por qué el gráfico no muestra las invitaciones eliminadas?

RaidProtect las lee en el registro de auditoría de Discord, lo que requiere el permiso **Ver el registro de auditoría**. Sin él, solo se cuentan las invitaciones todavía activas.

### ¿Se puede reservar una invitación a ciertas personas?

Sí: al crearla, rellena la lista de usuarios con sus identificadores, o adjunta un archivo. Solo esos usuarios podrán unirse con esta invitación.

### ¿Las invitaciones de un miembro baneado siguen activas?

Sí, mientras nadie las elimine: siguen trayendo gente. RaidProtect puede [eliminar las invitaciones de un miembro sancionado](./sanctions.mdx#delete-invites), bajo petición o, con Premium, tras cada sanción que elijas.

### ¿Cómo verificar una invitación de otro servidor?

Usa [`/inviteinfo`](./utilities.mdx#inviteinfo): el comando analiza una invitación antes de que hagas clic en ella.
