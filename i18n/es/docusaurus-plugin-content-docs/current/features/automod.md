---
title: "Automod de Discord: bloquea enlaces, palabras e imágenes"
heading: "AutoMod: filtrar enlaces, palabras e imágenes"
sidebar_label: Automod
description: "Bloquea enlaces, palabras prohibidas, invitaciones e imágenes de estafa en tu servidor de Discord con el AutoMod ajustado desde RaidProtect."
keywords: ["insultos", "groserías", "palabras prohibidas", "filtro de palabras", "bloquear una palabra", "bloquear enlaces", "anti links", "invitaciones de Discord", "publicidad"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un enlace de [estafa](/learn/discord-scams), un insulto o una invitación a otro servidor puede publicarse a cualquier hora, incluso cuando no hay ningún moderador. El **Automod** de RaidProtect elimina estos contenidos por sí solo, con sus propios filtros y los del **AutoMod de Discord**, reunidos en una misma pantalla. Cada filtro tiene su propia sanción para el autor del mensaje.

<InBrief>

- <BotIcon name="Filter" />**Para qué sirve:** bloquear los enlaces, los archivos, las palabras, las invitaciones y los apodos que no quieres.
- <BotIcon name="ScamLens" />**Por defecto:** el filtro [Imágenes](#images) está activo. Activas los demás según lo necesites.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Protección', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />¿Cómo funciona el Automod? {#working}

Dos herramientas tienen casi el mismo nombre:

- **El AutoMod de Discord** está integrado en Discord. Bloquea el mensaje **antes de enviarlo**: nadie lo ve. RaidProtect crea y ajusta sus reglas por ti.
- **El Automod de RaidProtect** es la pantalla que reúne todos los filtros. Para los que Discord no ofrece, RaidProtect lee el mensaje y lo elimina **justo después de enviarlo**.

Estos son los filtros, en el orden en que los muestra la pantalla:

| Filtro | Qué busca | Quién lo aplica |
| --- | --- | --- |
| [Imágenes](#images) | Las imágenes de estafa conocidas | RaidProtect |
| [Archivos](#files) | Las extensiones rechazadas, como `.exe` | RaidProtect |
| [Enlaces](#links) | Todos los enlaces, o solo los peligrosos | Discord para el bloqueo, RaidProtect para el análisis |
| [Mensajes](#rules) | Las palabras, las regex y las reglas ya preparadas | Discord, y RaidProtect con <PremiumTag /> |
| [Otros servidores](#servers) | Las invitaciones, los mensajes reenviados y las etiquetas de servidor | RaidProtect, o Discord si se rechazan todas las invitaciones |
| [Perfiles de los miembros](#profile) | Los apodos que dan problemas | Discord, y RaidProtect con <PremiumTag /> |
| [Filtros de Discord](#discord) | El spam, el spam de menciones y las palabras marcadas | Discord |

## <BotIcon name="Settings" />Configurar el Automod {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Protección**”.
3. Haz clic en “**Configurar**” junto a “**Automod**”.
4. Haz clic en “**Configurar**” junto al filtro que quieras ajustar.

<Settings start="automod" />

Mientras un filtro está desactivado, la parte inferior de su pantalla lo recuerda: “**El filtro está desactivado**: las reglas de arriba no se aplican”, con un botón “**Activar**”. Si sales de la pantalla de un filtro que has modificado sin activarlo, RaidProtect te propone activarlo antes de irte (“**Dejar desactivado**” viene preseleccionado).

## <BotIcon name="ScamLens" />Imágenes de estafa {#images}

El filtro **Imágenes** está **activo por defecto**, sin configurar nada.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens elimina las imágenes de estafa conocidas (estafas de cripto, falsos sorteos, falsas promociones de casinos) y sanciona a su autor. Descubre cómo funciona, cómo elegir la sanción y el catálogo de imágenes.

</FeatureCard>

## <BotIcon name="Rules" />Extensiones de archivo {#files}

El filtro **Extensiones de archivo** elimina los archivos cuya extensión está rechazada. Puedes bloquear algunas extensiones (lista negra) o permitir solo algunas (lista blanca), en todo el servidor o canal por canal.

- Tu equipo (permisos **Gestionar servidor** o **Gestionar mensajes**) nunca es objetivo del filtro.
- Los archivos de un mensaje reenviado también cuentan.
- Un hilo sigue las reglas de su canal.

### Configuración {#files-config}

<SettingsPath to={['Protección', 'Automod', 'Archivos']} />

1. Activa el filtro con el interruptor de arriba a la derecha.
2. En “**Todo el servidor**”, elige un modo: “**Desactivado**”, “**Lista negra**” o “**Lista blanca**”.
3. Marca **grupos**: Ejecutables, Imágenes, Vídeos, Audio, Archivos comprimidos, Documentos.
4. Si hace falta, escribe otras extensiones separadas por comas, por ejemplo `exe, msi`. El punto es opcional.

Una regla acepta 50 extensiones libres como máximo, además de los grupos.

<Settings start="files" />

:::warning
Una lista blanca sin extensiones no acepta ningún archivo: se elimina todo archivo enviado.
:::

### Reglas por canal y por categoría {#files-channels}

El selector “**Añadir, modificar o quitar un canal**” sirve para todo:

- **Añadir una regla**: elige “**Añadir un canal**” y después un canal, un hilo o una categoría. Una regla de categoría vale para todos sus canales.
- **Modificar una regla**: elige un canal ya ajustado.
- **Quitar una regla**: elige el modo “**Eliminar**”.

Las reglas se suman: una extensión que ninguna regla nombra pasa por todas las reglas. Si varias reglas nombran la misma extensión, decide **la más precisa**: canal, luego categoría, luego servidor. Por ejemplo, un `.exe` permitido en un canal pasa a pesar de la lista negra del servidor.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| **Reglas por canal** | 1 (el primer canal configurado) | 20 canales o categorías |
| **Regla de categoría** | No | Sí |

Sin Premium, las reglas sobrantes se conservan pero quedan inactivas.

### Archivos corruptos {#files-disguised}

Un archivo renombrado para hacerse pasar por una imagen o un vídeo (un `.exe` renombrado a `.png`) se reconoce: Discord no sabe leerlo como una imagen de verdad.

Una lista blanca lo rechaza siempre. La opción “**Rechazar siempre los archivos corruptos**” también lo elimina en todos los canales, incluso sin lista blanca.

### Sanción {#files-sanction}

Cada archivo rechazado se elimina con su mensaje. En “**Sanción de los mensajes eliminados**”, elige además una sanción para su autor, o “**Solo se elimina el mensaje**”. La sanción se aplica como máximo una vez por minuto y por miembro.

Cada mensaje eliminado se anota en tus [logs de moderación](./moderation.mdx#logs), con el archivo, el canal y la extensión implicados. Las sanciones aparecen en el [historial de sanciones](./sanctions.mdx) con el motivo « Archivo de una extensión rechazada ».

### Excepciones {#files-ignored}

Al final de la pantalla, haz clic en “**Editar**” junto a “**Excepciones**” para elegir los roles y los miembros cuyos archivos siempre pasan, 25 como máximo por cada selector. Para un canal, dale mejor [su propia regla](#files-channels).

## <BotIcon name="Search" />Enlaces {#links}

La pantalla **Enlaces** reúne todo lo que tiene que ver con los enlaces publicados en los mensajes. Hay dos maneras de actuar:

- **[Bloquear enlaces](#links-block)**: se rechazan todos los enlaces, salvo los que tú permitas.
- **[Analizar enlaces](#links-scan)**: los enlaces pasan, y RaidProtect solo elimina los que dan problemas.

Puedes activar las dos: el análisis comprueba entonces lo que el bloqueo deja pasar (roles y canales eximidos, dominios permitidos). Una sola lista de [dominios permitidos](#links-domains) vale para las dos.

<SettingsPath to={['Protección', 'Automod', 'Enlaces']} />

<Settings start="links" />

### Bloquear enlaces {#links-block}

Discord rechaza todo mensaje que contenga un enlace, antes de enviarlo, salvo a tus [dominios permitidos](#links-domains) y a los [sitios de GIF](#links-gifs).

Es la [regla ya preparada](#rules-catalog) “**Enlaces**” de los Mensajes: tiene los mismos ajustes (excepciones, mensaje al autor, sanción) y se envía a Discord cuando haces clic en “**Guardar**”.

#### GIF {#links-gifs}

Un GIF elegido en Discord es en realidad un enlace. Por eso la regla deja pasar **Tenor**, **Klipy**, **Giphy** e **Imgur**. Para bloquear uno de estos sitios, desmárcalo en “**Sitios de GIF e imágenes permitidos**” y guarda.

### Análisis de enlaces {#links-scan}

RaidProtect sigue cada enlace publicado hasta su destino, aunque esté acortado o escrito sin `https://`, y lo compara con listas de sitios maliciosos. También se comprueban los mensajes editados. El análisis está desactivado por defecto.

<SettingsPath to={['Protección', 'Automod', 'Enlaces', 'Análisis de enlaces']} />

1. Activa el análisis con el interruptor de arriba a la derecha.
2. En “**Enlaces eliminados**”, marca lo que RaidProtect elimina.
3. En “**Acción**”, elige qué ocurre después.

<Settings start="linkScan" />

| Tipo de enlace | Qué contiene | Al principio |
| --- | --- | --- |
| **Enlaces peligrosos** | Phishing, estafas, virus o IP loggers, que registran la dirección IP de los miembros. | Eliminados |
| **Enlaces sospechosos** | Imitan un sitio conocido o redirigen de forma anómala. Sin pruebas: el sitio puede ser honesto. | Señalados |
| **Sitios para adultos** | Pornografía y contenido erótico. | Pasan |
| **Sitios impactantes (gore)** | Violencia real, heridas. | Pasan |
| **Juegos de azar** <PremiumTag /> | Casinos y apuestas en línea. | Pasan |
| **Sitios de citas** <PremiumTag /> | Tinder, Badoo, Meetic y otros sitios de citas. | Pasan |
| **Piratería** <PremiumTag /> | Películas, series, juegos y programas compartidos ilegalmente. | Pasan |
| **Enlaces acortados y redirecciones** <PremiumTag /> | bit.ly y otros, o enlace que lleva a otro sitio. | Pasan |

- Un enlace peligroso o sospechoso que **desmarcas** sigue señalándose a tu equipo.
- Los sitios para adultos y los sitios impactantes siguen permitidos en los **canales +18**.
- Un **enlace acortado** siempre se sigue: si lleva a un sitio peligroso, se trata como un enlace peligroso, sin Premium.

### Acción {#links-action}

La acción vale para todos los enlaces marcados:

- “**Solo eliminar el mensaje**”: el mensaje desaparece, sin sanción.
- “**Eliminar y enviar una alerta**”: el mensaje desaparece, y tu equipo elige la sanción desde la [alerta](#links-alerts).
- **Una sanción**: el mensaje desaparece y su autor es sancionado automáticamente, con la duración que elijas. Un miembro recibe como máximo una sanción por minuto.

Se avisa al autor de un mensaje eliminado con un mensaje breve en el canal, borrado tras 8 segundos. Puedes desactivarlo en “**Alertas**”.

### Alertas {#links-alerts}

Cada alerta es un [reporte](./reports.md): muestra el enlace, la dirección a la que lleva y el motivo. Tu equipo se encarga de ella y después puede:

- elegir una sanción;
- eliminar el mensaje con “**Eliminar el mensaje**” (permiso **Gestionar mensajes**);
- dejar pasar el sitio en el futuro con “**Permitir este dominio**” (permiso **Gestionar servidor**).

Las alertas llegan a tu [canal de reportes](./reports.md#config-channel), o a tus logs de moderación si no tienes uno. Haz clic en “**Editar**” junto a “**Alertas**” para elegir otro canal, el rol que mencionar, o no mencionar a nadie. Se envía como máximo una mención cada 5 minutos.

### Dominios permitidos {#links-domains}

La misma lista vale para el bloqueo y para el análisis, subdominios incluidos. Escribe los dominios como `ejemplo.es`, uno por línea o separados por comas. Cada cambio se aplica enseguida.

El análisis nunca elimina un dominio permitido, pero sigue atento:

- si figura en una lista de sitios maliciosos, recibes una alerta;
- si redirige a otro sitio, se comprueba el destino.

**Límites:** 25 dominios, 100 con <PremiumTag />.

### Invitaciones {#links-invites}

Las invitaciones de Discord se ajustan en [Otros servidores](#servers), y la pantalla Enlaces recuerda lo que les pasa. Cuando “**Bloquear enlaces**” está activo:

- si Otros servidores las ordena con una lista, el bloqueo las deja pasar y deciden tus listas;
- si no, se bloquean como los demás enlaces.

La opción “**Bloquear también las invitaciones**”, en la regla Enlaces, las rechaza todas, incluso las que tus listas aceptan.

### Probar un enlace {#links-test}

En la parte inferior de la pantalla del análisis, haz clic en “**Probar un enlace**” y pega la dirección: RaidProtect la sigue y te dice qué haría con ella, sin eliminar nada.

### Excepciones {#links-ignored}

Por defecto, el análisis no comprueba ni a tu equipo (permisos **Gestionar servidor** o **Gestionar mensajes**) ni a los bots. En “**Excepciones**” puedes:

- incluirlos, salvo al propietario del servidor;
- elegir canales, roles y miembros cuyos enlaces pasan siempre.

Un bot nunca es sancionado, solo se elimina su mensaje.

### Ajustes avanzados <span className="badge-premium">Premium</span> {#links-advanced}

Con <PremiumTag />, cada tipo de enlace tiene su propia acción: señalar, eliminar, eliminar y alertar, o eliminar y sancionar. También eliges los temas permitidos en los canales +18.

## <BotIcon name="Custom" />Mensajes {#rules}

Las reglas **Mensajes** bloquean palabras, regex (patrones de texto) o las [reglas ya preparadas](#rules-catalog) de RaidProtect. Como los [Filtros de Discord](#discord), pasan por el AutoMod de Discord: el mensaje se bloquea antes de enviarse.

Discord solo acepta **6 reglas de palabras por servidor**. RaidProtect guarda ahí todas tus reglas, hasta **25 reglas**. “**Espacio en Discord**” muestra cuántas de las 6 están usadas, incluidas las de otros administradores o de otros bots. Con <PremiumTag />, RaidProtect [aplica él mismo](#rules-raidprotect) las reglas que no caben.

<SettingsPath to={['Protección', 'Automod', 'Mensajes']} />

<Settings start="contentRules" />

### Añadir una regla {#rules-add}

Elige el tipo de regla en el menú “**Añadir una regla…**”:

| Tipo | Lo que bloquea la regla |
| --- | --- |
| **Lista de palabras** | Los mensajes que contienen una de las palabras o expresiones, una por línea. |
| **Regex** | Los mensajes en los que una de las regex encuentra un fragmento, una regex por línea. Reservado a los habituales: una regex mal escrita bloquea mensajes normales. |
| **Menciones** | Las menciones de miembros y de roles escritas en un mensaje: todas salvo las elegidas, o solo las elegidas. |
| **Regla ya preparada** | Ver [Reglas ya preparadas](#rules-catalog). |

- **Comodines:** `palabra*` bloquea lo que empieza por «palabra», `*palabra*` todo lo que la contiene.
- **Palabras y regex a la vez:** una regla de palabras también puede recibir regex, y al revés. Su pantalla tiene una línea “**Palabras bloqueadas**” y una línea “**Regex**”, y bloquea el mensaje en cuanto una de las dos encuentra algo.
- **Menciones:** el ping de una respuesta siempre pasa, y `@everyone` y `@here` no cuentan.
- **Ejemplo:** se aconseja un mensaje que bloquear, para las [comprobaciones](#rules-checks).

Si superas las 25 reglas de mensajes, elimina una para añadir otra.

<details>
<summary>Límites de las reglas y sintaxis de las regex</summary>

| Elemento | Límite |
| --- | --- |
| **Palabras bloqueadas** | 1000 por regla, 60 caracteres como máximo cada una |
| **Regex** | 10 por regla, 260 caracteres como máximo cada una |
| **Miembros y roles de una regla Menciones** | 25 miembros y 25 roles |
| **Palabras permitidas** | 100 por regla, 60 caracteres como máximo cada una |
| **Excepciones** | 25 roles y 25 canales o categorías |
| **Ejemplos** | 10 mensajes que bloquear y 10 que dejar pasar |

Las regex se escriben en el dialecto de Discord (Rust): sin aserciones hacia delante o hacia atrás ni referencias hacia atrás. Pruébalas antes en [regex101](https://regex101.com/?flavor=rust). Una regex que Discord rechazaría se señala antes de guardar, con el fragmento implicado.

</details>

### Reglas ya preparadas {#rules-catalog}

RaidProtect escribe y mantiene estas reglas por ti:

| Regla | Lo que bloquea |
| --- | --- |
| **Emojis nativos** | Los emojis Unicode (😀, 🎉...), banderas incluidas. Los emojis personalizados de los servidores pasan, igual que los que añadas en “**Emojis permitidos**”. |
| **Alfabetos permitidos** | Los mensajes escritos en un alfabeto distinto de los elegidos (latino, cirílico, griego, hebreo, árabe, coreano, japonés, chino, tailandés, indio). Las cifras, la puntuación y los emojis siempre pasan. |
| **Zalgo** | El texto sobrecargado de acentos apilados, que se desborda sobre los mensajes vecinos. |
| **Caracteres invisibles** | Los espacios invisibles que sirven para eludir los filtros o enviar mensajes vacíos. |
| **Enlaces** | Los mensajes que contienen un enlace, incluidos los enlaces ocultos y los enlaces escritos sin `https://` hacia las extensiones de dominio más usadas por las estafas (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Invitaciones** | Todas las invitaciones de Discord, salvo la dirección personalizada de tu servidor. |
| **Formato de texto** | El formato elegido: títulos grandes, texto pequeño, citas, listas, bloques de código, spoilers, enlaces ocultos. |

Dos de estas reglas también se activan en otro lugar del Automod:

- **Enlaces**, desde la pantalla [Enlaces](#links-block). Sigue tus [dominios permitidos](#links-domains) y deja pasar los [GIF](#links-gifs), salvo que desmarques su sitio.
- **Invitaciones**, con el modo “**Todas rechazadas**” de [Otros servidores](#servers-working).

Cuando una regla tiene una nueva versión, su línea “**Versión**” lo indica. Sin Premium, haz clic en “**Actualizar**”. Con <PremiumTag />, pasa sola a la última versión.

### Ajustes de una regla {#rules-settings}

Haz clic en una regla en “**Modificar una regla…**” para ajustar:

| Ajuste | Efecto |
| --- | --- |
| “**Palabras permitidas & Excepciones**” | Las palabras, los roles y los canales que la regla deja pasar. |
| “**Nombre, mensaje y motivo**” | El nombre de la regla, el mensaje que se muestra al autor del mensaje bloqueado en lugar del de Discord, y el motivo que acompaña a las sanciones. |
| “**Sanción**” | La sanción de RaidProtect que se aplica cuando la regla bloquea un mensaje. Una regla nueva empieza con un timeout de 10 minutos. “**Ninguna, solo se bloquea el mensaje**” no sanciona. |
| “**Ejemplos**” | Mensajes que la regla debe bloquear, y otros, parecidos, que debe dejar pasar. Cuando se bloquea un mensaje que debía pasar, la pantalla cita la palabra o la regex implicada. |

- **Palabras permitidas:** nunca activan la regla, aunque contengan una palabra bloqueada. Se aceptan los comodines `*`. Las reglas Zalgo, Caracteres invisibles y Formato de texto no las tienen.
- **Excepciones:** elige roles y canales o categorías, 25 como máximo de cada. Una categoría cubre todos sus canales. No se puede eximir a un solo miembro. Discord acepta 20 roles por regla: por encima, la regla debe ser [aplicada por RaidProtect](#rules-raidprotect).
- **Mensaje propio de una regla:** le cuesta una de las 6 reglas de Discord, compartida solo con las reglas que tienen el mismo mensaje.
- **Varias reglas sobre el mismo mensaje:** se aplica la sanción más dura.

### Saber dónde se aplica una regla {#rules-placement}

Bajo la descripción de la regla, una línea lo indica:

- “**Discord, regla «Mensajes»**”: la aplica Discord.
- “**RaidProtect**”: la aplica RaidProtect, con <PremiumTag />.
- “**No aplicada**”, con el motivo: las 6 reglas de Discord están llenas, hay demasiadas excepciones, o un patrón que Discord no sabe leer.

Cuando las 6 reglas de Discord están llenas, los huecos van a las reglas más antiguas. Sin Premium, la lista lo señala: desactiva una regla que pueda esperar, y su hueco pasa a la siguiente al guardar.

### Reglas aplicadas por RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Una regla que no cabe en Discord la aplica RaidProtect, con las mismas palabras, las mismas excepciones y la misma sanción. Es lo que ocurre cuando:

- las 6 reglas de palabras de Discord están llenas;
- la regla exime a más de 20 roles;
- Discord no sabe leer su patrón;
- una [regla de perfil](#profile-raidprotect) tiene sus propias excepciones, o la regla de perfil del servidor pertenece a un administrador o a otro bot.

Discord bloquea un mensaje antes de su envío. RaidProtect, en cambio, lo elimina justo después, y comprueba también los mensajes editados. Los miembros que tienen el permiso **Administrador** o **Gestionar servidor** nunca se ven afectados, como en Discord.

“**Presupuesto de ejecución**”, en la parte superior de la lista, muestra la parte ya usada por estas reglas. Una regla que lo hiciera superar el límite se rechaza: aligérala, o desactiva otra. Si una regla se vuelve demasiado pesada de comprobar, RaidProtect la corta y su pantalla lo indica: modifica su patrón para reactivarla.

Si el servidor pierde Premium, estas reglas se conservan pero dejan de aplicarse.

</PremiumCard>

### Comprobaciones antes de guardar {#rules-checks}

Antes de guardar, RaidProtect prueba cada regla:

- **Con tus ejemplos**, en cada modificación: debe bloquear los mensajes que hay que bloquear y dejar pasar los demás.
- **Con mensajes y apodos normales**, en varios idiomas. Si bloqueara una parte notable, RaidProtect te avisa con ejemplos, y se niega a guardarla a partir de un límite.
- **Frente a las otras reglas**: se rechaza una regla que bloquearía todos los mensajes, o que ya existe duplicada.

Una regla que corregir impide guardar: la pantalla dice cuál y por qué.

### Guardar {#rules-save}

Tus cambios quedan pendientes hasta que haces clic en “**Guardar**”: entonces se envían a Discord de una vez. “**Descartar los cambios**” vuelve a la última versión guardada. La pantalla del Automod recuerda los cambios sin guardar, con quién los ha hecho.

:::warning
RaidProtect necesita el permiso **Gestionar servidor** para crear sus reglas de AutoMod, y **Aislar temporalmente a miembros** para aplicar los timeouts.
:::

### Reglas de otros administradores {#rules-adopt}

RaidProtect no modifica las reglas de palabras creadas por un administrador u otro bot. Se listan en “**Reglas de otros administradores**”.

Elige una en “**Adoptar una regla…**” para gestionarla desde RaidProtect: pasa a ser una sola regla, con sus palabras, sus regex, sus excepciones y su mensaje, y la original se elimina una vez creadas las reglas de RaidProtect.

Si una regla adoptada no encuentra hueco en Discord, la pantalla avisa de que la original se eliminará sin ser sustituida: hazle sitio, o quítala para conservar la original.

## <BotIcon name="Invite" />Otros servidores {#servers}

El filtro **Otros servidores** controla lo que remite a otros servidores de Discord: las **invitaciones**, los **mensajes reenviados**, los **enlaces de canal** y los **enlaces de evento**, así como las **etiquetas de servidor** que muestran tus miembros. Bloquea la publicidad salvaje y los servidores competidores o maliciosos, sin afectar a tus socios.

### ¿Cómo funciona? {#servers-working}

Tres comportamientos se ajustan por separado:

| Comportamiento | Qué ocurre si se rechaza |
|---|---|
| **Invitación** | Se elimina el mensaje que contiene la invitación. |
| **Mensaje reenviado o enlace de canal** | Se elimina el mensaje reenviado desde ese servidor, o que contiene un enlace a uno de sus canales o de sus eventos. |
| **Etiqueta de servidor mostrada** | El miembro se pone en **cuarentena** con el [rol Jail](./sanctions.mdx#jail). Se levanta en cuanto quita la etiqueta. |

Cada uno sigue uno de estos modos:

| Modo | Efecto |
|---|---|
| “**Desactivado**” | No se filtra nada. |
| “**Lista negra**” | Los servidores de la lista se rechazan, los demás pasan. |
| “**Lista blanca**” | Solo pasan los servidores de la lista, todos los demás se rechazan. |
| “**Todas rechazadas**”, solo para las invitaciones | Discord rechaza toda invitación antes de enviarla, sin tener en cuenta tus listas. Es la [regla ya preparada](#rules-catalog) “**Invitaciones**”. |

**Lo que se lee.** Los enlaces de invitación `ptb.` y `canary.` también cuentan. Las invitaciones ocultas en un embed, un componente o un mensaje reenviado se leen, igual que los mensajes editados después.

**Lo que siempre pasa.** Tu propio servidor, con cualquiera de sus invitaciones, y las invitaciones y etiquetas de los servidores de RaidProtect. Tu equipo (permisos **Gestionar servidor** o **Gestionar mensajes**) nunca es objetivo del filtro.

### Configuración {#servers-config}

<SettingsPath to={['Protección', 'Automod', 'Otros servidores']} />

Activa el filtro con el interruptor de arriba a la derecha y elige un modo para cada comportamiento.

<Settings start="serverRefs" />

:::tip
Para permitir solo las invitaciones de tus socios, ajusta “**Invitación**” en “**Lista blanca**” y añade a tus socios a la lista blanca. Una lista blanca vacía rechaza todas las invitaciones a otros servidores.
:::

### Listas de servidores {#servers-lists}

<SettingsPath to={['Protección', 'Automod', 'Otros servidores', 'Listas']} />

Esta pantalla reúne, de arriba abajo, la lista negra y sus dos [interruptores](#servers-switches), la lista blanca y sus dos interruptores, y después las [invitaciones de amistad y de grupo](#servers-private). Cada lista tiene su selector, “**Lista negra**” y “**Lista blanca**”, con el número de servidores que contiene.

1. En el selector de la lista, elige “**Añadir servidores**”.
2. Pega una o varias invitaciones todavía válidas (por ej. `discord.gg/ejemplo`), separadas por comas, espacios o saltos de línea.

RaidProtect lee el nombre y el identificador de cada servidor. No se acepta un identificador solo. Una invitación inválida o caducada se señala sin bloquear las demás. Un servidor que ya está en la otra lista cambia de lista.

Para quitar servidores, selecciónalos en el selector de su lista.

**Límites:** 25 servidores por lista, 50 por lista con <PremiumTag />. Un segundo selector muestra el resto de la lista más allá de 25 servidores. Sin Premium, aparece atenuado y anuncia los 25 huecos adicionales. Un servidor que vuelve a gratis conserva sus entradas.

#### Interruptores de las listas {#servers-switches}

Cuatro interruptores completan las listas sin ocupar sitio en ellas. Cada uno se lee como una entrada de su lista: “**Incluir**” la añade, “**Retirar**” la quita.

| Interruptor | Lista | Efecto sobre las invitaciones |
|---|---|---|
| “**Servidores +18**” | Negra | Rechaza las de un servidor que Discord marca como +18. |
| “**Servidores de menos de 1000 miembros**” | Negra | Rechaza las de los servidores pequeños. |
| “**Servidores verificados**” | Blanca | Acepta las de un servidor verificado por Discord (marcas, editores, creadores) y los servidores oficiales de Discord, como Discord Town Hall y Discord Developers. |
| “**Servidores de más de 10.000 miembros**” | Blanca | Acepta las de los servidores grandes. |

Los interruptores de la lista negra solo sirven si “**Invitación**” está en lista negra, y los de la lista blanca solo si está en lista blanca. Un interruptor sin efecto lo señala bajo su nombre.

Los mensajes reenviados, los enlaces de canal y las etiquetas solo llevan el identificador del servidor: los umbrales de miembros y el +18 no les afectan. Los servidores verificados, en cambio, valen también para los demás comportamientos ajustados en lista blanca.

Con <PremiumTag />, los dos umbrales de miembros se personalizan: el botón “**Configurar**” sustituye a “**Incluir**” y abre una ventana donde marcas el interruptor y escribes el número de miembros (hasta 1 000 000). Si lo dejas vacío, el umbral recupera su valor por defecto, 1000 para los servidores pequeños y 10.000 para los grandes.

#### Invitaciones de amistad y de grupo <span className="badge-premium">Premium</span> {#servers-private}

Una invitación de amistad o de grupo privado no lleva a ningún servidor. En la parte inferior de la pantalla de las listas, el selector “**Invitaciones de amistad y de grupo**” ajusta aparte lo que les pasa, en cuanto el modo “**Invitación**” no está en “**Desactivado**”:

- “**Seguir la lista**” *(por defecto)*: pasan con lista negra y se eliminan con lista blanca.
- “**Siempre permitidas**”: aceptadas, sea cual sea la lista.
- “**Siempre eliminadas**”: eliminadas, sea cual sea la lista.

Sin Premium, siguen siempre la lista.

### Sanción {#servers-sanction}

Cada mensaje rechazado se elimina. En “**Sanción de los mensajes eliminados**”, elige además una sanción para su autor, o “**Solo se elimina el mensaje**”. Para un timeout, un jail o un ban, elige también su duración.

La sanción se aplica como máximo una vez por minuto y por miembro: un miembro que pega varias invitaciones seguidas solo es sancionado una vez.

Si el [AutoMod de Discord](./anti-spam.mdx#automod) ya ha bloqueado el mensaje, no hay nada que eliminar: solo aplicamos nuestra sanción si es más dura que la de Discord.

### Excepciones {#servers-ignored}

La pantalla “**Excepciones**” reúne lo que el filtro deja pasar siempre, 25 como máximo en cada selector. Los mensajes afectados no se eliminan ni se sancionan:

- “**Canales y categorías ignorados**”: todos los mensajes de esos canales, de sus hilos y de los canales de esas categorías. Por ejemplo, tu canal de alianzas. También se pueden elegir los canales de anuncios y los foros.
- “**Roles ignorados**”: todos los mensajes de un miembro que tenga uno de esos roles.
- “**Miembros ignorados**”: todos los mensajes de esos miembros. Práctico para un miembro de tu equipo que publica las invitaciones de tus socios sin tener el permiso Gestionar mensajes.

El control de la **etiqueta de servidor** mostrada sigue activo en los canales ignorados: se dirige al miembro, no al canal donde escribe.

### Logs {#servers-logs}

Cada sanción y cada cuarentena se anotan en tus [logs de moderación](./moderation.mdx#logs), con el servidor y el canal implicados. Un mensaje eliminado sin sanción (“**Solo se elimina el mensaje**”) también se anota.

Las sanciones aparecen en el [historial de sanciones](./sanctions.mdx), con uno de estos motivos:

- « Invitación a un servidor rechazado »;
- « Invitación de amistad o de grupo rechazada » <PremiumTag />;
- « Mensaje reenviado o enlace de canal de un servidor rechazado »;
- « Etiqueta de un servidor rechazado ».

## <BotIcon name="User" />Perfiles de los miembros {#profile}

Las reglas **Perfiles de los miembros** detectan los nombres que dan problemas: símbolos para subir al principio de la lista de miembros, letras estilizadas, otros alfabetos, o palabras y regex a tu elección.

El miembro es **puesto en cuarentena por Discord**: mientras su nombre coincida, ya no puede escribir, reaccionar ni unirse a un canal de voz. La cuarentena se levanta en cuanto cambia de nombre.

Discord solo acepta **una regla de perfil por servidor**, de 10 regex y 1000 palabras como máximo. RaidProtect guarda ahí todas tus reglas de perfil, hasta **10 reglas**: “**Regla de perfil de Discord**” muestra el espacio usado. Con <PremiumTag />, RaidProtect [aplica él mismo](#profile-raidprotect) las que no caben.

<SettingsPath to={['Protección', 'Automod', 'Perfiles de los miembros']} />

<Settings start="profileRules" />

### Añadir una regla {#profile-add}

Elige el tipo de regla en el menú “**Añadir una regla…**”:

| Tipo | Lo que detecta la regla |
| --- | --- |
| **Lista de palabras** | Los nombres que contienen una de las palabras. Mismos límites y mismos comodines que para los [mensajes](#rules-add). |
| **Regex** | Los nombres en los que una de las regex encuentra un fragmento. 10 como máximo, en el dialecto de Discord. |
| **Hoisting** | Los nombres que empiezan por un símbolo (`!`, `.`, `(`…) para subir al principio de la lista de miembros. |
| **Caracteres especiales en el nombre** | Los nombres en letras estilizadas (𝓐, Ⓐ, Ａ, ᴀ), que escapan a la búsqueda y a los filtros. |
| **Alfabetos permitidos en el nombre** | Los nombres escritos en un alfabeto distinto de los elegidos (latino, cirílico, griego, hebreo, árabe, coreano, japonés, chino, tailandés, indio). Los números, la puntuación y los emojis siempre pasan. |

Las tres últimas son reglas ya preparadas, mantenidas por RaidProtect como las de los [mensajes](#rules-catalog).

### Roles eximidos y rol de cambio de apodo {#profile-common}

Dos ajustes valen para todas tus reglas de perfil. Se eligen en la parte superior de la pantalla “**Perfiles de los miembros**”:

| Ajuste | Efecto |
| --- | --- |
| “**Roles eximidos**” | Sus miembros nunca son puestos en cuarentena por su nombre. 20 roles como máximo. |
| “**Rol de cambio de apodo**” | Se da a los miembros puestos en cuarentena y se retira en cuanto se corrige su nombre. Con el permiso **Cambiar apodo**, pueden corregir su nombre ellos mismos. “**Crear uno para mí**” crea un rol que solo tiene ese permiso. |

:::warning
Para dar el rol de cambio de apodo, RaidProtect necesita el permiso **Gestionar roles**, y su rol debe estar por encima del rol de cambio de apodo. Un rol que tiene permisos de moderación, o gestionado por una integración, nunca se da. La pantalla avisa si hay un problema.
:::

### Ajustes de una regla {#profile-settings}

Haz clic en una regla en “**Modificar una regla…**” para ajustar su nombre, su motivo, sus palabras permitidas y, en una regla de palabras o de regex, sus ejemplos.

Una regla de palabras o de regex también puede aplicar una “**Sanción adicional**” a la cuarentena, con el motivo como razón. “**Ninguna, solo la cuarentena**” no sanciona. Las reglas ya preparadas ponen en cuarentena, sin sanción.

Las reglas de perfil pasan por las mismas [comprobaciones](#rules-checks) y el mismo [guardado](#rules-save) que las reglas sobre los mensajes.

### Cambio de apodo automático <span className="badge-premium">Premium</span> {#profile-rename}

Con <PremiumTag />, RaidProtect puede corregir él mismo el apodo de un miembro puesto en cuarentena, lo que levanta la cuarentena. El interruptor “**Cambio de apodo automático**” está en la pantalla de cada una de las tres reglas ya preparadas:

| Regla | Lo que hace RaidProtect |
| --- | --- |
| **Hoisting** | Quita los símbolos al principio del apodo. |
| **Caracteres especiales en el nombre** | Sustituye las letras estilizadas por letras normales. |
| **Alfabetos permitidos en el nombre** | Quita las letras de los otros alfabetos, o recupera otro nombre del miembro (su nombre visible o su nombre de usuario). |

A un miembro solo se le cambia el apodo una vez que la regla lo ha puesto en cuarentena. Si no se encuentra ningún nombre correcto, recibe en su lugar el [rol de cambio de apodo](#profile-common).

:::warning
RaidProtect necesita el permiso **Gestionar apodos** para cambiar el apodo de un miembro. Sin él, el cambio de apodo automático queda en pausa y la pantalla lo indica.
:::

### Reglas de perfil aplicadas por RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Con <PremiumTag />, una regla de perfil puede tener sus propios roles eximidos, además de los de todas las reglas: haz clic en “**Editar**” junto a “**Palabras permitidas & Excepciones**”, en la pantalla de la regla. Discord no puede hacerlo, así que RaidProtect aplica esa regla él mismo, como las que no caben en la regla de perfil de Discord.

El nombre de los miembros se comprueba cuando llegan y en cada cambio. Un nombre rechazado pone al miembro en cuarentena con el [rol Jail](./sanctions.mdx#jail), y se levanta en cuanto su nombre deja de dar problemas. Sin rol Jail configurado, estas reglas no ponen a nadie en cuarentena: la pantalla lo señala.

### Regla de perfil de un administrador {#profile-adopt}

Si un administrador u otro bot ya ha creado la regla de perfil del servidor, ocupa el único espacio: tus reglas no caben mientras exista. Con <PremiumTag />, [RaidProtect las aplica](#profile-raidprotect) de todos modos.

Para retomarla, elígela en “**Adoptar la regla…**”:

- sus palabras y regex pasan a ser tus reglas;
- sus roles eximidos pasan a ser los de todas tus reglas de perfil;
- la original se elimina al guardar, justo antes de crear la de RaidProtect.

## <BotIcon name="Discord" />Filtros de Discord {#discord}

Los **Filtros de Discord** son los tres filtros del AutoMod de Discord, ajustados desde RaidProtect. Discord los aplica por sí mismo: el mensaje se bloquea antes de enviarse y nadie lo ve.

- **Spam de menciones**: bloquea un mensaje que menciona a demasiados miembros y roles a la vez.
- **Spam**: bloquea los mensajes que Discord reconoce como spam. Discord decide por sí solo qué es spam.
- **Palabras marcadas**: bloquea las palabras de las listas que Discord mantiene al día.

<SettingsPath to={['Protección', 'Automod', 'Filtros de Discord']} />

Elige un filtro y actívalo con su interruptor. Un filtro nunca ajustado empieza desactivado. RaidProtect necesita el permiso **Gestionar servidor** para crear y modificar las reglas de AutoMod de Discord.

### Spam de menciones {#discord-mentions}

- “**Menciones por mensaje**”: elige 5, 10, 15, 20, 30 o 50 menciones por mensaje como máximo (20 por defecto), o haz clic en “**Personalizado**” para cualquier número de 1 a 50. Cada miembro y cada rol cuentan una vez.
- “**Detección de raids de menciones**”: Discord detecta también las menciones enviadas en ráfaga a lo largo de varios mensajes. Está activada por defecto.

### Palabras marcadas {#discord-words}

- “**Listas de Discord**”: marca las listas que bloquear, “**Groserías**”, “**Contenido sexual**” e “**Insultos e improperios**”. Las dos últimas están marcadas por defecto.
- “**Palabras permitidas**”: palabras que nunca se bloquean, aunque estén en una lista. Una palabra por línea o separadas por comas, 60 caracteres como máximo por palabra y 1000 palabras como máximo. Se aceptan los comodines `*` de Discord.
- “**Palabras más bloqueadas**” <PremiumTag />: las 20 palabras de las listas de Discord que más mensajes han bloqueado en los últimos 30 días. Elígelas en “**Permitir**” para añadirlas a tus palabras permitidas. RaidProtect solo guarda la palabra, nunca el mensaje.

#### Palabras permitidas por RaidProtect {#discord-allowed-words}

Las listas de Discord bloquean por error algunas palabras en el idioma del servidor. La opción “**Palabras permitidas por RaidProtect**” las deja pasar: en francés, una lista permite «retard» y todas sus formas. Márcala en la ventana de las palabras permitidas.

RaidProtect mantiene estas listas al día: siguen la última versión con <PremiumTag />, o cuando haces clic en “**Actualizar las reglas**” sin Premium.

### Ajustes comunes {#discord-common}

Cada filtro tiene sus propios ajustes:

| Ajuste | Efecto |
|---|---|
| “**Excepciones**” | Los roles (20 como máximo) y los canales o categorías (25 como máximo) que el filtro deja pasar. Una categoría cubre todos sus canales. Discord no permite eximir a un miembro concreto. |
| “**Mensaje al autor**” | El mensaje que Discord muestra al autor del mensaje bloqueado. Déjalo vacío para no mostrar ninguno. |
| “**Canal de la alerta**” | El canal donde Discord publica una alerta con el mensaje bloqueado. Sin canal, no hay alerta. |
| “**Sanción**” | La sanción de RaidProtect que se aplica cuando Discord bloquea un mensaje: advertencia, timeout (10 minutos por defecto), jail, expulsión, softban o baneo. “**Ninguna, solo se bloquea el mensaje**” no sanciona. |

Los cambios se envían a Discord cuando guardas.

### Reglas ya creadas en Discord {#discord-existing}

Discord solo acepta un filtro de cada tipo por servidor. Si ya has ajustado uno en los ajustes del servidor, RaidProtect lo retoma con sus ajustes y su nombre: lo modifica, nunca lo sustituye.

## Preguntas frecuentes {#faq}

### ¿Cómo bloquear los enlaces en mi servidor de Discord?

En `/settings` > Protección > Automod > Enlaces, activa “**Bloquear enlaces**”, añade tus [dominios permitidos](#links-domains) y guarda. Para dejar pasar los enlaces y eliminar solo los peligrosos, activa mejor el [análisis de enlaces](#links-scan).

### ¿Cómo prohibir palabras en Discord?

En `/settings` > Protección > Automod > Mensajes, añade una regla “**Lista de palabras**”, escribe una palabra por línea y guarda. Discord bloquea entonces el mensaje antes de enviarlo. Para los insultos y el contenido sexual, también puedes activar las listas ya hechas de Discord en las [Palabras marcadas](#discord-words).

### ¿Cómo bloquear las invitaciones a otros servidores de Discord?

Activa el filtro [Otros servidores](#servers) y ajusta “**Invitación**” en “**Todas rechazadas**”: Discord rechaza entonces toda invitación antes de enviarla. Para dejar pasar algunos servidores, elige “**Lista blanca**” y añádelos a la lista.

### ¿Cuál es la diferencia entre el AutoMod de Discord y el Automod de RaidProtect?

El AutoMod de Discord está integrado en Discord y bloquea un mensaje antes de enviarlo. El Automod de RaidProtect ajusta esos filtros por ti y añade los suyos: imágenes de estafa, extensiones de archivo, análisis de enlaces y clasificación de invitaciones. RaidProtect elimina entonces el mensaje justo después de enviarlo.

### ¿Por qué el AutoMod no bloquea un mensaje?

Discord nunca actúa contra los miembros que tienen el permiso Administrador o Gestionar servidor: prueba con una cuenta sin esos permisos. Comprueba después que has hecho clic en “**Guardar**”, que el rol o el canal no está en las excepciones, y que la regla no está marcada como “[**No aplicada**](#rules-placement)”.

### ¿El Automod de RaidProtect es gratis?

Sí, todos los filtros se usan gratis. [Premium](/premium) añade sobre todo límites más altos (dominios, servidores, reglas por canal), otros tipos de enlaces que eliminar, el cambio de apodo automático y las reglas que no caben en Discord.

### ¿Mis socios pueden seguir compartiendo su invitación?

Sí. Añádelos a la lista blanca del filtro Otros servidores, o déjalos fuera de la lista negra. También puedes [ignorar el canal](#servers-ignored) donde publicas tus alianzas.

### ¿Qué pasa cuando un miembro quita la etiqueta rechazada?

Su cuarentena se levanta automáticamente.

### ¿Se filtra a los moderadores?

No. Los miembros que tienen el permiso Gestionar servidor o Gestionar mensajes nunca son objetivo del filtro Otros servidores.
