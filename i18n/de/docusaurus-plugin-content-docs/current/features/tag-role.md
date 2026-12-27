---
title: "Discord Tag-Rolle: Mitglieder mit Server-Tag belohnen"
heading: "Tag-Rolle: Mitglieder mit Ihrem Tag belohnen"
sidebar_label: Tag-Rolle
description: "Geben Sie Mitgliedern, die den Tag Ihres Discord-Servers tragen, automatisch eine Rolle, und weitere Rollen, wenn sie ihn lange behalten."
keywords: ["Server-Tag", "Clan-Tag", "Tag-Rolle", "Tag tragen", "Belohnung"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Ein Mitglied, das [den Tag Ihres Servers](https://support.discord.com/hc/de/articles/31444248479639-Server-Tags) in seinem Discord-Profil anzeigt, vertritt Ihre Community. Die **Tag-Rolle** von RaidProtect gibt ihm dafür automatisch eine Rolle. So bedanken Sie sich bei Ihren treuesten Mitgliedern und [ermutigen andere, es ihnen gleichzutun](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Wozu sie dient:** Mitgliedern, die den Tag des Servers tragen, eine Rolle geben und sie denen wieder nehmen, die ihn entfernen.
- <BotIcon name="Settings" />**Wo Sie sie einstellen:** `/tagrole`, oder <SettingsPath to={['Werkzeuge', 'Tag-Rolle']} />

</InBrief>

## <BotIcon name="TagWhite" />Wie funktioniert die Tag-Rolle? {#working}

Fügt ein Mitglied den Tag des Servers seinem Discord-Profil hinzu, gibt RaidProtect ihm die Rolle, die Sie gewählt haben. Entfernt es den Tag, wird ihm die Rolle wieder genommen.

Wir sehen die Änderung bei der nächsten Aktualisierung des Profils des Mitglieds: Spitzname, Avatar, Banner, Rollen, Tag … Ein Mitglied, das den Tag schon vor Ihrer Einstellung trug, erhält die Rolle also bei seiner nächsten Profiländerung.

Die Tag-Rolle hat keine Wirkung, wenn Ihr Server die Tag-Funktion von Discord noch nicht hat oder sie nicht aktiviert ist.

## <BotIcon name="Settings" />Die Tag-Rolle einrichten {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Werkzeuge**“.
3. Klicken Sie neben „**Tag-Rolle**“ auf „**Konfigurieren**“.
4. Wählen Sie eine bestehende Rolle über die Auswahl oder klicken Sie auf „**Für mich erstellen**“: Wir erstellen eine Rolle `Tag` ohne jede Berechtigung.

Um die Tag-Rolle zu deaktivieren, klicken Sie auf „**Zurücksetzen**“. Jede Änderung der Konfiguration wird in Ihren Server-Logs vermerkt.

<Settings start="tagrole" />

### Befehl /tagrole {#command}

<Command name="/tagrole" />

Er öffnet direkt den Konfigurationsbildschirm der Tag-Rolle, ohne den Umweg über `/settings`.

### Abgelehnte Rollen {#refused-roles}

Die Tag-Rolle wird jedem Mitglied automatisch gegeben: Wir lehnen daher Rollen ab, die Probleme verursachen könnten.

- **Eine bereits von RaidProtect verwendete Rolle**: Jail-Rolle, Mute-Rolle, Verifizierungsrolle des Captchas oder automatische Rolle.
- **Eine verwaltete Rolle** einer Anwendung oder des Server-Boosts: Discord verbietet, sie manuell zuzuweisen. Erstellen Sie stattdessen eine normale Rolle.
- **Eine Rolle über der Rolle von RaidProtect**: Ziehen Sie die Rolle von RaidProtect in **Servereinstellungen > Rollen** darüber.
- **Eine Rolle über Ihrer höchsten Rolle** (außer für den Server-Eigentümer).
- **Eine Rolle mit [sensiblen Berechtigungen](/learn/discord-permissions)**: Administrator, Bannen, Kicken, Server verwalten, Kanäle, Nachrichten, Rollen, Webhooks, Emojis und Sticker, Events oder Threads verwalten. Die Schaltfläche „**Berechtigungen entfernen**“ unter dem Fehler entfernt sie für Sie.

### Warnkästen {#warnings}

Der Konfigurationsbildschirm warnt Sie, wenn die Tag-Rolle nicht funktionieren kann:

- **Fehlende Berechtigung**: RaidProtect benötigt die Berechtigung „**Rollen verwalten**“. Eine Warnung ⚠️ erscheint außerdem neben „**Tag-Rolle**“ im Tab Werkzeuge von `/settings`.
- **Server-Tag nicht aktiviert**: Ihr Server hat die Funktion [Server-Tag](https://support.discord.com/hc/de/articles/31444248479639-Server-Tags) nicht aktiviert, die Tag-Rolle hat daher derzeit keine Wirkung.

Klicken Sie nach der Behebung auf „**Aktualisieren**“, um erneut zu prüfen.

### Wenn die Tag-Rolle ausgesetzt wird {#suspended}

Kann RaidProtect die Rolle des Tags nicht mehr vergeben (Berechtigung „**Rollen verwalten**“ entzogen, Rolle über die von RaidProtect gesetzt oder mit einer Moderationsberechtigung versehen), wird die Tag-Rolle ausgesetzt. Ihre Einstellung bleibt erhalten, der Bildschirm und Ihre Logs nennen den Grund, und sie läuft von selbst weiter, sobald das Problem behoben ist. Wurde die Rolle gelöscht, wählen Sie eine andere.

## <BotIcon name="TrendingUp" />Stufen {#tiers}

Die Stufen belohnen Mitglieder, die den Tag des Servers behalten: Nach einer von Ihnen gewählten Tragezeit erhalten sie weitere Rollen.

Zum Einstellen führen Sie `/tagrole` aus (oder öffnen die Tag-Rolle in `/settings`) und öffnen dann die Zeile „**Stufen**“.

- **Rolle des Tags**: die erste Stufe, die vergeben wird, sobald das Mitglied den Tag anzeigt.
- **Weitere Stufen**: Fügen Sie in der Auswahl eine Rolle hinzu und wählen Sie dann ihre Tragezeit mit „**Tragezeiten bearbeiten**“. `0` vergibt die Rolle, sobald das Mitglied den Tag anzeigt. Schreiben Sie sonst eine Dauer mit den Einheiten `m` (Minuten), `h` (Stunden), `d` (Tage), `w` (Wochen), `mo` (Monate) oder `y` (Jahr), bis zu 1 Jahr (Beispiele: `1h`, `7d`, `1mo`). Entfernen Sie eine Rolle aus der Auswahl, um ihre Stufe zu löschen.
- **Stufen kumuliert oder ersetzt**: Das Mitglied behält jede erreichte Stufe oder nur die höchste. Die Rolle des Tags bleibt in beiden Fällen erhalten.
- **Schonfrist**: Setzt das Mitglied den Tag vor Ablauf dieser Frist wieder auf, behält es seine Rollen und seine Zugehörigkeit. Sonst verliert es alle Stufenrollen und beginnt bei null. Mögliche Werte: keine, 30 Sekunden, 1, 5, 15 oder 30 Minuten, 1 Stunde.
- **Stufen-Ankündigung** <PremiumTag />: eine Nachricht in einem Kanal Ihrer Wahl, die das Mitglied erwähnt, wenn es eine Stufe erreicht. Die Nachricht lässt sich mit Variablen wie `{user.mention}`, `{role.mention}` oder `{duration}` anpassen.

| | Kostenlos | <PremiumTag /> |
|---|---|---|
| Stufen, zusätzlich zur Tag-Rolle | 1 | 4 |
| Schonfrist | Bis zu 1 Minute | Bis zu 1 Stunde |
| Stufen-Ankündigung | Nein | Ja |

Stufen über der kostenlosen Grenze bleiben erhalten, wenn der Server Premium verliert, werden aber bis zu seiner Rückkehr nicht mehr angewendet: Der Bildschirm weist auf die betroffene Stufe hin.

Eine gelöschte Stufe bleibt bei den Mitgliedern, die sie schon haben: Entfernen Sie die Rolle bei Bedarf in Discord.

Ein Mitglied, das die Rolle des Tags schon hat, wenn Sie die Stufen aktivieren, erhält **30 Tage geliehene Zugehörigkeit**: Es gilt, als trüge es den Tag seit 30 Tagen.

Der Bildschirm warnt auch, wenn eine Stufenrolle nicht vergeben werden kann: Rolle in Discord **gelöscht** (löschen Sie diese Stufe), Rolle **von einer Anwendung verwaltet** oder vom Server-Boost, Rolle **über der Rolle von RaidProtect** oder fehlende Berechtigung „**Rollen verwalten**“.

### Zugehörigkeit eines Mitglieds {#seniority}

Die Zugehörigkeit zählt ab dem Moment, in dem RaidProtect das Mitglied mit dem Tag sieht. Verlässt ein Mitglied den Server, verliert es sie.

Die Schaltfläche „**Zugehörigkeit eines Mitglieds**“ stellt diese Zugehörigkeit von Hand ein: Wählen Sie das Mitglied und seit wann es den Tag anzeigt (`0` lässt es ab jetzt neu beginnen). Es erhält die Stufen, die diese Zugehörigkeit erreicht, und verliert die anderen. Das Mitglied muss den Tag des Servers anzeigen.

## Häufig gestellte Fragen {#faq}

### Wie gebe ich Mitgliedern mit dem Tag meines Discord-Servers eine Rolle?

Führen Sie `/tagrole` aus und wählen Sie dann eine bestehende Rolle oder klicken Sie auf „**Für mich erstellen**“. RaidProtect gibt diese Rolle dann jedem Mitglied, das den Tag des Servers anzeigt, und nimmt sie denen wieder, die ihn entfernen.

### Was passiert, wenn ein Mitglied den Tag entfernt?

Es verliert die Rolle. Mit einer Schonfrist behält es seine Rollen und seine Zugehörigkeit, wenn es den Tag vor Ablauf der Frist wieder aufsetzt. Sonst beginnt es bei null.

### Ist die Tag-Rolle kostenlos?

Ja, mit 1 Stufe zusätzlich zur Rolle des Tags und bis zu 1 Minute Schonfrist. [Premium](/premium) bringt 4 Stufen und 1 Stunde und fügt die Stufen-Ankündigung in einem Kanal hinzu.

### Warum hat ein Mitglied mit dem Tag die Rolle noch nicht?

Wir erkennen den Tag bei der nächsten Aktualisierung des Profils des Mitglieds. Solange es nichts ändert (Spitzname, Avatar, Rollen, Tag …), wird die Rolle nicht zugewiesen. Der Support kann bei Bedarf eine vollständige Synchronisierung starten.

### Warum wird meine Rolle abgelehnt?

Die Tag-Rolle kann keine Rolle sein, die RaidProtect schon verwendet, keine von einer Anwendung verwaltete Rolle, keine Rolle über RaidProtect oder über Ihnen und keine Rolle mit sensiblen Berechtigungen. Unter dem Fehler entfernt die Schaltfläche „**Berechtigungen entfernen**“ sie für Sie von der Rolle: Sie benötigen die Berechtigung **Rollen verwalten** und eine Rolle über dieser, und Sie können keine Berechtigung entfernen, die Sie selbst nicht haben. RaidProtect muss diese Rolle außerdem ändern können.

### Wie funktionieren die Stufen der Tag-Rolle?

Die Rolle des Tags ist die erste Stufe. Jede weitere Rolle wird nach einer von Ihnen gewählten Tragezeit des Tags vergeben, bis zu 1 Jahr. Entfernt ein Mitglied den Tag und setzt ihn vor Ablauf der Gnadenfrist wieder auf, behält es seine Rollen und seine Dauer; andernfalls beginnt es bei null. Kostenlose Server haben 1 Stufe zusätzlich zur Tag-Rolle und höchstens 1 Minute Gnadenfrist, Premium-Server 4 Stufen und 1 Stunde. Siehe [Stufen](#tiers).

### Wer kann die Tag-Rolle konfigurieren?

Administratoren über `/settings` und Mitglieder mit der Berechtigung „Rollen verwalten“ mit dem Befehl `/tagrole`.
