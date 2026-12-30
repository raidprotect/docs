---
title: "Discord Server Sicherheitsaudit: Server prüfen mit /audit"
heading: "Sicherheitsaudit: Schwachstellen Ihres Servers finden"
sidebar_label: Sicherheitsaudit
description: "Prüfen Sie die Sicherheit Ihres Discord-Servers mit /audit: Score bis 100, Liste der Lücken und ein Button, der die meisten davon behebt."
keywords: ["Server sicher", "Sicherheit prüfen", "gefährliche Berechtigungen", "Sicherheitslücken", "Sicherheitscheck", "Diagnose"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Eine Berechtigung zu viel für `@everyone` oder eine [ungeschützte Administrator-Rolle](/learn/least-privilege) genügt, um einen Discord-Server zu gefährden, und solche Lücken bleiben leicht unbemerkt. Das **Sicherheitsaudit** von RaidProtect analysiert die Konfiguration Ihres Servers, listet die Lücken auf und bietet an, die meisten mit einem Klick zu beheben.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Wofür:** gefährliche Einstellungen Ihres Servers erkennen und beheben.
- <BotIcon name="TrendingUp" />**Ergebnis:** ein Score von 100 und eine Note von S bis E.
- <BotIcon name="SupportsCommand" />**Befehl:** `/audit`

</InBrief>

## <BotIcon name="Search" />Das Sicherheitsaudit starten {#working}

<Command name="/audit" />

Nur Sie sehen den Bericht (ephemere Antwort). RaidProtect vergibt für Ihren Server einen **Gesamtscore von maximal 100 Punkten**, mit einer Note (von **S** bis **E**) und einer Bewertung:

| Score | Bewertung |
|---|---|
| 90 und mehr | **Ausgezeichnet** |
| 70 und mehr | **Gut** |
| 40 und mehr | **Verbesserungswürdig** |
| Weniger als 40 | **Kritisch** |

Der Bericht ist in drei Kategorien unterteilt, jede mit ihrem eigenen Score: **Serverkonfiguration**, **Rollen** und **Kanäle**.

- „**Details**“ zeigt das Ergebnis jeder Prüfung einer Kategorie.
- „**Zurück**“ kehrt zum Bericht zurück.
- „**Aktualisieren**“ startet die Analyse nach Ihren Änderungen neu.

### Durchgeführte Prüfungen {#checks}

**Informative** Prüfungen erscheinen im Bericht, wirken sich aber nicht auf den Score aus.

| Kategorie | Zählen für den Score | Informativ |
|---|---|---|
| **Serverkonfiguration** | Verifizierungsstufe, Filter für anstößige Inhalte, Zwei-Faktor-Authentifizierung (2FA) für die Moderation, Standard-Benachrichtigungen, Raid-Warnungen | DM Lock (öffentlicher Server), Anzahl der Bots |
| **Rollen** | Berechtigungen von `@everyone`, automatisch vergebene Rollen, durch Einladungen gewährte Rollen, Administrator-Rollen | Administrator-Bots |
| **Kanäle** | Kanalberechtigungen für `@everyone`, redundante Kanalberechtigungen | Ausdrucksfreigaben der Team-Rollen, alte [Webhooks](/learn/discord-webhook) |

Einige Präzisierungen zu diesen Prüfungen:

- **DM Lock (öffentlicher Server)**: erscheint nur auf Community- oder öffentlichen Servern.
- **Automatisch vergebene Rollen**: Das sind Rollen, die ein Mitglied ohne Moderator erhält. Der Bericht nennt ihre Quelle: Discord-Onboarding, [automatische Rolle](./onboarding.md#autorole) von RaidProtect, Boost, Abonnement, Integration oder verknüpfte Rolle.
- **Ausdrucksfreigaben der Team-Rollen**: eine Rolle mit einer Moderationsberechtigung, die in bestimmten Kanälen Sprechfreigaben (schreiben, sprechen …) hat, die anderswo bereits abgedeckt sind. Wir behalten sie, denn sie lassen dem Team während eines [`/lock`](./channel-lock.md) oder auf Stufe 1 des [DISCON](./discon.md) das Wort. Prüfen Sie, dass jede aufgeführte Rolle wirklich eine Team-Rolle ist: Andernfalls entgeht sie den Sperrungen.

### Wenn das Audit nicht alles sieht {#incomplete}

- **Fehlende Berechtigung:** Fehlen RaidProtect Berechtigungen, um ordnungsgemäß zu funktionieren, erscheint zusätzlich zum Score eine Warnung. Eine Prüfung, die eine fehlende Berechtigung erfordert (zum Beispiel Webhooks verwalten), wird als nicht bewertet gekennzeichnet.
- **Unsichtbarer Kanal:** Sieht RaidProtect bestimmte Kanäle nicht, zeigt der Bericht einen Kasten „**Unvollständige Analyse**“. Diese Kanäle werden nicht analysiert, und der Score bezieht sich nur auf den Rest.

## <BotIcon name="Custom" />Lücken mit einem Klick beheben {#fix}

Die Prüfungen, die automatisch behoben werden können, zeigen eine Schaltfläche „**Beheben**“ an:

| Prüfung | Angewandte Korrektur |
|---|---|
| Verifizierungsstufe | Setzt die Verifizierungsstufe des Servers auf **Mittel** („Mittel“ oder höher wird bestanden, „Niedrig“ ergibt eine Warnung, „Keine“ ein Nichtbestehen) |
| Filter für anstößige Inhalte | Aktiviert den Filter für **alle Mitglieder** |
| Standard-Benachrichtigungen | Setzt die Standard-Benachrichtigungen auf **nur @Erwähnungen** |
| Berechtigungen von `@everyone` | Entfernt die sensiblen Berechtigungen der Rolle `@everyone` |
| Redundante Kanalberechtigungen | Öffnet die Liste der zu bereinigenden Kanäle, dann „**Alles beheben**“ |

Für die **Administrator-Rollen** gibt es keine automatische Korrektur: Das Audit bietet Ihnen an, sie mit den Schaltflächen „**Einbinden**“ oder „**Alle einbinden**“ zu schützen, die sie dem [Authentification Manager](./authentication-manager.mdx) hinzufügen.

:::warning
Um die Korrekturen anzuwenden, muss RaidProtect über die Berechtigungen `Server verwalten` und `Rollen verwalten` verfügen.
:::

### Redundante Kanalberechtigungen {#redundant}

Eine Kanalberechtigung ist **redundant**, wenn sie nichts ändert: Sie ist bereits auf Serverebene gewährt, bereits durch die `@everyone`-Berechtigung des Kanals gewährt, oder es ist eine Verweigerung ohne Wirkung. Wollen Sie sie eines Tages ändern, müssen Sie sie an mehreren Stellen anpassen, damit sie wirklich greift, und leicht vergisst man eine.

Die Liste führt Kanal für Kanal jede Berechtigung auf und den Grund, warum sie redundant ist:

- Die Schaltfläche „**Ignorieren**“ eines Kanals nimmt ihn aus der Liste, aus dem Score und aus „**Alles beheben**“ heraus. Sie können ihn über „**Ignorierte Elemente**“ wiederherstellen.
- Eine Kategorie zu korrigieren korrigiert auch die mit ihr synchronisierten Kanäle.
- Die Berechtigungen einer **Administrator**-Rolle werden gesondert aufgeführt, unter „**Ohne Wirkung auf eine Administrator-Rolle**“: Discord ignoriert sie, und wir entfernen sie nie, denn sie greifen wieder, falls diese Rolle Administrator verliert.

Die Analyse berücksichtigt laufende Sperrungen, durch [`/lock`](./channel-lock.md) oder durch den [DISCON](./discon.md).

## <BotIcon name="Success" />Eine bewusste Warnung ausblenden {#ignore}

Manche Warnungen entsprechen bewussten Entscheidungen: eine vertrauenswürdige Administrator-Rolle, eine Berechtigung, die `@everyone` mit Absicht behält, usw.

1. Öffnen Sie die „**Details**“ der Kategorie.
2. Klicken Sie auf „**Als OK markieren**“.
3. Wählen Sie das Element und dann „**Ignorieren**“.

Eine ignorierte Warnung verschwindet aus dem Bericht und belastet Ihren Score nicht mehr. Die Schaltfläche „**Ignorierte Elemente**“ zeigt die Liste jederzeit an: „**Wiederherstellen**“ nimmt ein Element wieder in die Analyse auf, „**Alle wiederherstellen**“ alle.

## Häufig gestellte Fragen {#faq}

### Wie erkenne ich, ob mein Discord-Server sicher ist?

Starten Sie den Befehl `/audit` von RaidProtect. Er prüft die Serverkonfiguration, die Rollen und die Kanäle und gibt dann einen Score von 100 aus: Ab 90 ist er ausgezeichnet, unter 40 kritisch. Dafür ist die Berechtigung `Administrator` nötig.

### Wie sichere ich meinen Discord-Server ab?

Beginnen Sie mit [den wichtigsten Einstellungen](/learn/secure-discord-server), die das Audit zum Teil prüft: eine Verifizierungsstufe „**Mittel**“ oder höher, der Filter für anstößige Inhalte für alle Mitglieder, die für die Moderation verlangte Zwei-Faktor-Authentifizierung und keine sensible Berechtigung für `@everyone`. Schützen Sie danach Ihre Administrator-Rollen mit dem [Authentication Manager](./authentication-manager.mdx).

### Welche Berechtigungen sollte ich `@everyone` auf Discord entziehen?

Alle, die der Verwaltung oder Moderation dienen, denn jedes Mitglied des Servers profitiert davon: Administrator, Server verwalten, Rollen verwalten, Kanäle verwalten, Webhooks verwalten, Nachrichten verwalten, Threads verwalten, Spitznamen verwalten, Ausdrücke verwalten, Events verwalten, Mitglieder bannen, Mitglieder kicken, Mitglieder timeouten, Audit-Log einsehen und `@everyone` erwähnen. Das ist das Prinzip der [geringsten Rechte](/learn/least-privilege). Das Audit erkennt sie in der Prüfung „**Berechtigungen von `@everyone`**“, und die Schaltfläche „**Beheben**“ entfernt sie. Es prüft auch die Berechtigungen, die `@everyone` Kanal für Kanal erhält.

### Warum zeigt das Audit „Unvollständige Analyse“ an?

RaidProtect sieht bestimmte Kanäle Ihres Servers nicht. Sie werden nicht analysiert, und der Score bezieht sich nur auf den Rest. Geben Sie RaidProtect Zugriff auf diese Kanäle und klicken Sie dann auf „**Aktualisieren**“.

### Warum genügt die Verifizierungsstufe „Mittel“?

Die Stufe „Mittel“ hält bereits Konten fern, die vor weniger als 5 Minuten erstellt wurden, was die meisten Wegwerfkonten blockiert. Es ist daher die Stufe, die die Schaltfläche „**Beheben**“ anwendet.

### Warum entfernt das Audit die Kanalberechtigungen meiner Administrator-Rollen nicht?

Discord ignoriert die Kanalberechtigungen einer Rolle mit Administrator. Wir führen sie gesondert auf, ohne sie zu entfernen: Sie greifen wieder, falls diese Rolle Administrator verliert.

### Kann ich einen Kanal von der Analyse der redundanten Berechtigungen ausnehmen?

Ja: Klicken Sie in der Liste der redundanten Berechtigungen neben dem Kanal auf „**Ignorieren**“. Er zählt dann nicht mehr im Score, und Sie können ihn über die ignorierten Elemente wiederherstellen.
