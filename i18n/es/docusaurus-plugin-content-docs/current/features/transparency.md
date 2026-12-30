---
title: "Transparencia de la moderación en Discord"
heading: "Transparencia: mostrar tu moderación a tus miembros"
sidebar_label: Transparencia
description: "Muestra a tus miembros cómo se modera tu servidor de Discord: resúmenes periódicos, sanciones publicadas en un canal y el comando /transparency."
keywords: ["sanciones públicas", "anunciar bans", "mostrar sanciones", "registro público", "transparencia"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

En un servidor de Discord, tus miembros no ven lo que hace tu equipo de moderación. La **Transparencia** de RaidProtect se lo muestra, sin que tengas que redactar ningún informe.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Para qué sirve:** mostrar a tus miembros cuántas sanciones se aplican, cuáles y, si quieres, por quién.
- <BotIcon name="Settings" />**Dónde configurarla:** <SettingsPath to={['Moderación', 'Transparencia']} />

</InBrief>

## <BotIcon name="Info" />¿Cómo funciona la Transparencia? {#working}

Tiene tres partes, que puedes combinar:

| Parte | Lo que ven tus miembros |
|---|---|
| [Resúmenes periódicos](#recaps) | Un resumen con cifras de la moderación, publicado a intervalos regulares en un canal. |
| [Modlog público](#modlog) | Cada acción de moderación, una por una, en un canal. |
| [Comando `/transparency`](#command) | El último informe, mostrado a petición. |

## <BotIcon name="Settings" />Configurar la Transparencia {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Moderación**”.
3. Haz clic en “**Configurar**” junto a “**Transparencia**”.

La pantalla te da acceso a los “**Resúmenes periódicos**”, al “**Modlog público**” y al interruptor del “**Comando /transparency**”.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Resúmenes periódicos {#recaps}

Un resumen es un compendio con cifras de las acciones de moderación, publicado automáticamente en un canal con la frecuencia elegida. Contiene:

- el **número total de acciones de moderación** del periodo;
- el detalle por tipo de sanción (baneos, softbans, expulsiones, timeouts, mutes, encarcelamientos, avisos y otras acciones);
- el número de **estafas bloqueadas por [ScamLens](./scam-images.md)**;
- el reparto entre acciones **automáticas** y acciones **del equipo**.

### Crear un resumen {#create-recap}

<SettingsPath to={['Moderación', 'Transparencia', 'Resúmenes periódicos']} />

1. Haz clic en “**Añadir**” junto a un espacio libre.
2. Se abre la pantalla del nuevo resumen: ajusta su **frecuencia**, su **canal** de publicación y, si quieres, un rol que **mencionar**; después haz clic en “**Activar**” a la derecha del título.

Para volver más tarde sobre un resumen, haz clic en “**Editar**” junto a él en la lista.

<Settings start="recaps" />

Un resumen nuevo se crea desactivado. Por defecto es semanal y se publica hacia las 08:00 en el canal del modlog público.

Las frecuencias disponibles son: **Semanal**, **Cada dos semanas**, **Mensual**, **Trimestral** y **Anual**. Dos resúmenes con la misma frecuencia no pueden publicarse en el mismo canal.

Desde la pantalla de un resumen, también puedes:

- “**Renombrar**” el resumen (deja el campo vacío para recuperar el nombre de la frecuencia);
- ajustar su “**Horario**” de publicación (ver más abajo);
- hacer clic en “**Alimentar /transparency**” para convertirlo en la fuente del [comando `/transparency`](#command);
- “**Eliminar**”.

Tienes derecho a **1 resumen**, o a **5** con <PremiumTag /> (por ejemplo, un resumen semanal para el equipo y uno mensual público).

### Horario de publicación {#recap-schedule}

1. En la pantalla de un resumen, haz clic en “**Horario**”.
2. En la ventana, elige la “**Hora de publicación**” (hora local, de `00:00` a `23:00`).

<SettingsModal name="recapSchedule" />

| Versión | Momento de publicación |
|---|---|
| Gratuita | En un margen de 12 h a partir de la hora elegida |
| <PremiumTag /> | Hacia la hora elegida, con 1 h de margen |

La hora elegida sigue la **zona horaria del servidor**, que se recuerda bajo la línea “**Horario**”. Se ajusta una sola vez para todo el servidor:

<SettingsPath to={['General', 'Zona horaria']} />

Haz clic en “**Modificar**” y elige tu desfase en “**Zona horaria (UTC)**”, o escribe una “**Zona horaria personalizada**” como `Europe/Paris`, que tiene prioridad y gestiona el horario de verano automáticamente.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog público {#modlog}

El modlog público publica **cada acción de moderación** en un canal visible para tus miembros, con únicamente la información que decidas mostrar.

<SettingsPath to={['Moderación', 'Transparencia', 'Modlog público']} />

1. Selecciona un canal, o haz clic en “**Crear uno para mí**” (RaidProtect crea el canal `public-modlog`, en solo lectura para `@everyone`).
2. En “**Información mostrada**”, elige: “**Motivo**”, “**Moderador**”, “**Duración**”, “**Miembro sancionado**” (por defecto: Motivo y Duración).
3. En “**Sanciones publicadas**”, elige: “**Manuales (equipo)**” y/o “**Automáticas (RaidProtect)**” (por defecto: ambas).
4. Haz clic en “**Activar**” a la derecha del título de la pantalla.

<Settings start="modlog" />

Cuando la acción es automática y la visualización del moderador está activada, el modlog indica “RaidProtect” en lugar del nombre del moderador.

Los mensajes del modlog no notifican a nadie: ni el miembro sancionado ni el moderador reciben una mención.

## <BotIcon name="Search" />El comando `/transparency` {#command}

<Command name="/transparency" />

Cualquier miembro puede usarlo para consultar el **último informe de transparencia**, el del último periodo terminado. Solo él ve la respuesta.

- El comando debe activarse con el interruptor “**Comando /transparency**” de la pantalla Transparencia.
- Si tienes varios resúmenes, el botón “**Alimentar /transparency**” en un resumen lo designa como la fuente utilizada por el comando. Ese resumen se marca con una ⭐ en la lista.

## Preguntas frecuentes {#faq}

### ¿Cómo mostrar las sanciones a los miembros en Discord?

Activa el [modlog público](#modlog): RaidProtect publica cada acción de moderación en el canal que elijas, con la información que marques. Para mostrar solo cifras, programa mejor un [resumen periódico](#recaps).

### ¿La Transparencia es gratuita?

Sí. La versión gratuita incluye 1 resumen, publicado en un margen de 12 horas. [Premium](/premium) permite programar 5, publicados con una hora de margen.

### ¿El miembro sancionado recibe una notificación del modlog público?

No. Los mensajes del modlog no mencionan ni al miembro sancionado ni al moderador.

### ¿Cuántos resúmenes puedo programar?

Uno solo en la versión gratuita, hasta cinco con el [Premium](/premium).

### ¿A qué hora se publica el resumen?

A la hora que elijas, en la zona horaria del servidor ajustada en la pestaña “**General**” de `/settings`. En la versión gratuita, la publicación tiene lugar en un margen de 12 horas a partir de esa hora; con el Premium, con una hora de margen.

### ¿Mis miembros ven quién los ha sancionado?

Solo si marcas “**Moderador**” en la información mostrada del modlog público. Para una acción automática, el modlog indica entonces RaidProtect.
