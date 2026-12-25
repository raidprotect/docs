---
title: "Präfix-Befehle auf Discord: ?ban, ?mute und mehr"
sidebar_label: Nachrichtenbefehle
description: "Tippen Sie ?ban oder ?mute in einen Discord-Kanal: Aktivieren Sie die Präfix-Befehle von RaidProtect, wählen Sie das Präfix und legen Sie Berechtigungen fest."
keywords: ["Ausrufezeichen", "ohne Slash", "alte Befehle", "Präfix", "Textbefehle"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Sie tippen lieber `?ban` in einen Kanal, als einen Slash-Befehl auszufüllen? RaidProtect unterstützt auf Discord auch Präfix-Befehle, in den Einstellungen **Nachrichtenbefehle** genannt.

<Anchor id="disabled" />Standardmäßig sind sie deaktiviert, und nur Slash-Befehle (`/`) funktionieren. Diese bleiben auch mit einem Präfix verfügbar.

## <BotIcon name="Settings" />Präfix wählen {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Klicken Sie im Tab „**Allgemein**“ neben „**Nachrichtenbefehle**“ auf „**Bearbeiten**“.
3. Wählen Sie ein Präfix aus der Liste (`?`, `!`, `>` oder `$`) oder geben Sie unter „**Eigenes Präfix**“ Ihr eigenes ein (höchstens drei Zeichen, hat Vorrang vor der Liste).
4. Aktivieren Sie „**Delinvoke**“, wenn RaidProtect die Nachricht mit dem Befehl löschen soll, sobald es sie gelesen hat.

Um Nachrichtenbefehle auszuschalten, wählen Sie in derselben Liste „**Deaktiviert**“.

<SettingsModal name="prefix" />

:::tip
Vermeiden Sie ein Präfix, das schon ein anderer Bot auf Ihrem Server verwendet: Die Befehle würden sich überschneiden.
:::

## <BotIcon name="SupportsCommand" />Befehle mit Präfix {#activated}

Die Tabelle verwendet das Präfix `?`: Ersetzen Sie es durch Ihr eigenes. Die [Schreibregeln](../commands.mdx#prefix) (Reihenfolge der Optionen, Dauer, Grund) stehen in der Befehlsliste.

| Befehl | Weitere Namen |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Berechtigungen für Befehle durchsetzen {#permissions}

In Discord können Sie unter **Servereinstellungen → Integrationen → RaidProtect** jeden Befehl pro Rolle, Mitglied oder Kanal erlauben oder verbieten. Discord wendet diese Berechtigungen aber nur auf Slash-Befehle an.

Eine Option von RaidProtect dehnt sie auf Nachrichtenbefehle und auf die Sanktionen im Menü „**Sanktionieren**“ (Rechtsklick auf ein Mitglied) aus:

<SettingsPath to={['Allgemein', 'Berechtigungen']} />

Klicken Sie auf „**Bearbeiten**“ und aktivieren Sie „**Berechtigungen der Integrationen anwenden**“.

<SettingsModal name="permissions" />

Ein Mitglied, das `/ban` verwenden darf, kann dann über das Menü „**Sanktionieren**“ bannen, und ein Mitglied, dem `/ban` verboten ist, kann `?ban` nicht mehr verwenden. Die Option ist standardmäßig deaktiviert.

:::warning
Das Menü **Integrationen** von Discord ist nur in der PC- und Web-App verfügbar, nicht auf Mobilgeräten.
:::

## Häufige Fragen {#faq}

### Wie schreibe ich einen Befehl mit Präfix auf Discord?

Tippen Sie das Präfix, den Befehlsnamen und dann die Optionen in der richtigen Reihenfolge, ohne ihre Namen. Zum Beispiel `?warn @Mitglied Sie haben erneut gegen Regel 3 des Servers verstoßen`: Alles nach dem Mitglied wird zum Grund.

### Was ist der Unterschied zwischen Slash-Befehl und Präfix-Befehl?

Bei einem Slash-Befehl bietet Discord Ihnen jede Option in einer Oberfläche an: Sie müssen sich nichts merken. Ein Präfix-Befehl wird in einer normalen Nachricht geschrieben: Sie müssen die Syntax kennen, dafür geht es per Tastatur schneller.

### Funktionieren alle RaidProtect-Befehle mit einem Präfix?

Nein, nur die aus der [Tabelle oben](#activated). Die anderen, etwa `/sanctions`, `/modview`, `/snipe` oder `/audit`, gibt es nur als Slash-Befehl.
