---
title: "Activar la comunidad en un servidor de Discord"
sidebar_label: Activar la comunidad
description: "Activa la comunidad en tu servidor de Discord en cuatro pasos para desbloquear el bloqueo de MD y el bloqueo de invitaciones de RaidProtect."
keywords: ["servidor de comunidad", "activar comunidad", "modo comunidad", "funciones de comunidad"]
---

La comunidad es un modo de Discord que desbloquea ajustes de seguridad adicionales en tu servidor. Algunas protecciones de RaidProtect dependen de ella. Esta guía te muestra cómo activarla.

La comunidad es necesaria para:
- el [Bloqueo de MD](../features/dm-lock.mdx);
- el [modo raid](../features/raid-mode.md) y el [Bloqueo de acceso](../features/join-lock.mdx), **solo** con la acción durante el raid “**Bloquear las invitaciones**” (el ajuste por defecto).

El [captcha](../features/captcha.md) y las demás acciones del modo raid (“**Expulsar a quienes llegan**”, “**Enviar al captcha**”, “**Captcha congelado durante el raid**”) funcionan sin la comunidad.

## <BotIcon name="ServerOwner" />Antes de empezar {#requirement}

Debes ser administrador del servidor de Discord.

## <BotIcon name="Succeed" />Activar la comunidad {#steps}

1. **Abre los ajustes de tu servidor.** Haz clic en el nombre del servidor arriba a la izquierda y luego en “**Ajustes del servidor**”.

2. **Abre la pestaña “Activar comunidad”**, en la barra lateral, y haz clic en “**Comenzar**”. Si la pestaña se llama “**Vista general de la comunidad**”, ya está activada: no tienes que hacer nada.

   ![Captura de pantalla de la activación de la comunidad en Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Sigue el asistente de Discord**:
   - activa la verificación por correo electrónico para todos los miembros;
   - activa el filtro de contenido explícito;
   - elige un canal de reglas y un canal de anuncios;
   - acepta las directrices de uso de los servidores de comunidad.

4. **Haz clic en “Finalizar configuración”.** La insignia “Comunidad” aparece entonces en tu servidor.

## <BotIcon name="Settings" />Activar las protecciones de RaidProtect {#use}

¿La comunidad está activa? Ajusta ahora las protecciones que la necesitaban, con el [comando `/settings`](../setup.md#settings):

- **[Bloqueo de MD](../features/dm-lock.mdx)**: <SettingsPath to={['Protección', 'Bloqueo de MD']} />, botón “**Editar**”.
- **[Modo raid](../features/raid-mode.md#config)**: <SettingsPath to={['Llegadas', 'Auto RaidMode']} />, botón “**Configurar**”.

Si un recuadro te pedía activar la comunidad, haz clic en “**Actualizar**”: desaparece una vez que la comunidad está activada.

## Preguntas frecuentes {#faq}

### ¿Activar la comunidad hace público el servidor de Discord?

No. Discord lo aclara en la página de activación: la comunidad no hace que tu servidor sea visible en las búsquedas del Descubrimiento de servidores.

### ¿Se puede usar RaidProtect sin activar la comunidad?

Sí. El [captcha](../features/captcha.md) funciona sin ella, y el [modo raid](../features/raid-mode.md#action) también, si eliges una acción distinta de “**Bloquear las invitaciones**”. El [Bloqueo de MD](../features/dm-lock.mdx), en cambio, siempre exige la comunidad.
