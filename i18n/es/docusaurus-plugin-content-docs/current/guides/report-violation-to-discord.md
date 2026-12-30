---
title: "Reportar un mensaje o una cuenta a Discord"
heading: "Reportar un mensaje, una cuenta o un servidor a Discord"
sidebar_label: Reportar una infracción a Discord
description: "Reporta un mensaje, un perfil o un servidor a Discord, paso a paso: dónde hacer clic, qué pruebas guardar y qué pasa después."
keywords: ["reportar a Discord", "contactar con Discord", "Trust and Safety", "acoso", "amenazas"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

¿Un usuario acosa a tus miembros, difunde contenido ilegal o publica información privada? Banearlo protege tu servidor, pero su cuenta sigue activa en otros sitios. Repórtalo al equipo de **Confianza y Seguridad** de Discord: si la infracción se confirma, arriesga un aviso y hasta la eliminación de su cuenta.

## <BotIcon name="Warning" />¿Qué infracciones reportar? {#types-of-violations}

- **Para reportar a Discord:** los comportamientos **nocivos para la comunidad** (spam, promoción de contenido ilegal…) y las **agresiones graves contra una persona** (doxxing, acoso).
- **Para resolver sin Discord:** ante comportamientos menos graves, **banea** al usuario de tu servidor, o [bloquéalo](https://support.discordapp.com/hc/es/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) en todo Discord.
- **Si no eres moderador del servidor:** avisa también a su equipo de moderación, que debe actuar.

Las reglas de Discord se describen en sus [Normas de la comunidad](https://discord.com/guidelines). Sus [Términos de servicio](https://discord.com/terms) son más jurídicos y más difíciles de leer.

## <BotIcon name="Report" />Reportar desde Discord {#report-to-tns}

Es el método más rápido: Discord recibe directamente el mensaje, con su autor y su fecha.

<Figure caption="El reporte se hace desde el menú del mensaje.">
  <ReportScene />
</Figure>

### Un mensaje {#report-message}

1. Haz **clic derecho** en el mensaje, o una **pulsación larga** en móvil.
2. Elige “**Denunciar mensaje**”.
3. Elige la infracción, detállala en la pantalla siguiente y envía.

:::warning
**Reporta antes de eliminar.** Una vez borrado el mensaje, ya no puedes reportarlo. Banear a su autor eliminando sus mensajes recientes tiene el mismo efecto.
:::

### Un perfil {#report-profile}

¿El apodo, el avatar o la biografía incumplen las reglas? Abre el perfil, haz clic en los **tres puntos** y luego en “**Denunciar perfil**”. Marca lo que pone el problema.

### Un servidor {#report-server}

En móvil, toca el **nombre del servidor** y desplázate hasta “**Denunciar servidor**”. Si no encuentras la opción, reporta varios mensajes del servidor: son ellos los que muestran la infracción.

## <BotIcon name="Search" />Guardar pruebas {#evidence}

<Anchor id="recover-evidences" />Guarda el **enlace** de cada mensaje, sobre todo si los hechos se repiten o si vas a presentar una denuncia: clic derecho en el mensaje y luego “**Copiar enlace del mensaje**”. Anota también el [identificador](./id.mdx) de la cuenta, que sigue siendo el mismo aunque cambie de apodo.

Una captura de pantalla por sí sola prueba poco ante Discord, porque es fácil de falsificar. Aun así, es útil para tu equipo.

:::danger
Si hay un peligro inmediato, contacta primero con los servicios de emergencia de tu país. Discord no puede intervenir en su lugar.
:::

## <BotIcon name="Info" />Reportar un contenido ilegal en la Unión Europea {#dsa}

Si vives en la Unión Europea, también puedes reportar un contenido ilegal con el formulario **[discord.com/report](https://discord.com/report)**. Pide el enlace del mensaje.

## <BotIcon name="Time" />¿Y después? {#discord-response}

- **Tu reporte es anónimo.** Discord no le dice a la persona quién la ha reportado.
- **El plazo depende de la gravedad.** Para el formulario europeo, Discord se marca entre 24 y 48 horas en los casos graves, y alrededor de una semana en los demás.
- **No siempre recibes respuesta.** Discord puede eliminar el contenido, avisar o suspender la cuenta, sin darte el detalle.
- **No envíes diez veces el mismo reporte:** los duplicados ralentizan el trámite.

Mientras tanto, protege tu servidor: [banea](../features/moderation.mdx#ban) la cuenta y deja constancia con los [logs](../features/logs.md).
