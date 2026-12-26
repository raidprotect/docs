---
title: "Discord Server-Logs: wer hat was geändert oder gelöscht?"
heading: "Logs: wissen, wer was auf Ihrem Server getan hat"
sidebar_label: Server-Logs
description: "Erfahren Sie, wer eine Nachricht gelöscht, einen Kanal erstellt oder eine Rolle geändert hat: Die Logs von RaidProtect halten jede Aktion und ihren Urheber fest."
keywords: ["Nachrichtenverlauf", "gelöschte Nachricht", "bearbeitete Nachricht", "Protokoll", "wer hat gelöscht", "überwachen", "Sprachkanal"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Eine Nachricht ist verschwunden, ein Kanal wurde umbenannt, ein Mitglied hat seine Rolle verloren: Wer war das? Die **Server-Logs** von RaidProtect halten fest, was auf Ihrem Discord-Server passiert: wer einen Kanal erstellt, eine Rolle geändert, eine Nachricht gelöscht oder ein Mitglied aus einem Sprachkanal getrennt hat. Jeder Log beginnt mit seinem Urheber („@modo hat den Kanal #allgemein erstellt.“) und zeigt bei einer Änderung den Zustand davor und danach.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Wofür:** wissen, wer wann was auf Ihrem Server getan hat.
- <BotIcon name="ChannelText" />**Wie es geordnet ist:** Die Logs sind in 5 Familien eingeteilt, und Sie wählen für jede einen Kanal.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Moderation', 'Server-Logs']} />

</InBrief>

## <BotIcon name="Settings" />Logs konfigurieren {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Moderation**“.
3. Klicken Sie neben „**Server-Logs**“ auf „**Konfigurieren**“.
4. Wählen Sie einen Kanal für jede Familie. Das [Log-Format](#format) stellen Sie oben auf demselben Bildschirm ein.

Jede Familie fasst mehrere Log-Typen zusammen. Öffnen Sie eine Familie, um sie einzeln einzustellen, mit zwei Listen:

- **Gesendete Typen**: Entfernen Sie das Häkchen bei einem Typ, damit er nirgendwo mehr gesendet wird.
- **Typen in einem anderen Kanal**: Geben Sie einem Typ einen eigenen Kanal. Ein Typ ohne eigenen Kanal folgt dem Kanal seiner Familie.

Sie können **3 verschiedene Log-Kanäle** nutzen, oder **15** mit <PremiumTag />. Ohne Premium erhalten nur die ersten 3 Kanäle die Logs: Die übrigen werden pausiert, ihre Einstellungen bleiben erhalten.

Die Logs von RaidProtect selbst (Kanäle „**Allgemein**“, „**Moderation**“ und „**Captcha**“) werden separat in <SettingsPath to={['Werkzeuge', 'RaidProtect-Logs']} /> eingestellt. Sie werden bei den [Moderationslogs](./moderation.mdx#logs) erklärt.

## <BotIcon name="Filter" />Log-Familien {#families}

| Familie | Was erfasst wird |
| --- | --- |
| **Technik (Server, Kanäle und Rollen)** | **Server:** seine Änderungen.<br />**Kanäle:** erstellte, geänderte oder gelöschte Kategorien, Kanäle, Sprachkanäle und Threads, einschließlich Berechtigungen. Betretene oder verlassene Threads und Threads, aus denen ein Mitglied entfernt wurde. Neue Reihenfolge der Kanäle, mit den verschobenen Kanälen (höchstens 15).<br />**Rollen und Webhooks:** ihre Änderungen und die neue Reihenfolge der Rollen.<br />**Bots und Integrationen:** hinzugefügte oder entfernte Bots mit ihrer Rolle, Integrationen.<br />**AutoMod von Discord:** seine Regeln, mit den hinzugefügten oder entfernten Wörtern und Ausdrücken.<br />**Geplante Events:** ihre Änderungen und die interessierten Mitglieder <PremiumTag />. |
| **Mitglieder** | Beitritte (mit dem Alter des Kontos) und Austritte (mit dem Beitrittsdatum und den Rollen), erstellte oder gelöschte Einladungen, akzeptierte Regeln, hinzugefügte oder entfernte Rollen, Spitznamen, Avatare, entfernte inaktive Mitglieder und Boosts. |
| **Nachrichten** | Gelöschte Nachrichten, mit der Angabe, wer sie gelöscht hat, bearbeitete Nachrichten, Massenlöschungen, angeheftete oder losgelöste Nachrichten. |
| **Sprachkanäle** <PremiumTag /> | Beitritte, Austritte mit der Dauer der Sitzung, Kanalwechsel, Mikrofon, Ton, Kamera und Bildschirmübertragung. Die Aktionen des Teams (stummschalten, Ton deaktivieren, verschieben, trennen) werden gesondert erfasst, mit ihrem Urheber. Gestartete, geänderte oder beendete Stages sowie Mitglieder, die das Wort ergreifen oder die Hand heben. |
| **Emojis und Reaktionen** | Erstellte, geänderte oder gelöschte Emojis, Sticker und Soundboard-Sounds. Das Bild des Emojis wird neben dem Log angezeigt, wenn es erstellt oder geändert wird. Hinzugefügte oder entfernte Reaktionen <PremiumTag /> sind standardmäßig deaktiviert. |

### Was ein Log zeigt {#content}

Eine bearbeitete Nachricht zeigt den Zustand davor und danach. Bei einer langen Nachricht werden nur die geänderten Zeilen angezeigt.

In einem Log erwähnte Mitglieder werden mit ihrem Namen angezeigt, auch wenn sie den Log-Kanal nicht sehen oder den Server gerade verlassen haben. Sie werden nie benachrichtigt. Einladungen werden als Code angezeigt, nicht als anklickbarer Link.

Hat der Urheber einer Aktion einen **Grund** angegeben (sichtbar im Audit-Log von Discord), erscheint er im Log.

### Von RaidProtect gelöschte Nachrichten {#raidprotect-deletions}

Von RaidProtect selbst gelöschte Nachrichten (Anti-Spam, HoneyPot, Betrugsschutz, `/clear`) bleiben in den Logs des betreffenden Moduls, ohne Dopplung. Wenn RaidProtect eine Nachricht ohne Sanktion löscht, zum Beispiel während der [Frist vor der Sanktion des HoneyPot](./honeypot.md#grace), endet der Log der gelöschten Nachricht mit der Ursache: `Honeypot (Gnadenfrist vor der Sanktion)`.

## <BotIcon name="Custom" />Log-Format {#format}

Wählen Sie das Format unter „**Log-Format**“, oben auf dem Bildschirm der Server-Logs.

| Format | Darstellung |
| --- | --- |
| **Standard** | Die Uhrzeit, das Symbol, die Erwähnungen mit ihrem Namen, dann die Details. |
| **Eingerahmt** | Ein farbiger Kasten pro Log, mit seinem Titel und den Details. |
| **Kompakt** <PremiumTag /> | Eine Zeile pro Log: die Uhrzeit, das Symbol und die Erwähnungen. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Ein Server, der Premium verliert, wechselt zurück zum Format Standard. Seine Wahl bleibt für seine Rückkehr gespeichert.

## <BotIcon name="Search" />Log-Schaltflächen {#buttons}

Je nach Log-Typ werden darunter Schaltflächen angezeigt:

| Schaltfläche | Was sie bewirkt |
| --- | --- |
| „**Kanal ansehen**“, „**Nachricht ansehen**“, „**Event ansehen**“, „**Emoji ansehen**“ | Ein Link zum betreffenden Element. |
| „**Rolle**“ | Öffnet das Profil [`/roleinfo`](./utilities.mdx#roleinfo) der Rolle. |
| „**Kanal**“ | Öffnet das Profil [`/channel info`](./utilities.mdx#channel-info) des Kanals oder Threads. |
| „**Emoji**“ | Öffnet das Profil [`/emojis info`](./utilities.mdx#emojis-info) des Emojis. |
| „**Mitgliedsinfos**“ | Öffnet die Moderationskarte des Mitglieds ([`/modview`](./moderation.mdx)) in einem Fenster. Sie müssen Zugriff auf den Befehl `/modview` haben. |

Das Fenster „**Mitgliedsinfos**“ übernimmt die Texte der Karte. Um die ganze Karte mit ihren Schaltflächen im Chat zu erhalten, kreuzen Sie unten im Fenster „**Die vollständige Karte mit ihren Aktionen an mich senden**“ an.

## <BotIcon name="Time" />Gespeicherte Nachrichten {#cache}

Um den Inhalt einer gelöschten Nachricht wiederzufinden, hält RaidProtect die neuesten Nachrichten im Speicher: **30 Minuten** in der kostenlosen Version, **24 Stunden** mit [Premium](/premium). Aktivieren Sie dafür das [Zwischenspeicherung von Nachrichten](./utilities.mdx#message-cache) im Tab „**Werkzeuge**“. Es ist bereits aktiv, wenn der [Anti-Spam](./anti-spam.mdx) oder die [Meldungen](./reports.md) aktiv sind. Danach gibt der Log an, dass der Inhalt nicht gespeichert wurde. Dasselbe Zeitfenster gilt für [`/snipe`](./moderation.mdx#snipe), den Snipe-Teil von `/modview` und das Kästchen „**Nachrichten auf dem Server**“ der [Meldungen](./reports.md).

Mit <PremiumTag /> werden auch die Anhänge gelöschter Nachrichten in den Log kopiert: 10 MB pro Datei, 100 MB pro Server. Die ältesten werden zuerst ersetzt.

## Häufig gestellte Fragen {#faq}

### Wie erfahre ich auf Discord, wer eine Nachricht gelöscht hat?

Wählen Sie in den [Server-Logs](#config) einen Kanal für die Familie „**Nachrichten**“. Jede gelöschte Nachricht wird dort festgehalten, mit der Person, die sie gelöscht hat. Ihr Inhalt wird angezeigt, wenn das [Zwischenspeicherung von Nachrichten](#cache) aktiv ist und die Nachricht weniger als 30 Minuten alt ist, oder weniger als 24 Stunden mit [Premium](/premium).

### Wie aktiviere ich Logs auf einem Discord-Server?

Führen Sie `/settings` aus, öffnen Sie den Tab „**Moderation**“ und klicken Sie neben „**Server-Logs**“ auf „**Konfigurieren**“. Wählen Sie dann einen Kanal für jede Log-Familie.

### Warum erscheint der Inhalt einer gelöschten Nachricht nicht in den Logs?

Entweder war das [Zwischenspeicherung von Nachrichten](#cache) deaktiviert, oder die Nachricht war zu alt: RaidProtect hält sie 30 Minuten, oder 24 Stunden mit [Premium](/premium). Der Log gibt dann an, dass ihr Inhalt nicht gespeichert wurde.

### Wie erfahre ich, wer ein Mitglied aus einem Sprachkanal getrennt hat?

Die Familie „**Sprachkanäle**“, die [Premium](/premium) vorbehalten ist, hält die Aktionen des Teams mit ihrem Urheber fest: stummschalten, Ton deaktivieren, verschieben oder ein Mitglied trennen.

### Sind die Discord-Logs von RaidProtect kostenlos?

Ja, mit 3 verschiedenen Log-Kanälen und 30 Minuten gespeicherten Nachrichten. [Premium](/premium) erhöht auf 15 Kanäle und 24 Stunden und fügt Sprach-Logs, Reaktionen, das Format Kompakt und das Kopieren gelöschter Anhänge hinzu.
