---
title: "Discord Anti-Scam: Betrugsbilder automatisch blockieren"
heading: "Betrugsbilder mit ScamLens blockieren"
sidebar_label: Betrugsbilder
description: "ScamLens, der Anti-Scam von RaidProtect, löscht Betrugsbilder auf Ihrem Discord-Server und sanktioniert gehackte Konten. Standardmäßig aktiv."
keywords: ["Betrug", "Scam", "Fake-Bild", "Fake-Giveaway", "MrBeast", "Krypto", "Casino", "Phishing", "Screenshot"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ein Mitglied Ihres Discord-Servers postet plötzlich ein falsches Giveaway oder eine Casino-Aktion: Oft verbreitet ein [gehacktes Konto](/learn/token-grabber) einen Betrug. **ScamLens**, der Anti-Scam von RaidProtect, analysiert die geposteten Bilder, löscht bekannte **Betrugsbilder** und sanktioniert das Konto, das sie gesendet hat.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Wofür:** [Betrugsbilder](/learn/discord-scams) (Krypto, falsche Giveaways, falsche Casino-Aktionen) entfernen, bevor ein Mitglied hereinfällt.
- <BotIcon name="Time" />**Standard:** aktiv, sobald RaidProtect auf Ihrem Server ist, ohne etwas einzustellen.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Schutz', 'Automod', 'Bilder']} />

</InBrief>

## <BotIcon name="ScamLens" />Wie funktioniert das? {#working}

ScamLens vergleicht jedes gepostete Bild mit bekannten Betrügereien. Bilder, die einer Nachricht durch Bearbeiten hinzugefügt werden, werden wie die einer neuen Nachricht analysiert.

Was dann folgt, hängt vom Ergebnis ab:

| Ergebnis | Nachricht | Autor |
|---|---|---|
| **Sichere Übereinstimmung** | Sofort gelöscht | Sanktioniert. Das Sanktions-Log nennt den betroffenen Kanal. |
| **Unsichere Übereinstimmung** | Vorsorglich gelöscht | Keine sofortige Sanktion: [Ihr Team entscheidet](#incident). |
| **Später bestätigter Betrug** | Zu diesem Zeitpunkt gelöscht | Keine automatische Sanktion: [Ihr Team entscheidet](#confirmed-later). |

Der Sanktionsgrund lautet „Betrug (Krypto-Bilder) erkannt“. Auf einem <PremiumTag />-Server erhält das sanktionierte Mitglied außerdem eine Privatnachricht.

Der Text der Nachrichten dient nicht dazu, einen Betrug zu erkennen. Er dient nur dazu, die Kopien einer geänderten Betrugsnachricht wiederzufinden: Derselbe Text, vom selben Autor in anderen Kanälen gepostet, wird mit ihr gelöscht.

ScamLens kümmert sich nur um **Bilder**. Andere Spam-Arten werden vom [Anti-Spam](./anti-spam.mdx) und vom [HoneyPot](./honeypot.md) behandelt.

### Unsichere Übereinstimmung {#incident}

Vorsorglich gelöschte Nachrichten desselben Mitglieds bilden einen **Vorfall**, der in einem einzigen Moderations-Log beschrieben wird. Es wird eine Minute nach der ersten Nachricht gesendet, außer das Mitglied wurde inzwischen sanktioniert. Danach wird es mit jeder neuen Nachricht ergänzt: betroffene Kanäle, als Spoiler verdeckte Bilder.

Mit den Schaltflächen „**Sanktionieren**“ und „**Ignorieren**“ im Log entscheidet Ihr Team, mit der Berechtigung `Mitglieder timeouten`. Bestätigt ScamLens den Betrug innerhalb von 15 Minuten nach der letzten Nachricht, wird die Sanktion von selbst verhängt und im Log vermerkt.

### Später bestätigter Betrug {#confirmed-later}

RaidProtect löscht die Nachricht, sanktioniert aber nicht von selbst. Eine Karte in Ihren Moderations-Logs nennt die vorgesehene Sanktion, mit den Schaltflächen „**Sanktionieren**“ und „**Ignorieren**“. Zum Entscheiden ist die Berechtigung `Mitglieder timeouten` nötig. Nach mehr als 24 Stunden seit dem Senden wird keine Karte mehr gesendet.

## <BotIcon name="Settings" />ScamLens konfigurieren {#config}

ScamLens ist einer der Filter des [Automods](./automod.md). Er wird auf dem Bildschirm „**Bilderfilter**“ eingestellt.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**Automod**“ auf „**Konfigurieren**“.
4. Klicken Sie neben „**Bilder**“ auf „**Konfigurieren**“.

<Settings start="imageFilter" />

### ScamLens aktivieren oder deaktivieren {#toggle}

Klicken Sie auf dem Bildschirm „**Bilderfilter**“ oben rechts auf „**Deaktivieren**“ (oder „**Aktivieren**“). Jede Änderung wird in Ihren Logs festgehalten.

### Die Sanktion und ihre Dauer wählen {#sanction}

| Auswahl | Mögliche Werte | „**Standard**“ |
|---|---|---|
| „**Angewandte Sanktion**“ | Bann, Softban, Jail, Kick, Timeout oder Verwarnung | Die Sanktion Ihres [HoneyPots](./honeypot.md#sanction), falls aktiv, sonst ein Timeout |
| „**Dauer der Sanktion**“ | 5 Minuten, 1 Stunde, 1 Tag oder „**Benutzerdefinierter Wert**“ (zum Beispiel `30m`, `2h`, `7d`) | Die Dauer Ihres HoneyPots, falls aktiv, sonst **1 Tag** |

Eine hier gewählte Dauer gilt nur für ScamLens, unabhängig vom Anti-Spam und vom HoneyPot. Sie gilt auch für später eingetroffene Sanktionen.

- Ein **Jail** ohne konfigurierte Rolle wird zu einem **Timeout**.
- Wenn Ihr Server eine [Mute-Rolle](./sanctions.mdx#mute) hat, läuft ein Timeout, das länger als Ihre [Mute-Schwelle](./sanctions.mdx#mute-threshold) ist, über diese Rolle.
- Die öffentliche Nachricht, die die Sanktion ankündigt, folgt der Einstellung „**Öffentliche Sanktionsnachricht**“ des [Anti-Spams](./anti-spam.mdx#public-message) und lässt sich mit <PremiumTag /> deaktivieren.

## <BotIcon name="Custom" />Bilderkatalog <span className="badge-premium">Premium</span> {#catalog}

Der globale Katalog „Crypto Scam“, den wir pflegen, gilt auf allen Servern.

<PremiumCard only compact>

Zusätzlich zu diesem Katalog können Sie **Ihre eigenen Bilder** blockieren, unabhängig von ihrem Inhalt: Screenshots von falschem Nitro, Bilder eines Betrugs, der auf Ihre Community zielt, auf Ihrem Server verbotene Bilder …

**Grenzen:** 2 Listen pro Server, 10 Bilder pro Upload.

</PremiumCard>

### Eine Liste erstellen {#lists}

<SettingsPath to={['Schutz', 'Automod', 'Bilder', 'Bilderkatalog']} />

1. Klicken Sie auf „**Liste erstellen**“ und geben Sie ihr einen Namen.
2. Wählen Sie den „**Verifizierungskanal**“ der Liste.
3. Klicken Sie auf „**Bilder hinzufügen**“ und senden Sie bis zu 10 Bilder. Das Ergebnis nennt die hinzugefügten Bilder, die zugeordneten Varianten, die ignorierten Duplikate und die abgelehnten Bilder.

Die Bilder einer Liste werden gelöscht, sobald sie auf Ihrem Server wieder auftauchen, und ihr Autor erhält die [Sanktion des Filters](#sanction) oder [die der Liste](#list-sanction), falls Sie ihr eine gegeben haben. Der Sanktionsgrund nennt die Liste („Bild aus der Liste „_Name_““). Ohne Sanktion wird das Löschen in Ihren Moderations-Logs vermerkt, mit Kanal und Liste.

### Sanktion einer Liste {#list-sanction}

Jede Liste hat ihren eigenen Bildschirm. Klicken Sie neben der Liste auf „**Einstellen**“, wählen Sie dann „**Sanktion dieser Liste**“ und bei Bedarf ihre Dauer. „**Wie der Filter**“ (Standard) behält die Sanktion des Filters Bilder bei.

### Eine Liste löschen {#delete-list}

Auf dem Bildschirm der Liste löscht „**Liste löschen**“ sie nach Bestätigung. Das ist endgültig: Ihre Referenzbilder werden nicht mehr erkannt, und ihre eigene Sanktion verschwindet. Bereits verhängte Sanktionen bleiben. Eine mit Premium erstellte Liste lässt sich auch nach Ende des Abonnements löschen.

### Verifizierungskanal {#review}

Ähnelt ein Bild einem Bild Ihrer Liste ohne sichere Übereinstimmung, melden wir es im **Verifizierungskanal** der Liste („Überprüfung erforderlich: Liste …“) mit zwei Schaltflächen:

- „**Bestätigen, es ist verboten**“: Das Bild kommt in den Katalog, die Nachricht wird gelöscht und ihr Autor sanktioniert.
- „**Verwerfen, es ist unbedenklich**“: Dieses Bild löst keine Prüfung mehr aus.

Zum Entscheiden ist die Berechtigung `Server verwalten` nötig. Ohne Verifizierungskanal werden Sie über unsichere Übereinstimmungen nicht benachrichtigt.

## <BotIcon name="Activity" />Transparenz {#reports}

Jeder von ScamLens blockierte Betrug:

- erscheint in den [Transparenz-Zusammenfassungen](./transparency.md#recaps) Ihres Servers („X von ScamLens blockierte Betrügereien“);
- wird im Zähler gemeldeter Konten des [HoneyPots](./honeypot.md) mitgezählt;
- stärkt den Schutz **aller Server**, die RaidProtect nutzen.

### Unsere monatlichen Berichte {#recaps}

Jeden Monat veröffentlichen wir das **[Bedrohungswetter](/blog/tags/threats)**, eine öffentliche Bilanz der ScamLens-Aktivität. Kumulierte Zahlen seit dem [Start am 14. Februar 2026](/blog/scamlens-early-activation), über alle von RaidProtect geschützten Server:

| Bericht | Gelöschte Betrugsbilder | Erkannte gehackte Konten |
|---|---|---|
| [1-Monats-Bilanz](/blog/scamlens-1-month-recap) *(März 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mai 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Häufig gestellte Fragen {#faq}

### Wie blockiert man Betrugsbilder auf Discord?

Fügen Sie RaidProtect Ihrem Server hinzu: ScamLens ist ab dem Beitritt aktiviert. Es löscht bekannte Betrugsbilder und sanktioniert das Konto, das sie postet, ohne etwas einzustellen.

### Warum postet ein Mitglied meines Servers Casino- oder Krypto-Bilder?

Sein Konto ist oft [gehackt](/learn/token-grabber): Jemand anderes nutzt es, um den Betrug zu verbreiten. ScamLens löscht diese Bilder und [sanktioniert das Konto](#sanction).

### Ist ScamLens kostenlos?

Ja. Die Erkennung bekannter Betrugsbilder, das Löschen und die Sanktion sind kostenlos und standardmäßig aktiv. Nur der [Bilderkatalog](#catalog), mit dem Sie Ihre eigenen Bilder blockieren, ist [Premium](/premium)-Servern vorbehalten.

### Wie blockiere ich ein bestimmtes Bild auf meinem Discord-Server?

Erstellen Sie mit [Premium](/premium) eine [Bilderliste](#lists) und fügen Sie das Bild hinzu. Es wird gelöscht, sobald es auf Ihrem Server wieder auftaucht, und sein Autor erhält die Sanktion Ihrer Wahl.

### Muss man ScamLens konfigurieren?

Nein. ScamLens ist standardmäßig aktiviert, sobald RaidProtect Ihrem Server beitritt. Sie sind sofort geschützt, ohne etwas einzustellen.

### Blockiert ScamLens etwas anderes als Bilder?

Nein, ScamLens kümmert sich nur um Bilder. Standardmäßig blockiert es bekannte Betrugsbilder. Premium-Server können mit dem Bilderkatalog auch ihre eigenen Bilder hinzufügen. Andere Spam-Arten werden vom [Anti-Spam](./anti-spam.mdx) und vom [HoneyPot](./honeypot.md) behandelt.

### Welche Sanktion wird bei einem Betrugsbild verhängt?

Standardmäßig verhängt ScamLens die Sanktion und die Dauer Ihres [HoneyPots](./honeypot.md#sanction) oder einen Timeout von einem Tag, wenn der HoneyPot nicht aktiviert ist. Sie können in `/settings`, Tab Schutz, Modul Automod, Bildschirm Bilderfilter, eine andere Sanktion und Dauer wählen.

### Wie deaktiviert man ScamLens?

Klicken Sie in `/settings`, Tab Schutz, neben Automod und dann neben Bilder auf „**Konfigurieren**“ und nutzen Sie den Schalter oben rechts auf dem Bildschirm Bilderfilter.
