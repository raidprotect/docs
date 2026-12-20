---
title: Backups
description: "Die Backups von RaidProtect sichern die Struktur Ihres Discord-Servers (Kanäle, Rollen, Berechtigungen, Einstellungen, Emojis) und stellen sie nach einem Raid oder einem Fehler mit wenigen Klicks wieder her."
---

Ein **Backup** hält die Struktur Ihres Servers zu einem bestimmten Zeitpunkt fest: Kategorien, Kanäle, Rollen, Kanalberechtigungen, Servereinstellungen, Emojis, Sticker und Sounds. Nach einem Raid, einem gehackten Team-Konto oder einer Fehlbedienung stellen Sie es über Discord wieder her: RaidProtect erstellt neu, was fehlt, oder versetzt den ganzen Server in den früheren Zustand zurück.

## ⚙️ Backups öffnen {#open}

1. Führen Sie den Befehl `/backup` aus, oder den [Befehl `/settings`](../setup.md#settings) und öffnen Sie dann den Tab „**Werkzeuge**“.
2. Klicken Sie in `/settings` neben „**Backups**“ auf „**Konfigurieren**“.

Das Menü listet die Backups des Servers auf, jeweils mit Name, Datum, Anzahl der Kanäle und Rollen, ihrer ID (zum Beispiel `b_4J3`) und der Person, die sie erstellt hat. Ein Symbol folgt dem Namen eines Backups, wenn sich der Server seitdem geändert hat. Das Menü zeigt außerdem, [wer wiederherstellen darf](#access), und den [Verlauf der Wiederherstellungen](#history).

Zum Erstellen und Umbenennen eines Backups ist die Berechtigung „**Administrator**“ nötig. Löschen dürfen es nur diejenigen, die es [wiederherstellen](#access) dürfen.

## 💾 Ein Backup erstellen {#create}

1. Klicken Sie in `/backup` auf „**Erstellen**“.
2. Geben Sie ihm einen Namen oder lassen Sie das Feld leer, dann heißt es „Backup“: Das Datum steht immer daneben.

Ein Backup wird aufbewahrt, bis Sie es löschen.

**Limits:** 1 Backup ohne Premium, 5 mit [Premium](/de/premium). Ist das Limit erreicht, löschen Sie ein Backup, um ein neues zu erstellen.

| Im Backup enthalten | Nicht enthalten |
| --- | --- |
| Kategorien und Kanäle, mit ihren Berechtigungen (Overrides) | Nachrichten |
| Rollen, mit ihren Berechtigungen und ihrer Reihenfolge | Mitglieder und ihre Rollen |
| Servereinstellungen (Name, Benachrichtigungen, Systemkanäle...) | Der Besitz des Servers |
| Emojis, Sticker und Sounds | Dateien, die Discord nicht mehr aufbewahrt |

RaidProtect kopiert keine Bilder: Ein Emoji, ein Sticker, ein Sound oder das Server-Icon kommt zurück, solange Discord die Originaldatei aufbewahrt. Andernfalls sagt es das Ergebnis der Wiederherstellung.

## 🔎 Die Details eines Backups {#card}

Klicken Sie neben einem Backup auf „**Öffnen**“, um sein Datum, die Person, die es erstellt hat, und seinen Inhalt (Kategorien, Kanäle, Rollen) zu sehen.

Der Bereich „**Seit diesem Backup**“ zählt, was sich seitdem auf dem Server geändert hat: erstellte, gelöschte oder geänderte Kanäle und Rollen, geänderte Servereinstellungen, geänderte Reihenfolge der Kanäle oder Rollen, geänderte Emojis, Sticker und Sounds.

Drei Schaltflächen:

- „**Wiederherstellen**“ öffnet die [Vorschau der Wiederherstellung](#restore), im Modus „**Neu erstellen und angleichen**“. Ein Mitglied, das nicht wiederherstellen darf, sieht über dem Backup, warum, und die Schaltfläche ist ausgegraut.
- „**Umbenennen**“ ändert den Namen.
- „**Löschen**“ entfernt das Backup nach einer Bestätigung. Ein gelöschtes Backup lässt sich nicht wiederfinden. Nur wer wiederherstellen darf, hat diese Schaltfläche.

## ♻️ Ein Backup wiederherstellen {#restore}

Eine Wiederherstellung beginnt immer mit einer **Vorschau**: RaidProtect vergleicht den Server mit dem Backup und listet auf, was es tun wird, ohne etwas zu ändern.

### Drei Modi {#modes}

Wählen Sie den Modus im Menü „**Modus**“ der Vorschau:

| Modus | Was RaidProtect tut |
| --- | --- |
| **Fehlendes neu erstellen** | Erstellt die gelöschten Kategorien, Kanäle, Rollen, Emojis, Sticker und Sounds neu. Nichts wird gelöscht oder umbenannt: Was seit dem Backup erstellt wurde, bleibt erhalten. |
| **Neu erstellen und angleichen** | Erstellt Fehlendes neu und setzt Vorhandenes so zurück, wie es im Backup ist: Namen, Berechtigungen, Reihenfolge der Kanäle und Rollen, Servereinstellungen. Nichts wird gelöscht. |
| **Server ersetzen** | Gleicht den Server mit dem Backup ab: erstellt Fehlendes neu, setzt Geändertes zurück, löscht, was seitdem erstellt wurde, und stellt die Reihenfolge der Kanäle und Rollen wieder her. Auch das Icon, das Banner und die Bilder des Servers kommen zurück. |

Um den Server zu ersetzen, geben Sie seinen Namen ein und klicken Sie dann auf „**Bestätigen**“ oder auf „**Server unverändert lassen**“, um darauf zu verzichten.

:::danger
Ein Ersetzen lässt sich nicht rückgängig machen. Ein gelöschter Kanal verliert seine Nachrichten, und eine gelöschte Rolle wird ihren Mitgliedern entzogen.
:::

### Nur einen Teil wiederherstellen {#partial}

In der Vorschau beschränkt das Menü „**Elemente**“ die Wiederherstellung auf die Rollen, Kanäle und Kategorien, die Sie auswählen. Ein Kanal bringt seine Kategorie mit. Der Rest des Servers bleibt unberührt.

Emojis, Sticker, Sounds und Bilder des Servers kommen nur bei einer vollständigen Wiederherstellung zurück.

### Was die Vorschau meldet {#blocked}

Bevor irgendetwas startet, sagt die Vorschau, was nicht möglich sein wird:

- Eine Rolle oberhalb der Rolle von RaidProtect kann weder neu erstellt noch geändert oder gelöscht werden. Verschieben Sie die Rolle von RaidProtect nach oben und klicken Sie dann auf „**Aktualisieren**“;
- Eine Rolle oberhalb Ihrer höchsten Rolle kann von Ihnen weder neu erstellt noch geändert oder gelöscht werden. Der Serverbesitzer oder ein höher platziertes Mitglied kann es tun;
- Die Rollen von RaidProtect behalten ihre aktuellen Berechtigungen und werden nie gelöscht;
- Die Rolle eines Bots, einer Integration oder der Boosts wird nicht neu erstellt: Nur Discord erstellt sie;
- Ein Community-Server behält immer seinen Regelkanal und seinen Kanal für Updates;
- RaidProtect vergibt keine Berechtigung, die es selbst nicht hat, und entzieht keine Berechtigung, die es nicht hat;
- Wenn Kanäle in ihren Overrides „**Berechtigungen verwalten**“ festlegen, braucht RaidProtect die Berechtigung „**Administrator**“: Discord erlaubt das nur einem Administrator. Geben Sie sie der Rolle von RaidProtect unter Servereinstellungen > Rollen und starten Sie die Vorschau dann erneut.

Die Vorschau warnt auch, wenn eine neu erstellte oder geänderte Rolle gefährliche Berechtigungen erhalten wird, vor allem wenn **alle Mitglieder des Servers** (@everyone) sie erhalten. Fahren Sie nur fort, wenn Sie wissen, woher diese Berechtigungen kommen.

Sie sagt auch, wann ein neu erstellter Kanal leer sein wird und welche Einstellungen von RaidProtect dem Neuerstellten folgen.

### Die Einstellungen von RaidProtect folgen {#rewire}

Wird ein von RaidProtect verwendeter Kanal oder eine Rolle neu erstellt, wechselt die Einstellung, die darauf verwies, zur neu erstellten Version: Jail-Rolle oder Mute-Rolle der [Sanktionen](./sanctions.mdx), Kanäle der [Logs](./logs.md), Kanal und Rolle des [Captchas](./captcha.md), vom [Anti-Spam](./anti-spam.mdx) und von [Automod](./automod.md) ignorierte Rollen und Kanäle und die übrigen. Das Ergebnis nennt, wie viele Einstellungen gefolgt sind.

Wenn der Captcha-Kanal verschwunden war, wurde das Captcha deaktiviert: Aktivieren Sie es in `/settings` wieder.

### Während der Wiederherstellung {#progress}

RaidProtect macht etwa eine Änderung pro Sekunde, Schritt für Schritt: Rollen, Kategorien und Kanäle, Kanalberechtigungen, Reihenfolge, Servereinstellungen, dann Emojis, Sticker und Sounds. Die Wiederherstellung läuft weiter, wenn Sie die Nachricht schließen. Die Zusammenfassung erscheint in der Nachricht (nach höchstens 14 Minuten) und im Kanal der [RaidProtect-Logs](./moderation.mdx#logs), mit den Einzelheiten dessen, was getan wurde: neu erstellte, zurückgesetzte oder gelöschte Rollen und Kanäle, wiederhergestellte Reihenfolge…

- „**Wiederherstellung abbrechen**“ stoppt sie. Was schon erledigt ist, bleibt bestehen.
- Pro Server nur eine Wiederherstellung gleichzeitig.
- Wiederherstellungen laufen durch eine gemeinsame Warteschlange, in der Premium-Server vorgezogen werden.
- Ohne Premium eine Wiederherstellung alle 10 Minuten. Mit [Premium](/de/premium) keine Wartezeit.

Lehnt Discord mehrere Änderungen in Folge ab (zum Beispiel, weil RaidProtect eine Berechtigung entzogen wurde), stoppt die Wiederherstellung. Das Ergebnis listet die Fehlschläge und ihren Grund auf: Beheben Sie, was blockiert, und starten Sie dann die Vorschau erneut, um zu sehen, was noch fehlt.

## 🔐 Wer wiederherstellen darf {#access}

Eine Wiederherstellung erstellt Kanäle und Rollen neu, ändert oder löscht sie. Standardmäßig kann **nur der Serverbesitzer** eine starten.

Der Besitzer kann sie für Administratoren öffnen, über „**Wer wiederherstellen darf**“ in `/backup`:

| Auswahl | Wer wiederherstellt |
| --- | --- |
| **Nur der Besitzer** | Niemand außer dem Besitzer. Das ist die Standardeinstellung. |
| **Administratoren** | Der Besitzer und alle Administratoren des Servers. |

:::warning
Ein gehacktes Administratorkonto könnte den Server durch ein Backup ersetzen. Öffnen Sie die Wiederherstellung nur für Administratoren, denen Sie vertrauen.
:::

Nur wer ein Backup wiederherstellen darf, kann es auch löschen.

## 📜 Verlauf der Wiederherstellungen {#history}

Die Schaltfläche „**Verlauf**“ in `/backup` zeigt die letzten 10 Wiederherstellungen des Servers, von der neuesten zur ältesten: das verwendete Backup und den Modus, die Zahl der vorgenommenen Änderungen und der Fehlschläge, die Person, die sie gestartet hat, und wann.

Jede Wiederherstellung hat eine ID (zum Beispiel `r_8KQ2ZD`), die im Grund der Änderungen im Audit-Log von Discord steht.

Die [Server-Logs](./logs.md) halten jedes erstellte oder gelöschte Backup fest. Die Wiederherstellungen gehen in den Kanal der [RaidProtect-Logs](./moderation.mdx#logs).
