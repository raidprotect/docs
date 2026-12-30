---
title: "HoneyPot de Discord: canal trampa contra spammers y bots"
heading: "HoneyPot: un canal trampa contra los spammers"
sidebar_label: HoneyPot
description: "Crea un canal trampa en tu servidor de Discord: las cuentas hackeadas y los bots de spam que escriben en él son sancionados y sus mensajes eliminados."
keywords: ["canal trampa", "trampa para bots", "canal señuelo", "tarro de miel", "cazar bots"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Una [cuenta hackeada](/learn/token-grabber) o un bot de spam suele publicar el mismo mensaje en todos los canales de un servidor de Discord. El **HoneyPot** de RaidProtect lo aprovecha para atraparlo: es un canal trampa antispam donde **[nadie debe escribir](/learn/honeypot-warming)**. Tus miembros de verdad lo evitan, y quienes publican en él igualmente son sancionados automáticamente.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Para qué sirve:** atrapar las [cuentas hackeadas](/learn/hacked-account) y los bots que hacen spam de enlaces o de texto.
- <BotIcon name="Sanctions" />**Por defecto:** una vez activado, aplica un softban inmediato.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Protección', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />¿Cómo funciona el canal trampa? {#working}

Cuando activas el HoneyPot, RaidProtect crea un canal de texto **en lo más alto de tu servidor**, con un nombre claro elegido al azar. Este canal tiene tres características:

- **Todo el mundo puede escribir en él**, incluidos los miembros que aún no han validado el captcha y los que tienen el [rol Jail](./sanctions.mdx#jail). Esto es a propósito: una cuenta hackeada o un bot no debe poder evitar la trampa.
- **Un mensaje de advertencia** (“NO ENVÍES NINGÚN MENSAJE AQUÍ”) se publica al crearse el canal, con un botón “**Translate**” para que cada uno pueda leerlo en su idioma.
- **Un contador de cuentas señaladas** aparece como un botón junto a “**Translate**” desde la primera cuenta atrapada.

En cuanto un miembro publica en este canal:

1. RaidProtect aplica la **sanción que hayas elegido** (ban, softban, expulsión, timeout o jail), sin enviarle un mensaje privado.
2. Los **mensajes enviados por ese miembro en los últimos 10 minutos** se eliminan en todo el servidor, para detener el spam si ya se ha extendido a otros canales.
3. La acción se añade a los logs de moderación automática (motivo: *Spam a través de cuenta de usuario comprometida*).

Si has elegido un [plazo antes de la sanción](#grace), el miembro tiene primero la oportunidad de decir que fue un error.

## <BotIcon name="Settings" />Poner en marcha el HoneyPot {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Protección**”.
3. Haz clic en “**Configurar**” junto a “**HoneyPot**”.
4. Haz clic en “**Activar**” arriba a la derecha: RaidProtect crea el canal, ajusta los permisos y publica el mensaje de advertencia.

<Settings start="honeypot" />

Una vez creado el canal, puedes:

- **Regenerar canal** (botón junto a “**Canal HoneyPot**”): elimina el anterior y crea uno nuevo, con un nuevo nombre. Útil si crees que un miembro ha compartido el nombre del canal-trampa para ayudar a otras cuentas a evitarlo.
- **Desactivar** (interruptor de arriba a la derecha): elimina el canal y detiene la función.

:::warning Permisos requeridos
RaidProtect necesita los permisos `Gestionar canales` y `Banear miembros`. Sin ellos, aparece un recuadro de error y los botones quedan atenuados.
:::

### Abrir la pantalla con /honeypot {#command}

El comando `/honeypot` abre directamente esta pantalla, sin pasar por `/settings`.

<Command name="/honeypot" />

### Elegir la sanción {#sanction}

<SettingsPath to={['Protección', 'HoneyPot', 'Sanción aplicada']} />

Por defecto, el HoneyPot aplica un **Softban**. Es un buen compromiso: limpia los mensajes y expulsa la cuenta hackeada, pero su propietario legítimo puede volver una vez asegurada la cuenta. Hay otras [sanciones](/learn/discord-sanctions) disponibles:

| Sanción | Efecto | Duraciones disponibles | Disponibilidad |
|---|---|---|---|
| **Ban** | Excluye al miembro del servidor y elimina sus mensajes recientes. Temporal (1 día por defecto). | Permanente, 1 día, 7 días, 30 días | Gratuito |
| **Softban** | Banea y luego desbanea: elimina los mensajes, pero el miembro puede volver | Ninguna | Gratuito |
| **Expulsión (Kick)** | Excluye al miembro, que puede volver libremente | Ninguna | <PremiumTag /> |
| **Timeout** | Impide al miembro hablar durante un tiempo elegido (28 días como máximo sin rol Mute) | 5 minutos, 1 hora, 1 día, 28 días | <PremiumTag /> |
| **Jail** | Da el [rol Jail](./sanctions.mdx#jail) configurado en tu servidor | Permanente, 1 hora, 1 día, 7 días | <PremiumTag /> |

Para las sanciones con duración, elígela en el selector “**Duración**” (1 día por defecto), o “**Valor personalizado**” para introducir la tuya (por ejemplo `5m`, `1h`, `2d`; mínimo 1 minuto). El selector aparece atenuado para el Softban y la Expulsión.

Un Ban o un Jail **permanente** no se levanta solo. Si cambias de sanción, la duración elegida se conserva cuando sigue siendo posible (un permanente no pasa a un Timeout).

Solo el **Ban** y el **Softban** permiten a Discord eliminar de forma nativa los mensajes de la cuenta hackeada **en todo el servidor** de una sola vez.

<PremiumCard only>

Para las demás sanciones (Kick, Timeout, Jail), RaidProtect elimina él mismo los mensajes.

</PremiumCard>

:::info Cuando cambia la sanción
- Un **Jail** sin rol configurado se convierte en un **Timeout**. El selector lo indica bajo la sanción.
- Si tu servidor tiene un [rol de Silencio](./sanctions.mdx#mute), un timeout más largo que tu [umbral de Silencio](./sanctions.mdx#mute-threshold) pasa por ese rol.
- Si tu servidor pierde el Premium, una sanción Premium vuelve automáticamente a **Softban** en la siguiente activación.
:::

### Plazo antes de la sanción {#grace}

<SettingsPath to={['Protección', 'HoneyPot', 'Plazo antes de la sanción']} />

Un miembro de buena fe puede escribir en el HoneyPot por error. El **plazo antes de la sanción** le deja tiempo para avisar antes de ser sancionado. Elige “**Sanción inmediata**” (por defecto) o “**Preguntar primero, sanción tras**” 30 segundos, 1 minuto, 2 minutos o 5 minutos.

Con un plazo:

- el mensaje se **retira** y el miembro es **mencionado** en el canal trampa, con el botón “**Fue un error**”;
- solo ese miembro puede hacer clic en el botón. Si lo hace a tiempo, no se aplica ninguna sanción;
- sin clic antes del final del plazo, cae la sanción.

:::info
Un bot de spam suele publicar el mismo texto en todas partes. Una cuenta que publica el **mismo mensaje** en otro lugar es sancionada **de inmediato**, sin esperar.
:::

### Miembros ignorados {#ignore}

<SettingsPath to={['Protección', 'HoneyPot', 'Miembros ignorados']} />

Elige **quién no es sancionado** en caso de mensaje en el HoneyPot:

- “**Nadie (excepto miembros no moderables)**” *(por defecto)*: todo el mundo es sancionado, incluido el staff. Solo los miembros que el bot no puede moderar (rol más alto que el de RaidProtect) se respetan automáticamente.
- “**Staff (Admin / Gestionar servidor / Gestionar canales)**”: los miembros con el permiso `Administrador`, `Gestionar servidor` o `Gestionar canales` no son sancionados.
- “**Miembros ignorados por el Antispam**”: RaidProtect reutiliza los roles y miembros ignorados del [Anti-spam](./anti-spam.mdx#ignore). Si esta lista está vacía, se ignoran los miembros con el permiso `Administrador`, `Gestionar servidor` o `Gestionar mensajes`.

En cualquier caso, RaidProtect **nunca se sanciona a sí mismo ni a los demás bots**: los bots no activan el HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot y ScamLens: ¿quién hace qué? {#scamlens-combo}

**[ScamLens](./scam-images.md)** es el antiestafas de RaidProtect. Está activo por defecto en tu servidor, sin ninguna configuración: analiza las imágenes, elimina las que son estafas conocidas (cripto, falsos sorteos, falsas promociones de casinos) y sanciona la cuenta comprometida, con una fiabilidad muy alta.

Para las estafas por imagen, ScamLens basta de sobra. El HoneyPot lo complementa si quieres la máxima seguridad y bloquear los **demás tipos de spam**. Cuando los dos están activos:

- **ScamLens va primero.** Si la imagen publicada en el HoneyPot ya es conocida, es ScamLens quien elimina el mensaje y sanciona la cuenta comprometida; la sanción del HoneyPot no se aplica además. Si ScamLens elimina el mensaje sin sancionar, el HoneyPot sanciona enseguida, sin [plazo](#grace).
- **El HoneyPot toma el relevo** en todo lo demás: nuevas imágenes aún no conocidas, spam de enlaces, menciones masivas, raids de texto, bots.
- **Cada nueva imagen atrapada por un HoneyPot enriquece ScamLens**, que podrá entonces bloquearla en todos los servidores protegidos.
- **ScamLens sigue a tu HoneyPot**: mientras no le des un ajuste propio, aplica la [sanción y la duración](./scam-images.md#config) de tu HoneyPot.

## Preguntas frecuentes {#faq}

### ¿Cómo bloquear los bots de spam en Discord?

Activa el HoneyPot en `/settings`, pestaña Protección: un bot que publica en todos los canales también escribe en el canal trampa, y es sancionado automáticamente. El [anti-spam](./anti-spam.mdx) se ocupa de los miembros que envían demasiados mensajes en los demás canales, y [ScamLens](./scam-images.md) de las imágenes de estafa.

### ¿Cómo crear un canal HoneyPot en Discord?

No tienes que crear el canal tú mismo. Ejecuta el comando `/honeypot` y haz clic en “**Activar**”: RaidProtect crea el canal trampa en lo más alto del servidor, ajusta sus permisos y publica en él el mensaje de advertencia.

### ¿El HoneyPot es gratis?

Sí. El canal trampa es gratuito, con el Softban o el Ban como sanción. La Expulsión, el Timeout y el Jail están reservados a los servidores [Premium](/premium).

### ¿El HoneyPot sirve si ya tengo ScamLens?

Para las estafas por imagen, ScamLens es más que suficiente: está activo por defecto y las detecta, elimina y sanciona por sí solo. El HoneyPot resulta útil sobre todo para bloquear los otros tipos de spam, como el spam de enlaces, los raids de texto y los bots.

### ¿Qué sanción aplica el HoneyPot?

Por defecto, un Softban. Puedes elegir otra sanción: Ban y Softban son gratuitos, mientras que Expulsión, Timeout y Jail están reservados a los servidores Premium. El Ban del HoneyPot dura 1 día por defecto, una duración que puedes modificar.

### Un miembro ha escrito en el HoneyPot por error, ¿qué hacer?

Activa el plazo antes de la sanción: el mensaje se retira, el miembro es mencionado y dispone de 30 segundos a 5 minutos para hacer clic en “**Fue un error**”. Si lo hace a tiempo, no es sancionado. En cambio, una cuenta que ha publicado el mismo mensaje en otro lugar es sancionada enseguida.

### ¿Se sanciona a los miembros del staff si escriben en el HoneyPot?

Depende de la opción “**Miembros ignorados**”. Por defecto, todo el mundo es sancionado, incluso el staff. RaidProtect nunca se sanciona a sí mismo, y los bots nunca activan la trampa.

### ¿Qué pasa con los mensajes de una cuenta atrapada por el HoneyPot?

Además de la sanción, los mensajes enviados por ese miembro en los últimos 10 minutos se eliminan en todo el servidor, para detener el spam si ya se ha extendido a otros canales.
