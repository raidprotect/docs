---
title: Rol de Etiqueta
description: "El Rol de Etiqueta de RaidProtect asigna automáticamente un rol a los miembros que lucen la etiqueta de tu servidor de Discord y recompensa su compromiso."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

El Rol de Etiqueta permite asignar automáticamente un rol a los miembros que añaden [la etiqueta de tu servidor](https://support.discord.com/hc/es/articles/31444248479639-Etiqueta-del-servidor) a su perfil de Discord. Al asignar un rol a estos miembros, valoras su compromiso y los animas a representar activamente tu servidor. Es una manera sencilla pero eficaz de reforzar la identidad colectiva, a la vez que recompensas a los embajadores más fieles de tu comunidad.

## ❓ Cómo funciona el Rol de Etiqueta {#working}

El funcionamiento es sencillo. En cuanto un miembro añade la etiqueta del servidor a su perfil de Discord, RaidProtect le asigna automáticamente un rol específico.
Si el miembro retira la etiqueta, el rol se le retira.

Detectamos el cambio en la siguiente actualización del perfil del miembro (apodo, avatar, banner, roles, etiqueta…).

:::info
Si la etiqueta no está activada o tu servidor aún no dispone de la función, el Rol de Etiqueta no tendrá ningún efecto.
:::

## 🎖️ Configuración del Rol de Etiqueta {#config}

La configuración se hace en unos pocos clics:
1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Utilidades**”.
3. Haz clic en “**Configurar**” junto a “**Rol de Etiqueta**”.
4. Selecciona un rol existente mediante el selector o haz clic en “**Crear uno para mí**”: creamos un rol `Tag` sin ningún permiso.
5. Puedes desactivar el Rol de Etiqueta en cualquier momento haciendo clic en el botón “**Restablecer**”.

Cada cambio de configuración del Rol de Etiqueta se registra en tus logs del servidor.

<Settings start="tagrole" />

:::tip
Tus miembros recibirán el rol en su próxima modificación de perfil (apodo, avatar, banner, roles, etiqueta…).
:::

### Comando /tagrole {#command}

Usa el comando: ```/tagrole```

Abre directamente la pantalla de configuración del Rol de Etiqueta, sin pasar por `/settings`. Está reservado a los miembros que tienen el permiso “**Gestionar roles**”.

### Niveles <span className="badge-premium">Premium</span> {#tiers}

Los niveles están disponibles gratis con límites reducidos; [Premium](/es/premium) los amplía (ver [Límites](#tiers-limits)).

En la pantalla de configuración (`/tagrole` o `/settings` › **Utilidades**), la línea “**Niveles**” permite recompensar la fidelidad: cuanto más tiempo lleva un miembro la etiqueta, más roles gana.

- **Nivel 1**: el rol de la etiqueta. Su tiempo de uso se ajusta con “**Modificar los tiempos de uso**”, lo que evita que un miembro se ponga la etiqueta unos segundos, tome el rol y se vaya.
- **Niveles siguientes**: añade roles en el selector “**Niveles siguientes**” y elige el tiempo de uso de cada uno. Quita un rol del selector para eliminar su nivel.
- **Tiempo de uso**: `0` da el rol en cuanto el miembro muestra la etiqueta. Si no, escribe una duración con las unidades `m` (minutos), `h` (horas), `d` (días), `w` (semanas), `mo` (meses) o `y` (año), hasta 1 año (ejemplos: `1h`, `7d`, `1mo`).

Cuando el miembro quita la etiqueta, se le retiran todos los roles de nivel.

#### Tiempo de gracia {#tiers-grace}

El tiempo de gracia da un margen a un miembro que quita la etiqueta por error. Si la vuelve a poner **antes del fin del plazo**, conserva sus roles y su antigüedad. Si no, pierde todos sus roles de nivel y vuelve a empezar de cero.

Opciones posibles: Ninguno, 30 segundos, 1, 5, 15 o 30 minutos, 1 hora.

#### Límites {#tiers-limits}

| | Gratis | Premium |
|---|---|---|
| Roles de nivel (rol de la etiqueta incluido) | 2 | 5 |
| Tiempo de gracia | 1 minuto como máximo | 1 hora como máximo |

Sin Premium, por encima del límite los ajustes se conservan pero no se aplican: el nivel afectado se señala en la pantalla y vuelve a tener efecto con Premium.

#### Miembros que ya llevan la etiqueta {#tiers-backfill}

Un miembro que ya tiene el rol de la etiqueta cuando activas los niveles recibe **30 días de antigüedad prestada**: se considera que lleva la etiqueta desde hace 30 días.

#### Alertas {#tiers-warnings}

La pantalla te avisa cuando un rol de nivel no se puede dar, nombrando el bloqueo:

- el rol se ha **eliminado** en Discord (elimina ese nivel);
- el rol está **gestionado por una aplicación** o por el boost del servidor;
- el rol está **por encima del rol de RaidProtect**;
- a RaidProtect le falta el permiso “**Gestionar roles**”.

### Roles rechazados {#refused-roles}

El Rol de Etiqueta se da automáticamente a cualquier miembro: rechazamos por tanto los roles que podrían causar problemas.

- **Un rol ya utilizado por RaidProtect**: rol de jail, rol de silencio, rol de verificación del captcha o rol automático.
- **Un rol gestionado** por una aplicación o por el boost del servidor: Discord prohíbe asignarlo manualmente. Crea un rol normal en su lugar.
- **Un rol situado por encima del rol de RaidProtect**: arrastra el rol de RaidProtect por encima en **Ajustes del servidor > Roles**.
- **Un rol situado por encima de tu rol más alto** (salvo para el propietario del servidor).
- **Un rol con permisos sensibles**: Administrador, Banear, Expulsar, Gestionar el servidor, los canales, los mensajes, los roles, los webhooks, las expresiones, los eventos o los hilos.

### Recuadros de alerta {#warnings}

La pantalla de configuración te avisa cuando el Rol de Etiqueta no puede funcionar:

- **Permiso que falta**: RaidProtect necesita el permiso “**Gestionar roles**”. También aparece una alerta ⚠️ junto a “**Rol de Etiqueta**” en la pestaña Utilidades de `/settings`.
- **Etiqueta de servidor no activada**: tu servidor no ha activado la función [Etiqueta de servidor](https://support.discord.com/hc/es/articles/31444248479639-Etiqueta-del-servidor), por lo que el Rol de Etiqueta no tiene ningún efecto por el momento.

Tras la corrección, haz clic en “**Actualizar**” para volver a comprobar.

## 🪜 Niveles {#tiers}

Los niveles recompensan a los miembros que conservan la etiqueta del servidor: tras el tiempo de uso que elijas, reciben otros roles.

Para configurarlos, usa `/tagrole` (o abre el Rol de Etiqueta en `/settings`) y abre la línea “**Niveles**”.

- **Rol de la etiqueta**: el primer nivel, que se da en cuanto el miembro muestra la etiqueta.
- **Niveles siguientes**: añade un rol en el selector y elige su tiempo de uso (`0`, `1h`, `7d`, `1mo`…, hasta 1 año). Quita un rol del selector para eliminar su nivel.
- **Niveles acumulados o reemplazados**: el miembro conserva cada nivel alcanzado, o solo el más alto. El rol de la etiqueta se conserva en ambos casos.
- **Tiempo de gracia**: si el miembro vuelve a poner la etiqueta antes de que acabe este plazo, conserva sus roles y su antigüedad. Si no, pierde todos los roles de nivel y empieza de cero.
- <span className="badge-premium">Premium</span> **Anuncio de niveles**: un mensaje en el canal que elijas, que menciona al miembro cuando alcanza un nivel. El mensaje se personaliza con variables como `{user.mention}`, `{role.mention}` o `{duration}`.

| | Gratuito | Premium |
|---|---|---|
| Niveles, además del rol de la etiqueta | 1 | 4 |
| Tiempo de gracia | Hasta 1 minuto | Hasta 1 hora |
| Anuncio de niveles | ❌ | ✅ |

Los niveles que superan el límite gratuito se conservan si el servidor pierde el Premium, pero no se aplican hasta que vuelva.

### Antigüedad de un miembro {#seniority}

La antigüedad cuenta desde el momento en que RaidProtect ve al miembro con la etiqueta. Un miembro que abandona el servidor la pierde.

El botón “**Antigüedad de un miembro**” ajusta esta antigüedad a mano: elige al miembro y desde hace cuánto tiempo muestra la etiqueta (`0` la reinicia desde ahora). Recibe los niveles que alcanza con esa antigüedad y pierde los demás. El miembro debe mostrar la etiqueta del servidor.

:::info
Si RaidProtect ya no puede dar el rol de la etiqueta (permiso “**Gestionar roles**” retirado, rol colocado por encima del suyo o que ha recibido un permiso de moderación), el Rol de Etiqueta se suspende: su ajuste se conserva, la pantalla y tus logs explican el motivo, y se reanuda solo una vez corregido el problema. Si el rol se ha eliminado, elige otro. Un nivel eliminado permanece en los miembros que ya lo tienen: quita el rol desde Discord si hace falta.
:::

## Preguntas frecuentes {#faq}

### ¿Por qué un miembro con la etiqueta todavía no tiene el rol?

Detectamos la etiqueta en la siguiente actualización del perfil del miembro. Mientras no modifique nada (apodo, avatar, roles, etiqueta…), el rol no se asigna. El soporte puede lanzar una sincronización completa si hace falta.

### ¿Por qué se rechaza mi rol?

El Rol de Etiqueta no puede ser un rol ya utilizado por RaidProtect, un rol gestionado por una aplicación, un rol situado por encima de RaidProtect o de ti, ni un rol con permisos sensibles. Bajo el error, el botón “**Quitar estos permisos**” se los quita al rol por ti: hace falta el permiso **Gestionar roles** y un rol más alto que este, y no puedes quitar un permiso que tú mismo no tienes. RaidProtect también debe poder modificar este rol.

### ¿Cómo funcionan los niveles del Rol de Etiqueta?

El rol de la etiqueta es el primer nivel. Cada rol siguiente se da tras un tiempo de uso de la etiqueta que eliges, hasta 1 año. Si un miembro quita la etiqueta y la vuelve a poner antes del fin del tiempo de gracia, conserva sus roles y su antigüedad; si no, vuelve a empezar de cero. Los servidores gratuitos tienen 2 roles de nivel y 1 minuto de gracia como máximo, los servidores Premium 5 roles y 1 hora. Ver [Niveles](#tiers).

### ¿Quién puede configurar el Rol de Etiqueta?

Los administradores desde `/settings`, y los miembros que tienen el permiso “Gestionar roles” con el comando `/tagrole`.
