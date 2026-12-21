---
title: Automod
description: "El Automod de RaidProtect ajusta el AutoMod de Discord (spam de menciones, spam, palabras marcadas, tus propias palabras, regex, reglas ya preparadas, nombres de los miembros) y elimina automáticamente las imágenes de estafa, los archivos de extensiones rechazadas y las referencias a otros servidores de Discord: invitaciones, mensajes reenviados, enlaces de canal o de evento y etiquetas de servidor."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

El **Automod** de RaidProtect reúne los filtros que eliminan automáticamente un contenido no deseado en cuanto se publica. Cada filtro tiene su propia sanción para el autor del mensaje.

Los filtros se muestran en el orden Imágenes, Mensajes, Perfiles de los miembros, Otros servidores, Archivos y luego Filtros de Discord.

Para abrirlo:

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Protección**”.
3. Haz clic en “**Configurar**” junto a “**Automod**”.

<Settings start="automod" />

:::tip
Mientras un filtro está desactivado, el pie de su pantalla lo recuerda: “**El filtro está desactivado**: las reglas de arriba no se aplican”, con un botón “**Activar**”.
:::

## 🖼️ Imágenes de estafa {#images}

El filtro **Imágenes** elimina las imágenes de estafa conocidas (estafas cripto, falsos giveaways, falsas promociones de casinos) y sanciona a su autor. Está **activo por defecto**, sin configurar nada.

Todo el detalle, la sanción y el catálogo de imágenes están en la página [Imágenes de estafa](./scam-images.md).

## ✉️ Mensajes {#rules}

