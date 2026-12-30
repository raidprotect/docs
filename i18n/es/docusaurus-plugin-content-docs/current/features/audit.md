---
title: "Auditoría de seguridad de Discord: revisa tu servidor"
heading: "Auditoría de seguridad: encontrar los fallos de tu servidor"
sidebar_label: Auditoría de seguridad
description: "Revisa la seguridad de tu servidor de Discord con /audit: una puntuación sobre 100, la lista de fallos y un botón para corregir la mayoría."
keywords: ["servidor seguro", "revisar la seguridad", "permisos peligrosos", "vulnerabilidades", "diagnóstico", "análisis de seguridad"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Un permiso de más en `@everyone` o un [rol de administrador sin proteger](/learn/least-privilege) bastan para poner en peligro un servidor de Discord, y estos fallos pasan fácilmente inadvertidos. La **auditoría de seguridad** de RaidProtect analiza la configuración de tu servidor, enumera los fallos y te propone corregir la mayoría con un clic.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Para qué sirve:** detectar los ajustes peligrosos de tu servidor y corregirlos.
- <BotIcon name="TrendingUp" />**Resultado:** una puntuación sobre 100 y una nota, de S a E.
- <BotIcon name="SupportsCommand" />**Comando:** `/audit`

</InBrief>

## <BotIcon name="Search" />Lanzar la auditoría de seguridad {#working}

<Command name="/audit" />

Solo tú ves el informe (respuesta efímera). RaidProtect asigna a tu servidor una **puntuación global sobre 100**, con una nota (de **S** a **E**) y una valoración:

| Puntuación | Valoración |
|---|---|
| 90 o más | **Excelente** |
| 70 o más | **Bueno** |
| 40 o más | **Mejorable** |
| Menos de 40 | **Crítico** |

El informe se divide en tres categorías, cada una con su propia puntuación: **Configuración del servidor**, **Roles** y **Canales**.

- “**Detalles**” muestra el resultado de cada verificación de una categoría.
- “**Volver**” regresa al informe.
- “**Actualizar**” repite el análisis después de tus cambios.

### Verificaciones realizadas {#checks}

Las verificaciones **indicativas** aparecen en el informe, pero no influyen en la puntuación.

| Categoría | Cuentan en la puntuación | Indicativas |
|---|---|---|
| **Configuración del servidor** | Nivel de verificación, filtro de contenido explícito, autenticación en dos pasos (2FA) para la moderación, notificaciones por defecto, alertas de raid | DM Lock (servidor público), número de bots |
| **Roles** | Permisos de `@everyone`, roles autoasignables, roles otorgados por invitaciones, roles de administrador | Bots administradores |
| **Canales** | Permisos de canal para `@everyone`, permisos de canal redundantes | Permisos de expresión de los roles de equipo, [webhooks](/learn/discord-webhook) antiguos |

Algunas precisiones sobre estas verificaciones:

- **DM Lock (servidor público)**: solo aparece en los servidores de comunidad o públicos.
- **Roles autoasignables**: son los roles que un miembro obtiene sin moderador. El informe indica su origen: bienvenida de Discord, [rol automático](./onboarding.md#autorole) de RaidProtect, boost, suscripción, integración o rol vinculado.
- **Permisos de expresión de los roles de equipo**: un rol que tiene un permiso de moderación y que, en algunos canales, tiene permisos de expresión (escribir, hablar…) ya cubiertos en otro sitio. Los conservamos porque dejan hablar al equipo durante un [`/lock`](./channel-lock.md) o en el nivel 1 de [DISCON](./discon.md). Comprueba que cada rol de la lista sea de verdad un rol de equipo: si no, se escapa de los bloqueos.

### Cuando la auditoría no lo ve todo {#incomplete}

- **Permiso que falta:** si a RaidProtect le faltan permisos para funcionar bien, aparece un aviso además de la puntuación. Una verificación que necesita un permiso ausente (por ejemplo Gestionar webhooks) se marca como no evaluada.
- **Canal invisible:** si RaidProtect no ve algunos canales, el informe muestra un recuadro “**Análisis incompleto**”. Esos canales no se analizan y la puntuación solo se refiere al resto.

## <BotIcon name="Custom" />Corregir los fallos con un clic {#fix}

Las verificaciones que pueden corregirse automáticamente muestran un botón “**Corregir**”:

| Verificación | Corrección aplicada |
|---|---|
| Nivel de verificación | Sube el nivel de verificación del servidor a **Medio** (“Medio” o más se valida, “Bajo” da una advertencia, “Ninguno” un fallo) |
| Filtro de contenido explícito | Activa el filtro para **todos los miembros** |
| Notificaciones por defecto | Cambia las notificaciones por defecto a **solo @menciones** |
| Permisos de `@everyone` | Retira los permisos sensibles del rol `@everyone` |
| Permisos de canal redundantes | Abre la lista de canales a limpiar y luego “**Corregir todo**” |

Para los **roles administradores**, no existe una corrección automática: la auditoría te propone protegerlos con los botones “**Integrar**” o “**Integrar todo**”, que los añaden al [Authentification Manager](./authentication-manager.mdx).

:::warning
Para aplicar las correcciones, RaidProtect debe disponer de los permisos `Gestionar servidor` y `Gestionar roles`.
:::

### Permisos de canal redundantes {#redundant}

Un permiso de canal es **redundante** cuando no cambia nada: ya está concedido a nivel de servidor, ya lo concede el permiso `@everyone` del canal, o es una denegación sin efecto. El día que quieras cambiarlo, hay que modificarlo en varios sitios para que surta efecto de verdad, y es fácil olvidar alguno.

La lista detalla, canal por canal, cada permiso y la razón por la que es redundante:

- El botón “**Ignorar**” de un canal lo retira de la lista, de la puntuación y de “**Corregir todo**”. Puedes restablecerlo desde los “**Elementos ignorados**”.
- Corregir una categoría corrige también los canales sincronizados con ella.
- Los permisos de un rol **Administrador** se listan aparte, en “**Sin efecto en un rol Administrador**”: Discord los ignora, y nunca los retiramos, porque se aplicarán si ese rol pierde Administrador.

El análisis tiene en cuenta los bloqueos en curso, por [`/lock`](./channel-lock.md) o por el [DISCON](./discon.md).

## <BotIcon name="Success" />Descartar una alerta voluntaria {#ignore}

Algunas alertas corresponden a decisiones asumidas: un rol de administrador de confianza, un permiso dejado a `@everyone` a sabiendas, etc.

1. Abre los “**Detalles**” de la categoría.
2. Haz clic en “**Marcar como correcto**”.
3. Elige el elemento y luego “**Ignorar**”.

Una alerta ignorada desaparece del informe y deja de pesar en tu puntuación. El botón “**Elementos ignorados**” muestra la lista en cualquier momento: “**Restaurar**” devuelve uno al análisis, “**Restaurar todo**” los devuelve todos.

## Preguntas frecuentes {#faq}

### ¿Cómo saber si mi servidor de Discord está bien protegido?

Lanza el comando `/audit` de RaidProtect. Comprueba la configuración del servidor, los roles y los canales, y da una puntuación sobre 100: desde 90 es excelente, por debajo de 40 es crítica. Hace falta el permiso `Administrador`.

### ¿Cómo proteger un servidor de Discord?

Empieza por [los ajustes esenciales](/learn/secure-discord-server), que la auditoría comprueba en parte: un nivel de verificación “**Medio**” o superior, el filtro de contenido explícito activo para todos los miembros, la autenticación en dos pasos exigida para la moderación y ningún permiso sensible en `@everyone`. Después protege tus roles de administrador con el [Authentication Manager](./authentication-manager.mdx).

### ¿Qué permisos quitar a `@everyone` en Discord?

Todos los que sirven para gestionar o moderar, porque cada miembro del servidor se beneficia de ellos: Administrador, Gestionar servidor, Gestionar roles, Gestionar canales, Gestionar webhooks, Gestionar mensajes, Gestionar hilos, Gestionar apodos, Gestionar expresiones, Gestionar eventos, Banear miembros, Expulsar miembros, Aislar temporalmente a miembros, Ver el registro de auditoría y Mencionar `@everyone`. Es el principio del [mínimo privilegio](/learn/least-privilege). La auditoría los detecta en la verificación “**Permisos de `@everyone`**”, y el botón “**Corregir**” los quita. También comprueba los permisos dados a `@everyone` canal por canal.

### ¿Por qué la auditoría muestra «Análisis incompleto»?

RaidProtect no ve algunos canales de tu servidor. No se analizan y la puntuación solo se refiere al resto. Dale a RaidProtect acceso a esos canales y haz clic en “**Actualizar**”.

### ¿Por qué basta el nivel de verificación «Medio»?

El nivel “Medio” ya descarta las cuentas creadas hace menos de 5 minutos, lo que bloquea la mayoría de las cuentas desechables. Es por tanto el nivel que aplica el botón “**Corregir**”.

### ¿Por qué la auditoría no quita los permisos de canal de mis roles de administrador?

Discord ignora los permisos de canal de un rol que tiene Administrador. Los listamos aparte sin retirarlos: volverán a surtir efecto si ese rol pierde Administrador.

### ¿Puedo excluir un canal del análisis de permisos redundantes?

Sí: haz clic en “**Ignorar**” junto al canal en la lista de permisos redundantes. Deja de contar en la puntuación y puedes restablecerlo desde los elementos ignorados.
