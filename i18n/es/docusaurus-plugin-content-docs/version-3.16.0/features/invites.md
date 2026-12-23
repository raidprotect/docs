---
title: Invitaciones
description: "El comando /invites de RaidProtect muestra las invitaciones de tu servidor de Discord frente al límite de 1000, con sus estadísticas, crea invitaciones avanzadas y mantiene el servidor por debajo del límite."
---

Discord no admite más de **1000 invitaciones** por servidor: al alcanzar ese número, nadie puede crear más, ni tus miembros ni tus socios. El comando `/invites` te muestra en qué punto está tu servidor, quién crea las invitaciones y cuáles sirven de verdad, y crea invitaciones con ajustes que Discord no ofrece en su interfaz.

Usa el comando: ```/invites```

La respuesta es efímera: solo tú la ves, y no menciona a nadie. El comando requiere por defecto el permiso **Gestionar servidor**, y RaidProtect también lo necesita para leer las invitaciones.

## 📊 Estadísticas de las invitaciones {#stats}

El panel “**Invitaciones del servidor**” muestra el número de invitaciones del servidor sobre 1000. Cuando el servidor se acerca al límite, o lo ha alcanzado, un recuadro lo indica y recuerda eliminar las invitaciones innecesarias en Ajustes del servidor > Invitaciones.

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
¿Muchas invitaciones sin caducidad y nunca usadas? Son ellas las que llenan el límite. Elimínalas en Ajustes del servidor > Invitaciones, y crea mejor invitaciones que caduquen. El [límite automático](#auto-limit) se encarga de ello por ti.
:::

## ➕ Crear una invitación {#create}

El botón “**Crear una invitación**”, junto al título del panel, abre un editor. Ajusta la invitación con sus menús y luego haz clic en “**Crear**”.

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
Una invitación nunca da un rol con un permiso sensible (administrador, gestión, moderación…), aunque sea el propietario quien la crea: la [auditoría de seguridad](./audit.md) señalaría de inmediato una invitación así. El editor rechaza el rol y nombra los permisos en cuestión.
:::

:::info
Para crear una invitación, necesitas el permiso **Crear invitación** en el canal elegido, y RaidProtect también. El botón aparece atenuado cuando el servidor ha alcanzado las 1000 invitaciones.
:::

## 🔢 Límite automático <span className="badge-premium">Premium</span> {#auto-limit}

Al alcanzar las 1000 invitaciones, nadie puede crear más: ni el miembro que quiere traer a un amigo a su canal de voz, ni tu equipo, ni tus socios. El límite automático mantiene el servidor por debajo de las 1000 de Discord: cualquiera puede seguir creando una invitación cuando la necesite, sin que nadie tenga que hacer limpieza.

En el panel de `/invites`, elige el límite en el selector de la sección “**Límite automático**”: “**Desactivado**” *(por defecto)*, 999, 990 o 950 invitaciones como máximo.

Por encima del límite, cada invitación nueva elimina una antigua, tanto si se creó con `/invites` como desde Discord o con otro bot:

- **las más antiguas y las menos usadas se van primero.** Una invitación de 300 días nunca usada se va mucho antes que una invitación de la misma antigüedad usada 50 veces;
- **nunca se eliminan**: la URL personalizada, una invitación de menos de un día, la invitación de RaidProtect para tu servidor y la que se acaba de crear.

Cada eliminación queda anotada en el registro de auditoría de Discord. Si tienes un canal de [logs](./logs.md) del servidor, RaidProtect resume allí cada pasada: las invitaciones eliminadas, y cuántas quedan por encima del límite por falta de invitaciones lo bastante antiguas.

:::tip
¿El servidor ya supera el límite elegido? El panel lo indica: en la próxima creación, RaidProtect eliminará las más antiguas y las menos usadas para volver por debajo.
:::

:::warning
Sin el permiso **Gestionar servidor**, RaidProtect no puede eliminar ninguna invitación, y el panel lo indica.
:::

## 🛡️ Antispam de las invitaciones {#antispam}

Un miembro que crea demasiadas invitaciones en poco tiempo es sancionado, y las invitaciones de la ráfaga se eliminan. El ajuste se abre desde `/invites` o desde el anti-spam de `/settings`: ver [Antispam de las invitaciones](./anti-spam.mdx#invites).

## 🧹 Prune de invitaciones <span className="badge-experiment">Experimental</span> {#prune}

El prune está en pruebas en algunos servidores. El botón “**Prune**”, debajo del panel, elimina de una vez las invitaciones que cumplen **todas** las condiciones elegidas:

| Condición | Qué selecciona |
|---|---|
| “**Creador de la invitación**” | “**Ha salido del servidor**”, “**Sin ningún rol**”, o “**Sin ningún rol de una lista**”: elige entonces los roles. Por defecto, “**Cualquier creador**”. |
| “**Canal de la invitación**” | Solo las invitaciones hacia ese canal. |
| “**Nunca usada**” | Las invitaciones que nunca se han usado. |
| “**Sin caducidad**” | Las invitaciones que nunca caducan. |
| “**Temporal**” | Las invitaciones con membresía temporal. |
| “**Antigüedad y usos**” | Las invitaciones con más de un número de días, o usadas más de un número de veces. |

“**Vista previa**” cuenta las invitaciones afectadas y muestra algunas, con su creador, sus usos y su canal. No se elimina nada antes del clic en “**Eliminar N invitaciones**”. La eliminación continúa aunque cierres el mensaje: el resumen llega al mensaje y a los logs del servidor. La URL personalizada nunca se elimina.

| | Gratuito | <span className="badge-premium">Premium</span> |
|---|---|---|
| Frecuencia | Un prune por semana | Un prune por día |
| Invitaciones por prune | 100 como máximo: las menos usadas, luego las más antiguas | Sin límite |

## Preguntas frecuentes {#faq}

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
