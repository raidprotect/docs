---
title: "Anti-raid de Discord: protege tu servidor"
heading: "Anti-raid: bloquear las llegadas masivas"
sidebar_label: Anti-raid
description: "El anti-raid de RaidProtect detecta las oleadas de cuentas en tu servidor de Discord y las bloquea automáticamente. Ajustes, comandos y preguntas frecuentes."
keywords: ["ataque", "raid", "entradas masivas", "raid de bots", "servidor atacado", "protección contra raids", "anti raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Un [raid de Discord](/learn/discord-raid) es una oleada de cuentas que entran en tu servidor en pocos segundos para hacer spam o acosar a tus miembros. El **anti-raid** de RaidProtect detecta esa oleada y la detiene solo, incluso cuando no hay ningún moderador conectado. Tú eliges qué hace el bot con los recién llegados: bloquear las invitaciones, expulsarlos o enviarlos al [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Para qué sirve:** detener una llegada masiva de cuentas y reabrir el servidor cuando pase la oleada.
- <BotIcon name="Time" />**Por defecto:** se activa con 10 llegadas en 10 segundos y dura 5 minutos.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Llegadas', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />¿Cómo funciona el anti-raid? {#raid-mode}

<Anchor id="working" />Durante un raid, las cuentas llegan más deprisa de lo que tus moderadores pueden banearlas. RaidProtect no las trata una por una: pone el servidor en **modo raid**, que actúa sobre todas las llegadas a la vez.

1. **Detecta la oleada.** El **Auto RaidMode** cuenta las llegadas en 10 segundos. Por encima de tu umbral, activa el modo raid.
2. **Bloquea a los recién llegados.** Por defecto, Discord cierra las invitaciones. Puedes elegir [otra acción](#action).
3. **Trata la oleada.** Las cuentas que ya han entrado se expulsan, o se devuelven al captcha si has elegido una acción de captcha.
4. **Reabre el servidor.** El modo raid se corta tras la [duración elegida](#duration), 24 horas como máximo.

Un mensaje en tu canal de logs anuncia cada activación y cada desactivación. El [mensaje de bienvenida](./onboarding.md#welcome-message) se pone en pausa durante ese tiempo, para no llenar el canal de bienvenida.

## <BotIcon name="Settings" />Configurar el anti-raid automático {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Auto RaidMode**”.
4. Actívalo con el interruptor de arriba a la derecha.

Todos los ajustes de abajo están en esta pantalla. RaidProtect necesita el permiso **Gestionar servidor**.

<Settings start="antiraid" />

### Número de llegadas {#threshold}

<SettingsPath to={['Llegadas', 'Auto RaidMode', 'Número de miembros / 10 segundos']} />

Elige 10, 15, 20 o 30 miembros en 10 segundos, o un “**Valor personalizado**”. Entre 10 y 20 va bien para la mayoría de los servidores. Si en el tuyo llegan a menudo muchos miembros a la vez, sube ese número: si no, un simple anuncio o una alianza puede activar el modo raid sin que haya raid (un falso positivo).

### Duración {#duration}

<SettingsPath to={['Llegadas', 'Auto RaidMode', 'Duración']} />

Elige 1, 2, 5 o 10 minutos, o un “**Valor personalizado**” de 10 segundos a 24 horas (por ejemplo `5m 30s`). Por defecto, el modo raid dura 5 minutos.

### Acción durante el raid {#action}

<SettingsPath to={['Llegadas', 'Auto RaidMode', 'Acción durante el raid']} />

| Acción | Qué les pasa a las cuentas nuevas | Disponibilidad |
|---|---|---|
| “**Bloquear las invitaciones**” (por defecto) | Discord cierra las invitaciones del servidor, nadie entra. | Gratuito, requiere comunidad |
| “**Expulsar a quienes llegan**” | Cada recién llegado es expulsado, con un mensaje privado que lo invita a volver tras el raid. | <PremiumTag /> |
| “**Enviar al captcha**” | Los recién llegados deben superar el captcha para entrar. | Gratuito, requiere captcha activo |
| “**Captcha congelado durante el raid**” | Los recién llegados esperan al final de la oleada antes de pasar el captcha. | Gratuito, requiere captcha activo |

:::warning
“**Bloquear las invitaciones**” requiere las funciones de comunidad de Discord. [Comprueba que la comunidad está activada en tu servidor.](../guides/community.md) Las demás acciones funcionan sin ella.

Si eliges una acción de captcha cuando el captcha no se puede usar, RaidProtect expulsa la oleada y luego bloquea las invitaciones.
:::

:::tip
Con una acción de captcha, ajusta la [activación del captcha](./captcha.md#trigger) en **Automática**: tus nuevos miembros solo lo pasan durante un raid.
:::

#### Expulsar a quienes llegan <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

La acción “**Expulsar a quienes llegan**” funciona sin la comunidad de Discord. Sustituye al antiguo interruptor “**Modo expulsión**”. Si Premium caduca, la acción vuelve a “**Bloquear las invitaciones**”.

</PremiumCard>

### Cerrar los MD durante un raid {#close-dm}

<SettingsPath to={['Llegadas', 'Auto RaidMode', 'Cerrar los MD']} />

Los raiders suelen aprovechar su paso para enviar [estafas](/learn/token-grabber) y phishing a tus miembros por mensaje privado. Con esta opción, los MD entre miembros del servidor se cierran en cuanto se activa el Auto RaidMode, y recuperan su ajuste anterior al terminar.

Solo se aplica con la acción “**Bloquear las invitaciones**”. Para cerrar los MD de forma permanente, usa el [Bloqueo de MD](./dm-lock.mdx).

## <BotIcon name="Alert" />Activar o detener el modo raid a mano {#enable}

¿Ves empezar un raid por debajo del umbral, o esperas un ataque? No esperes a la detección.

<Command name="/raidmode [status] [duration]" />

- **Sin opción**, el comando muestra el estado del modo raid, con un botón para activarlo o detenerlo.
- <Anchor id="disable" />**`[status]`**: `True` para activarlo, `False` para detenerlo.
- **`[duration]`**: por ejemplo `30m` o `2h`, 24 horas como máximo. Sin duración, se aplica la del Auto RaidMode.

El modo raid manual aplica la misma [acción](#action) que el Auto RaidMode. El comando también [se puede usar con prefijo](../guides/prefix.md).

Para cerrar el servidor a los nuevos miembros más de 24 horas, usa mejor el [Bloqueo de acceso](./join-lock.mdx) con `/joinlock`.

## <BotIcon name="User" />Dejar entrar a un miembro durante un raid {#bypass-raid}

¿Esperas a alguien de confianza? Dale 10 minutos para unirse al servidor sin ser expulsado.

<Command name="/bypass raid [user]" />

Sustituye `[user]` por su [identificador](../guides/id.mdx). Sin usuario, el comando muestra la lista de miembros autorizados, 7 como máximo a la vez.

:::warning
Este comando solo sirve con la acción “**Expulsar a quienes llegan**”. Si las invitaciones están bloqueadas, Discord no deja entrar a nadie. Con una acción de captcha, usa el [bypass del captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Rechazar las cuentas demasiado recientes {#minage}

Los raids suelen usar cuentas creadas el mismo día. Puedes rechazarlas todo el año, no solo durante una oleada.

<FeatureCard icon="Calendar" title="Antigüedad mínima de la cuenta" to="/docs/features/onboarding#minage">

Elige la antigüedad requerida y qué les pasa a las cuentas demasiado jóvenes: expulsión, cuarentena hasta la antigüedad requerida, o espera tras el captcha.

</FeatureCard>

### Permitir una cuenta reciente {#bypass-minage}

<Command name="/bypass minage [user]" />

Todo está explicado en el [bypass de la antigüedad mínima](./onboarding.md#bypass-minage).

## Preguntas frecuentes {#faq}

### Mi servidor de Discord está sufriendo un raid, ¿qué hacer?

Activa enseguida el modo raid con `/raidmode` para detener las llegadas. Si los raiders que ya han entrado hacen spam, bloquea los canales afectados con [`/lock`](./channel-lock.md), o pon el [DISCON](./discon.md) en el nivel 1 para quitar a `@everyone` el derecho a escribir. Cuando vuelva la calma, banea las cuentas restantes y repara los canales o los roles afectados con las [copias de seguridad](./backup.md).

### ¿Cómo proteger mi servidor de Discord contra los raids?

Activa el Auto RaidMode, exige una [antigüedad mínima de la cuenta](./onboarding.md#minage) y añade un [captcha](./captcha.md) a la entrada. El [anti-spam](./anti-spam.mdx) se ocupa de los mensajes de quienes pasan igualmente.

### ¿El anti-raid de RaidProtect es gratis?

Sí. La detección automática, el comando `/raidmode`, el bloqueo de invitaciones y las dos acciones de captcha son gratuitos. Solo la acción “**Expulsar a quienes llegan**” está reservada a los servidores [Premium](/premium).

### El modo raid se ha activado sin raid, ¿cómo evitarlo?

Han llegado muchos miembros a la vez, por ejemplo tras un anuncio. Deténlo con `/raidmode` y luego aumenta el [número de llegadas](#threshold) en los ajustes del Auto RaidMode.

### ¿Cuál es la diferencia entre el anti-raid y el anti-spam?

El anti-raid vigila las **llegadas**: detiene una oleada de cuentas que entran en el servidor. El [anti-spam](./anti-spam.mdx) vigila los **mensajes**: sanciona a un miembro que envía demasiados.

### ¿El modo raid se activa automáticamente?

Sí. Por defecto, activamos el modo raid en cuanto 10 usuarios se unen a tu servidor en 10 segundos. Este umbral se puede configurar en los ajustes del Auto RaidMode.

### ¿Qué hace el modo raid con los recién llegados?

Depende de la acción elegida: bloquear las invitaciones (por defecto), expulsar a los recién llegados ([Premium](/premium)), enviarlos al captcha, o hacerlos esperar tras un captcha congelado hasta el final de la oleada.

### ¿Cómo activar el modo raid manualmente?

Un usuario con el permiso de expulsión ejecuta el comando `/raidmode`. Se publica entonces un mensaje en el canal de logs para señalar la activación, y la acción elegida se aplica a los recién llegados.

### ¿El modo raid se desactiva solo?

Sí. Se corta tras la duración elegida en `/raidmode`, o si no tras la duración del Auto RaidMode (5 minutos por defecto, 24 horas como máximo). Puedes detenerlo antes con el mismo comando.

### ¿Hay que activar la comunidad de Discord?

Solo para la acción “**Bloquear las invitaciones**”, que usa el cierre de invitaciones de Discord. Las acciones “**Expulsar a quienes llegan**”, “**Enviar al captcha**” y “**Captcha congelado durante el raid**” funcionan sin ella.

### ¿Se puede dejar que un miembro legítimo se una durante un raid?

Sí, con el comando `/bypass raid [usuario]` cuando la acción es “**Expulsar a quienes llegan**”: el miembro dispone entonces de 10 minutos para unirse sin ser expulsado (7 usuarios bypass como máximo a la vez). Con las acciones de captcha, usa `/bypass captcha [usuario]`.
