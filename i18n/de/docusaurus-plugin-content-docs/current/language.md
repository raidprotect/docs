---
title: "RaidProtect-Sprache auf Discord ändern"
sidebar_label: Sprache
description: "Ändern Sie die Sprache von RaidProtect auf Ihrem Discord-Server: 30 Sprachen, auch Deutsch, oder automatisch die Sprache Ihres Servers."
keywords: ["übersetzen", "Englisch", "Französisch", "Sprache ändern", "auf Deutsch"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect spricht alle Sprachen von Discord. Sie wählen, welche Ihre Mitglieder in den öffentlichen Nachrichten sehen, oder lassen den Bot der Sprache Ihres Servers folgen.

- **Öffentliche Nachrichten** (Logs, Captcha, Meldungen …): Sie erscheinen in der für den Server gewählten Sprache.
- **Private oder temporäre Nachrichten**: Sie erscheinen in der Sprache der Person, die den Bot verwendet. Diese kann sie [selbst wählen](#me).

## <BotIcon name="Settings" />Sprache des Bots ändern {#change}

1. Führen Sie den [Befehl `/settings`](./setup.md#settings) aus.
2. Klicken Sie im Tab „**Allgemein**“ neben „**Sprache**“ auf „**Bearbeiten**“.
3. Wählen Sie die gewünschte Sprache und bestätigen Sie. Sprachen mit lateinischem Alphabet stehen in der ersten Liste, die übrigen in der zweiten, „**Weitere Sprachen**“.

<SettingsModal name="lang" />

Die Änderung wird sofort wirksam und erscheint in den Logs des Servers.

### Der Sprache des Servers folgen {#follow}

Die erste Option, „**Sprache des Servers übernehmen**“, übernimmt die Hauptsprache, die in den Community-Einstellungen von Discord festgelegt ist. Das ist die Standardeinstellung.

## <BotIcon name="User" />Die Sprache Ihrer Antworten wählen {#me}

<Command name="/me" />

Standardmäßig antwortet Ihnen RaidProtect in der Sprache Ihrer Discord-App. Um sie zu ändern, führen Sie `/me` aus und wählen eine Sprache aus der Liste. Sie gilt für Ihre Antworten auf allen Servern und ändert nichts für die anderen Mitglieder.

Um zur Ausgangseinstellung zurückzukehren, wählen Sie „**Sprache von Discord übernehmen**“.

## <BotIcon name="Language" />Verfügbare Sprachen {#supported}

| Liste | Sprachen |
|---|---|
| **Lateinisches Alphabet** | Französisch, Englisch, Spanisch, Deutsch, brasilianisches Portugiesisch, Italienisch, Türkisch, Vietnamesisch, Indonesisch, Tschechisch, Dänisch, Kroatisch, Litauisch, Ungarisch, Niederländisch, Norwegisch, Polnisch, Rumänisch, Finnisch, Schwedisch |
| „**Weitere Sprachen**“ | Japanisch, vereinfachtes Chinesisch, traditionelles Chinesisch, Koreanisch, Russisch, Ukrainisch, Bulgarisch, Griechisch, Hindi, Thai |

Ein Mitglied, das britisches Englisch oder lateinamerikanisches Spanisch verwendet, erhält Englisch bzw. Spanisch.

Eine Sprache fehlt? [Schlagen Sie sie vor oder stimmen Sie ab](https://suggestions.raidprotect.bot) für die bereits vorgeschlagenen.

## Häufige Fragen {#faq}

### Wie stelle ich RaidProtect auf Deutsch um?

Klicken Sie in `/settings` im Tab „**Allgemein**“ neben „**Sprache**“ auf „**Bearbeiten**“ und wählen Sie Deutsch. Sie können die Sprache auch bei der Installation mit `/setup` wählen.

### Warum antwortet mir der Bot in einer anderen Sprache als der des Servers?

Private oder temporäre Antworten erscheinen in der Sprache der Person, die den Bot verwendet, nicht in der des Servers. Nur öffentliche Nachrichten folgen der in `/settings` gewählten Sprache. Um Ihre eigene zu wählen, führen Sie [`/me`](#me) aus.
