---
title: "Instalar RaidProtect en tu servidor de Discord"
sidebar_label: Instalación
description: "Instala RaidProtect en tu servidor de Discord en pocos minutos: el asistente /setup activa las protecciones aconsejadas y /settings ajusta el resto."
keywords: ["instalar", "invitar al bot", "añadir el bot", "configurar", "empezar", "primeros pasos"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalar RaidProtect en un servidor de Discord","description":"Instalar y configurar el bot de protección RaidProtect con los comandos /setup y /settings.","step":[{"@type":"HowToStep","position":1,"name":"Ejecutar /setup","text":"Escribe /setup en un canal donde el bot esté activo para abrir el asistente de instalación."},{"@type":"HowToStep","position":2,"name":"Elegir las protecciones","text":"Recorre las secciones General, Llegadas, Protección y Moderación. Las protecciones aconsejadas para tu servidor ya están marcadas: ajústalas."},{"@type":"HowToStep","position":3,"name":"Validar el resumen","text":"El bot muestra un resumen de lo que va a crear, modificar y ajustar. Haz clic en «Instalar» para aplicarlo."},{"@type":"HowToStep","position":4,"name":"Ajustar con /settings","text":"Usa /settings en cualquier momento: el panel de control reúne los ajustes en cinco pestañas, General, Llegadas, Protección, Moderación y Utilidades."}]}).replace(/</g, '\\u003c')}</script>
</Head>

¿Acabas de añadir RaidProtect a tu servidor de Discord? Bastan dos comandos para configurarlo: [`/setup`](#install) instala de una vez las protecciones aconsejadas, y [`/settings`](#settings) te permite ajustarlo todo después, cuando quieras. ¿El bot aún no está en tu servidor? [Invítalo](https://raidprotect.bot/invite) primero.

## <BotIcon name="Info" />Por dónde empezar {#etapes}

Para un servidor que parte de cero, sigue este orden:

1. **Comprueba el sitio del bot.** RaidProtect necesita el permiso **Administrador** y un rol al nivel del de los administradores: no puede sancionar a los miembros [situados por encima de él](#hierarchy).
2. **Ejecuta [`/setup`](#install)** y elige las protecciones que instalar. RaidProtect crea el canal de logs, los canales y los roles necesarios, tras mostrarte un resumen.
3. **Ajusta las llegadas** en la pestaña “**Llegadas**” de [`/settings`](#settings): el [captcha](./features/captcha.md), el [Auto RaidMode](./features/raid-mode.md) y la [bienvenida de los nuevos miembros](./features/onboarding.md).
4. **Ajusta las sanciones** en la pestaña “**Moderación**”: los [roles de jail y de mute](./features/sanctions.mdx). El [canal de logs](./features/moderation.mdx#logs) de RaidProtect se comprueba en la pestaña “**Utilidades**”.
5. **Ajusta el [anti-spam](./features/anti-spam.mdx)** en la pestaña “**Protección**”: un preajuste basta para empezar.

:::info Comunidad de Discord
Solo unos pocos ajustes requieren el [modo Comunidad](./guides/community.md) de Discord, como el bloqueo de invitaciones del Auto RaidMode y el [Bloqueo de MD](./features/dm-lock.mdx). El captcha funciona sin él.
:::

## <BotIcon name="Succeed" />Instalar las protecciones con /setup {#install}

<Command name="/setup" />

El asistente te guía sección por sección. No se crea ni se modifica nada antes del resumen final, salvo el idioma, que se aplica en cuanto lo eliges.

### Seguir el asistente {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Ejecuta el comando `/setup`. Si a RaidProtect le faltan permisos, o si hay roles por encima del suyo, el asistente te lo señala. Cuando aparece un botón “**Volver a comprobar**”, corrige y haz clic en él.
2. Recorre las secciones **General**, **Llegadas**, **Protección** y **Moderación** con “**Siguiente**”. En cada una, marca las protecciones que quieras. Para verlo todo en una sola pantalla, haz clic en “**Vista condensada**”.
3. Haz clic en “**Continuar**” para mostrar el resumen de lo que se creará, modificará o ajustará.
4. Haz clic en “**Instalar**” para aplicarlo.

El asistente ya marca las protecciones aconsejadas para tu servidor, según su tamaño, si es público, de comunidad o si tiene etiqueta, y te dice por qué. Esto es lo que propone cada sección, y con qué ajuste inicial:

| Sección | Protección | Ajuste inicial |
|---|---|---|
| **General** | [Idioma](./language.md) del servidor | El de tu servidor de Discord |
| | [Comandos por mensaje](./guides/prefix.md) | Prefijo `?` |
| **Llegadas** | [Auto RaidMode](./features/raid-mode.md) | 10 miembros en 10 segundos |
| | [Captcha](./features/captcha.md) | Canal `#verificación` y rol `@No verificado` |
| | [Antigüedad mínima de la cuenta](./features/onboarding.md#minage) | 6 horas |
| | [Mensaje de bienvenida](./features/onboarding.md#welcome-message) | En el canal que elijas |
| **Protección** | [Anti-spam](./features/anti-spam.mdx) | Activado |
| | [Otros servidores](./features/automod.md#servers) | Elimina las invitaciones a otros servidores |
| | [HoneyPot](./features/honeypot.md) | Un canal trampa |
| | [Slowmode preventivo](./features/slowmode.md) <PremiumTag /> | En el canal que elijas |
| | [Bloqueo de MD](./features/dm-lock.mdx) | Activado |
| **Moderación** | [Reportes](./features/reports.md) | Activados |
| | [Rol de Etiqueta](./features/tag-role.md) | Rol `@Tag` |

El [DISCON](./features/discon.md) también se explica en el asistente: siempre está activo, no hay nada que instalar. En cambio, los [roles automáticos](./features/onboarding.md#autorole) no están ahí: ajústalos en la pestaña “**Llegadas**” de `/settings`.

### Lo que RaidProtect cambia en tu servidor {#changes}

Además de las protecciones elegidas, la instalación:

- **crea el canal `#raidprotect-logs`** si no existe, visible para los administradores y para la persona que añadió el bot;
- **quita a `@everyone` los permisos peligrosos**: Administrador, Banear, Expulsar, Gestionar servidor, canales, roles, mensajes, webhooks e hilos, Mencionar `@everyone`, Excluir temporalmente.

Al final, una vista previa de la [auditoría de seguridad](./features/audit.md) te muestra lo que aún se puede mejorar. Unos atajos te permiten probar el captcha, personalizar el mensaje de bienvenida o abrir todos los ajustes.

### Volver a ejecutar /setup más tarde {#rerun}

Puedes volver a ejecutar `/setup` en un servidor ya configurado, o para retomar un paso que ha fallado. Las protecciones activas ya están marcadas y no se rehacen: se conservan el panel del captcha existente y el Bloqueo de MD ya activo.

:::warning Desactivar una protección
Desmarcar una protección en `/setup` no la desactiva. Para cortarla, usa [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Modificar la configuración con /settings {#settings}

<Command name="/settings" />

Este comando abre el panel de control de RaidProtect, en un mensaje temporal que solo ves tú.

### El panel de control {#menu}

Explóralo a continuación, los botones se pueden pulsar:

<Settings start="home:arrivals" />

Cada línea muestra el valor actual del ajuste y un botón: “**Configurar**” abre una pantalla dedicada, “**Editar**” abre una ventana de entrada. Cualquier cambio se aplica de inmediato.

| Pestaña | Lo que ajustas en ella |
|---|---|
| **General** | [Idioma](./language.md), [comandos por mensaje](./guides/prefix.md), [permisos](./guides/prefix.md#permissions), [zona horaria](#timezone) del servidor y [jerarquía de roles](#hierarchy) |
| **Llegadas** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [antigüedad mínima de la cuenta](./features/onboarding.md#minage), [roles automáticos](./features/onboarding.md#autorole) y [mensaje de bienvenida](./features/onboarding.md#welcome-message) |
| **Protección** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtro de imágenes](./features/scam-images.md), [enlaces](./features/automod.md#links), [otros servidores](./features/automod.md#servers) y [extensiones de archivo](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventivo](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx) y [Bloqueo de MD](./features/dm-lock.mdx) |
| **Moderación** | [Sanciones](./features/sanctions.mdx), [políticas de moderación](./features/sanctions.mdx#escalation), [cuentas duplicadas](./features/alt-accounts.md) (Identity Update, experimento reservado a los servidores Premium), [logs del servidor](./features/logs.md), [reportes](./features/reports.md) y [transparencia](./features/transparency.md) |
| **Utilidades** | [Copias de seguridad](./features/backup.md), [rol de etiqueta](./features/tag-role.md), [bloqueo de canal](./features/channel-lock.md), [rol en servicio](./features/moderation.mdx#onduty), [logs de RaidProtect](./features/moderation.mdx#logs) y caché de mensajes |

Las pantallas reservadas a [Premium](/premium) se pueden consultar. Tras una actualización, una insignia **Nuevo** señala durante dos semanas los ajustes recién llegados, así como su pestaña mientras no la hayas abierto.

<details>
<summary>Un botón está atenuado o una acción se rechaza</summary>

`/settings` se abre aunque RaidProtect no tenga los permisos **Gestionar canales** o **Gestionar roles**. Cada acción que los necesita (“**Crear uno para mí**”, activar el captcha o elegir su canal, el canal del HoneyPot, del jail, de los reportes) se rechaza entonces nombrando los permisos que faltan.

En la pantalla del captcha, el selector de canal y los botones “**Crear**” y “**Activar**” aparecen atenuados mientras RaidProtect no tenga **Expulsar miembros** y **Gestionar roles**.

</details>

### Jerarquía de roles {#hierarchy}

Discord solo deja a un bot gestionar los roles situados por debajo de su rol más alto. Si un rol está por encima de RaidProtect, el bot no puede darlo, ni quitarlo, ni sancionar a un miembro que lo tenga. La pantalla “**Jerarquía**” te muestra los roles afectados:

<SettingsPath to={['General', 'Jerarquía']} />

Haz clic en “**Comprobar**”.

<Settings start="hierarchy" />

La pantalla indica el puesto del rol más alto de RaidProtect y, después:

- **Ajustes que no pueden funcionar**: los roles por encima de RaidProtect que sin embargo debe dar o quitar, como el rol de jail o un rol automático, con el ajuste que lo usa.
- **Roles por encima de RaidProtect**: cada uno con su número de miembros. RaidProtect no puede sancionar a esos miembros.
- **Roles gestionados por una integración**: los de un bot, de los boosts o de una suscripción. Nadie los da a mano; por encima de RaidProtect, solo le impiden sancionar a los miembros que los tienen.

**Para corregirlo**, abre Ajustes del servidor > Roles y arrastra el rol de RaidProtect por encima de los roles que debe gestionar. Haz clic después en “**Volver a comprobar**”. “**Cómo subir a RaidProtect**” recuerda estos pasos.

:::info
Solo puedes mover un rol por debajo de tu propio rol más alto, salvo si eres el propietario del servidor.
:::

### Zona horaria {#timezone}

<SettingsPath to={['General', 'Zona horaria']} />

Sirve para todo lo que RaidProtect publica a hora fija, como los [resúmenes de transparencia](./features/transparency.md#recaps). Haz clic en “**Editar**”, y elige tu desfase UTC, o escribe un identificador de zona como `Europe/Paris` para que el horario de verano se gestione automáticamente. Sin ajuste, el servidor está en UTC.

### Restablecer un ajuste {#reset}

Abre el ajuste en `/settings` y haz clic en “**Restablecer**”. Se restablece al instante, sin confirmación. Solo las acciones destructivas, como eliminar el captcha, te piden confirmar.

### Personalizar el bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

El botón “**Personalizar**”, al final del panel de control, cambia la apariencia de RaidProtect en tu servidor: apodo, avatar, banner, fuente, efecto y colores del apodo.

Las imágenes aceptadas son PNG, JPEG, GIF o WebP, de hasta 10 MB. Si Premium termina, el avatar, el banner y el estilo del apodo vuelven a los de RaidProtect; el apodo se conserva.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />¿Qué configuración para tu servidor? {#quelle-config}

El asistente `/setup` ya cubre lo esencial. Para ir más lejos, o para preparar tu instalación con una IA, parte de lo que te preocupa:

| Tu problema | Lo que hay que ajustar |
|---|---|
| [Raids](/learn/discord-raid): oleadas de cuentas que llegan de golpe | El [Auto RaidMode](./features/raid-mode.md) bloquea o filtra las llegadas durante el ataque. El [DISCON](./features/discon.md) te permite reforzar todo el servidor con un clic. |
| [Spam](/learn/spam-discord), publicidad, enlaces de estafa | El [anti-spam](./features/anti-spam.mdx) sanciona automáticamente. El [HoneyPot](./features/honeypot.md) atrapa las cuentas de spam. |
| [Bots](/learn/self-bot) que se unen en masa | El [captcha](./features/captcha.md) hace que cada recién llegado demuestre que es humano. La [antigüedad mínima de la cuenta](./features/onboarding.md#minage) aparta las cuentas creadas el día anterior. |
| Estafas en imagen (falsos sorteos, phishing) | El [filtro de imágenes](./features/scam-images.md) las detecta y las elimina. |
| Riesgo de [nuke](/learn/discord-nuke) o cuentas del staff hackeadas | Aplica el [mínimo privilegio](/learn/least-privilege) y usa el [Authentification Manager](./features/authentication-manager.mdx). |
| Una comunidad que puede ayudarte a moderar | Activa los [reportes](./features/reports.md). |

Luego ajusta las [sanciones](./features/sanctions.mdx) (expulsión, timeout, baneo, jail) a tu servidor.

¿Un problema de configuración? Consulta los [fallos de funcionamiento](./guides/malfunctions.md) o únete a nuestro [servidor de soporte](https://raidprotect.bot/discord).

## Preguntas frecuentes {#faq}

### ¿Cómo añadir RaidProtect a un servidor de Discord?

[Invita a RaidProtect](https://raidprotect.bot/invite) desde nuestro sitio oficial, concédele el permiso Administrador y ejecuta `/setup`. Circulan copias del bot con el mismo nombre: no uses ningún otro enlace.

### ¿Quién puede usar /setup y /settings?

Los dos comandos están reservados a los administradores del servidor.

### ¿Por qué RaidProtect necesita el permiso Administrador?

Le permite moderar automáticamente todos tus canales. Coloca también su rol al nivel del de los administradores: Discord no le deja sancionar a un miembro cuyo rol está por encima del suyo.

### ¿Cómo desactivar una función de RaidProtect?

Abre `/settings`, ve a la pestaña de la función y desactívala. Volver a ejecutar `/setup` y desmarcar la protección no basta.
