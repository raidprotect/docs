---
title: "Bloquear cuentas de spam en Discord al entrar"
heading: "Bloquear las cuentas marcadas por Discord"
sidebar_label: Cuentas marcadas por Discord
description: "Pon en cuarentena, expulsa o banea las cuentas que Discord marca como spammers en cuanto se unen a tu servidor de Discord."
keywords: ["cuenta sospechosa", "spammer", "marca de spammer", "cuenta marcada", "cuenta de spam"]
---

Discord marca algunas cuentas como spammers, pero las deja unirse a los servidores. Con la función **Cuentas marcadas por Discord**, RaidProtect aplica una sanción a esas cuentas: cuando llegan, y en cuanto se marca a un miembro que ya estaba.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Para qué sirve:** apartar las cuentas de spam ya conocidas por Discord antes de que molesten a tus miembros.
- <BotIcon name="Sanctions" />**Por defecto:** una vez activada la función, una cuenta marcada se pone en cuarentena.
- <BotIcon name="Settings" />**Dónde ajustarlo:** <SettingsPath to={['Llegadas', 'Cuentas marcadas por Discord']} />

</InBrief>

## <BotIcon name="Warning" />¿Cómo detecta RaidProtect las cuentas marcadas? {#working}

Discord pone él mismo una marca en esas cuentas. RaidProtect lee las marcas que Discord hace visibles, sin ninguna consulta adicional. Hay dos, y eliges una sanción para cada una:

| Marca | Qué es | Duración |
|---|---|---|
| “**Cuenta marcada como spammer**” | Discord oculta los mensajes de la cuenta tras una advertencia. | La marca permanece hasta que Discord la retire. |
| “**Actividad inusual de MD**” | La cuenta envía mensajes privados en masa. | Discord la retira por sí mismo, a menudo en unas horas. |

<ExperimentCard title="Actividad inusual de MD">

Esta marca es un experimento, disponible solo en la versión beta de RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Configurar las sanciones {#config}

1. Usa el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Cuentas marcadas por Discord**”.
4. Activa la función y elige la sanción de cada marca.

Sin Premium, la pantalla se puede consultar, pero no se aplica ninguna sanción.

### Las sanciones {#actions}

| Sanción | Efecto |
|---|---|
| “**No hacer nada**” | La marca se ignora. |
| “**Cuarentena**”, por defecto | El miembro recibe el [rol de jail](./sanctions.mdx#jail). La cuarentena se levanta cuando Discord retira la marca. |
| “**Expulsión**” | El miembro es expulsado, y de nuevo a su regreso si sigue marcado. |
| “**Baneo**” | Definitivo para la marca de cuenta spammer; para la actividad en MD, hasta el fin de la marca. |

- **La cuarentena requiere un rol de jail** configurado en la pestaña “**Moderación**” > “**Sanciones**”. Sin él, RaidProtect se niega a activarla y te lo dice.
- **`/unjail` no levanta la cuarentena**: termina cuando Discord retira la marca, o cuando desactivas la función.
- **Dos marcas a la vez**: se aplica la más severa de las dos sanciones.

Las sanciones aparecen en [`/sanctions`](./sanctions.mdx#search) con el moderador “**Marca de Discord**”.

### Quién nunca es objetivo {#exempt}

- los **bots**;
- el **equipo**: los miembros que tienen el permiso “**Gestionar servidor**” o “**Gestionar mensajes**” (los administradores también están cubiertos).

### Permisos necesarios {#permissions}

El rol de RaidProtect debe estar **por encima** del rol más alto del miembro, y RaidProtect debe tener el permiso que corresponde a la sanción. Si no, la sanción no se aplica.

| Sanción | Permiso de RaidProtect |
|---|---|
| Cuarentena | “**Gestionar roles**” |
| Expulsión | “**Expulsar miembros**” |
| Baneo | “**Banear miembros**” |

## Preguntas frecuentes {#faq}

### ¿Cómo bloquear las cuentas de spam en Discord?

Con un servidor [Premium](/premium), activa “**Cuentas marcadas por Discord**” en la pestaña “**Llegadas**” de `/settings`, y elige la cuarentena, la expulsión o el baneo. La sanción se aplica en cuanto llega la cuenta. Para los miembros que hacen spam sin estar marcados por Discord, usa el [anti-spam](./anti-spam.mdx).

### ¿Por qué Discord marca una cuenta como spammer?

Lo decide Discord, no RaidProtect. Una cuenta marcada como spammer tiene sus mensajes ocultos tras una advertencia. La marca “**Actividad inusual de MD**” apunta a las cuentas que envían mensajes privados en masa.

### ¿RaidProtect puede retirar una marca de spam?

No, solo Discord puede retirarla. RaidProtect levanta la cuarentena cuando la marca desaparece.

### ¿Por qué un miembro marcado no es sancionado?

Comprueba que la función está activada, que el servidor es Premium, que la sanción no es “**No hacer nada**”, y que el miembro no es un bot ni del equipo. El rol de RaidProtect también debe estar por encima del suyo.

### Un miembro está en cuarentena, ¿cómo lo libero?

No con `/unjail`: la cuarentena se levanta cuando Discord retira la marca. Si crees que es un error, desactiva la función o pon la sanción de la marca en “**No hacer nada**”.

### ¿Qué pasa si mi servidor pierde Premium?

Ya no se aplica ninguna sanción, y las cuarentenas en curso se levantan en el siguiente mensaje o en la siguiente actualización del miembro.
