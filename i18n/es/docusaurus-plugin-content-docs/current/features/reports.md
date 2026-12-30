---
title: "Reportes en Discord: deja que tus miembros den la alerta"
heading: "Reportes: deja que tus miembros te avisen"
sidebar_label: Reportes
description: "Deja que tus miembros reporten un mensaje o un perfil en tu servidor de Discord. Tus moderadores reciben una alerta y la gestionan desde un solo canal."
keywords: ["queja", "denunciar a un miembro", "reportar un mensaje", "avisar a moderadores", "reportes"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Tus moderadores no pueden leer todos los canales de tu servidor de Discord a todas horas, pero tus miembros ven pasar los problemas. Con el **reporte** de RaidProtect, avisan a tu equipo de un mensaje o de un miembro sospechoso con un clic derecho, un botón o el comando `/reportar`. Cada alerta llega a un canal donde tus moderadores pueden tratarla y sancionar.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Para qué sirve:** recibir en un mismo sitio todo lo que tus miembros consideran sospechoso.
- <BotIcon name="ChannelText" />**Por defecto:** las alertas llegan a tu canal de logs general y mencionan a `@here`.
- <BotIcon name="Settings" />**Dónde configurarlo:** <SettingsPath to={['Moderación', 'Reportes']} />

</InBrief>

## <BotIcon name="Report" />¿Cómo reportar un mensaje o un miembro? {#working}

Una vez [activados](#config) los reportes, tus miembros disponen de 4 métodos. Tras un clic derecho o el comando, se abre una ventana para indicar el motivo.

1. **Clic derecho en un mensaje:** elegir “**Aplicaciones**” y luego “**Reportar Mensaje**”.
2. **Clic derecho en un perfil:** elegir “**Aplicaciones**” y luego “**Reportar Usuario**”.
3. **Botón de un panel de información:** si la función “Reporte” está activada en un [panel `/display public`](./display.mdx), aparece un botón “**Reportar un miembro**” directamente bajo el panel.
4. **Comando `/reportar`:** se usa en cualquier canal del servidor.

<Command name="/reportar (member)" />

Sustituye `(member)` por el usuario que quieras.

### Lo que el miembro puede reportar {#content}

Para un miembro, reportado con un clic derecho en su perfil o con `/reportar`, la ventana pregunta también qué es lo que molesta: foto de perfil, nombre de usuario, biografía, actividad en voz o actividad en mensajes privados.

También ofrece “**Mensajes en el servidor**”. El hilo del reporte recoge entonces los últimos mensajes del canal, **incluidos los mensajes borrados**: aparecen marcados como borrados y el miembro reportado se muestra en negrita. RaidProtect llega tan atrás como los [mensajes en memoria](./logs.md#cache): 30 minutos, o 24 horas en un servidor <PremiumTag />.

:::info
Activar los reportes activa también la [caché de mensajes](./moderation.mdx#snipe): es lo que permite adjuntar a la alerta el contenido reportado.
:::

## <BotIcon name="Settings" />Configuración de los reportes {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Moderación**”.
3. Haz clic en “**Configurar**” junto a “**Reportes**”.
4. Haz clic en “**Activar**” a la derecha del título de la pantalla para encender el sistema de reportes.

Todos los ajustes de abajo están en esta pantalla.

<Settings start="reports" />

### Configurar el canal {#config-channel}

<SettingsPath to={['Moderación', 'Reportes', 'Recibir reportes']} />

Haz clic en “**Modificar**” y selecciona el canal que quieras (_p. ej.: #reportes o #reports_). También puedes marcar “**Crear un canal para mí**” para que RaidProtect cree un canal privado `reportes`.

Si no seleccionas ningún canal, o el canal de logs, los reportes siguen tu canal de logs general.

<SettingsModal name="reportChannel" />

:::warning
El canal debe estar reservado a los moderadores y administradores para garantizar una gestión correcta de los reportes.
:::

### Configurar el rol de notificación {#config-role}

<SettingsPath to={['Moderación', 'Reportes', 'Rol de notificación']} />

Haz clic en “**Modificar**” y selecciona el rol que se mencionará (_p. ej.: @Moderador o @Avisos reports_), o marca una “**Otra mención**”: `@everyone`, `@here` o “**Crear un rol para mí**” (RaidProtect crea el rol `Nuevo reporte`).

Sin rol configurado, se menciona a `@here`.

<SettingsModal name="reportRole" />

### Agrupación de los reportes {#group}

<SettingsPath to={['Moderación', 'Reportes', 'Agrupación']} />

Cuando varios reportes apuntan al mismo miembro, puedes recibirlos juntos o por separado. Haz clic en “**Activar**” o “**Desactivar**”:

- **Activado** *(por defecto)*: se agrupan en una sola alerta. Los reportes siguientes se añaden a ella, por ejemplo “**3 mensajes y 1 perfil reportados por 2 usuarios**”.
- **Desactivado**: cada reporte crea su propia alerta.

<a id="config-notify"></a>

### Notificación del reportante {#notify}

<SettingsPath to={['Moderación', 'Reportes', 'Notificación al autor del reporte']} />

Haz clic en “**Modificar**” para elegir lo que recibe por MD el miembro que hizo el reporte una vez tratado:

| Nivel | Efecto |
|---|---|
| **Desactivado** | Los reportantes no reciben ninguna notificación. |
| **Solo el tratamiento** *(por defecto)* | Se indica al reportante que su reporte ha sido tratado. |
| **Con el resultado** | Se indica si el reporte fue aceptado o rechazado. |
| **Con el moderador** | Se indica también qué moderador trató el reporte. |

El reportante solo recibe un mensaje por reporte, aunque se haya agrupado con otros.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Rol de confianza <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderación', 'Reportes', 'Rol de confianza']} />

<PremiumCard only compact>

El “**Rol de confianza**” permite a tus miembros más fiables actuar de inmediato en caso de urgencia. Cuando un miembro que tiene este rol hace un reporte, puede marcar “**Acción preventiva**”: el usuario reportado recibe un **timeout preventivo de 24 horas**, a la espera de que un moderador trate el reporte.

Haz clic en “**Modificar**” y selecciona el rol, o marca “**Crear un rol para mí**” (RaidProtect crea el rol `Autor de reportes de confianza`). Deja el campo vacío para desactivar el rol de confianza.

Funcionamiento del timeout preventivo:

- Es **silencioso**: el usuario reportado no recibe ningún MD hasta que un moderador confirme la sanción.
- Su razón es “**Sanción preventiva:**” seguida de la razón del reporte.
- Si el reporte se refiere a un mensaje, este se elimina.
- La alerta se marca como urgente: la mención va precedida de “**🛑 Denuncia urgente**”.
- La sanción está vinculada al reporte: el moderador que lo trata puede confirmarla o anularla.

</PremiumCard>

### Reputación de los reportantes {#bad-reporters}

<SettingsPath to={['Moderación', 'Reportes', 'Autores de falsos reportes']} />

Algunos miembros reportan sin motivo, una y otra vez. Haz clic en “**Modificar**” para abrir la ventana “**Reputación de quienes reportan**” y decidir qué hacer cuando se rechazan demasiados de sus reportes:

| Ajuste | Función | Valores | Por defecto |
|---|---|---|---|
| **Umbral** | Número de reportes rechazados antes de actuar | 3, 5, 6, 10 o 15 | “**Desactivado**” |
| **Ventana** | Periodo de cálculo | 7, 14, 30, 60 o 90 días | 30 días |
| **Acción** | Lo que pasa al alcanzar el umbral | Ver abajo | “**Notificar a los moderadores**” |
| **Sanción** | La sanción aplicada al autor de falsos reportes | Aviso, Timeout, Expulsión o Baneo | Aviso |

Las acciones posibles:

- “**Notificar a los moderadores**”: se envía una alerta con el botón “**Bloquear los reportes**” y un botón de sanción (p. ej.: “**Advertir a quien reportó**”).
- “**Bloquear automáticamente**”: el miembro ya no puede enviar reportes.
- “**Sancionar automáticamente**”: se aplica la sanción configurada.
- “**Bloquear y sancionar**”: combina las dos acciones anteriores.

<SettingsModal name="reportBad" />

También puedes bloquear tú mismo a un miembro de los reportes en cualquier momento con el [comando `/block`](./utilities.mdx#block).

:::info
Si tu servidor tiene un [rol de Silencio](./sanctions.mdx#mute), un timeout más largo que tu [umbral de Silencio](./sanctions.mdx#mute-threshold) pasa por ese rol.
:::

## <BotIcon name="Sanctions" />Gestionar los reportes {#manage}

Cada reporte llega al canal configurado en forma de una alerta con varias acciones:

- “**Encargarse**” indica a los demás moderadores que te ocupas de ese reporte. El botón pasa entonces a “**En curso**”.
- “**Sancionar a este miembro…**” es un menú, disponible una vez que el reporte está en curso. Aplica directamente una sanción al usuario reportado, sin salir del canal de reportes.
- “**Resuelto**” marca el reporte como aceptado, sin sancionar al usuario reportado. Úsalo si el reporte es válido pero la situación ya está resuelta: llamada al orden, mensaje borrado por su autor…
- “**Rechazar**” descarta un reporte que no es legítimo. Los rechazos cuentan para la [reputación de quienes reportan](#bad-reporters).

:::note
Asegúrate de que tus moderadores saben usar estas acciones y anima a tus miembros activos a reportar de forma responsable.
:::

## Preguntas frecuentes {#faq}

### ¿Cómo reportar a un miembro o un mensaje?

Un miembro puede hacer clic derecho en un mensaje o un perfil, elegir “**Aplicaciones**” y luego “**Reportar Mensaje**” o “**Reportar Usuario**”. También puede usar el botón de un panel de información, o el comando `/report (miembro)` en cualquier canal: el motivo se escribe después en una ventana.

### ¿Cómo añadir un botón de reporte en un servidor de Discord?

Crea un [panel de información](./display.mdx) con `/display public` y activa la función “Reporte”. Aparece un botón “**Reportar un miembro**” bajo el panel, en el canal que elijas.

### ¿Adónde llegan los reportes?

Se envían al canal de reportes que configures o, en su defecto, a tu canal de logs general. Este canal debe estar reservado a los moderadores y administradores para garantizar un tratamiento correcto de los reportes.

### ¿Qué rol se menciona en cada reporte?

El rol de notificación que configures, o `@everyone`. Sin ajuste, RaidProtect menciona a `@here`.

### ¿Se avisa al miembro que reporta de lo que ocurre después?

Sí, por defecto: recibe un mensaje privado cuando su reporte se ha tratado. También puedes indicarle el resultado y el nombre del moderador, o no enviar nada, con el ajuste [Notificación al autor del reporte](#notify).

### ¿Se pueden ver los mensajes borrados de un miembro reportado?

Sí, si el reporte trata de los “**Mensajes en el servidor**”: el hilo recoge los últimos mensajes del canal, incluidos los que se han borrado, con un límite de 30 minutos (24 horas en un servidor [Premium](/premium)).

### ¿Cómo limitar los falsos reportes?

El ajuste “**Autores de falsos reportes**” actúa sobre los miembros cuyos reportes se rechazan con frecuencia. Defines un umbral y una ventana de cálculo, y luego una acción: notificar a los moderadores, bloquear los reportes, sancionar, o ambas cosas. También puedes bloquear a un miembro manualmente con el [comando `/block`](./utilities.mdx#block).

### ¿Los reportes de RaidProtect son gratuitos?

Sí. Solo el [rol de confianza](#trusted-role) y la memoria de mensajes ampliada a 24 horas están reservados a los servidores [Premium](/premium).
