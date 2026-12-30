---
title: "RaidProtect no funciona: ¿qué hacer?"
sidebar_label: Problemas frecuentes
description: "Error de comando, anti-spam que no reacciona, captcha eludido: las soluciones a los problemas más habituales de RaidProtect en Discord."
keywords: ["no responde", "no funciona", "dejó de funcionar", "bug", "desconectado", "problema", "falta de permisos"]
---

¿RaidProtect muestra un error, no sanciona a un spammer o deja entrar a miembros sin captcha? Esta página reúne los problemas más habituales en un servidor de Discord y cómo resolverlos.

Comprueba primero dos cosas, útiles en la mayoría de los casos de abajo:
- RaidProtect tiene el permiso **Administrador**;
- su rol está al nivel del de los administradores. La pantalla [“**Jerarquía**”](../setup.md#hierarchy) de `/settings` enumera los roles situados por encima de él.

Si tu problema no está en esta página, o si la solución no basta, [contacta con nuestro soporte](https://raidprotect.bot/discord).

## El bot muestra un error cuando ejecuto un comando {#commands}

El mensaje de error suele indicar lo que falla, pero también puede ser más general. Prueba en este orden:

1. **Sigue lo que se indica.** Si el bot te pide hacer algo, hazlo.
2. **Comprueba los parámetros del comando.** Mira en la [lista de comandos](../commands.mdx) cómo escribirlo. Los corchetes (`[]`) no se escriben.
3. **Comprueba los permisos del bot**: el permiso **Administrador**, y un rol al nivel del de los administradores.
4. **Repite el comando.** El problema puede ser pasajero.

¿El error persiste? [Contacta con nuestro soporte](https://raidprotect.bot/discord).

## El canal de logs del bot no se creó automáticamente {#logs}

RaidProtect te avisa de sus acciones en un canal de logs. Lo crea cuando se une a tu servidor por primera vez. Si el canal no existe:

1. **Da el permiso Administrador al bot.** Abre los ajustes de roles de tu servidor y concédeselo al rol RaidProtect.
2. **Repite la instalación** con el [comando `/setup`](../setup.md#install): el canal de logs se crea con ella.
3. **Elige tú mismo un canal** si nada funciona: <SettingsPath to={['Utilidades', 'Logs de RaidProtect']} />, botón “**Configurar**”.

En esta pantalla eliges un canal general y, si quieres, un canal para la moderación y otro para el captcha. Si se dejan vacíos, esos dos usan el canal general.

## Un usuario hizo spam, pero el bot no lo sancionó {#anti-spam}

Empieza por una simulación. En la pantalla “**Mensajes**” del [anti-spam](../features/anti-spam.mdx), haz clic en “**Simular**”. Para un miembro, un canal y un tipo de spam dados, RaidProtect te dice si el anti-spam se activaría y, si no, por qué (módulo desactivado, canal o rol ignorado, miembro por encima del bot…). El [comando `/feedback`](../features/utilities.mdx#feedback) también ofrece este diagnóstico cuando reportas un fallo del anti-spam.

Estas son las causas posibles:

- **El bot pide parar el spam, pero no sanciona.** Seguramente le falta un permiso: debe ser Administrador, con un rol al nivel del de los administradores. La pantalla [“**Jerarquía**”](../setup.md#hierarchy) de `/settings` enumera los roles situados por encima de él.
- **El canal está ignorado.** Comprueba los canales ignorados en la configuración del anti-spam. Un canal cuyo nombre contiene «spam» también se ignora mientras el interruptor “**Ignorar los canales «spam»**” esté [activado](../features/anti-spam.mdx#ignore).
- **El spammer forma parte del staff.** Los miembros con Administrador, Gestionar servidor o Gestionar mensajes se ignoran mientras no hayas ignorado ningún rol ni miembro tú mismo. Si pruebas el anti-spam en tu propio servidor, puede que no te detecte.
- **El spam es demasiado corto.** El anti-spam reacciona a un volumen de mensajes, no a un mensaje aislado.
- **La sanción está desactivada.** Comprueba la del [disparador](../features/anti-spam.mdx#triggers) correspondiente.

Si un spam sigue sin detectarse, [contáctanos en nuestro servidor de soporte](https://raidprotect.bot/discord) con una **captura de pantalla del problema**.

## Los usuarios tienen acceso al servidor sin pasar el captcha {#captcha}

La causa suele estar en **la configuración de tu servidor**:

- **¿El captcha está activado?** Es una función opcional. Actívalo en <SettingsPath to={['Llegadas', 'Captcha']} />, siguiendo la [página del captcha](../features/captcha.md#config).
- **¿Cuál es su activación?** En “**Automática**”, el captcha solo se aplica durante un raid o un nivel [DISCON](../features/discon.md) alto: el resto del tiempo, los recién llegados entran directamente. Elige “**Permanente**” para que todos los recién llegados pasen el captcha.
- **¿Otro bot da un rol al llegar?** Ese rol puede abrir tus canales antes del captcha. Sustitúyelo por los [roles automáticos de RaidProtect](../features/onboarding.md#autorole), que se dan tras superar el captcha.
- **¿Un rol o un canal lo elude?** La pantalla del captcha señala los canales aún visibles para el rol de verificación y los roles que dan acceso al servidor sin pasarlo, con un botón para corregir.

¿El canal de verificación no aparece para los nuevos miembros? Sigue la guía [Bienvenida de Discord y captcha](./onboarding.md).

## El comando /snipe no encuentra ningún mensaje {#snipe}

El [comando `/snipe`](../features/moderation.mdx#snipe) lee los mensajes que RaidProtect guarda en memoria, durante 30 minutos (24 horas con [Premium](/premium)). Sin anti-spam ni reportes activos, no se guarda nada por defecto.

Activa “**Caché de mensajes**” en <SettingsPath to={['Utilidades', 'Caché de mensajes']} />. Solo se pueden recuperar los mensajes eliminados después de activarla.

## Los usuarios pueden seguir hablando cuando bloqueo un canal {#lock}

El [comando `/lock`](../features/channel-lock.md#lock) **actúa únicamente sobre el rol `@everyone`**. Si otro rol tiene el permiso explícito de escribir en ese canal, sus miembros pueden seguir hablando.

En los permisos del canal, vuelve a poner “**Enviar mensajes**” en la barra oblicua (/) para ese rol, en lugar de la marca verde:

![Captura de pantalla de la configuración de bloqueo de canal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
