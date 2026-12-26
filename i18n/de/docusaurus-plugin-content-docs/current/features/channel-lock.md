---
title: "Discord Kanal sperren: /lock und /unlock"
heading: "Einen Kanal oder eine Kategorie sperren"
sidebar_label: Kanalsperre
description: "Sperren Sie einen Discord-Kanal oder eine ganze Kategorie mit /lock: Niemand kann mehr schreiben, so lange Sie wollen oder bis /unlock."
keywords: ["Schreiben verbieten", "Kanal sperren", "Kanal schließen", "lock", "unlock", "nur lesen"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : vorerst ausgeblendet */}

Ein Streit eskaliert, Spam, eine Ankündigung, die sichtbar bleiben soll? Mit `/lock` sperren Sie einen Discord-Kanal: Mitglieder können ihn weiter lesen, aber nicht mehr darin schreiben. Er wird mit `/unlock` wieder geöffnet oder von selbst nach der Dauer Ihrer Wahl.

<InBrief>

- <BotIcon name="Locking" />**Wofür:** Mitglieder am Schreiben in einem Kanal oder einer Kategorie hindern, bis wieder Ruhe eingekehrt ist.
- <BotIcon name="Time" />**Standard:** Der Kanal bleibt bis `/unlock` gesperrt, außer Sie geben eine Dauer an.
- <BotIcon name="SupportsCommand" />**Die Befehle:** `/lock` und `/unlock`

</InBrief>

## <BotIcon name="Locking" />Einen Kanal sperren {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect entzieht der Rolle `@everyone` die Berechtigung, im Kanal und in dessen Threads Nachrichten zu senden.

- **`[#channel]`**: die Erwähnung oder die [Kennung](../guides/id.mdx) des Kanals. Ohne Kanal sperren wir den, in dem Sie den Befehl ausführen.
- **`[duration]`**: Der Kanal wird nach dieser Zeit [automatisch entsperrt](#lock-duration).
- **`[reason]`**: warum der Kanal gesperrt wird (*Chat-Bereinigung*, *wichtige Ankündigung* usw.).
- **`--silent`**: Im Kanal wird nichts angekündigt, nur Sie erhalten die Bestätigung.

Der Befehl akzeptiert Text-, Ankündigungs-, Sprach-, Forum-, Medien- und Bühnenkanäle sowie Kategorien, aber keine Threads. Ein und derselbe Kanal kann nur einmal alle 10 Minuten gesperrt werden.

:::warning
`/lock` wirkt nur auf `@everyone`. Hat eine Rolle, die alle besitzen, die ausdrückliche Berechtigung, in diesem Kanal zu schreiben, können ihre Mitglieder weiter schreiben: Entziehen Sie ihr diese Berechtigung.

Für die Rollen Ihres Teams ist diese Berechtigung dagegen nützlich: Das Team behält während eines `/lock` das Wort. Das [Audit](./audit.md) meldet sie nicht mehr als redundant.
:::

### Temporäre Sperre {#lock-duration}

Fügen Sie eine `[duration]` hinzu, zum Beispiel `15m`, `1h` oder `2d`, und RaidProtect **entsperrt den Kanal automatisch**. Sie müssen nicht daran denken. Die Dauer darf die maximale Dauer einer Sanktion nicht überschreiten.

### Eine Kategorie sperren {#lock-category}

Geben Sie statt des Kanals eine Kategorie an: Alle ihre sichtbaren Kanäle (außer Threads) werden auf einmal gesperrt, und `/unlock` auf der Kategorie entsperrt sie gemeinsam.

Ein bereits für das Schreiben geschlossener Kanal (Regeln, Ankündigungen) bleibt unverändert, beim Sperren wie beim Entsperren. Wenn eine temporäre Sperre einer Kategorie abläuft, nennt eine einzige Logzeile die Kategorie und die Anzahl der entsperrten Kanäle.

## <BotIcon name="Key" />Einen Kanal entsperren {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect stellt die Berechtigungen zum Senden von Nachrichten für `@everyone` auf den Zustand vor der Sperre wieder her. Sie können einen `[reason]` angeben (*Diskussion wieder eröffnet*, *Ankündigung beendet* usw.). Mit `--silent` wird im Kanal nichts angekündigt.

`/lock` und `/unlock` sind auch [per Präfix verwendbar](../guides/prefix.md). Um die Berechtigungen des Kanals zu ändern, benötigt RaidProtect „**Kanäle verwalten**“ und „**Rollen verwalten**“.

## <BotIcon name="Settings" />Ein Schloss im Kanalnamen anzeigen {#config}

Mit dieser Option benennt `/lock` den Kanal in `🔒-name-des-kanals` um, und `/unlock` entfernt das Schloss. Ihre Mitglieder sehen den Zustand des Kanals direkt in der Kanalliste. Die Option ist **standardmäßig deaktiviert**.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Werkzeuge**“.
3. Klicken Sie neben „**Kanalsperre**“ auf „**Aktivieren**“ (oder „**Deaktivieren**“).

<Settings start="home:utilities" />

Das Umbenennen erfordert die Berechtigung „**Kanäle verwalten**“.

## Häufig gestellte Fragen {#faq}

### Wie sperrt man einen Kanal auf Discord?

Geben Sie `/lock` in dem Kanal ein, der gesperrt werden soll, oder `/lock #kanal` aus einem anderen Kanal. Die Mitglieder können dort nicht mehr schreiben, bis Sie `/unlock` ausführen. Dafür ist die Berechtigung „**Nachrichten verwalten**“ nötig.

### Wie sperrt man einen Discord-Kanal vorübergehend?

Fügen Sie dem Befehl eine Dauer hinzu, zum Beispiel `/lock #allgemein 1h`. RaidProtect entsperrt den Kanal am Ende von selbst.

### Kann man einen anderen Kanal sperren als den, in dem man sich befindet?

Ja, geben Sie den Kanal als erstes Argument an: `/lock #allgemein 30m Raid läuft`.

### Wie sperrt man mehrere Kanäle auf einmal?

Ordnen Sie sie in einer Kategorie ein und sperren Sie die Kategorie mit `/lock`: Alle ihre sichtbaren Kanäle werden auf einmal gesperrt. Um bei einem Angriff den ganzen Server verstummen zu lassen, schalten Sie stattdessen den [DISCON](./discon.md) auf Stufe 1.

### Warum können manche Mitglieder in einem gesperrten Kanal noch schreiben?

Die Sperre entzieht nur der Rolle `@everyone` das Wort. Eine Rolle mit einer expliziten Berechtigung, in diesem Kanal zu schreiben, behält sie.

### Wie fügt man dem Namen gesperrter Kanäle ein Schloss hinzu?

Aktivieren Sie in `/settings`, Tab Werkzeuge, „Kanalsperre“. Die Option ist standardmäßig deaktiviert.
