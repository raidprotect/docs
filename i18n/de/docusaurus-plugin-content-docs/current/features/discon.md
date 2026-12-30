---
title: "DISCON: die Alarmstufe Ihres Discord-Servers"
heading: "DISCON: die Alarmstufe Ihres Servers"
sidebar_label: DISCON
description: "Stellen Sie die Gefahrenstufe Ihres Discord-Servers mit einem Klick ein: DISCON hat 5 Stufen, die den Schutz während eines Raids verschärfen und danach zurücknehmen."
keywords: ["Alarmstufe", "Notfall", "Server wird angegriffen", "Panikmodus", "Gefahr", "DEFCON"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Während eines [Raids](/learn/discord-raid) hat Ihr Team keine Zeit, `/settings` zu öffnen, um die Discord-Verifizierung zu ändern, das Captcha zu aktivieren und die privaten Nachrichten einzeln zu schließen. Der **DISCON** ist die Gefahrenstufe Ihres Discord-Servers, nach dem Vorbild von DEFCON: ein Klick auf sein Panel, und RaidProtect wendet auf einmal alle Schutzfunktionen der gewählten Stufe an. Ein zweiter Klick zum Herunterstufen, und es macht rückgängig, was es aktiviert hatte.

<InBrief>

- <BotIcon name="Alert" />**Wofür:** alle Schutzfunktionen des Servers mit einem Klick verschärfen und danach zum Normalzustand zurückkehren.
- <BotIcon name="Time" />**Standard:** Der Server steht auf Stufe 5, „Alles ruhig“.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Schutz', 'DISCON']} />

</InBrief>

## <BotIcon name="Activity" />Wie funktioniert das? {#working}

- **Fünf Stufen**: von Stufe 5 (ruhig) bis Stufe 1 (Katastrophe). Je niedriger die Stufe, desto strenger der Schutz.
- **Ein Panel für das Team**: eine Nachricht in einem Kanal nur für das Team, mit einer Schaltfläche pro Stufe. Ein Klick ändert die Stufe.
- **Für Ihren Server berechnete Effekte**: Was eine Stufe bewirkt, hängt von Ihrer Konfiguration ab (Captcha konfiguriert oder nicht, Community-Modus, Aktion des Auto RaidMode). Die in der Konfiguration und auf dem Panel angezeigte Übersicht beschreibt genau, was bei Ihnen passieren wird.
- **Eine Rückkehr zum früheren Zustand**: Beim Herunterstufen schalten wir nur ab, was der DISCON selbst aktiviert hat. Ein Captcha, eine DM-Sperre oder ein RaidMode, die Sie von Hand aktiviert hatten, bleiben bestehen.
- **Eine Änderung immer von Hand**: Die Stufe ändert sich nie von selbst, Ihr Team entscheidet.

## <BotIcon name="Alert" />Die fünf Stufen {#levels}

| Stufe | Name | Was wir anwenden |
|---|---|---|
| 🔵 **DISCON 5** | Alles in Ordnung | Mittlere Discord-Verifizierung, sonst nichts. Das ist die Standardstufe. |
| 🟢 **DISCON 4** | Wachsamkeit | [Captcha](./captcha.md) aktiviert, falls konfiguriert (Kanal und Rolle). Ohne Captcha wird stattdessen die Discord-Verifizierung auf hoch angehoben. |
| 🟡 **DISCON 3** | Alarm | Maximale Discord-Verifizierung, Captcha aktiviert, falls konfiguriert, [DM-Sperre](./dm-lock.mdx). Das Captcha gilt für **alle** Neuankömmlinge. |
| 🔴 **DISCON 2** | Kritisch | Alles von Stufe 3, plus das **eingefrorene Captcha**: Niemand kommt herein. Ohne Captcha aktivieren wir stattdessen den [Raid-Modus](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrophe | Alles von Stufe 2, plus die **Sperrung**: `@everyone` kann nicht mehr schreiben, reagieren, im Sprachkanal sprechen oder Befehle verwenden. |

### Discord-Verifizierung {#verification}

Jede Stufe legt die Discord-Verifizierungsstufe Ihres Servers fest: mittel bei Stufe 5 und 4 (bei Stufe 4 hoch, wenn das Captcha nicht konfiguriert ist), maximal von Stufe 3 bis Stufe 1.

### Captcha beim Beitritt und eingefrorenes Captcha {#captcha}

- **Stufe 4**: Wir aktivieren das Captcha, falls es konfiguriert ist, auch wenn Sie es deaktiviert hatten, ohne seinen Kanal oder seine Rolle zu ändern. Es folgt dann Ihrer Einstellung für den [Auslöser](./captcha.md#trigger): Im Modus **Automatisch** wird es außerhalb eines Raids weiterhin niemandem auferlegt.
- **Stufe 3**: Das Captcha gilt für alle Neuankömmlinge, unabhängig von seinem Auslöser (siehe [Vorrang vor den Auslösern](#priority)).
- **Stufen 2 und 1**: Wir aktivieren das Captcha und **frieren es ein**. Neuankömmlinge erhalten die Verifizierungsrolle und warten: Sie können die Aufgabe nicht lösen, solange der Server auf Stufe 2 oder 1 steht. Ist die Warnung aufgehoben, bestehen sie das Captcha normal, ohne erneut beitreten zu müssen. Beim Herunterstufen geben wir dem Captcha den Zustand zurück, den es vorher hatte.

### DM-Sperre {#dm-lock}

Ab Stufe 3 aktivieren wir die [DM-Sperre](./dm-lock.mdx): Betrug läuft über DMs, wenn sich der Server abschottet. Sie erfordert den [Community-Modus](../guides/community.md) und die Berechtigung „**Server verwalten**“ für RaidProtect. Ohne diese Voraussetzungen wird die Stufe trotzdem angewendet, und eine Warnung weist darauf hin, dass die DM-Sperre nicht aktiviert werden konnte.

### Sperrung auf Stufe 1 {#lockdown}

Auf Stufe 1 entziehen wir der Rolle `@everyone` die Berechtigungen zum Schreiben: Nachrichten senden (auch in Threads), Reaktionen hinzufügen, Threads erstellen, Sprachnachrichten senden, Dateien anhängen, im Sprachkanal sprechen und Anwendungsbefehle verwenden. Sie werden beim Herunterstufen identisch wiederhergestellt.

## <BotIcon name="Captcha" />Voraussetzungen der Stufen 2 und 1 {#requirements}

Damit die Stufen 2 und 1 Neuankömmlinge beim Beitritt wirklich zurückhalten, muss eine dieser beiden Bedingungen erfüllt sein:

- **Ein konfiguriertes Captcha** (Verifizierungskanal und -rolle): Das ist die empfohlene Lösung. Das eingefrorene Captcha hält alle zurück und lässt die legitimen Mitglieder herein, sobald Ruhe eingekehrt ist. [Konfigurieren Sie das Captcha](./captcha.md#config).
- **Andernfalls die Aktion des Auto RaidMode „Ankömmlinge kicken“** <PremiumTag />: Ohne Captcha aktivieren wir den RaidMode, und seine Aktion entscheidet über das Schicksal der Neuankömmlinge. Mit der Aktion „**Einladungen sperren**“ (Standardeinstellung) kickt der vom DISCON ausgelöste RaidMode niemanden. Stellen Sie sie in der [Konfiguration des Auto RaidMode](./raid-mode.md#config) ein.

Die Sperrung auf Stufe 1 erfordert außerdem, dass RaidProtect die Rolle `@everyone` ändern kann (Berechtigung „**Rollen verwalten**“). Gelingt das nicht, weist eine Warnung darauf hin.

## <BotIcon name="Locking" />Was Stufe 1 nicht sperrt {#lockdown-leaks}

Die Sperrung betrifft nur die Rolle `@everyone`. Ein Mitglied behält also das Wort, wenn eine andere Quelle es ihm gibt:

- **Eine Rolle, die ohne Moderator erhalten wird** und selbst diese Berechtigungen trägt: Rollen aus den Fragen des Discord-Onboardings, [automatische Rollen](./onboarding.md#autorole) von RaidProtect.
- **Eine Kanalberechtigung**, die für eine dieser Rollen gesetzt wurde.
- **Eine `@everyone`-Berechtigung auf einem Kanal** (zum Beispiel „Nachrichten senden“ in `#allgemein` erlaubt).

Die DISCON-Konfiguration listet diese Zugänge in einem orangefarbenen Kasten auf. Um sie zu entschärfen, entziehen Sie den betroffenen Rollen diese Berechtigungen und belassen Sie sie bei `@everyone` auf Serverebene: Die Serverberechtigung genügt, die Kanalberechtigung wird überflüssig.

:::tip
Die Rollen Ihres Teams können ihre eigenen Kanalberechtigungen behalten: So können sie während der Sperrung weiter moderieren.
:::

## <BotIcon name="Filter" />Vorrang vor den automatischen Auslösern {#priority}

Das [Captcha](./captcha.md#trigger) hat eine Einstellung für die Auslösung (Automatisch, Intelligent, Dauerhaft). Ab **Stufe 3** hat der DISCON Vorrang vor dieser Einstellung: Das Captcha gilt für **alle** Neuankömmlinge, ohne Einzelfallprüfung. Der DISCON ist eine Entscheidung Ihres Teams: Sie hat Vorrang vor einem automatischen Auslöser.

Dafür muss das Captcha [eingerichtet](./captcha.md#config) sein, mit Kanal und Rolle. Ist es nur deaktiviert, aktivieren wir es für die Dauer der Warnung. Wurde es nie eingerichtet, kann der DISCON es nicht erzwingen: Die Discord-Verifizierung wird verstärkt und, auf den Stufen 2 und 1, übernimmt der [RaidMode](./raid-mode.md).

## <BotIcon name="Settings" />Den DISCON einstellen {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**DISCON**“ auf „**Konfigurieren**“.
4. Wählen Sie den Panel-Kanal (Text- oder Sprachkanal) in der Auswahl oder klicken Sie auf „**Panel-Kanal erstellen**“.
5. Optional ([Premium](/premium)): Wählen Sie einen Status-Sprachkanal oder klicken Sie auf „**Status-Kanal erstellen**“.

Unter der Konfiguration finden Sie die aktuelle Stufe, die fünf Stufen-Schaltflächen und die **Stufenübersicht**, die beschreibt, was jede Stufe auf Ihrem Server bewirken wird.

<Settings start="discon" />

### Panel-Kanal {#panel-channel}

Die Schaltflächen des Panels erfordern keine Berechtigung: **Der Zugang zum Kanal dient als Kontrolle**. Wählen Sie daher einen Kanal, der Ihrem Team vorbehalten ist.

- Ein für den gesamten Server sichtbarer Kanal wird abgelehnt: Jedes Mitglied könnte dort die Stufe ändern.
- Ein Sprachkanal eignet sich ebenfalls: Das Panel wird dann in seinem integrierten Textkanal gepostet.
- „**Panel-Kanal erstellen**“ erstellt einen Kanal `#discon`, der für `@everyone` unsichtbar ist. Öffnen Sie ihn anschließend für die Rollen Ihres Teams.

### Status-Sprachkanal <span className="badge-premium">Premium</span> {#voice}

<PremiumCard only compact>

Ein Sprachkanal, dessen Name die aktuelle Stufe anzeigt, auf einen Blick in der Kanalliste sichtbar: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Niemand kann ihm beitreten. „**Status-Kanal erstellen**“ erstellt ihn neben dem Panel-Kanal, mit denselben Berechtigungen.

Discord begrenzt das Umbenennen eines Kanals auf etwa 2 Mal alle 10 Minuten. Wechseln Sie schneller die Stufe, kann der Name des Sprachkanals hinterherhinken: Verlassen Sie sich dann auf das Panel.

</PremiumCard>

## <BotIcon name="Display" />Das DISCON-Panel {#panel}

Das Panel ist eine Nachricht im gewählten Kanal. Es zeigt die aktuelle Stufe, die Legende der fünf Stufen mit ihren Auswirkungen auf Ihren Server und fünf Stufen-Schaltflächen. Seine Farbe folgt der aktuellen Stufe.

Um die Stufe zu ändern, klicken Sie auf die entsprechende Schaltfläche. Kann die Stufe nur teilweise angewendet werden (Captcha nicht eingerichtet, Community-Modus fehlt, Berechtigung fehlt), weist Sie eine Warnung darauf hin, die nur Sie sehen.

Das DISCON-Panel ist außerdem der [reservierte Platz von `/display staff`](./display.mdx#staff): Sie können dort über `/display staff` Blöcke hinzufügen, aber sein Kanal wird ausschließlich in der DISCON-Konfiguration eingestellt.

## <BotIcon name="Logs" />Logs des DISCON {#logs}

Jeder Stufenwechsel wird in Ihren [Server-Logs](./moderation.mdx#logs) festgehalten, mit dem Mitglied, das ihn vorgenommen hat:

- „Die **Gefahrenstufe** wurde von @Moderator von 5 auf 3 angehoben.“
- „Die **Gefahrenstufe** wurde von @Moderator von 3 auf 5 gesenkt.“

## Häufig gestellte Fragen {#faq}

### Wie sperre ich einen ganzen Discord-Server während eines Raids?

Stellen Sie den DISCON im Panel oder in `/settings` auf Stufe 1. `@everyone` kann dann weder schreiben, reagieren, im Sprachkanal sprechen noch Befehle nutzen, und die Berechtigungen werden beim Herunterstufen identisch wiederhergestellt. Um nur bestimmte Kanäle zu schließen, verwenden Sie [`/lock`](./channel-lock.md).

### Welche DISCON-Stufe soll ich wählen?

Bleiben Sie auf Stufe 5, wenn alles ruhig ist, und gehen Sie aus Vorsicht auf Stufe 4. Auf Stufe 3 bestehen alle Neuankömmlinge das Captcha, und die privaten Nachrichten sind geschlossen. Auf Stufe 2 kommt niemand mehr herein, wenn das Captcha eingerichtet ist. Stufe 1 hindert zusätzlich `@everyone` am Schreiben.

### Ist der DISCON kostenlos?

Ja, das Panel und die fünf Stufen sind kostenlos. Der Status-Sprachkanal ist [Premium](/premium) vorbehalten, ebenso die Aktion „**Ankömmlinge kicken**“ des Auto RaidMode, nützlich auf den Stufen 2 und 1, wenn Sie kein Captcha haben.

### Wer kann die DISCON-Stufe ändern?

Jede Person, die den Panel-Kanal sieht. Die Schaltflächen prüfen keine Berechtigung: Der dem Team vorbehaltene Kanal dient als Filter. Administratoren können die Stufe auch über `/settings` ändern.

### Ändert sich die DISCON-Stufe während eines Raids automatisch?

Nein. Der DISCON wird immer von Ihrem Team gesteuert. Der [Auto RaidMode](./raid-mode.md) bleibt der automatische Schutz gegen Beitrittswellen.

### Was passiert, wenn man auf Stufe 5 zurückgeht?

Wir stellen die mittlere Verifizierung wieder her und machen rückgängig, was der DISCON aktiviert hatte: Captcha, Captcha-Modus, DM-Sperre, Raid-Modus und Sperrung. Was Sie selbst vor dem Hochstufen aktiviert hatten, bleibt bestehen.

### Funktioniert Stufe 2 ohne Captcha?

Ja, aber sie aktiviert dann den Raid-Modus, der Neuankömmlinge nur kickt, wenn die Aktion des Auto RaidMode „Neuankömmlinge kicken“ lautet. Damit Stufe 2 alle zurückhält, konfigurieren Sie das Captcha.

### Warum können manche Mitglieder auf Stufe 1 noch schreiben?

Die Sperrung entzieht nur der Rolle `@everyone` das Wort. Eine Beitrittsrolle oder eine Kanalberechtigung, die das Schreiben erlaubt, gibt es trotzdem zurück. Die DISCON-Konfiguration listet diese Zugänge auf, damit Sie sie entfernen können.

### Ist der Status-Sprachkanal verpflichtend?

Nein, er ist optional und Premium vorbehalten. Das Panel genügt, um die Stufe zu steuern und anzuzeigen.
