---
title: "RaidProtect auf Ihrem Discord-Server installieren"
sidebar_label: Installation
description: "Installieren Sie RaidProtect in wenigen Minuten auf Ihrem Discord-Server: Der Assistent /setup aktiviert die empfohlenen Schutzfunktionen, /settings den Rest."
keywords: ["installieren", "Bot einladen", "Bot hinzufügen", "einrichten", "konfigurieren", "erste Schritte"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"RaidProtect auf einem Discord-Server installieren","description":"Den Schutzbot RaidProtect mit den Befehlen /setup und /settings installieren und konfigurieren.","step":[{"@type":"HowToStep","position":1,"name":"/setup starten","text":"Geben Sie /setup in einen Kanal ein, in dem der Bot aktiv ist, um den Installationsassistenten zu öffnen."},{"@type":"HowToStep","position":2,"name":"Schutzfunktionen wählen","text":"Gehen Sie die Abschnitte Allgemein, Beitritte, Schutz und Moderation durch. Die für Ihren Server empfohlenen Schutzfunktionen sind bereits angehakt: Passen Sie sie an."},{"@type":"HowToStep","position":3,"name":"Zusammenfassung bestätigen","text":"Der Bot zeigt eine Zusammenfassung dessen, was er erstellen, ändern und einstellen wird. Klicken Sie auf „Installieren“, um sie anzuwenden."},{"@type":"HowToStep","position":4,"name":"Mit /settings anpassen","text":"Nutzen Sie /settings jederzeit: Das Dashboard gruppiert die Einstellungen in fünf Tabs: Allgemein, Ankünfte, Schutz, Moderation und Werkzeuge."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Sie haben RaidProtect gerade zu Ihrem Discord-Server hinzugefügt? Zwei Befehle genügen zur Konfiguration: [`/setup`](#install) installiert die empfohlenen Schutzfunktionen auf einmal, und mit [`/settings`](#settings) stellen Sie danach alles ein, wann Sie möchten. Der Bot ist noch nicht auf Ihrem Server? [Laden Sie ihn](https://raidprotect.bot/invite) zuerst ein.

## <BotIcon name="Info" />Wo anfangen {#etapes}

Für einen Server, der bei null anfängt, gehen Sie in dieser Reihenfolge vor:

1. **Prüfen Sie den Platz des Bots.** RaidProtect braucht die Berechtigung **Administrator** und eine Rolle auf der Höhe der Administratoren: Er kann Mitglieder, die [über ihm stehen](#hierarchy), nicht sanktionieren.
2. **Starten Sie [`/setup`](#install)** und wählen Sie die zu installierenden Schutzfunktionen. RaidProtect erstellt den Log-Kanal sowie die nötigen Kanäle und Rollen, nachdem es Ihnen eine Zusammenfassung gezeigt hat.
3. **Stellen Sie die Beitritte ein** im Tab „**Ankünfte**“ von [`/settings`](#settings): das [Captcha](./features/captcha.md), den [Auto RaidMode](./features/raid-mode.md) und die [Begrüßung neuer Mitglieder](./features/onboarding.md).
4. **Stellen Sie die Sanktionen ein** im Tab „**Moderation**“: die [Jail- und Mute-Rollen](./features/sanctions.mdx). Der [Log-Kanal](./features/moderation.mdx#logs) von RaidProtect lässt sich im Tab „**Werkzeuge**“ prüfen.
5. **Stellen Sie den [Anti-Spam](./features/anti-spam.mdx) ein** im Tab „**Schutz**“: Eine Voreinstellung genügt für den Start.

:::info Discord-Community
Nur wenige Einstellungen erfordern den [Community-Modus](./guides/community.md) von Discord, etwa das Blockieren von Einladungen durch den Auto RaidMode und die [DM-Sperre](./features/dm-lock.mdx). Das Captcha funktioniert auch ohne.
:::

## <BotIcon name="Succeed" />Schutzfunktionen mit /setup installieren {#install}

<Command name="/setup" />

Der Assistent führt Sie Abschnitt für Abschnitt. Vor der abschließenden Zusammenfassung wird nichts erstellt oder geändert, außer der Sprache, die gilt, sobald Sie sie wählen.

### Dem Assistenten folgen {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Führen Sie den Befehl `/setup` aus. Fehlen RaidProtect Berechtigungen oder stehen Rollen über seiner eigenen, weist der Assistent darauf hin. Wird die Schaltfläche „**Erneut prüfen**“ angezeigt, beheben Sie das Problem und klicken darauf.
2. Gehen Sie mit „**Weiter**“ durch die Abschnitte **Allgemein**, **Beitritte**, **Schutz** und **Moderation**. Haken Sie in jedem die gewünschten Schutzfunktionen an. Um alles auf einem Bildschirm zu sehen, klicken Sie auf „**Kompakte Ansicht**“.
3. Klicken Sie auf „**Fortfahren**“, um die Zusammenfassung dessen anzuzeigen, was erstellt, geändert oder eingestellt wird.
4. Klicken Sie auf „**Installieren**“, um sie anzuwenden.

Der Assistent hakt die für Ihren Server empfohlenen Schutzfunktionen bereits an, je nach Größe, ob er öffentlich oder ein Community-Server ist oder ein Tag hat, und sagt Ihnen, warum. Das bietet jeder Abschnitt an, mit der jeweiligen Anfangseinstellung:

| Abschnitt | Schutzfunktion | Anfangseinstellung |
|---|---|---|
| **Allgemein** | [Sprache](./language.md) des Servers | Die Ihres Discord-Servers |
| | [Präfixbefehle](./guides/prefix.md) | Präfix `?` |
| **Beitritte** | [Auto RaidMode](./features/raid-mode.md) | 10 Mitglieder in 10 Sekunden |
| | [Captcha](./features/captcha.md) | Kanal `#verifizierung` und Rolle `@Unverifiziert` |
| | [Mindestalter des Kontos](./features/onboarding.md#minage) | 6 Stunden |
| | [Willkommensnachricht](./features/onboarding.md#welcome-message) | Im Kanal Ihrer Wahl |
| **Schutz** | [Anti-Spam](./features/anti-spam.mdx) | Aktiviert |
| | [Andere Server](./features/automod.md#servers) | Löscht Einladungen zu anderen Servern |
| | [HoneyPot](./features/honeypot.md) | Ein Fallenkanal |
| | [Vorbeugender Slowmode](./features/slowmode.md) <PremiumTag /> | Im Kanal Ihrer Wahl |
| | [DM-Sperre](./features/dm-lock.mdx) | Aktiviert |
| **Moderation** | [Meldungen](./features/reports.md) | Aktiviert |
| | [Tag-Rolle](./features/tag-role.md) | Rolle `@Tag` |

Der [DISCON](./features/discon.md) wird im Assistenten ebenfalls erklärt: Er ist immer aktiv, es gibt nichts zu installieren. Die [automatischen Rollen](./features/onboarding.md#autorole) fehlen dort dagegen: Stellen Sie sie im Tab „**Ankünfte**“ von `/settings` ein.

### Was RaidProtect auf Ihrem Server ändert {#changes}

Zusätzlich zu den gewählten Schutzfunktionen bewirkt die Installation:

- **Sie erstellt den Kanal `#raidprotect-logs`**, falls er nicht existiert, sichtbar für die Administratoren und die Person, die den Bot hinzugefügt hat;
- **Sie entzieht `@everyone` die gefährlichen Berechtigungen**: Administrator, Bannen, Kicken, Server verwalten, Kanäle, Rollen, Nachrichten, Webhooks und Threads verwalten, `@everyone` erwähnen, Timeout.

Am Ende zeigt Ihnen eine Vorschau des [Sicherheitsaudits](./features/audit.md), was sich noch verbessern lässt. Mit Verknüpfungen können Sie das Captcha testen, die Willkommensnachricht anpassen oder alle Einstellungen öffnen.

### /setup später erneut ausführen {#rerun}

Sie können `/setup` auf einem bereits konfigurierten Server erneut ausführen oder um einen fehlgeschlagenen Schritt zu wiederholen. Aktive Schutzfunktionen sind bereits angehakt und werden nicht neu angelegt: Das vorhandene Captcha-Panel und die bereits aktive DM-Sperre bleiben erhalten.

:::warning Schutzfunktion deaktivieren
Eine Schutzfunktion in `/setup` abzuhaken deaktiviert sie nicht. Um sie auszuschalten, nutzen Sie [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Konfiguration mit /settings ändern {#settings}

<Command name="/settings" />

Dieser Befehl öffnet das Dashboard von RaidProtect in einer temporären Nachricht, die nur Sie sehen.

### Das Dashboard {#menu}

Erkunden Sie es unten, die Schaltflächen sind anklickbar:

<Settings start="home:arrivals" />

Jede Zeile zeigt den aktuellen Wert der Einstellung und eine Schaltfläche: „**Konfigurieren**“ öffnet einen eigenen Bildschirm, „**Bearbeiten**“ öffnet ein Eingabefenster. Jede Änderung wird sofort angewendet.

| Tab | Was Sie dort einstellen |
|---|---|
| **Allgemein** | [Sprache](./language.md), [Präfixbefehle](./guides/prefix.md), [Berechtigungen](./guides/prefix.md#permissions), [Zeitzone](#timezone) des Servers und [Rollenhierarchie](#hierarchy) |
| **Ankünfte** | [Auto RaidMode](./features/raid-mode.md), [Captcha](./features/captcha.md), [Mindestalter des Kontos](./features/onboarding.md#minage), [automatische Rollen](./features/onboarding.md#autorole) und [Willkommensnachricht](./features/onboarding.md#welcome-message) |
| **Schutz** | [DISCON](./features/discon.md), [Anti-Spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([Bildfilter](./features/scam-images.md), [Links](./features/automod.md#links), [andere Server](./features/automod.md#servers) und [Dateierweiterungen](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [vorbeugender Slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) und [DM-Sperre](./features/dm-lock.mdx) |
| **Moderation** | [Sanktionen](./features/sanctions.mdx), [Moderationsrichtlinien](./features/sanctions.mdx#escalation), [Zweitkonten](./features/alt-accounts.md) (Identity Update, Experiment nur für Premium-Server), [Server-Logs](./features/logs.md), [Meldungen](./features/reports.md) und [Transparenz](./features/transparency.md) |
| **Werkzeuge** | [Backups](./features/backup.md), [Tag-Rolle](./features/tag-role.md), [Kanalsperre](./features/channel-lock.md), [Dienst-Rolle](./features/moderation.mdx#onduty), [RaidProtect-Logs](./features/moderation.mdx#logs) und Nachrichten-Zwischenspeicher |

Die dem [Premium](/premium) vorbehaltenen Bildschirme bleiben einsehbar. Nach einem Update kennzeichnet ein Hinweis **Neu** zwei Wochen lang die Einstellungen, die gerade hinzugekommen sind, sowie ihren Tab, solange Sie ihn nicht geöffnet haben.

<details>
<summary>Eine Schaltfläche ist ausgegraut oder eine Aktion wird abgelehnt</summary>

`/settings` öffnet sich auch, wenn RaidProtect die Berechtigungen **Kanäle verwalten** oder **Rollen verwalten** fehlen. Jede Aktion, die sie braucht („**Für mich erstellen**“, Captcha aktivieren oder dessen Kanal wählen, Kanal des HoneyPot, des Jails, der Meldungen), wird dann abgelehnt und nennt die fehlenden Berechtigungen.

Auf dem Captcha-Bildschirm sind die Kanalauswahl und die Schaltflächen „**Erstellen**“ und „**Aktivieren**“ ausgegraut, solange RaidProtect nicht **Mitglieder kicken** und **Rollen verwalten** hat.

</details>

### Rollenhierarchie {#hierarchy}

Discord lässt einen Bot nur Rollen verwalten, die unter seiner höchsten Rolle stehen. Steht eine Rolle über RaidProtect, kann der Bot sie weder vergeben noch entfernen noch ein Mitglied sanktionieren, das sie trägt. Der Bildschirm „**Hierarchie**“ zeigt Ihnen die betroffenen Rollen:

<SettingsPath to={['Allgemein', 'Hierarchie']} />

Klicken Sie auf „**Prüfen**“.

<Settings start="hierarchy" />

Der Bildschirm zeigt den Platz der höchsten Rolle von RaidProtect, dann:

- **Einstellungen, die nicht funktionieren können**: die Rollen über RaidProtect, die er dennoch vergeben oder entfernen muss, etwa die Jail-Rolle oder eine automatische Rolle, mit der Einstellung, die sie verwendet.
- **Rollen über RaidProtect**: jeweils mit der Anzahl ihrer Mitglieder. RaidProtect kann diese Mitglieder nicht sanktionieren.
- **Rollen, die von einer Integration verwaltet werden**: die eines Bots, der Boosts oder eines Abonnements. Niemand vergibt sie von Hand; stehen sie über RaidProtect, hindern sie ihn nur daran, die Mitglieder zu sanktionieren, die sie tragen.

**Zum Beheben** öffnen Sie Servereinstellungen > Rollen und ziehen die Rolle von RaidProtect über die Rollen, die er verwalten muss. Klicken Sie dann auf „**Erneut prüfen**“. „**So rückst du RaidProtect nach oben**“ fasst diese Schritte zusammen.

:::info
Sie können eine Rolle nur unter Ihre eigene höchste Rolle verschieben, außer Sie sind der Serverbesitzer.
:::

### Zeitzone {#timezone}

<SettingsPath to={['Allgemein', 'Zeitzone']} />

Sie gilt für alles, was RaidProtect zu einer festen Uhrzeit veröffentlicht, etwa die [Transparenz-Zusammenfassungen](./features/transparency.md#recaps). Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann Ihren UTC-Versatz oder geben Sie eine Zeitzonen-Kennung wie `Europe/Paris` ein, damit die Sommerzeit automatisch berücksichtigt wird. Ohne Einstellung gilt für den Server UTC.

### Eine Einstellung zurücksetzen {#reset}

Öffnen Sie die Einstellung in `/settings` und klicken Sie auf „**Zurücksetzen**“. Sie wird sofort zurückgesetzt, ohne Bestätigung. Nur destruktive Aktionen, etwa das Löschen des Captchas, verlangen eine Bestätigung.

### Den Bot anpassen <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Die Schaltfläche „**Anpassen**“ unten im Dashboard ändert das Aussehen von RaidProtect auf Ihrem Server: Name, Avatar, Banner, Schriftart, Effekt und Farben des Namens.

Akzeptiert werden Bilder als PNG, JPEG, GIF oder WebP bis 10 MB. Endet das Premium, kehren Avatar, Banner und Stil des Namens zu denen von RaidProtect zurück; der Name bleibt erhalten.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Welche Konfiguration für Ihren Server? {#quelle-config}

Der Assistent `/setup` deckt bereits das Wesentliche ab. Um weiterzugehen oder Ihre Installation mit einer KI vorzubereiten, gehen Sie von dem aus, was Sie beunruhigt:

| Ihr Problem | Was Sie einstellen sollten |
|---|---|
| [Raids](/learn/discord-raid): Wellen von Konten, die auf einmal hereinkommen | Der [Auto RaidMode](./features/raid-mode.md) blockiert oder filtert die Beitritte für die Dauer des Angriffs. Mit dem [DISCON](./features/discon.md) verschärfen Sie den ganzen Server mit einem Klick. |
| [Spam](/learn/spam-discord), Werbung, Betrugslinks | Der [Anti-Spam](./features/anti-spam.mdx) sanktioniert automatisch. Der [HoneyPot](./features/honeypot.md) fängt Spam-Konten in der Falle. |
| [Bots](/learn/self-bot), die massenhaft beitreten | Das [Captcha](./features/captcha.md) lässt jeden Neuankömmling beweisen, dass er ein Mensch ist. Das [Mindestalter des Kontos](./features/onboarding.md#minage) hält erst gestern erstellte Konten fern. |
| Bildbetrug (falsche Giveaways, Phishing) | Der [Bildfilter](./features/scam-images.md) erkennt und löscht ihn. |
| Ein [Nuke](/learn/discord-nuke)-Risiko oder gekaperte Konten im Team | Wenden Sie das [Prinzip der minimalen Rechte](/learn/least-privilege) an und nutzen Sie den [Authentication Manager](./features/authentication-manager.mdx). |
| Eine Community, die Ihnen beim Moderieren helfen kann | Aktivieren Sie die [Meldungen](./features/reports.md). |

Passen Sie anschließend die [Sanktionen](./features/sanctions.mdx) (Kick, Timeout, Bann, Jail) an Ihren Server an.

Haben Sie ein Konfigurationsproblem? Sehen Sie sich die [Fehlfunktionen](./guides/malfunctions.md) an oder besuchen Sie unseren [Support-Server](https://raidprotect.bot/discord).

## Häufig gestellte Fragen {#faq}

### Wie füge ich RaidProtect zu einem Discord-Server hinzu?

[Laden Sie RaidProtect](https://raidprotect.bot/invite) von unserer offiziellen Website ein, geben Sie ihm die Berechtigung Administrator und führen Sie dann `/setup` aus. Kopien des Bots kursieren unter demselben Namen: Nutzen Sie keinen anderen Link.

### Wer darf /setup und /settings verwenden?

Beide Befehle sind den Administratoren des Servers vorbehalten.

### Warum braucht RaidProtect die Berechtigung Administrator?

Sie erlaubt ihm, alle Ihre Kanäle automatisch zu moderieren. Setzen Sie außerdem seine Rolle auf die Höhe der Administratoren: Discord lässt ihn kein Mitglied sanktionieren, dessen Rolle über seiner eigenen steht.

### Wie deaktiviere ich eine Funktion von RaidProtect?

Öffnen Sie `/settings`, gehen Sie in den Tab der Funktion und deaktivieren Sie sie. `/setup` erneut auszuführen und die Schutzfunktion abzuhaken genügt nicht.
