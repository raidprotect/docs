---
title: "Bienvenida de Discord y captcha: que funcionen juntos"
sidebar_label: Proceso de bienvenida y Captcha
description: "¿El canal de verificación es invisible para tus nuevos miembros? Ajusta el Proceso de bienvenida de Discord para que puedan pasar el captcha."
keywords: ["onboarding de Discord", "preguntas de bienvenida", "canales por defecto", "pantalla de bienvenida"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

El **Proceso de bienvenida** de Discord elige los canales que ven tus nuevos miembros. Si `#verificación` no está entre ellos, no encuentran el [captcha](../features/captcha.md) y se quedan bloqueados en la entrada. En la mayoría de los casos, RaidProtect corrige el problema por ti: empieza por el paso 1.

El Proceso de bienvenida está en **Ajustes del servidor** > **Proceso de bienvenida**. Para el mensaje de bienvenida y los roles automáticos de RaidProtect, consulta mejor la página [Llegadas y bienvenida](../features/onboarding.md).

## <BotIcon name="Settings" />Paso 1: dejar que RaidProtect corrija {#auto-fix}

1. Ejecuta el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Captcha**”.
4. Si un recuadro señala que el canal de verificación **no es visible por defecto**, haz clic en:
   - “**Mover a** _categoría_” para colocar el canal en una categoría ya visible para los nuevos miembros;
   - o “**Crear una nueva categoría**” para que creemos una categoría «Bienvenida» añadida a los canales por defecto.

El canal conserva sus permisos al moverse.

<Settings start="captcha" />

La misma pantalla señala las **fugas** del rol `@No verificado`: un rol dado por el Proceso de bienvenida que elude la verificación, o un canal aún visible para los miembros en verificación. El botón “**Corregir**” cierra los canales afectados. Consulta las [alertas de la pantalla Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Paso 2: comprobar los permisos del canal {#permissions}

RaidProtect establece por sí mismo los permisos del canal `#verificación` y del rol `@No verificado`. Si los has modificado, verifícalos:

1. Haz clic derecho en el canal `#verificación` y luego en “**Editar canal**”.
2. Abre la pestaña “**Permisos**” y comprueba que:
   - `@everyone` **no tiene** el permiso de ver el canal;
   - `@No verificado` **tiene** los permisos **ver el canal** y **ver el historial de mensajes**;
   - `@No verificado` **no puede** enviar mensajes. Es normal: la verificación se hace con el botón “**Verificar**”.

## <BotIcon name="ChannelText" />Paso 3: comprobar los canales por defecto {#default-category}

Si prefieres corregirlo a mano, sin el paso 1:

1. Abre **Ajustes del servidor** > **Proceso de bienvenida**.
2. En la sección **Canales por defecto**, comprueba que la categoría que contiene `#verificación` esté marcada.
3. Si no lo está, márcala o mueve `#verificación` a una categoría marcada.
4. Guarda los cambios.

![Captura de pantalla de la verificación de la categoría de bienvenida](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Paso 4: volver a comprobar en RaidProtect {#refresh-config}

<SettingsPath to={['Llegadas', 'Captcha']} />

Si todavía se muestra un recuadro, haz clic en “**Actualizar**”. Cuando el recuadro desaparece, el captcha funciona correctamente.

## <BotIcon name="User" />Paso 5: probar con otra cuenta {#test-account}

1. Únete al servidor con otra cuenta de Discord.
2. Comprueba que el canal `#verificación` es visible al llegar.
3. Haz clic en “**Verificar**” y resuelve el puzle.
4. Comprueba que la cuenta tiene ahora acceso a los demás canales.

## <BotIcon name="Warning" />Problemas frecuentes y soluciones {#common-issues}

| Problema | Solución |
|---------|----------|
| El canal `#verificación` sigue invisible | Haz clic en “**Mover a** _categoría_” en la pantalla Captcha, o pon el canal en una **categoría marcada** del Proceso de bienvenida. |
| El rol `@No verificado` no puede escribir | Es normal: el miembro hace clic en “**Verificar**”. |
| Un miembro no verificado ve otros canales | Haz clic en “**Corregir**” en el recuadro de fuga de la pantalla Captcha, y quita los roles que el Proceso de bienvenida da al llegar. |
| El captcha no funciona tras una modificación | Haz clic en “**Actualizar**” en la pantalla Captcha. |

Para los demás problemas de captcha, consulta los [problemas frecuentes](./malfunctions.md#captcha).
