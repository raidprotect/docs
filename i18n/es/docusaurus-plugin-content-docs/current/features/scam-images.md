---
title: "Anti-scam de Discord: bloquea imágenes de estafa"
heading: "Bloquear las imágenes de estafa con ScamLens"
sidebar_label: Imágenes de estafa
description: "ScamLens, el anti-scam de RaidProtect, elimina las imágenes de estafa de tu servidor de Discord y sanciona las cuentas hackeadas. Activo por defecto."
keywords: ["estafa", "scam", "imagen falsa", "sorteo falso", "MrBeast", "cripto", "casino", "phishing", "captura"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un miembro de tu servidor de Discord publica de repente un falso sorteo o una promoción de casino: suele ser una [cuenta hackeada](/learn/token-grabber) que difunde una estafa. **ScamLens**, el anti-scam de RaidProtect, analiza las imágenes publicadas, elimina las **imágenes de estafa** conocidas y sanciona la cuenta que las envió.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Para qué sirve:** retirar las imágenes de [estafa](/learn/discord-scams) (cripto, falsos sorteos, falsas promociones de casinos) antes de que un miembro caiga en la trampa.
- <BotIcon name="Time" />**Por defecto:** activo desde que RaidProtect llega a tu servidor, sin configurar nada.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Protección', 'Automod', 'Imágenes']} />

</InBrief>

## <BotIcon name="ScamLens" />¿Cómo funciona? {#working}

ScamLens compara cada imagen publicada con las estafas conocidas. Las imágenes añadidas a un mensaje al editarlo se analizan igual que las de un mensaje nuevo.

Lo que ocurre después depende del resultado:

| Resultado | Mensaje | Autor |
|---|---|---|
| **Coincidencia segura** | Eliminado de inmediato | Sancionado. El log de sanción indica el canal afectado. |
| **Coincidencia dudosa** | Eliminado por precaución | Sin sanción inmediata: [tu equipo decide](#incident). |
| **Estafa confirmada más tarde** | Eliminado en ese momento | Sin sanción automática: [tu equipo decide](#confirmed-later). |

El motivo de la sanción es «Estafa (Imágenes Crypto) detectada». En un servidor <PremiumTag />, el miembro sancionado recibe además un mensaje privado.

El texto de los mensajes no sirve para reconocer una estafa. Solo sirve para encontrar las copias de un mensaje de estafa editado: el mismo texto publicado por el mismo autor en otros canales se elimina con él.

ScamLens solo se ocupa de las **imágenes**. Los demás tipos de spam los gestionan el [Anti-spam](./anti-spam.mdx) y el [HoneyPot](./honeypot.md).

### Coincidencia dudosa {#incident}

Los mensajes eliminados por precaución de un mismo miembro forman un **incidente**, descrito en un solo log de moderación. Se envía un minuto después del primer mensaje, salvo que el miembro haya sido sancionado entretanto. Después se completa con cada mensaje nuevo: canales afectados, imágenes ocultas como spoiler.

Los botones “**Sancionar**” e “**Ignorar**” del log permiten a tu equipo decidir, con el permiso `Excluir temporalmente`. Si ScamLens confirma la estafa en los 15 minutos siguientes al último mensaje, la sanción se aplica sola y queda anotada en el log.

### Estafa confirmada más tarde {#confirmed-later}

RaidProtect elimina el mensaje pero no sanciona por sí mismo. Una tarjeta en tus logs de moderación indica la sanción prevista, con los botones “**Sancionar**” e “**Ignorar**”. Hace falta el permiso `Excluir temporalmente` para decidir. Pasadas 24 horas desde el envío, no se envía ninguna tarjeta.

## <BotIcon name="Settings" />Configurar ScamLens {#config}

ScamLens es uno de los filtros del [Automod](./automod.md). Se ajusta en la pantalla “**Filtro de imágenes**”.

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Protección**”.
3. Haz clic en “**Configurar**” junto a “**Automod**”.
4. Haz clic en “**Configurar**” junto a “**Imágenes**”.

<Settings start="imageFilter" />

### Activar o desactivar ScamLens {#toggle}

En la pantalla “**Filtro de imágenes**”, haz clic en “**Desactivar**” (o “**Activar**”) arriba a la derecha. Cada cambio queda registrado en tus logs.

### Elegir la sanción y su duración {#sanction}

| Selector | Opciones posibles | “**Por defecto**” |
|---|---|---|
| “**Sanción aplicada**” | Ban, Softban, Jail, Expulsión, Timeout o Advertencia | La sanción de tu [HoneyPot](./honeypot.md#sanction) si está activo; si no, un Timeout |
| “**Duración de la sanción**” | 5 minutos, 1 hora, 1 día o “**Valor personalizado**” (por ejemplo `30m`, `2h`, `7d`) | La duración de tu HoneyPot si está activo; si no, **1 día** |

Una duración elegida aquí es propia de ScamLens, independiente del Anti-spam y del HoneyPot. También se aplica a las sanciones que llegan más tarde.

- Un **Jail** sin rol configurado se convierte en un **Timeout**.
- Si tu servidor tiene un [rol de Silencio](./sanctions.mdx#mute), un timeout más largo que tu [umbral de Silencio](./sanctions.mdx#mute-threshold) pasa por ese rol.
- El mensaje público que anuncia la sanción sigue el ajuste “**Mensaje público de sanción**” del [Anti-spam](./anti-spam.mdx#public-message), que se puede desactivar con <PremiumTag />.

## <BotIcon name="Custom" />Catálogo de imágenes <span className="badge-premium">Premium</span> {#catalog}

El catálogo global «Crypto Scam», gestionado por nosotros, se aplica en todos los servidores.

<PremiumCard only compact>

Además de este catálogo, puedes bloquear **tus propias imágenes**, sea cual sea su contenido: capturas de falso Nitro, imágenes de una estafa dirigida a tu comunidad, imágenes prohibidas en tu servidor…

**Límites:** 2 listas por servidor, 10 imágenes por envío.

</PremiumCard>

### Crear una lista {#lists}

<SettingsPath to={['Protección', 'Automod', 'Imágenes', 'Catálogo de imágenes']} />

1. Haz clic en “**Crear una lista**” y ponle un nombre.
2. Elige el “**Canal de verificación**” de la lista.
3. Haz clic en “**Añadir imágenes**” y envía hasta 10 imágenes. El resultado indica las imágenes añadidas, las variantes vinculadas, los duplicados ignorados y las imágenes rechazadas.

Las imágenes de una lista se eliminan en cuanto reaparecen en tu servidor, y su autor recibe la [sanción del filtro](#sanction), o la [de la lista](#list-sanction) si le has dado una. El motivo de la sanción nombra la lista («Imagen de la lista «_nombre_»»). Sin sanción, la eliminación se anota en tus logs de moderación, con el canal y la lista.

### Sanción de una lista {#list-sanction}

Cada lista tiene su propia pantalla. Haz clic en “**Ajustar**” junto a la lista, luego elige “**Sanción de esta lista**” y, si hace falta, su duración. “**Como el filtro**” (por defecto) mantiene la sanción del filtro Imágenes.

### Eliminar una lista {#delete-list}

En la pantalla de la lista, “**Eliminar la lista**” la borra tras confirmación. Es definitivo: sus imágenes de referencia ya no se detectan y su sanción propia desaparece. Las sanciones ya aplicadas se mantienen. Una lista creada con Premium se puede eliminar incluso cuando la suscripción ha terminado.

### Canal de verificación {#review}

Cuando una imagen se parece a una imagen de tu lista sin coincidencia segura, la señalamos en el **canal de verificación** de la lista (“Verificación requerida: lista …”), con dos botones:

- “**Confirmar, está prohibido**”: la imagen pasa al catálogo, el mensaje se elimina y su autor es sancionado.
- “**Descartar, es correcto**”: esa imagen ya no activará ninguna verificación.

Hace falta el permiso `Gestionar servidor` para decidir. Sin canal de verificación, no se te avisa de las coincidencias dudosas.

## <BotIcon name="Activity" />Transparencia {#reports}

Cada estafa bloqueada por ScamLens:

- aparece en los [resúmenes de Transparencia](./transparency.md#recaps) de tu servidor («X estafas bloqueadas por ScamLens»);
- se cuenta en el contador de cuentas señaladas del [HoneyPot](./honeypot.md);
- refuerza la protección de **todos los servidores** que usan RaidProtect.

### Nuestros informes mensuales {#recaps}

Cada mes publicamos el **[Tiempo de amenazas](/blog/tags/threats)**, un balance público de la actividad de ScamLens. Cifras acumuladas desde el [lanzamiento el 14 de febrero de 2026](/blog/scamlens-early-activation), en el conjunto de servidores protegidos por RaidProtect:

| Informe | Imágenes de estafa eliminadas | Cuentas comprometidas identificadas |
|---|---|---|
| [Balance al mes](/blog/scamlens-1-month-recap) *(marzo 2026)* | 260.000 | 15.000 |
| [Abril 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mayo 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Junio 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Preguntas frecuentes {#faq}

### ¿Cómo bloquear las imágenes de estafa en Discord?

Añade RaidProtect a tu servidor: ScamLens se activa desde su llegada. Elimina las imágenes de estafa conocidas y sanciona la cuenta que las publica, sin configurar nada.

### ¿Por qué un miembro de mi servidor publica imágenes de casino o de cripto?

Su cuenta suele estar [hackeada](/learn/token-grabber): otra persona la usa para difundir la estafa. ScamLens elimina esas imágenes y [sanciona la cuenta](#sanction).

### ¿ScamLens es gratis?

Sí. La detección de las imágenes de estafa conocidas, la eliminación y la sanción son gratuitas y están activas por defecto. Solo el [catálogo de imágenes](#catalog), para bloquear tus propias imágenes, está reservado a los servidores [Premium](/premium).

### ¿Cómo bloquear una imagen concreta en mi servidor de Discord?

Con [Premium](/premium), crea una [lista de imágenes](#lists) y añade la imagen. Se elimina en cuanto reaparece en tu servidor, y su autor recibe la sanción que elijas.

### ¿Hay que configurar ScamLens?

No. ScamLens está activado por defecto en cuanto RaidProtect llega a tu servidor. Estás protegido de inmediato, sin configurar nada.

### ¿ScamLens bloquea algo más que imágenes?

No, ScamLens solo se ocupa de las imágenes. Por defecto, bloquea las imágenes de estafa conocidas. Los servidores Premium también pueden añadir sus propias imágenes gracias al catálogo de imágenes. Los demás tipos de spam los gestionan el [Anti-spam](./anti-spam.mdx) y el [HoneyPot](./honeypot.md).

### ¿Qué sanción se aplica a una imagen de estafa?

Por defecto, ScamLens aplica la sanción y la duración de tu [HoneyPot](./honeypot.md#sanction), o un Timeout de un día si el HoneyPot no está activado. Puedes elegir otra sanción y otra duración en `/settings`, pestaña Protección, módulo Automod, pantalla Filtro de imágenes.

### ¿Cómo desactivar ScamLens?

En `/settings`, pestaña Protección, haz clic en “**Configurar**” junto a Automod, luego junto a Imágenes, y usa el interruptor de arriba a la derecha de la pantalla Filtro de imágenes.
