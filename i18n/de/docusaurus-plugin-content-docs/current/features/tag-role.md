---
title: Tag-Rolle
description: "Die Tag-Rolle von RaidProtect vergibt automatisch eine Rolle an Mitglieder, die den Tag Ihres Discord-Servers tragen, und belohnt ihr Engagement."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Die Tag-Rolle ermöglicht es, Mitgliedern automatisch eine Rolle zuzuweisen, die [den Tag Ihres Servers](https://support.discord.com/hc/de/articles/31444248479639-Server-Tags) zu ihrem Discord-Profil hinzufügen. Indem Sie diesen Mitgliedern eine Rolle zuweisen, würdigen Sie ihr Engagement und motivieren sie, Ihren Server aktiv zu repräsentieren. Eine einfache, aber effektive Methode, um die gemeinsame Identität zu stärken und gleichzeitig die treuesten Botschafter Ihrer Community zu belohnen.

## ❓ Funktionsweise der Tag-Rolle {#working}

Das Prinzip ist einfach. Sobald ein Mitglied den Server-Tag zu seinem Discord-Profil hinzufügt, weist RaidProtect ihm automatisch eine bestimmte Rolle zu.
Entfernt das Mitglied den Tag, wird ihm die Rolle wieder entzogen.

Wir erkennen die Änderung bei der nächsten Aktualisierung des Profils des Mitglieds (Spitzname, Avatar, Banner, Rollen, Tag …).

:::info
Ist der Tag nicht aktiviert oder steht Ihrem Server die Funktion noch nicht zur Verfügung, hat die Tag-Rolle keine Wirkung.
:::

## 🎖️ Konfiguration der Tag-Rolle {#config}

Die Einrichtung dauert nur wenige Klicks:
1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Werkzeuge**“.
3. Klicken Sie neben „**Tag-Rolle**“ auf „**Konfigurieren**“.
4. Wählen Sie eine bestehende Rolle über die Auswahl oder klicken Sie auf „**Für mich erstellen**“: Wir erstellen eine Rolle `Tag` ohne jede Berechtigung.
5. Sie können die Tag-Rolle jederzeit deaktivieren, indem Sie auf die Schaltfläche „**Zurücksetzen**“ klicken.

Jede Konfigurationsänderung der Tag-Rolle wird in Ihren Server-Logs festgehalten.

<Settings start="tagrole" />

:::tip
Ihre Mitglieder erhalten die Rolle bei ihrer nächsten Profiländerung (Spitzname, Avatar, Banner, Rollen, Tag …).
:::

### Befehl /tagrole {#command}

Verwenden Sie den Befehl: ```/tagrole```

Er öffnet direkt den Konfigurationsbildschirm der Tag-Rolle, ohne den Umweg über `/settings`. Er ist Mitgliedern mit der Berechtigung „**Rollen verwalten**“ vorbehalten.

### Stufen <span className="badge-premium">Premium</span> {#tiers}

Die Stufen sind kostenlos mit reduzierten Limits verfügbar; [Premium](/de/premium) erweitert sie (siehe [Limits](#tiers-limits)).

Auf dem Konfigurationsbildschirm (`/tagrole` oder `/settings` › **Werkzeuge**) ermöglicht die Zeile „**Stufen**“, Treue zu belohnen: Je länger ein Mitglied den Tag trägt, desto mehr Rollen erhält es.

- **Stufe 1**: die Rolle des Tags. Ihre Tragezeit ist mit „**Tragezeiten ändern**“ einstellbar, damit kein Mitglied den Tag für einige Sekunden aufsetzt, die Rolle nimmt und wieder geht.
- **Weitere Stufen**: Fügen Sie im Auswahlmenü „**Weitere Stufen**“ Rollen hinzu und wählen Sie dann die Tragezeit jeder einzelnen. Entfernen Sie eine Rolle aus dem Auswahlmenü, um ihre Stufe zu löschen.
- **Tragezeit**: `0` gibt die Rolle, sobald das Mitglied den Tag anzeigt. Andernfalls schreiben Sie eine Dauer mit den Einheiten `m` (Minuten), `h` (Stunden), `d` (Tage), `w` (Wochen), `mo` (Monate) oder `y` (Jahr), bis zu 1 Jahr (Beispiele: `1h`, `7d`, `1mo`).

Entfernt das Mitglied den Tag, werden ihm alle Stufenrollen entzogen.

#### Gnadenfrist {#tiers-grace}

Die Gnadenfrist lässt einem Mitglied Spielraum, das den Tag versehentlich entfernt. Setzt es ihn **vor Ablauf der Frist** wieder auf, behält es seine Rollen und seine Dauer. Andernfalls verliert es alle Stufenrollen und beginnt bei null.

Mögliche Werte: Keine, 30 Sekunden, 1, 5, 15 oder 30 Minuten, 1 Stunde.

#### Limits {#tiers-limits}

| | Kostenlos | Premium |
|---|---|---|
| Stufenrollen (Rolle des Tags eingeschlossen) | 2 | 5 |
| Gnadenfrist | höchstens 1 Minute | höchstens 1 Stunde |

Ohne Premium bleiben die Einstellungen oberhalb des Limits erhalten, werden aber nicht angewendet: Die betroffene Stufe wird auf dem Bildschirm angezeigt und greift mit Premium wieder.

#### Mitglieder, die den Tag schon tragen {#tiers-backfill}

Ein Mitglied, das beim Aktivieren der Stufen bereits die Rolle des Tags hat, erhält **30 Tage geliehene Dauer**: Es gilt, als trüge es den Tag seit 30 Tagen.

#### Warnungen {#tiers-warnings}

Der Bildschirm warnt Sie, wenn eine Stufenrolle nicht vergeben werden kann, und nennt das Hindernis:

- die Rolle wurde auf Discord **gelöscht** (löschen Sie diese Stufe);
- die Rolle wird von einer **Anwendung** oder vom Server-Boost verwaltet;
- die Rolle liegt **über der Rolle von RaidProtect**;
- RaidProtect fehlt die Berechtigung „**Rollen verwalten**“.

### Abgelehnte Rollen {#refused-roles}

Die Tag-Rolle wird jedem Mitglied automatisch gegeben: Wir lehnen daher Rollen ab, die Probleme verursachen könnten.

- **Eine bereits von RaidProtect verwendete Rolle**: Jail-Rolle, Mute-Rolle, Verifizierungsrolle des Captchas oder automatische Rolle.
- **Eine verwaltete Rolle** einer Anwendung oder des Server-Boosts: Discord verbietet, sie manuell zuzuweisen. Erstellen Sie stattdessen eine normale Rolle.
- **Eine Rolle über der Rolle von RaidProtect**: Ziehen Sie die Rolle von RaidProtect in **Servereinstellungen > Rollen** darüber.
- **Eine Rolle über Ihrer höchsten Rolle** (außer für den Server-Eigentümer).
- **Eine Rolle mit sensiblen Berechtigungen**: Administrator, Bannen, Kicken, Server, Kanäle, Nachrichten, Rollen, Webhooks, Ausdrücke, Events oder Threads verwalten.

### Warnkästen {#warnings}

Der Konfigurationsbildschirm warnt Sie, wenn die Tag-Rolle nicht funktionieren kann:

- **Fehlende Berechtigung**: RaidProtect benötigt die Berechtigung „**Rollen verwalten**“. Eine Warnung ⚠️ erscheint außerdem neben „**Tag-Rolle**“ im Tab Werkzeuge von `/settings`.
- **Server-Tag nicht aktiviert**: Ihr Server hat die Funktion [Server-Tag](https://support.discord.com/hc/de/articles/31444248479639-Server-Tags) nicht aktiviert, die Tag-Rolle hat daher derzeit keine Wirkung.

Klicken Sie nach der Behebung auf „**Aktualisieren**“, um erneut zu prüfen.

## 🪜 Stufen {#tiers}

Stufen belohnen Mitglieder, die den Server-Tag behalten: Nach einer Tragezeit Ihrer Wahl erhalten sie weitere Rollen.

Zum Einstellen führen Sie `/tagrole` aus (oder öffnen die Tag-Rolle in `/settings`) und öffnen dann die Zeile „**Stufen**“.

- **Tag-Rolle**: die erste Stufe, vergeben, sobald das Mitglied den Tag anzeigt.
- **Weitere Stufen**: Fügen Sie im Auswahlmenü eine Rolle hinzu und wählen Sie dann ihre Tragezeit (`0`, `1h`, `7d`, `1mo` …, bis zu 1 Jahr). Entfernen Sie eine Rolle aus dem Auswahlmenü, um ihre Stufe zu löschen.
- **Stufen kumulieren oder ersetzen**: Das Mitglied behält jede erreichte Stufe oder nur die höchste. Die Tag-Rolle bleibt in beiden Fällen erhalten.
- **Schonfrist**: Setzt das Mitglied den Tag vor Ablauf dieser Frist wieder, behält es seine Rollen und seine Zugehörigkeit. Sonst verliert es alle Stufenrollen und beginnt von vorn.
- <span className="badge-premium">Premium</span> **Stufen-Ankündigung**: eine Nachricht im Kanal Ihrer Wahl, die das Mitglied erwähnt, wenn es eine Stufe erreicht. Die Nachricht lässt sich mit Variablen wie `{user.mention}`, `{role.mention}` oder `{duration}` anpassen.

| | Kostenlos | Premium |
|---|---|---|
| Stufen, zusätzlich zur Tag-Rolle | 1 | 4 |
| Schonfrist | Bis zu 1 Minute | Bis zu 1 Stunde |
| Stufen-Ankündigung | ❌ | ✅ |

Stufen über dem kostenlosen Limit bleiben erhalten, wenn der Server Premium verliert, gelten aber nicht mehr, bis es zurückkehrt.

### Zugehörigkeit eines Mitglieds {#seniority}

Die Zugehörigkeit zählt ab dem Moment, in dem RaidProtect das Mitglied mit dem Tag sieht. Verlässt ein Mitglied den Server, verliert es sie.

Die Schaltfläche „**Zugehörigkeit eines Mitglieds**“ legt diese Zugehörigkeit von Hand fest: Wählen Sie das Mitglied und seit wann es den Tag anzeigt (`0` startet ab jetzt neu). Es erhält die Stufen, die diese Zugehörigkeit erreicht, und verliert die übrigen. Das Mitglied muss den Tag des Servers anzeigen.

:::info
Kann RaidProtect die Tag-Rolle nicht mehr vergeben (Berechtigung „**Rollen verwalten**“ entzogen, Rolle über die eigene gestellt oder mit einer Moderationsberechtigung versehen), wird die Tag-Rolle ausgesetzt: Ihre Einstellung bleibt erhalten, der Bildschirm und Ihre Logs nennen den Grund, und sie setzt von selbst wieder ein, sobald das Problem behoben ist. Wurde die Rolle gelöscht, wählen Sie eine andere. Eine gelöschte Stufe bleibt bei den Mitgliedern, die sie bereits haben: Entfernen Sie die Rolle bei Bedarf über Discord.
:::

## Häufig gestellte Fragen {#faq}

### Warum hat ein Mitglied mit dem Tag die Rolle noch nicht?

Wir erkennen den Tag bei der nächsten Aktualisierung des Profils des Mitglieds. Solange es nichts ändert (Spitzname, Avatar, Rollen, Tag …), wird die Rolle nicht zugewiesen. Der Support kann bei Bedarf eine vollständige Synchronisierung starten.

### Warum wird meine Rolle abgelehnt?

Die Tag-Rolle darf keine bereits von RaidProtect verwendete Rolle sein, keine von einer Anwendung verwaltete Rolle, keine Rolle über RaidProtect oder über Ihnen und keine Rolle mit sensiblen Berechtigungen. Unter dem Fehler entfernt die Schaltfläche „**Diese Berechtigungen entfernen**“ sie für Sie von der Rolle: Dafür sind die Berechtigung **Rollen verwalten** und eine Rolle über dieser nötig, und Sie können keine Berechtigung entfernen, die Sie selbst nicht haben. RaidProtect muss diese Rolle außerdem bearbeiten können.

### Wie funktionieren die Stufen der Tag-Rolle?

Die Rolle des Tags ist die erste Stufe. Jede weitere Rolle wird nach einer von Ihnen gewählten Tragezeit des Tags vergeben, bis zu 1 Jahr. Entfernt ein Mitglied den Tag und setzt ihn vor Ablauf der Gnadenfrist wieder auf, behält es seine Rollen und seine Dauer; andernfalls beginnt es bei null. Kostenlose Server haben 2 Stufenrollen und höchstens 1 Minute Gnadenfrist, Premium-Server 5 Rollen und 1 Stunde. Siehe [Stufen](#tiers).

### Wer kann die Tag-Rolle konfigurieren?

Administratoren über `/settings` und Mitglieder mit der Berechtigung „Rollen verwalten“ mit dem Befehl `/tagrole`.
