---
title: Cuentas marcadas por Discord
description: "RaidProtect sanciona las cuentas que Discord marca como spammers o con actividad inusual en MD: cuarentena, expulsión o baneo, desde la llegada de la cuenta."
---

Discord marca algunas cuentas como spammers, pero las deja unirse a los servidores. La función **Cuentas marcadas por Discord** de RaidProtect, reservada a los servidores [Premium](/es/premium), aplica una sanción a estas cuentas: a su llegada, y en cuanto un miembro ya presente es marcado.

<PremiumCard only />

## ❓ Funcionamiento {#working}

RaidProtect lee las marcas que Discord hace visibles, sin ninguna petición adicional. Existen dos marcas, cada una con su sanción:

| Marca | Qué es | Duración |
|---|---|---|
| “**Cuenta marcada como spammer**” | Discord oculta los mensajes de la cuenta tras una advertencia. | La marca permanece hasta que Discord la retire. |
| “**Actividad inusual en MD**” | La cuenta envía mensajes privados en masa. | Discord la retira por sí mismo, a menudo en unas horas. |

:::info Solo en la versión beta
La marca “**Actividad inusual en MD**” solo está disponible en la versión beta de RaidProtect.
:::

## 🛠️ Configuración {#config}

1. Usa el [comando `/settings`](../setup.md#settings).
2. Abre la pestaña “**Llegadas**”.
3. Haz clic en “**Configurar**” junto a “**Cuentas marcadas por Discord**”.
4. Activa la función y elige la sanción de cada marca.

Actuar sobre las cuentas marcadas está reservado a los servidores Premium: sin Premium, la pantalla se puede consultar, pero no se aplica ninguna sanción.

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

El rol de RaidProtect debe estar **por encima** del rol más alto del miembro, y RaidProtect debe tener el permiso correspondiente (“**Gestionar roles**”, “**Expulsar miembros**” o “**Banear miembros**”). Si no, la sanción no se aplica.

## Preguntas frecuentes {#faq}

### ¿Por qué un miembro marcado no es sancionado?

Comprueba que la función está activada, que el servidor es Premium, que la sanción no es “**No hacer nada**”, y que el miembro no es un bot ni del equipo. El rol de RaidProtect también debe estar por encima del suyo.

### Un miembro está en cuarentena, ¿cómo lo libero?

No con `/unjail`: la cuarentena se levanta cuando Discord retira la marca. Si crees que es un error, desactiva la función o pon la sanción de la marca en “**No hacer nada**”.

### ¿Qué pasa si mi servidor pierde Premium?

Ya no se aplica ninguna sanción, y las cuarentenas en curso se levantan en el siguiente mensaje o en la siguiente actualización del miembro.
