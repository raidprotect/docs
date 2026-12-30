---
title: "Discord-Server-Backup: erstellen und wiederherstellen"
heading: "Backups: Ihren Server nach einem Problem wiederherstellen"
sidebar_label: Backups
description: "Sichern Sie Ihren Discord-Server mit RaidProtect, stellen Sie ihn nach einem Raid wieder her und machen Sie Änderungen eines Mitglieds rückgängig."
keywords: ["Backup", "Server wiederherstellen", "gelöschten Kanal wiederherstellen", "gelöschte Kanäle", "Nuke", "Server zerstört", "böser Mod", "Server kopieren", "rückgängig machen"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Ein Raid, ein [gehacktes Teamkonto](/learn/hacked-account) oder ein Fehlgriff? Mit dem Backup von RaidProtect setzen Sie Ihren Discord-Server wieder auf den alten Stand, ohne alles von Hand neu zu machen.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Wofür:** Ihre Kanäle, Rollen und deren Berechtigungen nach einem Raid oder einem Fehler zurückholen.
- <BotIcon name="Time" />**Standard:** Eine automatische Sicherung lässt Sie 2 Tage zurückgehen. Sie startet bei Ihrem ersten `/backup`.
- <BotIcon name="Settings" />**Wo zu finden:** `/backup` oder <SettingsPath to={['Werkzeuge', 'Backups']} />

</InBrief>

| Ihre Situation | Was zu tun ist |
| --- | --- |
| Ein Mitglied hat [alles kaputt gemacht](/learn/discord-nuke), oder ein Kanal wurde versehentlich gelöscht | [Rückgängig machen](#undo): Nur die gewählten Änderungen werden zurückgenommen. |
| Der ganze Server ist betroffen | [Ein Backup wiederherstellen](#restore): Der Server kehrt zum Zustand eines bestimmten Tages zurück. |
| Sie planen eine große Änderung | [Ein Backup erstellen](#create), bevor Sie anfangen. |

## <BotIcon name="Info" />Wie funktioniert das? {#working}

RaidProtect bewahrt zwei Dinge für Sie auf:

- **Den Zustand des Servers** von vor 2 Tagen: Das ist die [automatische Sicherung](#automatic). Sie startet bei Ihrem ersten `/backup`.
- **Jede Änderung seitdem**, mit Urheber und Datum: Dadurch können Sie [rückgängig machen](#undo). Nichts zu aktivieren.

Sie können eigene Backups hinzufügen. RaidProtect stellt nie von selbst etwas wieder her: Eine **Vorschau** zeigt, was sich ändern wird, und nichts bewegt sich, bis Sie bestätigt haben.

<Command name="/backup" />

Alles läuft über diesen Befehl. Klicken Sie auf die Schaltflächen, um es auszuprobieren:

<Settings start="backup" />

## <BotIcon name="Backup" />Ein Backup erstellen {#create}

1. Klicken Sie in `/backup` auf „**Erstellen**“.
2. Geben Sie ihm einen Namen und senden Sie ab.

Es wird aufbewahrt, bis Sie es löschen. Sie haben Anspruch auf **1 Backup**, oder auf **5** mit <PremiumTag />.

| Gesichert | Nicht gesichert |
| --- | --- |
| Kategorien, Kanäle und ihre Berechtigungen | Die Nachrichten |
| Rollen, ihre Berechtigungen und ihre Reihenfolge | Die Mitglieder und ihre Rollen |
| Servereinstellungen | |
| Emojis, Sticker und Sounds | |

### Die Details eines Backups {#card}

Klicken Sie auf „**Öffnen**“, um zu sehen, was ein Backup enthält und was sich seitdem auf dem Server geändert hat. Über das Menü „**…**“ benennen Sie es um oder löschen es.

## <BotIcon name="Time" />Die automatische Sicherung {#automatic}

Es gibt eines pro Server. Es rückt jeden Tag weiter, damit Sie immer einen aktuellen Zustand zur Hand haben, auch wenn Sie nie ein Backup erstellt haben.

**Öffnen Sie `/backup` gleich einmal**: Dadurch startet sie.

| | Ohne Premium | <PremiumTag /> |
| --- | --- | --- |
| Sie können zurückgehen auf | 2 Tage | 30 Tage |

- Es zählt nicht zu Ihrem Backup-Limit.
- Wird RaidProtect während eines Raids gekickt, finden Sie es nach der erneuten Einladung wieder. Das funktioniert nur, wenn `/backup` schon einmal geöffnet wurde.
- Wird es erst nach einem Raid zum ersten Mal geöffnet, zeigt es trotzdem den Server von vor den Änderungen der letzten 2 Tage (30 mit Premium).

<details>
<summary>Warum zeigt das Menü „Wird vorbereitet“?</summary>

RaidProtect liest Ihren Server, direkt nachdem `/backup` zum ersten Mal geöffnet wurde. Warten Sie einige Augenblicke und öffnen Sie das Menü dann erneut.

</details>

## <BotIcon name="Rollback" />Rückgängig machen {#undo}

Beim Rückgängigmachen werden **nur die Änderungen zurückgenommen, die Sie auswählen**. Der Rest des Servers bleibt unberührt.

1. Öffnen Sie in `/backup` die „**Automatische Sicherung**“.
2. Filtern Sie bei Bedarf nach Mitglied, Zeitraum oder Typ und klicken Sie dann auf „**Änderungen ansehen**“.
3. Haken Sie die Änderungen an, die zurückgenommen werden sollen. Mit einem Filter sind sie schon angehakt.
4. Klicken Sie auf „**Vorschau ansehen**“, um zu prüfen, was sich ändern wird.
5. Klicken Sie auf „**Rückgängig machen**“.

<Settings start="backupAuto" />

### Nach einem gehackten Konto {#undo-member}

1. **Entziehen Sie dem Mitglied seine Berechtigungen, oder bannen Sie es.** Sonst kann es von vorn beginnen, während RaidProtect repariert.
2. Wählen Sie unter „**Nach Mitglied filtern**“ sein Konto.
3. Geben Sie unter „**Nach Zeitraum filtern**“ an, wann alles begonnen hat.

Alles, was es seitdem geändert hat, ist bereits angehakt: Sie müssen nur noch die Vorschau prüfen.

### Die Filter {#undo-filters}

Die drei Filter lassen sich kombinieren. Für einen genauen Zeitraum klicken Sie auf „**Daten wählen…**“ und schreiben zum Beispiel `14.12.2026 18:00`, `gestern 18 Uhr` oder `vor 3 Stunden`.

Ein Rückgängigmachen nimmt **höchstens 500 Änderungen** zurück. Darüber hinaus starten Sie ein zweites oder [stellen ein Backup wieder her](#restore).

### Was sich rückgängig machen lässt {#undo-kinds}

| Lässt sich rückgängig machen | Lässt sich nicht rückgängig machen |
| --- | --- |
| Erstellte, gelöschte oder geänderte Kanäle, Kategorien und Rollen | Gelöschte Nachrichten |
| Servereinstellungen | Gekickte oder gebannte Mitglieder |
| Emojis, Sticker, Sounds, Webhooks und Events | Entfernte Bots und Integrationen |
| Einem Mitglied gegebene oder entzogene Rollen, Spitznamen | Gelöschte Einladungen, Threads und AutoMod-Regeln |
| Hinzugefügte Bots, Einladungen, Threads und AutoMod-Regeln | |

:::warning
Ein neu erstellter Kanal kommt **ohne seine Nachrichten** zurück. Ein neu erstellter [Webhook](/learn/discord-webhook) ändert seine Adresse: Ersetzen Sie die alte überall, wo Sie sie verwendet haben.
:::

<details>
<summary>Eine angehakte Änderung fehlt in der Vorschau?</summary>

Die Vorschau nennt, wie viele Änderungen ausgelassen werden und warum:

- Der Server ist schon wie zuvor;
- der geänderte Kanal oder die geänderte Rolle existiert nicht mehr: Haken Sie auch ihre Löschung an, um sie zurückzuholen;
- die Rolle steht über der von RaidProtect: Schieben Sie die Rolle von RaidProtect nach oben und klicken Sie dann auf „**Aktualisieren**“;
- Es fehlen Informationen, um sie rückgängig zu machen.

</details>

<details>
<summary>Die Liste der Änderungen ist leer?</summary>

RaidProtect liest die Änderungen im Aktionsprotokoll von Discord: Es braucht die Berechtigung „**Server-Logs ansehen**“. Sie müssen die [Logs](./logs.md) nicht aktivieren.

</details>

## <BotIcon name="Refresh" />Ein Backup wiederherstellen {#restore}

1. Klicken Sie in `/backup` neben einem Backup auf „**Öffnen**“ und dann auf „**Wiederherstellen**“.
2. Wählen Sie einen [Modus](#modes).
3. Lesen Sie die Vorschau und bestätigen Sie.

<Settings start="backupRestore" />

### Welchen Modus wählen? {#modes}

| Modus | Erstellt Fehlendes neu | Setzt Geändertes zurück | Löscht Neues |
| --- | :---: | :---: | :---: |
| **Fehlendes neu erstellen** | Ja | Nein | Nein |
| **Neu erstellen und zurücksetzen** | Ja | Ja | Nein |
| **Server ersetzen** | Ja | Ja | Ja |

Im Zweifel behalten Sie „**Neu erstellen und zurücksetzen**“: Nichts wird gelöscht.

:::danger
„**Server ersetzen**“ lässt sich nicht rückgängig machen. Ein gelöschter Kanal verliert seine Nachrichten, und eine gelöschte Rolle wird ihren Mitgliedern entzogen. RaidProtect bittet Sie deshalb, vor dem Start den Namen des Servers abzutippen.
:::

### Nur einen Teil wiederherstellen {#partial}

In der Vorschau können Sie im Menü „**Elemente**“ nur bestimmte Rollen, Kanäle oder Kategorien wählen. Emojis, Sticker, Sounds und Bilder des Servers kommen nur bei einer vollständigen Wiederherstellung zurück.

<details>
<summary>Die Vorschau sagt, ein Element lasse sich nicht wiederherstellen?</summary>

| Was blockiert | Was zu tun ist |
| --- | --- |
| Die Rolle steht über der Rolle von RaidProtect | Schieben Sie die Rolle von RaidProtect nach oben und klicken Sie dann auf „**Aktualisieren**“. |
| Die Rolle steht über Ihrer | Fragen Sie den Inhaber oder ein Mitglied, das weiter oben steht. |
| RaidProtect hat die Berechtigung nicht, die es zurückgeben soll | Geben Sie sie der Rolle von RaidProtect. |
| Ein Kanal stellt „**Berechtigungen verwalten**“ ein | Geben Sie RaidProtect die Berechtigung „**Administrator**“: Discord verlangt das. |
| Es ist die Rolle eines Bots oder der Boosts | Nichts: Nur Discord kann sie neu erstellen. |

RaidProtect löscht nie seine eigenen Rollen, auch nicht den Regelkanal und den Updates-Kanal eines Community-Servers.

</details>

<details>
<summary>Die Vorschau spricht von gefährlichen Berechtigungen?</summary>

Eine Rolle bekommt sensible Berechtigungen, manchmal sogar **alle Mitglieder des Servers** (`@everyone`). Fahren Sie nur fort, wenn Sie wissen, woher sie kommen.

</details>

<details>
<summary>Ein Emoji oder ein Bild ist nicht zurückgekommen?</summary>

RaidProtect kopiert keine Bilder. Sie kommen zurück, solange Discord die Originaldatei behält. Andernfalls steht es im Ergebnis.

</details>

## <BotIcon name="Activity" />Während des Vorgangs {#progress}

RaidProtect führt die Änderungen eine nach der anderen aus. Sie können die Nachricht schließen: Alles läuft weiter, und die Zusammenfassung kommt in die [Logs von RaidProtect](./moderation.mdx#logs). Sie können auch abbrechen, aber was schon erledigt ist, bleibt.

<details>
<summary>Warum startet es nicht sofort?</summary>

Pro Server läuft jeweils nur ein Vorgang, und eine Warteschlange wird von allen Servern geteilt. Ein Server, der in einer Stunde schon viele Änderungen gemacht hat, wartet ebenfalls etwas: Der Bildschirm nennt die Startzeit, und alles startet ohne Ihr Zutun. [Premium](/premium)-Server werden vorgezogen und sind schneller.

</details>

<details>
<summary>Im Ergebnis stehen Fehlschläge?</summary>

Das Ergebnis nennt den Grund jedes Fehlschlags. Beheben Sie, was blockiert, und starten Sie dann die Vorschau erneut: Sie zeigt nur, was noch zu tun ist.

</details>

### Ihre RaidProtect-Einstellungen folgen {#rewire}

Ein gelöschter und neu erstellter Log-Kanal oder eine Jail-Rolle? RaidProtect nutzt die neue Version, ohne dass Sie etwas einstellen müssen. Einzige Ausnahme: Ist der Kanal des [Captchas](./captcha.md) verschwunden, aktivieren Sie das Captcha in `/settings` erneut.

## <BotIcon name="Key" />Wer darf wiederherstellen? {#access}

Standardmäßig kann **nur der Inhaber des Servers** wiederherstellen, rückgängig machen oder ein Backup löschen. Er kann es in `/backup` > „**Wer wiederherstellen kann**“ für alle Administratoren freigeben.

Administratoren können immer ein Backup erstellen und die Liste der Änderungen sehen.

:::warning
Ein gehacktes Administrator-Konto könnte den ganzen Server ersetzen. Öffnen Sie die Wiederherstellung nur, wenn Sie jedem Administrator vertrauen.
:::

## <BotIcon name="AuditLogs" />Verlauf {#history}

Die Schaltfläche „**Verlauf**“ in `/backup` zeigt die 10 letzten Wiederherstellungen und Rücknahmen: wer, wann und das Ergebnis. Die [Logs des Servers](./logs.md) halten auch jedes erstellte oder gelöschte Backup fest.

## Häufig gestellte Fragen {#faq}

### Wie stelle ich einen gelöschten Discord-Kanal wieder her?

Geben Sie `/backup` ein und öffnen Sie die „**Automatische Sicherung**“. Klicken Sie auf „**Änderungen ansehen**“, haken Sie die Löschung des Kanals an, prüfen Sie die Vorschau und klicken Sie dann auf „**Rückgängig machen**“. Der Kanal wird mit seinen Berechtigungen neu erstellt, aber ohne seine Nachrichten. Sie können 2 Tage zurückgehen, 30 mit [Premium](/premium). Standardmäßig kann [nur der Serverinhaber](#access) das tun.

### Kann man die Nachrichten eines gelöschten Discord-Kanals wiederherstellen?

Nein. Ein Backup enthält die Kanäle, Rollen, Berechtigungen und Einstellungen des Servers, nie die Nachrichten. Ein neu erstellter Kanal kommt leer zurück.

### Wie erstelle ich ein Backup meines Discord-Servers?

Geben Sie `/backup` ein, klicken Sie auf „**Erstellen**“, geben Sie dem Backup einen Namen und senden Sie ab. Es wird aufbewahrt, bis Sie es löschen. Zusätzlich aktualisiert RaidProtect jeden Tag eine automatische Sicherung, sobald Sie `/backup` einmal geöffnet haben.

### Was tun, wenn ein Teamkonto gehackt wurde?

Entziehen Sie dem Mitglied zuerst seine Berechtigungen oder bannen Sie es. Öffnen Sie dann in `/backup` die „**Automatische Sicherung**“ und filtern Sie die Änderungen auf dieses Mitglied: So können Sie [alles rückgängig machen, was es geändert hat](#undo-member), ohne den Rest des Servers anzufassen.

### Ist das Server-Backup kostenlos?

Ja. Sie haben Anspruch auf 1 selbst erstelltes Backup, zusätzlich zur automatischen Sicherung, die 2 Tage zurückreicht. Mit [Premium](/premium) erhalten Sie 5 Backups und 30 Tage, und Ihre Vorgänge werden in der Warteschlange vorgezogen.