Las reglas **Mensajes** bloquean palabras, regex o las [reglas ya preparadas](#rules-catalog) de RaidProtect en los mensajes. Como los [Filtros de Discord](#discord), pasan por el AutoMod de Discord: el mensaje se bloquea antes de enviarse.

Discord solo acepta 6 reglas de palabras por servidor. RaidProtect coloca en ellas todas tus reglas, hasta **25 reglas**: “**Espacio en Discord**” muestra cuántas de las 6 están en uso, incluidas las de otros administradores o de otros bots.

Para abrirlas, haz clic en “**Configurar**” junto a “**Mensajes**” en el Automod.

<Settings start="contentRules" />

### Añadir una regla {#rules-add}

Elige el tipo de regla en el menú “**Añadir una regla…**”:

| Tipo | Lo que bloquea la regla |
| --- | --- |
| **Lista de palabras** | Los mensajes que contienen una de las palabras. Una palabra o expresión por línea, 60 caracteres como máximo cada una y 1000 palabras como máximo. Se aceptan los comodines de Discord: `palabra*` bloquea lo que empieza por “palabra”, `*palabra*` todo lo que lo contiene. |
| **Regex** | Los mensajes en los que una de las regex encuentra un fragmento. Una regex por línea, 10 como máximo, 260 caracteres como máximo cada una, en el dialecto de Discord (Rust): sin aserciones hacia delante o hacia atrás ni referencias hacia atrás. Una regex que Discord rechazaría se señala antes de guardar, con el fragmento en cuestión. Reservado a los habituados: una regex mal escrita bloquea mensajes corrientes. Pruébala primero en [regex101](https://regex101.com/?flavor=rust). |
| **Menciones** | Las menciones de miembros y de roles escritas en un mensaje: todas salvo las elegidas, o solo las elegidas (25 miembros y 25 roles como máximo). El ping de una respuesta siempre pasa, y `@everyone` y `@here` no se ven afectados. |
| **Regla ya preparada** | Ver [Reglas ya preparadas](#rules-catalog). |

Una regla de palabras también puede recibir regex, y a la inversa: su pantalla tiene una línea “**Palabras bloqueadas**” y una línea “**Regex**”, y bloquea el mensaje en cuanto una de las dos encuentra algo. Se aconseja un **ejemplo** de mensaje que bloquear: ver [Comprobaciones](#rules-checks).

Un servidor tiene como máximo 25 reglas sobre los mensajes. Para añadir una más, elimina otra.

### Reglas ya preparadas {#rules-catalog}

RaidProtect escribe y mantiene estas reglas por ti:

| Regla | Lo que bloquea |
| --- | --- |
| **Emojis nativos** | Los emojis Unicode (😀, 🎉...), banderas incluidas. Los emojis personalizados de los servidores pasan. |
| **Alfabetos permitidos** | Los mensajes escritos en un alfabeto distinto de los elegidos (latino, cirílico, griego, hebreo, árabe, coreano, japonés, chino, tailandés, indio). Las cifras, la puntuación y los emojis siempre pasan. |
| **Zalgo** | El texto sobrecargado de acentos apilados, que se desborda sobre los mensajes vecinos. |
| **Caracteres invisibles** | Los espacios invisibles que sirven para eludir los filtros o enviar mensajes vacíos. |
| **Enlaces** | Los mensajes que contienen un enlace, incluidos los enlaces ocultos y los enlaces escritos sin `https://` hacia las extensiones de dominio más usadas por las estafas (`.top`, `.cfd`, `.sbs`, `.xin`…). Los GIF del selector y los enlaces de Discord también cuentan: añade `*tenor.com*` o `*discord.com/channels*` a las palabras permitidas para dejarlos pasar. |
| **Formato de texto** | El formato elegido: títulos grandes, texto pequeño, citas, listas, bloques de código, spoilers, enlaces ocultos. |

Cuando una regla tiene una nueva versión, su línea “**Versión**” lo indica. Sin Premium, haz clic en “**Actualizar**”. Con [Premium](/es/premium), pasa sola a la última versión.

### Ajustes de una regla {#rules-settings}

Haz clic en una regla en “**Modificar una regla…**” para ajustar:

| Ajuste | Efecto |
| --- | --- |
| “**Palabras permitidas & Excepciones**” | Las palabras permitidas nunca activan la regla, aunque contengan una palabra bloqueada: 100 como máximo, 60 caracteres como máximo cada una, se aceptan comodines `*`. Las excepciones son los roles (20 como máximo) y los canales o categorías (25 como máximo) cuyos mensajes pasan. Una categoría cubre todos sus canales. Discord no puede eximir a un solo miembro: solo se pueden eximir roles y canales. |
| “**Nombre, mensaje y motivo**” | El nombre de la regla, el mensaje que ve el autor del mensaje bloqueado en lugar del de Discord, y el motivo que acompaña a las sanciones. Un mensaje propio de la regla le cuesta una de las 6 reglas de Discord, compartida solo con las reglas que tienen el mismo mensaje. |
| “**Sanción**” | La sanción de RaidProtect que se aplica cuando la regla bloquea un mensaje. Una regla nueva empieza con un timeout de 10 minutos. “**Ninguna, solo se bloquea el mensaje**” no sanciona. Si varias reglas bloquean el mismo mensaje, se aplica la sanción más pesada. |
| “**Ejemplos**” | Mensajes que la regla debe bloquear, y otros, parecidos, que debe dejar pasar. 10 como máximo en cada lista. |

Bajo la descripción de la regla, “**Ejecución**” indica dónde funciona: “**Discord, regla «Mensajes»**”, o “**No aplicada**” con el motivo (las 6 reglas de Discord están llenas, demasiadas excepciones, un patrón que Discord no sabe leer).

Cuando las 6 reglas de Discord están llenas, los espacios van a las reglas más antiguas. La lista lo señala: desactiva una regla que pueda esperar, y su espacio pasa a la siguiente al guardar. Si una regla adoptada no encuentra espacio, la pantalla avisa de que la original se eliminará de Discord sin ser sustituida: hazle sitio, o retírala para conservar la original.

### Comprobaciones antes de guardar {#rules-checks}

Antes de guardar, RaidProtect prueba cada regla:

- sus ejemplos se vuelven a probar en cada modificación: debe bloquear los mensajes que bloquear y dejar pasar los demás;
- se prueba con mensajes y apodos corrientes, en varios idiomas. Si bloquearía una parte notable, RaidProtect te avisa con ejemplos, y se niega a guardarla por encima de un límite;
- una regla que bloquearía todos los mensajes, o que ya existe repetida, se rechaza.

Una regla que corregir impide guardar: la pantalla dice cuál y por qué.

### Guardar {#rules-save}

Tus cambios quedan pendientes hasta que haces clic en “**Guardar**”: entonces se envían a Discord de una vez. “**Descartar los cambios**” vuelve a la última versión guardada. La pantalla del Automod recuerda los cambios sin guardar, con quién los hizo.

:::warning
RaidProtect necesita el permiso **Gestionar servidor** para crear sus reglas de AutoMod, y **Aislar temporalmente a miembros** para aplicar los timeouts.
:::

### Reglas de otros administradores {#rules-adopt}

RaidProtect no modifica las reglas de palabras creadas por un administrador u otro bot. Se listan en “**Reglas de otros administradores**”.

Elige una en “**Adoptar una regla…**” para gestionarla desde RaidProtect: pasa a ser una sola regla, con sus palabras, regex, excepciones y mensaje, y la original se elimina una vez creadas las reglas de RaidProtect.

## 👤 Perfiles de los miembros {#profile}

Las reglas de **Perfiles de los miembros** detectan los nombres que dan problemas: símbolos para subir al principio de la lista de miembros, letras estilizadas, otros alfabetos, o palabras y regex de tu elección. El miembro es **puesto en cuarentena por Discord**: mientras su nombre coincida, ya no puede escribir, reaccionar ni unirse a un canal de voz. La cuarentena se levanta en cuanto cambia de nombre.

Discord solo acepta **una regla de perfil por servidor**, de 10 regex y 1000 palabras como máximo. RaidProtect coloca en ella todas tus reglas de perfil, hasta **10 reglas**: “**Regla de perfil de Discord**” muestra el espacio usado.

Para abrirlas, haz clic en “**Configurar**” junto a “**Perfiles de los miembros**” en el Automod.

<Settings start="profileRules" />

### Añadir una regla {#profile-add}

Elige el tipo de regla en el menú “**Añadir una regla…**”:

| Tipo | Lo que detecta la regla |
| --- | --- |
| **Lista de palabras** | Los nombres que contienen una de las palabras. Mismos límites y mismos comodines que para los [mensajes](#rules-add). |
| **Regex** | Los nombres en los que una de las regex encuentra un fragmento. 10 como máximo, en el dialecto de Discord. |
| **Nombres al principio de la lista** | Los nombres que empiezan por un símbolo (`!`, `.`, `(`…) para subir al principio de la lista de miembros. |
| **Caracteres especiales en el nombre** | Los nombres en letras estilizadas (𝓐, Ⓐ, Ａ, ᴀ), que escapan a la búsqueda y a los filtros. |
| **Alfabetos permitidos en el nombre** | Los nombres escritos en un alfabeto distinto de los elegidos (latino, cirílico, griego, hebreo, árabe, coreano, japonés, chino, tailandés, indio). Los números, la puntuación y los emojis siempre pasan. |

Las tres últimas son reglas ya preparadas, mantenidas por RaidProtect como las de los [mensajes](#rules-catalog).

### Ajustes comunes {#profile-common}

Como Discord solo tiene una regla de perfil, dos ajustes valen para todas tus reglas de perfil:

| Ajuste | Efecto |
| --- | --- |
| “**Roles eximidos**” | Sus miembros nunca son puestos en cuarentena por su nombre. 20 roles como máximo. |
| “**Rol para renombrar**” | Se da a los miembros puestos en cuarentena y se retira en cuanto se corrige su nombre. Dale el permiso **Cambiar apodo** para que puedan corregir su nombre ellos mismos. |

Una regla de perfil no puede tener sus propias excepciones: configúralas aquí.

:::warning
Para dar el rol para renombrar, RaidProtect necesita el permiso **Gestionar roles**, y su rol debe estar por encima del rol para renombrar. La pantalla avisa si falta algo.
:::

### Ajustes de una regla {#profile-settings}

Haz clic en una regla en “**Modificar una regla…**” para ajustar su nombre, su motivo y sus ejemplos. Una regla de palabras o de regex también puede aplicar una “**Sanción adicional**” a la cuarentena, con el motivo como razón. “**Ninguna, solo la cuarentena**” no sanciona. Las reglas ya preparadas ponen en cuarentena, sin sanción.

Las reglas de perfil pasan por las mismas [comprobaciones](#rules-checks) y el mismo [guardado](#rules-save) que las reglas sobre los mensajes.

### Regla de perfil de un administrador {#profile-adopt}

Si un administrador u otro bot ya ha creado la regla de perfil del servidor, ocupa el único espacio: tus reglas no caben mientras exista. Elígela en “**Adoptar la regla…**”: sus palabras y regex pasan a ser tus reglas, sus roles eximidos pasan a los ajustes comunes, y la original se elimina al guardar, justo antes de crear la de RaidProtect.

## 🔗 Otros servidores {#servers}

El filtro **Otros servidores** controla lo que remite a otros servidores de Discord: las **invitaciones**, los **mensajes reenviados**, los **enlaces de canal** y los **enlaces de evento**, así como las **etiquetas de servidor** que muestran tus miembros. Bloquea la publicidad salvaje y los servidores competidores o maliciosos, sin afectar a tus socios.

### ¿Cómo funciona? {#servers-working}

Tres comportamientos se ajustan por separado, cada uno en uno de estos modos:

- “**Desactivado**”: no se filtra nada.
- “**Lista negra**”: los servidores de la lista se rechazan, los demás pasan.
- “**Lista blanca**”: solo pasan los servidores de la lista, todos los demás se rechazan.

| Comportamiento | Qué ocurre si se rechaza |
|---|---|
| **Invitación** | Se elimina el mensaje que contiene la invitación. También cuentan los enlaces `ptb.` y `canary.`, y se leen las invitaciones ocultas en un embed, un componente o un mensaje reenviado, así como los mensajes editados después. |
| **Mensaje reenviado o enlace de canal** | Se elimina el mensaje reenviado desde ese servidor, o que contiene un enlace a uno de sus canales o de sus eventos. |
| **Etiqueta de servidor mostrada** | El miembro se pone en **cuarentena** con el [rol Jail](./sanctions.mdx#jail). Se levanta en cuanto quita la etiqueta. |

Tu propio servidor siempre pasa, por cualquiera de sus invitaciones, y tu equipo (permisos **Gestionar servidor** o **Gestionar mensajes**) nunca es objetivo del filtro. Las invitaciones y etiquetas de los servidores de RaidProtect también pasan siempre.

### Configuración {#servers-config}

1. En el Automod, haz clic en “**Configurar**” junto a “**Otros servidores**”.
2. Activa el filtro con el interruptor de arriba a la derecha y luego elige un modo para cada comportamiento.

<Settings start="serverRefs" />

#### Invitaciones de amistad y de grupo <span className="badge-premium">Premium</span> {#servers-private}

Una invitación de amistad o de grupo privado no lleva a ningún servidor. Al final de la pantalla de las [listas](#servers-lists), el selector “**Invitaciones de amistad y de grupo**” regula su suerte por separado, en cuanto el modo “**Invitación**” no está en “**Desactivado**”:

- “**Seguir la lista**” *(por defecto)*: pasan con lista negra y se eliminan con lista blanca.
- “**Siempre permitidas**”: aceptadas, sea cual sea la lista.
- “**Siempre eliminadas**”: eliminadas, sea cual sea la lista.

Sin Premium, siguen siempre la lista.

:::tip
Si sales de la pantalla de un filtro que has modificado sin haberlo activado, RaidProtect te propone activarlo antes de irte (“**Dejar desactivado**” está preseleccionado).
:::

### Sanción {#servers-sanction}

Cada mensaje rechazado se elimina. En “**Sanción de los mensajes eliminados**”, elige además una sanción para su autor, o “**Solo se elimina el mensaje**”. Para un timeout, un mute, un jail o un ban, elige también su duración.

La sanción se aplica como máximo una vez por minuto y por miembro: un miembro que pega varias invitaciones seguidas solo es sancionado una vez.

Si el [AutoMod de Discord](./anti-spam.mdx#automod) ya ha bloqueado el mensaje, no hay nada que eliminar: solo aplicamos nuestra sanción si es más dura que la de Discord.

### Excepciones {#servers-ignored}

La pantalla “**Excepciones**” reúne lo que el filtro siempre deja pasar, 25 como máximo por cada selector:

- “**Canales y categorías ignorados**”: por ejemplo tu canal de alianzas. No se elimina ni se sanciona ningún mensaje de esos canales, de sus hilos ni de los canales de esas categorías. También se pueden elegir los canales de anuncios y los foros.
- “**Roles ignorados**”: no se elimina ni se sanciona ningún mensaje de un miembro que tenga uno de esos roles.
- “**Miembros ignorados**”: no se elimina ni se sanciona ningún mensaje de esos miembros. Práctico para un miembro de tu equipo que publica las invitaciones de tus socios sin tener el permiso Gestionar mensajes.

El control de la **etiqueta de servidor** mostrada sigue activo en los canales ignorados: se dirige al miembro, no al canal donde escribe.

### Listas de servidores {#servers-lists}

Las listas tienen su propia pantalla: en la pantalla del filtro, haz clic en “**Configurar**” junto a “**Listas**”. Reúne, de arriba abajo, la lista negra y sus dos interruptores, la lista blanca y sus dos interruptores, y luego las [invitaciones de amistad y de grupo](#servers-private).

Cada lista tiene su selector, “**Lista negra**” y “**Lista blanca**”, con el número de servidores que contiene. Un segundo selector muestra la continuación de la lista pasados 25 servidores.

1. En el selector de la lista, elige “**Añadir servidores**”.
2. Pega una o varias invitaciones todavía válidas (p. ej. `discord.gg/ejemplo`), separadas por comas, espacios o saltos de línea: se leen el nombre y el identificador de cada servidor. No se acepta un identificador solo. Una invitación inválida o caducada se señala sin bloquear las demás.

Un servidor que ya está en una lista simplemente cambia de lista. Para retirar servidores, selecciónalos en el selector de su lista.

**Límites:** 25 servidores por lista, 50 por lista con [Premium](/es/premium). Sin Premium, el segundo selector aparece atenuado y anuncia las 25 plazas adicionales; un servidor que vuelve a ser gratuito conserva sus entradas.

#### Interruptores de las listas {#servers-switches}

Cuatro interruptores completan las listas sin ocupar sitio en ellas. Cada uno se lee como una entrada de su lista: “**Incluir**” la añade, “**Retirar**” la quita. Bajo la lista negra:

- “**Servidores +18**”: rechaza las invitaciones a un servidor que Discord marca como 18+.
- “**Servidores de menos de 1000 miembros**”: rechaza las invitaciones a los servidores pequeños.

Bajo la lista blanca:

- “**Servidores verificados**”: acepta las invitaciones a un servidor verificado por Discord (marcas, editoras, creadores) y a los servidores oficiales de Discord, como Discord Town Hall y Discord Developers.
- “**Servidores de más de 10.000 miembros**”: acepta las invitaciones a los servidores grandes.

Los interruptores de la lista negra solo sirven si “**Invitación**” está en lista negra, y los de la lista blanca solo si está en lista blanca (los servidores verificados también valen para los demás comportamientos ajustados en lista blanca). Un interruptor sin efecto lo indica bajo su nombre. Los mensajes reenviados, los enlaces de canal y las etiquetas solo llevan el identificador del servidor: los umbrales de miembros y el 18+ no les afectan. Tu servidor y los de RaidProtect siempre pasan.

Con [Premium](/es/premium), los dos umbrales de miembros se personalizan: el botón “**Configurar**” sustituye a “**Incluir**” y abre una ventana donde marcas el interruptor e introduces el número de miembros (hasta 1.000.000). Si se deja vacío, el umbral vuelve a su valor por defecto, 1000 para los servidores pequeños y 10.000 para los grandes.

:::tip
Para permitir solo las invitaciones de tus socios, ajusta “**Invitación**” en “**Lista blanca**” y añade a tus socios a la lista blanca. Una lista blanca vacía rechaza todas las invitaciones a otros servidores.
:::

### Logs {#servers-logs}

Cada sanción y cada cuarentena se anotan en tus [logs de moderación](./moderation.mdx#logs), con el servidor y el canal afectados. Un mensaje eliminado sin sanción (“**Solo se elimina el mensaje**”) también se anota. Las sanciones aparecen en el [historial de sanciones](./sanctions.mdx), con los motivos “Invitación a un servidor rechazado”, “Invitación de amistad o de grupo rechazada” (Premium), “Mensaje reenviado o enlace de canal de un servidor rechazado” o “Etiqueta de un servidor rechazado”.

## 📎 Extensiones de archivo {#files}

El filtro **Extensiones de archivo** elimina los archivos cuya extensión está rechazada. Puedes bloquear ciertas extensiones (lista negra) o permitir solo algunas (lista blanca), en todo el servidor o canal por canal. Tu equipo (permisos **Gestionar servidor** o **Gestionar mensajes**) nunca es objetivo del filtro.

Los archivos de un mensaje reenviado también cuentan, y un hilo sigue las reglas de su canal.

### Configuración {#files-config}

1. En el Automod, haz clic en “**Configurar**” junto a “**Archivos**” (el filtro Extensiones de archivo).
2. Activa el filtro con el interruptor de arriba a la derecha.
3. En “**Todo el servidor**”, elige un modo: “**Desactivado**”, “**Lista negra**” o “**Lista blanca**”.
4. Marca **grupos** (Ejecutables, Imágenes, Vídeos, Audio, Archivos comprimidos, Documentos) y/o escribe otras extensiones separadas por comas, por ejemplo `exe, msi`. El punto es opcional. Una regla acepta 50 extensiones libres como máximo, además de los grupos.

<Settings start="files" />

:::warning
Una lista blanca sin extensiones no acepta ningún archivo: se elimina todo archivo enviado.
:::

### Reglas por canal y por categoría {#files-channels}

En el selector “**Añadir, modificar o quitar un canal**”, elige “**Añadir un canal**” para dar una regla a un canal, un hilo o una categoría, o un canal ya configurado para cambiar su regla. Para quitar una regla, elige el modo “**Eliminar**”. Una regla de categoría vale para todos sus canales.

Las reglas se suman, salvo para una extensión nombrada por varias reglas: decide la regla **más precisa** (canal, luego categoría, luego servidor). Por ejemplo, un `.exe` permitido en un canal pasa a pesar de la lista negra del servidor. Una extensión que ninguna regla nombra pasa por todas las reglas.

| | Gratuito | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Reglas por canal** | 1 (el primer canal configurado) | 20 canales o categorías |
| **Regla de categoría** | No | Sí |

Sin Premium, las reglas sobrantes se conservan pero quedan inactivas.

### Archivos corruptos {#files-disguised}

Un archivo renombrado para hacerse pasar por una imagen o un vídeo (un `.exe` renombrado como `.png`) se reconoce: Discord no sabe leerlo como una imagen real. Una lista blanca siempre lo rechaza. La opción “**Rechazar siempre los archivos corruptos**” también lo elimina en todos los canales, incluso sin lista blanca.

### Sanción {#files-sanction}

Cada archivo rechazado se elimina con su mensaje. En “**Sanción de los mensajes eliminados**”, elige además una sanción para su autor, o “**Solo se elimina el mensaje**”. La sanción se aplica como máximo una vez por minuto y por miembro.

Cada mensaje eliminado se anota en tus [logs de moderación](./moderation.mdx#logs), con el archivo, el canal y la extensión en cuestión. Las sanciones aparecen en el [historial de sanciones](./sanctions.mdx) con el motivo “Archivo de una extensión rechazada”.

### Excepciones {#files-ignored}

Al final de la pantalla, haz clic en “**Editar**” junto a “**Excepciones**” para elegir los roles y los miembros cuyos archivos siempre pasan, 25 como máximo por cada selector. Para un canal, dale mejor [su propia regla](#files-channels).

## 🛡️ Filtros de Discord {#discord}

Los **Filtros de Discord** son los tres filtros del AutoMod de Discord, ajustados desde RaidProtect. Discord los aplica por sí mismo: el mensaje se bloquea antes de enviarse y nadie lo ve.

- **Spam de menciones**: bloquea un mensaje que menciona a demasiados miembros y roles a la vez.
- **Spam**: bloquea los mensajes que Discord reconoce como spam. Discord decide por sí solo qué es spam.
- **Palabras marcadas**: bloquea las palabras de las listas que Discord mantiene al día.

Para abrirlos, haz clic en “**Configurar**” junto a “**Filtros de Discord**” en el Automod y elige un filtro. Cada filtro se activa con su interruptor. Un filtro nunca ajustado empieza desactivado.

:::warning
RaidProtect necesita el permiso **Gestionar servidor** para crear y modificar las reglas AutoMod de Discord.
:::

### Spam de menciones {#discord-mentions}

- “**Menciones por mensaje**”: elige 5, 10, 15, 20, 30 o 50 menciones por mensaje como máximo (20 por defecto), o haz clic en “**Personalizado**” para cualquier número de 1 a 50. Cada miembro y cada rol cuentan una vez.
- “**Detección de raids de menciones**”: Discord detecta también las menciones enviadas en ráfaga a lo largo de varios mensajes. Está activada por defecto.

### Palabras marcadas {#discord-words}

- “**Listas de Discord**”: marca las listas que bloquear, “**Groserías**”, “**Contenido sexual**” e “**Insultos e improperios**”. Las dos últimas están marcadas por defecto.
- “**Palabras permitidas**”: palabras que nunca se bloquean, aunque estén en una lista. Una palabra por línea o separadas por comas, 60 caracteres como máximo por palabra y 1000 palabras como máximo. Se aceptan los comodines `*` de Discord.
- “**Palabras más bloqueadas**” <span className="badge-premium">Premium</span>: las 20 palabras de las listas de Discord que más mensajes han bloqueado en los últimos 30 días. Elígelas en “**Permitir**” para añadirlas a tus palabras permitidas. RaidProtect solo guarda la palabra, nunca el mensaje.

### Ajustes comunes {#discord-common}

Cada filtro tiene sus propios ajustes:

| Ajuste | Efecto |
|---|---|
| “**Excepciones**” | Los roles (20 como máximo) y los canales o categorías (25 como máximo) que el filtro deja pasar. Una categoría cubre todos sus canales. Discord no permite eximir a un miembro concreto. |
| “**Mensaje al autor**” | El mensaje que Discord muestra al autor del mensaje bloqueado. Déjalo vacío para no mostrar ninguno. |
| “**Canal de la alerta**” | El canal donde Discord publica una alerta con el mensaje bloqueado. Sin canal, no hay alerta. |
| “**Sanción**” | La sanción de RaidProtect que se aplica cuando Discord bloquea un mensaje: advertencia, timeout (10 minutos por defecto), silencio, jail, expulsión, softban o baneo. “**Ninguna, solo se bloquea el mensaje**” no sanciona. |

Los cambios se envían a Discord cuando guardas.

### Reglas ya creadas en Discord {#discord-existing}

Discord solo acepta un filtro de cada tipo por servidor. Si ya has ajustado uno en los ajustes del servidor, RaidProtect lo retoma con sus ajustes y su nombre: lo modifica, nunca lo sustituye.

## Preguntas frecuentes {#faq}

### ¿Mis socios pueden seguir compartiendo su invitación?

Sí. Añádelos a la lista blanca del filtro Otros servidores, o déjalos fuera de la lista negra. También puedes [ignorar el canal](#servers-ignored) donde publicas tus alianzas.

### ¿Qué pasa cuando un miembro quita la etiqueta rechazada?

Su cuarentena se levanta automáticamente.

### ¿Los moderadores son filtrados?

No. Los miembros que tienen el permiso Gestionar servidor o Gestionar mensajes nunca son objetivo del filtro Otros servidores.
