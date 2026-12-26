---
title: "Transparente Moderation auf Discord"
heading: "Transparenz: Ihre Moderation Ihren Mitgliedern zeigen"
sidebar_label: Transparenz
description: "Zeigen Sie Ihren Mitgliedern, wie Ihr Discord-Server moderiert wird: Zusammenfassungen, veröffentlichte Sanktionen, Befehl /transparency."
keywords: ["öffentliche Strafen", "Bans ankündigen", "Sanktionen anzeigen", "öffentlicher Modlog", "Transparenz"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Auf einem Discord-Server sehen Ihre Mitglieder nicht, was Ihr Moderationsteam tut. Die **Transparenz** von RaidProtect zeigt es ihnen, ohne dass Sie einen Bericht schreiben müssen.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Wozu sie dient:** Ihren Mitgliedern zeigen, wie viele Sanktionen verhängt werden, welche, und auf Wunsch von wem.
- <BotIcon name="Settings" />**Wo Sie sie einstellen:** <SettingsPath to={['Moderation', 'Transparenz']} />

</InBrief>

## <BotIcon name="Info" />Wie funktioniert die Transparenz? {#working}

Sie hat drei Teile, die Sie kombinieren können:

| Teil | Was Ihre Mitglieder sehen |
|---|---|
| [Regelmäßige Zusammenfassungen](#recaps) | Eine Zusammenfassung der Moderation in Zahlen, in regelmäßigen Abständen in einem Kanal veröffentlicht. |
| [Öffentliches Modlog](#modlog) | Jede Moderationsaktion einzeln in einem Kanal. |
| [Befehl `/transparency`](#command) | Der letzte Bericht, auf Abruf angezeigt. |

## <BotIcon name="Settings" />Die Transparenz einrichten {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Moderation**“.
3. Klicken Sie neben „**Transparenz**“ auf „**Konfigurieren**“.

Über den Bildschirm erreichen Sie „**Regelmäßige Zusammenfassungen**“, „**Öffentliches Modlog**“ und den Schalter „**Befehl /transparency**“.

<Settings start="transparency" />

## <BotIcon name="Calendar" />Regelmäßige Zusammenfassungen {#recaps}

Eine Zusammenfassung ist eine Übersicht der Moderationsaktionen in Zahlen, die automatisch in der gewählten Häufigkeit in einem Kanal veröffentlicht wird. Sie enthält:

- die **Gesamtzahl der Moderationsaktionen** im Zeitraum;
- die Aufschlüsselung nach Sanktionsart (Banns, Softbanns, Kicks, Timeouts, Mutes, Jails, Verwarnungen und andere Aktionen);
- die Zahl der **von [ScamLens](./scam-images.md) blockierten Betrugsversuche**;
- die Verteilung zwischen **automatischen** Aktionen und Aktionen **des Teams**.

### Eine Zusammenfassung erstellen {#create-recap}

<SettingsPath to={['Moderation', 'Transparenz', 'Regelmäßige Zusammenfassungen']} />

1. Klicken Sie neben einem freien Platz auf „**Hinzufügen**“.
2. Der Bildschirm der neuen Zusammenfassung öffnet sich: Stellen Sie ihre **Häufigkeit**, den **Kanal** für die Veröffentlichung und gegebenenfalls eine **zu erwähnende** Rolle ein und klicken Sie dann rechts neben dem Titel auf „**Aktivieren**“.

Um später zu einer Zusammenfassung zurückzukehren, klicken Sie in der Liste neben ihr auf „**Bearbeiten**“.

<Settings start="recaps" />

Eine neue Zusammenfassung wird deaktiviert erstellt. Standardmäßig ist sie wöchentlich und wird gegen 08:00 Uhr im Kanal des öffentlichen Modlogs veröffentlicht.

Die verfügbaren Häufigkeiten sind: **Wöchentlich**, **Alle zwei Wochen**, **Monatlich**, **Vierteljährlich** und **Jährlich**. Zwei Zusammenfassungen derselben Häufigkeit können nicht im selben Kanal veröffentlicht werden.

Auf dem Bildschirm einer Zusammenfassung können Sie außerdem:

- die Zusammenfassung „**Umbenennen**“ (lassen Sie das Feld leer, um den Namen der Häufigkeit zu übernehmen);
- ihren Veröffentlichungs-„**Zeitplan**“ einstellen (siehe unten);
- auf „**/transparency speisen**“ klicken, um sie zur Quelle des [Befehls `/transparency`](#command) zu machen;
- sie „**Löschen**“.

Sie haben Anspruch auf **1 Zusammenfassung**, oder **5** mit <PremiumTag /> (zum Beispiel eine wöchentliche für das Team und eine monatliche öffentliche).

### Veröffentlichungszeitplan {#recap-schedule}

1. Klicken Sie auf dem Bildschirm einer Zusammenfassung auf „**Zeitplan**“.
2. Wählen Sie im Fenster die „**Veröffentlichungszeit**“ (Ortszeit, von `00:00` bis `23:00`).

<SettingsModal name="recapSchedule" />

| Version | Zeitpunkt der Veröffentlichung |
|---|---|
| Kostenlos | In einem Zeitfenster von 12 Std. ab der gewählten Uhrzeit |
| <PremiumTag /> | Zur gewählten Uhrzeit, auf 1 Std. genau |

Die gewählte Uhrzeit folgt der **Zeitzone des Servers**, die unter der Zeile „**Zeitplan**“ angezeigt wird. Sie wird nur einmal für den ganzen Server eingestellt:

<SettingsPath to={['Allgemein', 'Zeitzone']} />

Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann Ihre Abweichung unter „**Zeitzone (UTC)**“ oder geben Sie eine „**Benutzerdefinierte Zeitzone**“ wie `Europe/Paris` ein, die Vorrang hat und die Sommerzeit automatisch berücksichtigt.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Öffentliches Modlog {#modlog}

Das öffentliche Modlog veröffentlicht **jede Moderationsaktion** in einem für Ihre Mitglieder sichtbaren Kanal, mit ausschließlich den Informationen, die Sie anzeigen möchten.

<SettingsPath to={['Moderation', 'Transparenz', 'Öffentliches Modlog']} />

1. Wählen Sie einen Kanal oder klicken Sie auf „**Für mich erstellen**“ (RaidProtect erstellt den Kanal `public-modlog`, schreibgeschützt für `@everyone`).
2. Wählen Sie unter „**Angezeigte Informationen**“: „**Grund**“, „**Moderator**“, „**Dauer**“, „**Sanktioniertes Mitglied**“ (standardmäßig: Grund und Dauer).
3. Wählen Sie unter „**Veröffentlichte Sanktionen**“: „**Manuell (Team)**“ und/oder „**Automatisch (RaidProtect)**“ (standardmäßig: beide).
4. Klicken Sie rechts neben dem Titel des Bildschirms auf „**Aktivieren**“.

<Settings start="modlog" />

Ist die Aktion automatisch und die Anzeige des Moderators aktiviert, nennt das Modlog „RaidProtect“ anstelle des Namens des Moderators.

Die Nachrichten des Modlogs benachrichtigen niemanden: Weder das sanktionierte Mitglied noch der Moderator wird angepingt.

## <BotIcon name="Search" />Der Befehl `/transparency` {#command}

<Command name="/transparency" />

Jedes Mitglied kann ihn nutzen, um den **letzten Transparenzbericht** abzurufen, den der zuletzt abgeschlossenen Periode. Nur es selbst sieht die Antwort.

- Der Befehl muss mit dem Schalter „**Befehl /transparency**“ des Transparenz-Bildschirms aktiviert werden.
- Haben Sie mehrere Zusammenfassungen, bestimmt die Schaltfläche „**/transparency speisen**“ auf einer Zusammenfassung diese als Quelle des Befehls. Diese Zusammenfassung ist in der Liste mit einem ⭐ markiert.

## Häufig gestellte Fragen {#faq}

### Wie zeige ich meinen Mitgliedern auf Discord die Sanktionen?

Aktivieren Sie das [öffentliche Modlog](#modlog): RaidProtect veröffentlicht jede Moderationsaktion im Kanal Ihrer Wahl, mit den Informationen, die Sie ankreuzen. Wenn Sie nur Zahlen zeigen möchten, planen Sie stattdessen eine [regelmäßige Zusammenfassung](#recaps).

### Ist die Transparenz kostenlos?

Ja. Die kostenlose Version umfasst 1 Zusammenfassung, die in einem Zeitfenster von 12 Stunden veröffentlicht wird. [Premium](/premium) erlaubt 5, auf eine Stunde genau veröffentlicht.

### Erhält das sanktionierte Mitglied eine Benachrichtigung vom öffentlichen Modlog?

Nein. Die Nachrichten des Modlogs erwähnen weder das sanktionierte Mitglied noch den Moderator.

### Wie viele Zusammenfassungen kann ich planen?

Nur eine in der kostenlosen Version, bis zu fünf mit [Premium](/premium).

### Zu welcher Uhrzeit wird die Zusammenfassung veröffentlicht?

Zu der von Ihnen gewählten Uhrzeit, in der Zeitzone des Servers, die im Tab „**Allgemein**“ von `/settings` eingestellt wird. In der kostenlosen Version erfolgt die Veröffentlichung in einem Zeitfenster von 12 Stunden ab dieser Uhrzeit; mit Premium auf eine Stunde genau.

### Sehen meine Mitglieder, wer sie sanktioniert hat?

Nur wenn Sie in den angezeigten Informationen des öffentlichen Modlogs „**Moderator**“ ankreuzen. Bei einer automatischen Aktion nennt das Modlog dann RaidProtect.
