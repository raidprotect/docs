---
title: "Captcha para Discord: verifica a los nuevos miembros"
heading: "Captcha: verificar a los nuevos miembros"
sidebar_label: Captcha (Verificación)
description: "Añade un captcha a la entrada de tu servidor de Discord: cada nuevo miembro demuestra que es humano y los raids y selfbots se quedan fuera."
keywords: ["verificación", "verificar miembros", "humano o bot", "bots al entrar", "selfbots", "anti bots"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

Los [raids](/learn/discord-raid) y los [selfbots](/learn/self-bot) meten cuentas automáticas en tu servidor de Discord. El **captcha** de RaidProtect las detiene en la entrada: cada nuevo miembro debe resolver un pequeño puzle antes de acceder a tus canales. Es opcional y tú eliges cuándo imponerlo: en cada llegada, solo durante un raid, o también para las cuentas sospechosas.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Para qué sirve:** dejar entrar a los humanos y bloquear las cuentas automáticas antes de su primer mensaje.
- <BotIcon name="Time" />**Por defecto:** una vez activado, se aplica a cada llegada, con 3 intentos y 30 segundos para resolver el puzle.
- <BotIcon name="Settings" />**Dónde configurarlo:** <SettingsPath to={['Llegadas', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />¿Cómo funciona el captcha? {#working}

Un raid se basa casi siempre en cuentas desechables, creadas en serie y que se unen todas en pocos segundos. Un humano resuelve un pequeño puzle sin esfuerzo; un script no lo consigue o queda al descubierto. El captcha detiene así esas cuentas **antes** de que puedan escribir un solo mensaje.

Se basa en un rol **@No verificado** y un canal **#verificación**. Cuando un usuario se une a tu servidor:

1. **Espera en la entrada.** Le damos el rol **@No verificado**, que limita su acceso al canal **#verificación**. Se le menciona allí y la mención se borra después: así encuentra el canal.
2. **Pasa la prueba.** Hace clic en el botón “**Verificar**” del mensaje “**Sistema de verificación**” y resuelve un puzle en la [Activity RaidProtect](#activity), sin salir de Discord. Si has elegido el [teclado en Discord](#keypad), escribe en su lugar un código que aparece en una imagen.
3. **Si lo supera, entra.** Se retira el rol **@No verificado** y el miembro accede al servidor. En ese momento recibe sus [roles automáticos](./onboarding.md#autorole) y su [mensaje de bienvenida](./onboarding.md#welcome-message).
4. **Si agota sus intentos, se le sanciona.** Según [tu ajuste](#difficulty), se le expulsa, se le envía al jail o se le bloquea unos minutos antes de poder reintentarlo. Un [segundo fallo en menos de 24 h](#lock) bloquea el captcha durante 24 h.

**Un miembro que no intenta el captcha no es expulsado por defecto.** Se queda en el servidor, sin acceso, hasta que se verifique. Puedes ajustar un [plazo antes de la expulsión](#timeout).

**El mensaje “Sistema de verificación”** es el mismo para todos los recién llegados y nadie puede escribir en **#verificación**. Su botón “**Translate**” lo traduce al idioma del miembro. Si se borra el mensaje, RaidProtect lo vuelve a publicar solo en la siguiente llegada, al abrir la pantalla Captcha o con `/display`.

**En los logs**, cada llegada se anota con la fecha de creación de la cuenta, así como los éxitos, los fallos y los plazos vencidos. El log de un éxito indica la prueba superada (“**Puzle de la Activity**”, “**Teclado en Discord**” o “**Código introducido**”) y el tiempo empleado.

:::warning
RaidProtect configura por sí mismo los permisos del rol **@No verificado**. Puedes renombrar el rol y el canal, pero no los elimines. RaidProtect necesita los permisos `KICK_MEMBERS` y `MANAGE_ROLES`, y debe estar situado por encima del rol **@No verificado**.
:::

### El puzle en la Activity {#activity}

El botón “**Verificar**” abre la **Activity RaidProtect**: el miembro resuelve un pequeño puzle directamente en Discord, tanto en ordenador como en móvil, con los colores de tu servidor y con los enlaces de canal de tu [Proceso de bienvenida](../guides/onboarding.md). En un servidor [Premium](/premium) que tiene un icono, este se muestra en lugar del logo de RaidProtect. Una vez verificado, descubre ahí su [tarjeta de bienvenida](./onboarding.md#welcome-message).

La Activity elige al azar una de sus dos pruebas, entre las marcadas en la [Dificultad](#difficulty):

- **Deslizar la pieza:** el miembro desliza el logo (o el icono de tu servidor) hasta su sitio.
- **Unir los puntos:** el miembro traza una línea que une los puntos en orden (del 1 al 4, por ejemplo), sin levantar el dedo.

Durante un raid, o para un miembro que acaba de fallar, la Activity puede servir una prueba más exigente. Cada prueba verifica también el gesto del miembro: un trazo demasiado perfecto, repetido o producido por un script se detecta, aunque la pieza llegue al lugar correcto.

<details>
<summary>Todos los casos: puzle fallido, robot, revisión por el equipo, conformidad rechazada</summary>

- **Puzle fallido:** cada fallo consume un intento, y la sanción prevista cae cuando se agotan los intentos. La Activity anuncia primero el resultado al miembro y luego se aplica la sanción.
- **Éxito:** el miembro queda verificado al salir de la pantalla de éxito. Si hace clic en “**Verificar**” entretanto, su validación se aplica de inmediato en lugar de volver a lanzar la Activity.
- **Robot:** un captcha resuelto por un autómata se sanciona de inmediato, como al agotarse los intentos: expulsión, jail o bloqueo según tu ajuste.
- **Revisión por tu equipo:** en caso de duda, el miembro queda bloqueado en la entrada, sin plazo en marcha, y tu equipo recibe un informe automático del captcha. Llega al canal de [reportes](./reports.md), en su defecto a los [logs del captcha](#logs), y en su defecto a los logs del servidor. Una vez atendido el informe, ofrece “**Dejar entrar**”, “**Vincular a otro miembro**” (con la [Identity Update](#activity-alts)) y “**Rechazar**”, que aplica tu acción de fallo del captcha (expulsión, jail o bloqueo): el menú de sanciones no aparece ahí.
- **Jail tras agotar los intentos:** este jail no tiene duración y también abre un informe de revisión. “**Dejar entrar**” levanta el jail y valida al miembro; si no, sanciónalo.
- **Conformidad rechazada:** si se muestra el paso de [consentimiento](#consent) y el miembro rechaza que se verifique su dispositivo, sufre la acción de fallo como tras agotar los intentos (expulsión, jail o bloqueo).

</details>

### Si la Activity no se abre {#fallback}

En algunos dispositivos, la Activity no se inicia. Al cabo de unos segundos, el miembro recibe entonces un botón “**Verificar en el navegador**”: la misma verificación se abre en su navegador, donde inicia sesión con Discord. El enlace pasa por el proxy de Discord, así que RaidProtect tampoco ve allí su dirección IP. Si la página tampoco se abre, un nuevo clic en “**Verificar**” reenvía el mismo enlace.

### El teclado en Discord {#keypad}

Algunos miembros dudan en abrir una Activity, que toman por una estafa. Puedes ofrecerles en su lugar un código que se escribe en un teclado, dentro de un mensaje de Discord: en el selector “**[Estado](#display-mode)**”, elige “**Teclado en Discord (no recomendado)**”.

- El botón “**Verificar**” envía al miembro, en un mensaje efímero, una imagen con un código de 5 caracteres (cifras y letras de la A a la F) y un teclado de 16 teclas, mezcladas en cada captcha. “**Borrar**” reinicia la entrada.
- El código se evalúa una vez completo. Un código incorrecto cuesta un intento, con los mismos [intentos y la misma acción de fallo](#difficulty) que el puzle.
- En caso de éxito, el miembro ve en cuánto tiempo accede al servidor (unos quince segundos) y puede hacer clic en “**Recibir notificaciones de sanciones**” para añadir RaidProtect a su cuenta: se le avisará de una sanción incluso después de haber salido del servidor.
- El mensaje “**Sistema de verificación**” sigue siendo el mismo, y la [prueba del equipo](#test-mode) sirve el teclado: solo se muestra el resultado, no se aplica nada.

:::warning ¿Por qué no recomendado?
El teclado no detecta las cuentas duplicadas, y un robot lo resuelve más fácilmente que la Activity. La pantalla Captcha lo recuerda bajo el estado. Quédate con la Activity, salvo que tus miembros la rechacen de verdad.
:::

Pasar de la Activity al teclado, o al revés, mantiene el mensaje del captcha en su sitio. El [consentimiento de la Activity](#consent) no se aplica al teclado: su selector desaparece de la pantalla.

### Privacidad: sin dirección IP {#privacy}

RaidProtect no obtiene la dirección IP de los miembros que pasan el captcha, y la propia Activity se lo indica al miembro.

Para detectar a los autómatas y las cuentas duplicadas, la Activity verifica el dispositivo del miembro. Lo que recogemos sirve para reconocer un dispositivo ya visto, no para saber quién lo usa. El paso que informa al miembro y le pide su conformidad se ajusta con el [consentimiento](#consent).

<details>
<summary>Lo que RaidProtect registra, y lo que no registra</summary>

- **En Discord, sin sitio externo:** la Activity se abre en Discord, y sus intercambios pasan por el proxy de Discord, que no nos transmite la dirección IP del miembro. Nunca la vemos, así que no podemos ni guardarla ni compararla. Lo mismo vale para la [verificación en el navegador](#fallback). El propio bot tampoco la recibe: Discord no se la da a ningún bot.
- **Tu equipo solo ve el resultado:** éxito, fallo, revisión o vínculo de cuentas duplicadas, nunca las características del dispositivo.

</details>

Un miembro puede pedir que se borren sus datos de verificación escribiendo a [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Volverá entonces a pasar el captcha y sus sanciones se mantienen.

Para entender las distintas formas de verificar a los miembros, lee nuestro artículo sobre [el captcha y la verificación en Discord](/learn/captcha-discord).

### Cuentas duplicadas detectadas por el captcha <span className="badge-experiment">Experimental</span> {#activity-alts}

Con la [Identity Update](./alt-accounts.md), la Activity también detecta a los recién llegados probablemente manejados por la misma persona que un miembro de tu servidor:

<details>
<summary>Vínculo seguro, vínculo probable, vínculo no aplicado: lo que ocurre en cada caso</summary>

- **Vínculo seguro:** las cuentas se vinculan automáticamente en [`/alt`](./alt-accounts.md#alt). Los logs del captcha lo señalan, con “**Desvincular**” y “**Mantener vinculada**” en el menú “...” de la cuenta. Si el grupo está sancionado, o si [Una sola cuenta por persona](./alt-accounts.md#single-account) retiene sus cuentas secundarias, el recién llegado recibe la sanción del grupo o pasa a cuarentena.
- **Vínculo probable:** si [Una sola cuenta por persona](./alt-accounts.md#single-account) está activo, el miembro pasa a revisión. “**Vincular a otro miembro**” las vincula en `/alt` y lo deja entrar; si no se ha detectado ninguna cuenta, una ventana te pide elegir al miembro (“**Cuenta ya presente en el servidor**”). Si no, el miembro entra, y tu equipo recibe una [alerta de cuenta duplicada](./alt-accounts.md#alerts): cada cuenta probable tiene allí su línea, con “**Vincular**” y “**Mantener sin vincular**” en su menú “...”. Una elección decide la línea y nombra a quien lo hizo; la alerta se da por tratada cuando todas sus líneas lo están.
- **Vínculo seguro no aplicado:** no se vincula nada automáticamente si una cuenta del grupo forma parte del equipo del servidor, si el recién llegado está vinculado a varios grupos `/alt`, o si las dos cuentas ya tienen cada una su grupo (dos grupos nunca se fusionan automáticamente). El vínculo se te propone entonces de la misma manera.

</details>

Solo se te muestran las cuentas de tu servidor: no se dice nada de los demás servidores. La confianza a partir de la cual se alerta al equipo, y la a partir de la cual el captcha vincula por sí solo, se ajustan en las [alertas de cuenta duplicada](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

La **Identity Update** es un experimento reservado a los servidores <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />¿Cómo configurar el captcha? {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Captcha**”.
4. Elige el canal en el que se realizarán los captchas, o usa el botón “**Crear uno para mí**”.
5. Haz clic en “**Activar**”. El rol **@No verificado** se crea y sus permisos se establecen en todos los canales.

El captcha empieza activado **Permanentemente**, con 3 intentos, 30 segundos para resolver el puzle y sin plazo antes de la expulsión. Después cambias cada ajuste en esa misma pantalla. Las secciones siguientes la recorren de arriba abajo.

<Settings start="captcha" />

### Estado {#display-mode}

<SettingsPath to={['Llegadas', 'Captcha', 'Estado']} />

El selector “**Estado**” enciende o apaga el captcha:

| Opción | Efecto |
|---|---|
| “**Activado**” | El mensaje “**Sistema de verificación**” se publica en el canal, y los recién llegados pasan el captcha según su [activación](#trigger). |
| “**Teclado en Discord (no recomendado)**” | Como “**Activado**”, pero la prueba es un código que se escribe en un [teclado en Discord](#keypad), sin Activity. |
| “**Desactivado**” | Ya no hay ninguna verificación: los recién llegados acceden directamente al servidor. Tu configuración se conserva. |
| “**Eliminar**” | Borra la configuración y el rol de verificación. RaidProtect te pide una confirmación. |

:::tip
Para que el captcha pase desapercibido fuera de los raids, ajusta mejor su [activación](#trigger) en **Automática** que desactivarlo.
:::

### Activación {#trigger}

<SettingsPath to={['Llegadas', 'Captcha', 'Activación']} />

El selector “**Activación**” elige cuándo pasan el captcha los recién llegados:

| Activación | Cuándo se aplica el captcha |
|---|---|
| **Permanente**, por defecto | En cada llegada, sin condición. |
| **Automática** | Solo durante un raid o un nivel DISCON alto. Los demás recién llegados entran directamente. |
| **Inteligente** | Como Automática, más las cuentas que parecen sospechosas. |

Con **Automática**, el captcha se impone durante un raid solo si el [Auto RaidMode](./raid-mode.md#action) está ajustado en “**Enviar al captcha**” o “**Captcha congelado durante el raid**”, y durante una alerta [DISCON](./discon.md) a partir del nivel 3.

La activación **Inteligente** evalúa el perfil de cada recién llegado. Un miembro aprobado a mano por tu equipo nunca se considera sospechoso.

### Canal y rol {#channel}

- **Canal de verificación:** el botón “**Editar**” cambia el canal donde se publica el mensaje “**Sistema de verificación**”. Aparece un icono de alerta cuando el canal da problemas, ver las [alertas de la pantalla](#alerts). La misma pantalla elige también el canal de los [logs del captcha](#logs).
- **Rol de los miembros en verificación:** el rol **@No verificado**, creado al activar. No se cambia desde la pantalla, pero puedes renombrarlo en los ajustes del servidor.

### Dificultad {#difficulty}

<SettingsPath to={['Llegadas', 'Captcha', 'Dificultad']} />

Haz clic en “**Modificar**” junto a la línea “**Dificultad**”, que resume estos ajustes, para cambiarlos en una ventana.

<SettingsModal name="captchaDifficulty" />

| Ajuste | Valores | Por defecto |
|---|---|---|
| “**Intentos**” | de 1 a 10 intentos | 3 intentos |
| “**Intentos agotados**” | “**Intentos agotados: Expulsar**”, “**Intentos agotados: Jail**” o “**Intentos agotados: Bloquear 10 min**” | Expulsar |
| “**Tiempo de resolución**” | Desactivado, 15, 30 o 45 segundos, 1, 2, 3 o 5 minutos: el tiempo concedido para resolver el puzle, contado desde la primera prueba | 30 segundos |
| “**Pruebas ofrecidas**” | “**Puzle**” (arrastrar la pieza hasta su sitio) y “**Unir los puntos**”, al menos una: cada nueva prueba se elige al azar entre las marcadas. Solo con la Activity | Las dos |

Cuando se agotan los intentos:

- “**Intentos agotados: Expulsar**” saca al miembro del servidor.
- “**Intentos agotados: Jail**” envía al miembro al [jail](./sanctions.mdx#jail). Para ello hace falta un rol de Jail, configurado en la pestaña “**Moderación**” > “**Sanciones**”.
- “**Intentos agotados: Bloquear 10 min**” mantiene al miembro en el servidor: espera 10 minutos y vuelve a empezar con intentos nuevos.

En los tres casos, un segundo ciclo de intentos agotado en menos de 24 h activa el [bloqueo de 24 h](#lock).

:::tip Ejemplo de ajuste
Para un servidor comunitario abierto a todos, mantén la activación **Permanente**, 3 intentos y 30 segundos, con “**Intentos agotados: Bloquear 10 min**”: un miembro real que se equivoca vuelve a intentarlo enseguida, mientras que un script pierde el tiempo. Para un servidor más cerrado, al que se entra sobre todo por invitación, prefiere la activación **Automática**: el captcha solo se impone durante un raid o una alerta DISCON alta, según el [Auto RaidMode](./raid-mode.md#action).
:::

### Recordatorio a no verificados <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Un miembro que no ha resuelto el captcha suele olvidarlo. RaidProtect se lo recuerda: los días elegidos, menciona el rol **@No verificado** en el canal del captcha y borra su mensaje uno o dos segundos después. Cada miembro que no lo ha resuelto recibe una notificación que le lleva de vuelta al captcha, sin que el canal guarde rastro.

En <SettingsPath to={['Llegadas', 'Captcha', 'Recordatorio a no verificados']} />, haz clic en “**Recordatorio**” para ajustarlo en una ventana:

| Ajuste | Valores |
|---|---|
| “**Frecuencia**” | “**Todos los días**”, o un día de cada 2 a 7 |
| “**Franja, en la zona horaria del servidor**” | un tramo de 3 horas, de “**Entre las 0 h y las 3 h**” a “**Entre las 21 h y las 0 h**” |
| “**Excepto estos días**” | los días de la semana en que no se envía el recordatorio, por ejemplo el fin de semana |

La hora de envío cambia cada día dentro de la franja, según la [zona horaria del servidor](./transparency.md#recap-schedule). No se envía nada si ningún miembro tiene el rol **@No verificado**. Si RaidProtect no puede escribir en el canal del captcha, la línea “**Recordatorio a no verificados**” muestra una alerta y nombra los permisos que faltan.

</PremiumCard>

### Bloqueo de 24 h al segundo fallo {#lock}

Cada ciclo de intentos agotado se anota en el miembro, aunque salga después del servidor; un miembro que se va tras un intento fallido también cuenta. Un **segundo fallo en menos de 24 h** bloquea el captcha durante 24 h: el miembro ya no puede reintentarlo, ni siquiera saliendo y volviendo a entrar en el servidor.

- Con la acción “**Bloquear**”, el bloqueo se prolonga hasta el final del bloqueo de 24 h, y el log de fallo lo indica.
- Un éxito en el captcha borra el bloqueo.
- No hay nada que ajustar: el bloqueo se aplica a cada servidor que usa el captcha, y solo afecta a ese servidor.

### Plazo antes de la expulsión {#timeout}

<SettingsPath to={['Llegadas', 'Captcha', 'Tiempo antes de la expulsión']} />

Este plazo se cuenta desde la llegada del miembro: si no se verifica a tiempo, sufre tu acción de fallo (expulsión, jail o bloqueo). El vencimiento se conserva aunque el bot se reinicie.

Elige “**Desactivado**” (por defecto), 5, 15 o 30 minutos, 1 hora, o un “**Valor personalizado**” de 30 segundos a 1 hora, hasta 24 horas con <PremiumTag />. Un plazo de 15 a 30 minutos da tiempo a un miembro real para volver a Discord y pasar el captcha, y hace salir a las cuentas que nunca volverán.

:::warning
Con el plazo desactivado, las cuentas no verificadas permanecen en el servidor y pueden escribir por MD a tus miembros. Ajusta un plazo, o cierra los MD con el [Bloqueo de MD](./dm-lock.mdx). Pasados 15 minutos, la pantalla también te pide activar el Bloqueo de MD: durante todo ese plazo, las cuentas no verificadas permanecen en el servidor.
:::

### Consentimiento de la Activity {#consent}

<SettingsPath to={['Llegadas', 'Captcha', "Consentimiento de la Activity"]} />

Antes del puzle, la Activity puede mostrar un paso que informa al miembro sobre los datos registrados y le pide su conformidad. El selector “**Consentimiento de la Activity**” elige a quién se muestra:

| Opción | A quién se muestra el paso |
|---|---|
| “**Miembros del EEE**”, por defecto | A los miembros del Espacio Económico Europeo, y a aquellos cuyo país se desconoce, tratados como miembros del EEE. |
| “**Todos**” | A todos los miembros, sea cual sea su país. |

Un miembro que se niega sufre tu acción de fallo, como tras agotar los intentos.

### Logs {#logs}

Si tu servidor es popular, los logs del captcha pueden saturar tu canal de logs principal. Para enviarlos a otro canal, abre <SettingsPath to={['Llegadas', 'Captcha', 'Canal de verificación']} />, haz clic en “**Modificar**” y elige uno en “**Logs del captcha**”, bajo el canal de verificación. Sin canal elegido, van al canal de logs del servidor. Este ajuste también está en la pestaña “**Utilidades**” > “**Logs de RaidProtect**”, en la línea “**Captcha**”.

El canal del captcha no puede recibir logs, porque los miembros no verificados tienen acceso a él: RaidProtect rechaza elegirlo como canal de logs, y rechaza un canal que recibe logs como canal del captcha.

### Alertas de la pantalla Captcha {#alerts}

RaidProtect detecta por sí mismo los problemas de permisos, un canal de verificación invisible en el [Proceso de bienvenida](../guides/onboarding.md) de Discord y las fugas del rol **@No verificado**. La pantalla Captcha los muestra en avisos y propone corregirlos:

<details>
<summary>Las cuatro alertas posibles y cómo resolverlas</summary>

- **Canal invisible a la llegada:** el canal de verificación no está en ningún canal por defecto del Proceso de bienvenida de Discord. Haz clic en “**Mover a** _categoría_” o “**Crear una nueva categoría**” para que lo corrijamos, o sigue la [guía del Proceso de bienvenida](../guides/onboarding.md).
- **Fugas del rol @No verificado:** roles dados por el Proceso de bienvenida de Discord al mismo tiempo que **@No verificado** eluden la verificación, el rol **@No verificado** tiene permisos, `@everyone` tiene el permiso `ADMINISTRATOR`, o hay canales que siguen siendo visibles para los miembros en verificación (o en jail). El botón “**Corregir**” cierra los canales afectados. Si es intencionado, “**Marcar como OK**” mantiene la alerta apagada, igual que las excepciones de la [auditoría](./audit.md#ignore).
- **Nivel de verificación Alto:** este nivel de Discord hace esperar 10 minutos antes de poder escribir. El captcha ya filtra la entrada: el nivel aconsejado con el captcha es **Medio**.
- **Permisos que faltan:** RaidProtect necesita `KICK_MEMBERS` y `MANAGE_ROLES`.

</details>

Una vez resuelto el problema, haz clic en “**Actualizar**”.

### Probar el captcha {#test-mode}

No hay nada que activar: un miembro de tu equipo ya verificado (el propietario, o un miembro con el permiso **Administrador** o **Gestionar servidor**) siempre puede hacer clic en “**Verificar**” para repetir el captcha. Los intentos y el tiempo de resolución se aplican como a un recién llegado. No se aplica nada: el log del captcha (“**Prueba del equipo**”) dice lo que se habría hecho.

El botón “**Probar el captcha**”, en la parte superior de la pantalla Captcha, también abre la Activity de la misma manera (mismo permiso requerido), incluso antes de haber elegido un canal de verificación.

## <BotIcon name="Role" />Dar un rol tras el captcha {#autorole}

<Anchor id="additional-features" />Cuando el captcha está activo, los [roles automáticos](./onboarding.md#autorole) se dan tras superarlo. Se ajustan en <SettingsPath to={['Llegadas', 'Roles automáticos']} /> y ya no en el captcha. Puedes elegir varios y tu antiguo ajuste se ha trasladado allí automáticamente.

Pon ahí el rol que abre tus canales. Si tus canales están reservados a ese rol, una cuenta que no se ha verificado no los ve.

## <BotIcon name="User" />Devolver a un miembro al captcha {#reverify}

¿Una cuenta te parece sospechosa tras su llegada, o entró antes de que activaras el captcha? Devuélvela al captcha:

<Command name="/reverify (member) [reason]" />

También puedes hacer clic derecho en el miembro: **Aplicaciones** → **Enviar al captcha**.

El miembro pierde sus roles, recibe **@No verificado** y rehace la verificación como un recién llegado. Si la supera, recupera sus roles. Si falla, se aplica tu regla de fallo (expulsión, jail o bloqueo), así como el [plazo antes de la expulsión](#timeout). El reenvío queda registrado en su historial como una sanción “**Reenvío al captcha**”.

RaidProtect necesita los permisos **Gestionar roles** y **Expulsar miembros**. Se rechaza el reenvío para:

- el propietario del servidor;
- un miembro cuyo rol más alto está al nivel del tuyo o por encima;
- un miembro que ya está en verificación;
- un miembro en jail: levanta primero su jail, porque si no, superar el captcha le devolvería el acceso que el jail le quita.

## <BotIcon name="Key" />Dejar entrar a un miembro sin captcha {#bypass}

¿Un socio, un invitado o un moderador recién fichado debe entrar sin esperar? Dispénsalo del captcha:

<Command name="/bypass captcha [user]" />

Sustituye `[user]` por su [ID](../guides/id.mdx). Tiene 10 minutos para unirse al servidor sin resolver el captcha: avísale. Si ya está presente, el captcha se resuelve automáticamente. Sin usuario, el comando muestra la lista de usuarios dispensados en este momento.

## <BotIcon name="AntiraidWhite" />Usar el captcha con el anti-raid {#raid}

El captcha trabaja con las demás protecciones de las llegadas:
- **[Auto RaidMode](./raid-mode.md#action):** con la acción “**Enviar al captcha**”, los recién llegados de una oleada pasan el captcha en lugar de ser expulsados. Con “**Captcha congelado durante el raid**”, esperan tras el captcha y lo pasan después de la oleada.
- **[Edad mínima de la cuenta](./onboarding.md#minage):** la acción “**Retener en la entrada**” bloquea una cuenta demasiado reciente en un captcha que solo podrá resolver una vez alcanzada la edad.
- **[DISCON](./discon.md#captcha):** desde el nivel 4, el captcha se activa si está configurado, aunque lo hubieras desactivado. A partir del nivel 3, se impone a todos los recién llegados, sea cual sea su activación.

## Preguntas frecuentes {#faq}

### ¿Cómo poner un captcha en mi servidor de Discord?

Añade RaidProtect a tu servidor, haz `/settings`, abre la pestaña “**Llegadas**” y haz clic en “**Configurar**” junto a “**Captcha**”. Elige un canal de verificación, o deja que RaidProtect cree uno, y haz clic en “**Activar**”. El rol **@No verificado** y sus permisos se crean por ti.

### ¿El captcha de RaidProtect es gratuito?

Sí. [Premium](/premium) añade opciones: el [recordatorio a no verificados](#reminder), un [plazo antes de la expulsión](#timeout) de hasta 24 horas y el icono de tu servidor en la Activity.

### ¿Por qué los nuevos miembros no ven el canal de verificación?

Comprueba que el canal forma parte de los canales por defecto del Proceso de bienvenida de Discord. Si no es así, la pantalla Captcha muestra una [alerta](#alerts) y te propone moverlo a una categoría o crear una. También puedes seguir la [guía del Proceso de bienvenida](../guides/onboarding.md).

### ¿El captcha recoge la dirección IP de los miembros?

No. La Activity se abre dentro de Discord y pasa por su proxy, que no nos transmite la dirección IP. Lo mismo ocurre con la verificación en el navegador. Ver [Privacidad](#privacy).

### ¿Cómo hacer pasar el captcha a un miembro que ya está en el servidor?

Usa `/reverify (miembro)`, o haz clic derecho en el miembro y elige **Aplicaciones** → **Enviar al captcha**. Pierde sus roles durante la verificación y los recupera si la supera.

### ¿Cuánto tiempo se tiene para resolver el captcha?

El miembro tiene 3 intentos por defecto (de 1 a 10) y 30 segundos por defecto para resolver el puzle (se puede desactivar, hasta 5 minutos), contados desde la primera prueba. No se aplica ningún plazo de expulsión por defecto, pero puedes ajustar uno de hasta 1 hora (24 horas con el [Premium](/premium)).

### ¿Qué pasa si un miembro falla el captcha?

Cuando agota sus intentos, se le expulsa del servidor o, si lo has elegido, se le envía al jail o se le bloquea 10 minutos antes de poder reintentarlo. Si falla una segunda vez en menos de 24 h, el captcha se bloquea 24 h y ya no puede reintentarlo, ni siquiera saliendo y volviendo a entrar. Un éxito borra el bloqueo. Ver el [bloqueo de 24 h](#lock).

### ¿Los miembros no verificados son expulsados automáticamente?

No en un captcha nuevo: el plazo antes de la expulsión está desactivado por defecto. Los miembros no verificados permanecen en el servidor sin acceso a los canales. Ajusta un plazo antes de la expulsión, o cierra los MD del servidor, para evitar que escriban en privado a tus miembros. Con Premium, el [recordatorio a los no verificados](#reminder) les recuerda que deben verificarse.

### ¿Y si un miembro no puede abrir la Activity?

Recibe un enlace para hacer la misma verificación en su navegador, iniciando sesión con Discord. Ver [Si la Activity no se abre](#fallback).

### Mis miembros se niegan a abrir la Activity, ¿qué hago?

Pasa el estado del captcha a “**Teclado en Discord (no recomendado)**”: la prueba se convierte en un código que se escribe en un teclado, sin salir de Discord. El teclado es menos seguro que la Activity y no detecta las cuentas duplicadas. Ver [El teclado en Discord](#keypad).

### ¿Se puede activar el captcha solo durante un raid?

Sí. Ajusta su activación en **Automática** y la acción del Auto RaidMode en “**Enviar al captcha**” o “**Captcha congelado durante el raid**”. El resto del tiempo, los recién llegados entran directamente.

### ¿Hay que activar la comunidad de Discord para usar el captcha?

No, el captcha funciona sin la comunidad. Si está activada, comprueba que el canal de verificación forme parte de los canales por defecto del [Proceso de bienvenida](../guides/onboarding.md).

### ¿Se puede eximir a un miembro del captcha?

Sí, con el comando `/bypass captcha [user]`. El miembro dispone de 10 minutos para unirse sin resolver el captcha, y si ya está presente, el captcha se resuelve automáticamente.

### ¿Se pueden renombrar el rol @No verificado y el canal #verificación?

Sí, puedes renombrarlos libremente. No los elimines, porque RaidProtect los necesita para que el captcha funcione y configura sus permisos automáticamente.
