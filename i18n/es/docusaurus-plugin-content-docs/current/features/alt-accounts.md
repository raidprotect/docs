---
title: "Cuentas duplicadas en Discord: detectar y sancionar"
heading: "Cuentas duplicadas: detectarlas y sancionarlas"
sidebar_label: Cuentas duplicadas
description: "Detecta las cuentas duplicadas en tu servidor de Discord, vincúlalas con /alt e impide que un miembro baneado vuelva con otra cuenta."
keywords: ["multicuenta", "segunda cuenta", "otra cuenta", "cuenta secundaria", "saltarse un ban", "baneado vuelve", "evasión de ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Baneas a un miembro de tu servidor de Discord y vuelve al día siguiente con una segunda cuenta. Las **cuentas duplicadas** de RaidProtect permiten a tu equipo declarar que varias cuentas pertenecen a la misma persona. Las [sanciones](./sanctions.mdx) de una se extienden entonces a las demás.

<ExperimentCard title="Identity Update">

La **Identity Update** es un experimento reservado a los servidores <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Para qué sirve:** vincular las cuentas de una misma persona para que no eluda sus sanciones.
- <BotIcon name="Alert" />**Por defecto:** en el captcha, una cuenta duplicada probable avisa a tu equipo; el bot solo vincula por sí mismo las cuentas con confianza “**Alta**”.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Moderación', 'Cuentas duplicadas']} />

</InBrief>

## <BotIcon name="User" />¿Cómo funcionan las cuentas duplicadas? {#working}

Un **grupo** reúne las cuentas que tu equipo considera la misma persona. Los grupos son propios de tu servidor: no se comparte nada con otros servidores. Una cuenta entra en un grupo de dos formas:

- **Por tu equipo**, con el [comando `/alt`](#alt).
- **Por el captcha**: la [Activity del captcha](./captcha.md#activity-alts) puede vincular por sí sola dos cuentas que son seguro la misma persona, o [avisar a tu equipo](#alerts) de un vínculo probable. Se basa en el dispositivo, [nunca en la dirección IP](#ip).

Una vez vinculadas las cuentas:

- **Sanciones compartidas** <PremiumTag />: el baneo, la expulsión, el silencio, el jail y el timeout se extienden a las demás cuentas del grupo, según el [modo](#modes) que elijas para cada sanción. La sanción queda a nombre de la cuenta objetivo; las demás reciben su estado. Los timeouts y silencios puestos por el AutoMod de Discord también se extienden.
- **Levantamiento conjunto**: levantar la sanción de una de las cuentas, sea cual sea, la levanta para todas.
- **Búsqueda agrupada**: [buscar las sanciones](./sanctions.mdx#search) de una cuenta muestra también las de las demás cuentas del grupo.
- **Logs**: los vínculos, las retiradas y los cambios de cuenta principal se registran en los [logs de moderación](./moderation.mdx#logs). El log de una sanción cita las cuentas vinculadas con su nombre de usuario y, en formato embed, lleva un botón “**Cuentas vinculadas**” que abre el panel `/alt` del miembro sancionado.

Una sanción **nunca** se extiende a las cuentas que moderan el servidor (administración, gestión del servidor, baneo, expulsión o aislamiento de miembros), al propietario ni a los bots.

**Límites:** ninguno en el número de cuentas por grupo ni en el número de grupos. Una sanción se extiende a **10 cuentas vinculadas** de golpe: las siguientes son sancionadas en su próximo mensaje o al llegar, y el botón bajo la sanción las sanciona de inmediato.

## <BotIcon name="Invite" />Vincular cuentas con /alt {#alt}

<Command name="/alt [miembro] [otra]" />

<Settings start="alt:panel" />

- **Sin opciones**, el comando muestra la lista de grupos de cuentas vinculadas del servidor. El botón “**Vincular dos cuentas**” vincula a dos miembros del servidor, o a dos cuentas ausentes mediante sus ID.
- **Con `[miembro]`**, muestra el grupo de esa cuenta, o solo esa cuenta si no está vinculada a ninguna otra. Cada cuenta aparece con su estado (baneada del servidor, en el servidor, no está en el servidor, en cuarentena), con la cuenta principal primero.
- **Con `[miembro]` y `[otra]`**, vincula directamente las dos cuentas, declaradas como la misma persona.

Sustituye `[miembro]` y `[otra]` por la mención o el [ID](../guides/id.mdx) de las cuentas que quieras. Los bots no se pueden vincular. Los botones de `/alt` piden el mismo permiso que el comando.

Si una de las cuentas del grupo ya está baneada, las cuentas vinculadas comparten un mismo baneo <PremiumTag />. RaidProtect te propone “**Banear también**” a las demás cuentas, “**Levantar el ban**” de la cuenta baneada para todas, o decidir “**Más tarde**”.

### Gestionar un grupo {#manage-group}

Desde el panel de un grupo, “**Vincular un miembro**” añade una cuenta: un miembro del servidor, o el ID de Discord de una cuenta ausente del servidor. Cada cuenta tiene también su menú « ... »:

- “**Cuenta principal**” la convierte en la cuenta que permanece cuando [Una sola cuenta por persona](#single-account) está activo.
- “**Abrir su /alt**” muestra su panel.
- “**Quitar del grupo**” rompe el vínculo. Una cuenta quitada ya no se trata como la misma persona, pero si fue baneada con el grupo, sigue baneada.

También encuentras las cuentas vinculadas de un miembro en la [vista de moderación `/modview`](./moderation.mdx#modview), con el botón “**Gestionar**”.

## <BotIcon name="Settings" />Configuración de las cuentas duplicadas {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Moderación**”.
3. Haz clic en “**Configurar**” junto a “**Cuentas duplicadas**”.

<Settings start="alts" />

La pantalla se abre con el ajuste [Una sola cuenta por persona](#single-account), y después vienen las sanciones de las cuentas vinculadas.

### Sanciones de las cuentas vinculadas <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderación', 'Cuentas duplicadas', 'Sanciones de las cuentas vinculadas']} />

<PremiumCard only compact>

Para cada sanción, elige cómo se extiende al grupo: haz clic en “**Editar**” y elige un modo para cada una. El selector “**Ajustar todo en…**” de la pantalla aplica el mismo modo a todas las sanciones de golpe.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modo | Efecto | Sanciones afectadas |
|---|---|---|
| “**De inmediato**” *(por defecto)* | Baneo: todas las cuentas vinculadas son baneadas al instante, estén presentes o no. Expulsión: las cuentas vinculadas presentes en el servidor también son expulsadas. Silencio, jail y timeout: las cuentas presentes son sancionadas de inmediato, las demás cuando lleguen. | Todas |
| “**Presentes de inmediato, las demás al llegar**” | Las cuentas presentes son baneadas al instante; las cuentas ausentes lo son si se unen al servidor durante el baneo. | Baneo |
| “**Trampa**” | Solo se sanciona la cuenta objetivo. Otra cuenta del grupo que llegue o escriba durante la sanción se toma por elusión y recibe la [sanción por elusión](#evasion). | Todas excepto la expulsión |
| “**Desactivado**” | La sanción solo afecta a la cuenta elegida. | Todas |

### Sanción de grupo {#group-sanction}

Cuando una sanción se extiende a varias cuentas, el historial ([`/sanctions`](./sanctions.mdx#search), `/modview`) muestra **una sola sanción de grupo**, por ejemplo “**Baneo de grupo**”. Enumera las cuentas afectadas (“**Cuentas**”) con el estado de cada una.

- Anular, eliminar o modificar (motivo, duración) la sanción de grupo actúa sobre todas las cuentas a la vez.
- Cada cuenta conserva su propia línea, marcada “Forma parte de la sanción de grupo”. Es la única que ve en `/mis-sanciones`.

### Sanción por elusión {#evasion}

<SettingsPath to={['Moderación', 'Cuentas duplicadas', 'Sanción por elusión']} />

Se aplica a una cuenta vinculada tratada en modo “**Trampa**”: llega al servidor o escribe en él durante la sanción de su grupo. Haz clic en “**Editar**” y elige la “**Sanción**” y, si hace falta, su “**Duración**”:

- “**Resto de la sanción**” *(por defecto)*: la cuenta comparte la sanción del grupo hasta su final, sin sanción a su nombre.
- **Una sanción** (Baneo, Expulsión, Silencio, Jail o Timeout): se aplica a su nombre, con su propia duración, y después vale para todo el grupo. Un silencio o un jail vuelve si la cuenta sale del servidor y vuelve a unirse. Deja la duración vacía para una sanción definitiva (ej.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Un timeout siempre requiere una duración, de 28 días como máximo. El silencio y el jail requieren que su [rol](./sanctions.mdx#config) esté configurado.
:::

### Una sola cuenta por persona {#single-account}

<SettingsPath to={['Moderación', 'Cuentas duplicadas', 'Una sola cuenta por persona']} />

Haz clic en “**Activar**” para que solo la **cuenta principal** de cada grupo circule por el servidor. Las demás cuentas se ponen en **cuarentena** con el [rol de jail](./sanctions.mdx#jail) (sanción “**Cuarentena**” en el historial). Salen de ella por sí solas si pasan a ser la cuenta principal o si se quitan del grupo.

:::info
Este ajuste requiere un [rol Jail](./sanctions.mdx#jail). Si no lo hay, una ventana te propone “**Activar y configurar el jail**”: el ajuste se activa, y las cuentas secundarias se ponen en cuarentena en cuanto existe el rol.
:::

Para cambiar la cuenta principal de un grupo, usa `/alt` con una de las cuentas y luego el selector “**Modificar una cuenta del grupo**”.

RaidProtect recuerda si un vínculo viene de tu equipo o del bot (el [captcha](./captcha.md#activity-alts)). Confirmar a mano un vínculo puesto por el bot lo convierte en un vínculo de tu equipo, y un vínculo puesto por tu equipo nunca vuelve a ser un vínculo del bot.

### Alertas de cuenta duplicada {#alerts}

<SettingsPath to={['Moderación', 'Cuentas duplicadas', 'Alertas de cuenta duplicada']} />

Tu equipo recibe una alerta en dos casos:

- **En el captcha**, cuando un recién llegado está probablemente vinculado a un miembro de tu servidor. Tu equipo decide si vincular o no. Un vínculo puesto de oficio no genera alerta.
- **En una sanción**, cuando RaidProtect conoce cuentas duplicadas probables del miembro sancionado. Se te indican en la confirmación de la sanción o mediante una alerta “**Posibles cuentas duplicadas: … (miembro sancionado)**”.

Haz clic en “**Umbrales**” o “**Canal y rol**” para ajustar estas alertas. El resumen de la línea describe cada umbral y nombra el canal y el rol.

**Umbrales:**

| Ajuste | Valores | Por defecto |
|---|---|---|
| “**Umbral de alerta**” | “**Nunca**” (las dudas quedan en los logs del captcha), “**Baja**”, “**Probable**” o “**Alta**”: la confianza a partir de la cual se alerta al equipo | Probable |
| “**Umbral de vínculo automático**” | “**Probable**”, “**Alta**” o “**Nunca automático**”: la confianza a partir de la cual el captcha vincula por sí solo. El equipo y los grupos ya formados nunca se vinculan de oficio | Alta |

El umbral de alerta se mantiene estrictamente por debajo del umbral de vínculo automático.

**Canal y rol:**

- “**Canal de alerta**”: opcional. Sin canal elegido, las alertas van al canal de los [reportes](./reports.md) y luego a los logs del captcha, sin mención.
- “**Mención**”: un rol, `@everyone` o `@here`. El rol recibe aviso en la primera sospecha, y después cada 5 alertas o cada hora.
- “**Crear el canal**” y “**Crear el rol**”: RaidProtect crea un canal #alertas-cuentas-duplicadas, cerrado a `@everyone`, y un rol “Alertas cuentas duplicadas”. Una casilla marcada prevalece sobre el canal o el rol seleccionado.

**Tratar una alerta:** cada cuenta probable tiene su línea y su menú « ... ». Elige “**Vincular**” o “**Mantener sin vincular**” ante una duda, “**Desvincular**” o “**Mantener vinculada**” para un vínculo puesto de oficio. Una elección sustituye el menú por el resultado y el nombre de quien decidió; la alerta queda tratada cuando todas sus líneas lo están.

## Preguntas frecuentes {#faq}

### ¿Cómo saber si un miembro tiene una cuenta duplicada en Discord?

Con el [captcha](./captcha.md#activity-alts) de RaidProtect, un recién llegado que probablemente maneja la misma persona que un miembro de tu servidor se señala a tu equipo. Para ver las cuentas ya vinculadas a un miembro, usa `/alt` con su mención o su [ID](../guides/id.mdx).

### ¿Cómo impedir que un miembro baneado vuelva con otra cuenta?

Vincula sus cuentas con `/alt`. En modo “**De inmediato**”, banear una banea también todas las demás, incluso las que no están en el servidor. La extensión de las sanciones está reservada a los servidores [Premium](/premium).

### ¿Cómo prohibir las cuentas duplicadas en un servidor de Discord?

Activa [Una sola cuenta por persona](#single-account): solo la cuenta principal de cada grupo conserva el acceso al servidor, las demás se ponen en cuarentena con el rol Jail. El ajuste actúa sobre las cuentas vinculadas, por tu equipo o por el captcha.

### ¿Se comparten las cuentas duplicadas entre servidores?

No. Los grupos son propios de tu servidor y no se comparte nada con otros servidores.

### ¿RaidProtect usa la dirección IP para detectar cuentas duplicadas? {#ip}

No. Nunca obtenemos la dirección IP: el bot no la recibe de Discord, y la [Activity del captcha](./captcha.md#privacy) pasa por el proxy de Discord, que no la transmite. Las cuentas duplicadas las vincula tu equipo con `/alt`, o se detectan mediante la verificación del dispositivo, hecha con la conformidad del miembro. Un vínculo que solo se basa en el dispositivo nunca se aplica automáticamente: se propone a tu equipo. Para saber más, lee nuestro artículo sobre [el captcha y la verificación en Discord](/learn/captcha-discord#alts).

### ¿Qué pasa cuando desbaneo una de las cuentas?

Levantar la sanción de una de las cuentas la levanta para todas las cuentas del grupo.

### ¿Puedo vincular una cuenta que no está en mi servidor?

Sí. En el panel `/alt`, haz clic en “**Vincular un miembro**” e introduce su identificador de Discord.

### ¿Quién puede usar /alt?

Los miembros que tienen el permiso **Banear miembros**.
