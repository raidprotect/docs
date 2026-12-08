---
title: Invitaciones
description: "El comando /invites de RaidProtect muestra las invitaciones de tu servidor de Discord frente al límite de 1000, con sus estadísticas, y crea invitaciones avanzadas."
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
| “**Las más usadas**” | Las 3 invitaciones más usadas, con su número de usos y su creador. |
| “**Principales creadores**” | Los 3 miembros que han traído a más gente. Cada línea da las dos cifras: en negrita la de la clasificación, entre paréntesis la otra. El botón junto al título ordena bien “**Por personas invitadas**” *(por defecto, la suma de los usos de sus invitaciones)*, bien “**Por invitaciones**” creadas. |

### Gráfico de 15 días {#chart}

Un gráfico muestra las invitaciones creadas cada día durante los últimos 15 días, con el total, el periodo y el día del pico. Se lee en el registro de auditoría de Discord, así que las invitaciones eliminadas desde entonces también cuentan. Sin el permiso **Ver el registro de auditoría**, RaidProtect solo ve las invitaciones todavía activas, y el gráfico lo indica.

:::tip
¿Muchas invitaciones sin caducidad y nunca usadas? Son ellas las que llenan el límite. Elimínalas en Ajustes del servidor > Invitaciones, y crea mejor invitaciones que caduquen.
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

## Preguntas frecuentes {#faq}

### ¿Qué pasa cuando un servidor alcanza las 1000 invitaciones?

Discord rechaza cualquier invitación nueva: ni tus miembros, ni tu equipo, ni tus socios pueden crear más mientras no hayas eliminado algunas. `/invites` te avisa cuando te acercas al límite.

### ¿Por qué el gráfico no muestra las invitaciones eliminadas?

RaidProtect las lee en el registro de auditoría de Discord, lo que requiere el permiso **Ver el registro de auditoría**. Sin él, solo se cuentan las invitaciones todavía activas.

### ¿Se puede reservar una invitación a ciertas personas?

Sí: al crearla, rellena la lista de usuarios con sus identificadores, o adjunta un archivo. Solo esos usuarios podrán unirse con esta invitación.

### ¿Cómo verificar una invitación de otro servidor?

Usa [`/inviteinfo`](./utilities.mdx#inviteinfo): el comando analiza una invitación antes de que hagas clic en ella.
