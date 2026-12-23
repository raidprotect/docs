---
title: Backups
description: "Sichern Sie Ihren Discord-Server mit RaidProtect (Kanäle, Rollen, Berechtigungen, Einstellungen, Emojis), stellen Sie ihn nach einem Raid wieder her und machen Sie die Änderungen eines Mitglieds mit wenigen Klicks rückgängig."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ein Raid, ein gehacktes Team-Konto oder eine Fehlbedienung? Mit `/backup` bringen Sie Ihren Server wieder in den alten Zustand, ohne alles von Hand neu aufzubauen.

| Ihre Situation | Was zu tun ist |
| --- | --- |
| Ein Mitglied hat alles zerstört, oder ein Kanal wurde versehentlich gelöscht | [Rückgängig machen](#undo): Nur die gewählten Änderungen werden zurückgenommen. |
| Der ganze Server ist betroffen | [Ein Backup wiederherstellen](#restore): Der Server kehrt zum Zustand eines bestimmten Tages zurück. |
| Sie planen eine große Änderung | [Ein Backup erstellen](#create), bevor Sie anfangen. |

## ❓ Wie funktioniert das? {#working}

RaidProtect hält zwei Dinge für Sie fest:

- **Den Zustand des Servers** von vor 2 Tagen: Das ist das [automatische Backup](#automatic). Es startet mit Ihrem ersten `/backup`.
- **Jede Änderung seitdem**, mit Urheber und Datum: Damit können Sie [rückgängig machen](#undo). Sie müssen nichts aktivieren.

Dazu kommen Ihre eigenen Backups. RaidProtect stellt nie von selbst etwas wieder her: Eine **Vorschau** zeigt, was sich ändern wird, und nichts passiert, bevor Sie bestätigt haben.

Alles läuft über `/backup` oder über `/settings` > Werkzeuge > Backups. Klicken Sie auf die Schaltflächen, um es auszuprobieren:

<Settings start="backup" />

## 💾 Ein Backup erstellen {#create}

1. Klicken Sie in `/backup` auf „**Erstellen**“.
2. Geben Sie ihm einen Namen und senden Sie ab.

Es bleibt erhalten, bis Sie es löschen. Sie haben Anspruch auf **1 Backup**, oder auf **5** mit <PremiumTag />

| Gesichert | Nicht gesichert |
| --- | --- |
| Kategorien, Kanäle und ihre Berechtigungen | Die Nachrichten |
| Rollen, ihre Berechtigungen und ihre Reihenfolge | Die Mitglieder und ihre Rollen |
| Servereinstellungen | |
| Emojis, Sticker und Sounds | |

### Die Details eines Backups {#card}

Klicken Sie auf „**Öffnen**“, um zu sehen, was ein Backup enthält und was sich seitdem auf dem Server geändert hat. Über das Menü „**…**“ benennen Sie es um oder löschen es.

## 🕒 Das automatische Backup {#automatic}

Es gibt eines pro Server. Es rückt jeden Tag weiter, damit Sie immer einen aktuellen Zustand zur Hand haben, auch wenn Sie nie ein Backup erstellt haben.

**Öffnen Sie `/backup` jetzt einmal**: Damit startet es.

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

## ⏪ Rückgängig machen {#undo}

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

Die drei Filter lassen sich kombinieren. Für einen genauen Zeitraum klicken Sie auf „**Daten wählen…**“ und schreiben ganz einfach `14.12.2026 18:00`, `gestern 18 Uhr` oder `vor 3 Stunden`.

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
Ein neu erstellter Kanal kommt **ohne seine Nachrichten** zurück. Ein neu erstellter Webhook bekommt eine neue Adresse: Ersetzen Sie die alte überall, wo Sie sie verwendet haben.
:::

<details>
<summary>Eine angehakte Änderung fehlt in der Vorschau?</summary>

Die Vorschau sagt, wie viele Änderungen ausgelassen werden und warum:

- Der Server ist bereits wie vorher.
- Der geänderte Kanal oder die geänderte Rolle existiert nicht mehr: Haken Sie auch ihr Löschen an, um sie zurückzuholen.
- Die Rolle steht über der Rolle von RaidProtect: Schieben Sie die Rolle von RaidProtect nach oben und klicken Sie dann auf „**Aktualisieren**“.
- Es fehlen Informationen, um sie rückgängig zu machen.

</details>

<details>
<summary>Die Liste der Änderungen ist leer?</summary>

RaidProtect liest die Änderungen aus dem Audit-Log von Discord: Es braucht dafür die Berechtigung „**Audit-Log anzeigen**“. Sie müssen die [Logs](./logs.md) nicht aktivieren.

</details>

## ♻️ Ein Backup wiederherstellen {#restore}

1. Klicken Sie in `/backup` neben einem Backup auf „**Öffnen**“ und dann auf „**Wiederherstellen**“.
2. Wählen Sie einen [Modus](#modes).
3. Lesen Sie die Vorschau und bestätigen Sie.

<Settings start="backupRestore" />

### Welchen Modus wählen? {#modes}

| Modus | Erstellt Fehlendes neu | Setzt Geändertes zurück | Löscht Neues |
| --- | :---: | :---: | :---: |
| **Fehlendes neu erstellen** | ✅ | ❌ | ❌ |
| **Neu erstellen und angleichen** | ✅ | ✅ | ❌ |
| **Server ersetzen** | ✅ | ✅ | ✅ |

Im Zweifel bleiben Sie bei „**Neu erstellen und angleichen**“: Es wird nichts gelöscht.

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
| Ein Kanal legt „**Berechtigungen verwalten**“ fest | Geben Sie RaidProtect die Berechtigung „**Administrator**“: Discord verlangt es. |
| Es ist die Rolle eines Bots oder der Boosts | Nichts: Nur Discord kann sie neu erstellen. |

RaidProtect löscht nie seine eigenen Rollen, auch nicht den Regelkanal und den Updates-Kanal eines Community-Servers.

</details>

<details>
<summary>Die Vorschau spricht von gefährlichen Berechtigungen?</summary>

Eine Rolle bekommt sensible Berechtigungen, manchmal sogar **alle Mitglieder des Servers** (@everyone). Fahren Sie nur fort, wenn Sie wissen, woher sie kommen.

</details>

<details>
<summary>Ein Emoji oder ein Bild ist nicht zurückgekommen?</summary>

RaidProtect kopiert keine Bilder. Sie kommen zurück, solange Discord die Originaldatei behält. Andernfalls steht es im Ergebnis.

</details>

## ⏳ Während des Vorgangs {#progress}

RaidProtect führt die Änderungen eine nach der anderen aus. Sie können die Nachricht schließen: Alles läuft weiter, und die Zusammenfassung erscheint in den [Logs von RaidProtect](./moderation.mdx#logs). Sie können auch abbrechen, aber was schon erledigt ist, bleibt.

<details>
<summary>Warum startet es nicht sofort?</summary>

Pro Server läuft nur ein Vorgang gleichzeitig, und eine Warteschlange wird von allen Servern geteilt. Ein Server, der in einer Stunde schon viele Änderungen gemacht hat, wartet ebenfalls ein wenig: Der Bildschirm nennt die Startzeit, und alles beginnt ohne Ihr Zutun. [Premium](/de/premium)-Server werden vorgezogen und sind schneller.

</details>

<details>
<summary>Im Ergebnis stehen Fehlschläge?</summary>

Das Ergebnis nennt den Grund für jeden Fehlschlag. Beheben Sie, was blockiert, und starten Sie die Vorschau erneut: Sie zeigt nur, was noch zu tun bleibt.

</details>

### Ihre RaidProtect-Einstellungen folgen {#rewire}

Ein Log-Kanal oder eine Jail-Rolle wurde gelöscht und neu erstellt? RaidProtect verwendet die neue Version, ohne dass Sie etwas einstellen müssen. Einzige Ausnahme: Wenn der Kanal des [Captchas](./captcha.md) verschwunden war, aktivieren Sie das Captcha in `/settings` erneut.

## 🔐 Wer kann wiederherstellen? {#access}

Standardmäßig kann **nur der Inhaber des Servers** wiederherstellen, rückgängig machen oder ein Backup löschen. Er kann es in `/backup` > „**Wer wiederherstellen kann**“ für alle Administratoren freigeben.

Administratoren können immer ein Backup erstellen und die Liste der Änderungen sehen.

:::warning
Ein gehacktes Administrator-Konto könnte den ganzen Server ersetzen. Öffnen Sie die Wiederherstellung nur, wenn Sie jedem Administrator vertrauen.
:::

## 📜 Verlauf {#history}

Die Schaltfläche „**Verlauf**“ in `/backup` zeigt die letzten 10 Wiederherstellungen und Rückgängigmachungen: wer, wann und das Ergebnis. Die [Logs des Servers](./logs.md) halten außerdem jedes erstellte oder gelöschte Backup fest.
