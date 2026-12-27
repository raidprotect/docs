---
title: "Rol de etiqueta en Discord: premia a quien la lleva"
heading: "Rol de etiqueta: premiar a quien lleva tu etiqueta"
sidebar_label: Rol de Etiqueta
description: "Da automáticamente un rol a los miembros que llevan la etiqueta de tu servidor de Discord, y otros roles a quienes la mantienen mucho tiempo."
keywords: ["etiqueta del servidor", "tag del servidor", "rol por tag", "llevar la etiqueta", "recompensa"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Un miembro que muestra [la etiqueta de tu servidor](https://support.discord.com/hc/es/articles/31444248479639-Etiqueta-del-servidor) en su perfil de Discord representa a tu comunidad. El **Rol de Etiqueta** de RaidProtect le da automáticamente un rol a cambio. Así agradeces a tus miembros más fieles y [animas a los demás a hacer lo mismo](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Para qué sirve:** dar un rol a los miembros que llevan la etiqueta del servidor, y quitárselo a quienes la quitan.
- <BotIcon name="Settings" />**Dónde ajustarlo:** `/tagrole`, o <SettingsPath to={['Utilidades', 'Rol de Etiqueta']} />

</InBrief>

## <BotIcon name="TagWhite" />¿Cómo funciona el Rol de Etiqueta? {#working}

Cuando un miembro añade la etiqueta del servidor a su perfil de Discord, RaidProtect le da el rol que hayas elegido. Si quita la etiqueta, se le retira el rol.

Vemos el cambio en la siguiente actualización del perfil del miembro: apodo, avatar, banner, roles, etiqueta… Un miembro que ya llevaba la etiqueta antes de tu ajuste recibe por tanto el rol en su próxima modificación de perfil.

El Rol de Etiqueta no tiene ningún efecto si tu servidor aún no tiene la función Etiqueta de Discord, o si no está activada.

## <BotIcon name="Settings" />Configurar el Rol de Etiqueta {#config}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Utilidades**”.
3. Haz clic en “**Configurar**” junto a “**Rol de Etiqueta**”.
4. Selecciona un rol existente mediante el selector o haz clic en “**Crear uno para mí**”: creamos un rol `Tag` sin ningún permiso.

Para desactivar el Rol de Etiqueta, haz clic en “**Restablecer**”. Cada cambio de configuración queda anotado en tus logs del servidor.

<Settings start="tagrole" />

### Comando /tagrole {#command}

<Command name="/tagrole" />

Abre directamente la pantalla de configuración del Rol de Etiqueta, sin pasar por `/settings`.

### Roles rechazados {#refused-roles}

El Rol de Etiqueta se da automáticamente a cualquier miembro: rechazamos por tanto los roles que podrían causar problemas.

- **Un rol ya utilizado por RaidProtect**: rol de jail, rol de silencio, rol de verificación del captcha o rol automático.
- **Un rol gestionado** por una aplicación o por el boost del servidor: Discord prohíbe asignarlo manualmente. Crea un rol normal en su lugar.
- **Un rol situado por encima del rol de RaidProtect**: arrastra el rol de RaidProtect por encima en **Ajustes del servidor > Roles**.
- **Un rol situado por encima de tu rol más alto** (salvo para el propietario del servidor).
- **Un rol con [permisos sensibles](/learn/discord-permissions)**: Administrador, Banear, Expulsar, Gestionar servidor, canales, mensajes, roles, webhooks, expresiones, eventos o hilos. El botón “**Quitar estos permisos**”, bajo el error, los quita por ti.

### Recuadros de alerta {#warnings}

La pantalla de configuración te avisa cuando el Rol de Etiqueta no puede funcionar:

- **Permiso que falta**: RaidProtect necesita el permiso “**Gestionar roles**”. También aparece una alerta ⚠️ junto a “**Rol de Etiqueta**” en la pestaña Utilidades de `/settings`.
- **Etiqueta de servidor no activada**: tu servidor no ha activado la función [Etiqueta de servidor](https://support.discord.com/hc/es/articles/31444248479639-Etiqueta-del-servidor), por lo que el Rol de Etiqueta no tiene ningún efecto por el momento.

Tras la corrección, haz clic en “**Actualizar**” para volver a comprobar.

### Cuando el Rol de Etiqueta está suspendido {#suspended}

Si RaidProtect ya no puede dar el rol de la etiqueta (permiso “**Gestionar roles**” retirado, rol colocado por encima del suyo o que ha recibido un permiso de moderación), el Rol de Etiqueta se suspende. Su ajuste se conserva, la pantalla y tus logs dicen por qué, y se reanuda solo cuando se corrige el problema. Si el rol se ha eliminado, elige otro.

## <BotIcon name="TrendingUp" />Niveles {#tiers}

Los niveles premian a los miembros que mantienen la etiqueta del servidor: tras un tiempo de uso que tú eliges, reciben otros roles.

Para configurarlos, usa `/tagrole` (o abre el Rol de Etiqueta en `/settings`) y abre la línea “**Niveles**”.

- **Rol de la etiqueta**: el primer nivel, que se da en cuanto el miembro muestra la etiqueta.
- **Niveles siguientes**: añade un rol en el selector y elige su tiempo de uso con “**Editar tiempos de uso**”. `0` da el rol en cuanto el miembro muestra la etiqueta. Si no, escribe una duración con las unidades `m` (minutos), `h` (horas), `d` (días), `w` (semanas), `mo` (meses) o `y` (año), hasta 1 año (ejemplos: `1h`, `7d`, `1mo`). Quita un rol del selector para eliminar su nivel.
- **Niveles acumulados o sustituidos**: el miembro conserva cada nivel alcanzado, o solo el más alto. El rol de la etiqueta se mantiene en los dos casos.
- **Tiempo de gracia**: si el miembro vuelve a poner la etiqueta antes del fin de ese plazo, conserva sus roles y su antigüedad. Si no, pierde todos los roles de nivel y vuelve a empezar de cero. Opciones: ninguno, 30 segundos, 1, 5, 15 o 30 minutos, 1 hora.
- **Anuncio de niveles** <PremiumTag />: un mensaje en el canal que elijas, que menciona al miembro cuando pasa un nivel. El mensaje se personaliza con variables como `{user.mention}`, `{role.mention}` o `{duration}`.

| | Gratuito | <PremiumTag /> |
|---|---|---|
| Niveles, además del rol de la etiqueta | 1 | 4 |
| Tiempo de gracia | Hasta 1 minuto | Hasta 1 hora |
| Anuncio de niveles | No | Sí |

Los niveles que superan el límite gratuito se conservan si el servidor pierde Premium, pero dejan de aplicarse hasta su regreso: la pantalla señala el nivel afectado.

Un nivel eliminado se queda en los miembros que ya lo tienen: quita el rol desde Discord si hace falta.

Un miembro que ya tiene el rol de la etiqueta cuando activas los niveles recibe **30 días de antigüedad prestada**: se le considera portador de la etiqueta desde hace 30 días.

La pantalla también te avisa cuando no se puede dar el rol de un nivel: rol **eliminado** en Discord (elimina ese nivel), rol **gestionado por una aplicación** o por el boost del servidor, rol **por encima del rol de RaidProtect**, o permiso “**Gestionar roles**” que falta.

### Antigüedad de un miembro {#seniority}

La antigüedad cuenta desde el momento en que RaidProtect ve al miembro con la etiqueta. Un miembro que abandona el servidor la pierde.

El botón “**Antigüedad de un miembro**” ajusta esa antigüedad a mano: elige el miembro y desde cuándo muestra la etiqueta (`0` le hace empezar de nuevo desde ahora). Recibe los niveles que esa antigüedad alcanza y pierde los demás. El miembro debe mostrar la etiqueta del servidor.

## Preguntas frecuentes {#faq}

### ¿Cómo dar un rol a los miembros que llevan la etiqueta de mi servidor de Discord?

Ejecuta `/tagrole` y elige un rol existente o haz clic en “**Crear uno para mí**”. RaidProtect da entonces ese rol a cada miembro que muestra la etiqueta del servidor, y se lo quita a quienes la quitan.

### ¿Qué pasa si un miembro quita la etiqueta?

Pierde el rol. Con un tiempo de gracia, conserva sus roles y su antigüedad si vuelve a poner la etiqueta antes del fin del plazo. Si no, vuelve a empezar de cero.

### ¿El Rol de Etiqueta es gratis?

Sí, con 1 nivel además del rol de la etiqueta y hasta 1 minuto de tiempo de gracia. [Premium](/premium) pasa a 4 niveles y 1 hora, y añade el anuncio de niveles en un canal.

### ¿Por qué un miembro con la etiqueta todavía no tiene el rol?

Detectamos la etiqueta en la siguiente actualización del perfil del miembro. Mientras no modifique nada (apodo, avatar, roles, etiqueta…), el rol no se asigna. El soporte puede lanzar una sincronización completa si hace falta.

### ¿Por qué se rechaza mi rol?

El Rol de Etiqueta no puede ser un rol ya usado por RaidProtect, un rol gestionado por una aplicación, un rol colocado por encima de RaidProtect o de ti, ni un rol con permisos sensibles. Bajo el error, el botón “**Quitar estos permisos**” los quita del rol por ti: necesitas el permiso **Gestionar roles** y un rol más alto que este, y no puedes quitar un permiso que tú mismo no tengas. RaidProtect también debe poder modificar este rol.

### ¿Cómo funcionan los niveles del Rol de Etiqueta?

El rol de la etiqueta es el primer nivel. Cada rol siguiente se da tras un tiempo de uso de la etiqueta que eliges, hasta 1 año. Si un miembro quita la etiqueta y la vuelve a poner antes del fin del tiempo de gracia, conserva sus roles y su antigüedad; si no, vuelve a empezar de cero. Los servidores gratuitos tienen 1 nivel además del rol de la etiqueta y 1 minuto de gracia como máximo, los servidores Premium 4 niveles y 1 hora. Ver [Niveles](#tiers).

### ¿Quién puede configurar el Rol de Etiqueta?

Los administradores desde `/settings`, y los miembros que tienen el permiso “Gestionar roles” con el comando `/tagrole`.
