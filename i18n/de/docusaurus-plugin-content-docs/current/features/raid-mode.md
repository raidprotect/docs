---
title: "Discord-Anti-Raid-Bot: Server vor Raids schützen"
heading: "Anti-Raid: Massenbeitritte blockieren"
sidebar_label: Anti-Raid
description: "Der Anti-Raid von RaidProtect erkennt Wellen neuer Konten auf Ihrem Discord-Server und stoppt sie automatisch. Einstellungen, Befehle und häufige Fragen."
keywords: ["Angriff", "Raid", "Massenbeitritte", "Bot-Raid", "Server angegriffen", "Raid-Schutz", "Anti-Raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

Ein [Discord-Raid](/learn/discord-raid) ist eine Welle von Konten, die Ihrem Server innerhalb weniger Sekunden beitreten, um ihn zu spammen oder Ihre Mitglieder zu belästigen. Der **Anti-Raid** von RaidProtect erkennt diese Welle und stoppt sie von allein, auch wenn kein Moderator online ist. Sie bestimmen, was der Bot mit den Neuankömmlingen macht: Einladungen sperren, sie kicken oder sie zum [Captcha](./captcha.md) schicken.

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Wofür:** einen Massenbeitritt von Konten stoppen und den Server danach wieder öffnen, sobald die Welle vorbei ist.
- <BotIcon name="Time" />**Standard:** Er löst bei 10 Beitritten in 10 Sekunden aus und dauert 5 Minuten.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Ankünfte', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Wie funktioniert der Anti-Raid? {#raid-mode}

<Anchor id="working" />Bei einem Raid kommen die Konten schneller, als Ihre Moderatoren sie bannen können. RaidProtect behandelt sie deshalb nicht einzeln: Der Server wechselt in den **Raid-Modus**, der auf alle Beitritte gleichzeitig wirkt.

1. **Er erkennt die Welle.** Der **Auto RaidMode** zählt die Beitritte über 10 Sekunden. Liegt die Zahl über Ihrem Schwellenwert, aktiviert er den Raid-Modus.
2. **Er blockiert die Neuankömmlinge.** Standardmäßig sperrt Discord die Einladungen. Sie können [eine andere Aktion](#action) wählen.
3. **Er behandelt die Welle.** Die bereits beigetretenen Konten werden gekickt oder hinter das Captcha zurückgeschickt, wenn Sie eine Captcha-Aktion gewählt haben.
4. **Er öffnet den Server wieder.** Der Raid-Modus endet nach der [gewählten Dauer](#duration), höchstens nach 24 Stunden.

Eine Nachricht in Ihrem Logkanal meldet jede Aktivierung und jede Deaktivierung. Die [Willkommensnachricht](./onboarding.md#welcome-message) wird in dieser Zeit pausiert, damit der Willkommenskanal nicht überläuft.

## <BotIcon name="Settings" />Den automatischen Anti-Raid konfigurieren {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Auto RaidMode**“ auf „**Konfigurieren**“.
4. Aktivieren Sie ihn mit dem Schalter oben rechts.

Alle folgenden Einstellungen befinden sich auf diesem Bildschirm. RaidProtect braucht die Berechtigung **Server verwalten**.

<Settings start="antiraid" />

### Anzahl der Beitritte {#threshold}

<SettingsPath to={['Ankünfte', 'Auto RaidMode', 'Anzahl der Mitglieder / 10 Sekunden']} />

Wählen Sie 10, 15, 20 oder 30 Mitglieder in 10 Sekunden oder einen „**Benutzerdefinierten Wert**“. Zwischen 10 und 20 passt für die meisten Server. Wenn bei Ihnen oft viele Mitglieder gleichzeitig beitreten, erhöhen Sie diese Zahl: Sonst kann schon eine Ankündigung oder eine Partnerschaft den Raid-Modus auslösen, ohne dass ein Raid stattfindet (ein Fehlalarm).

### Dauer {#duration}

<SettingsPath to={['Ankünfte', 'Auto RaidMode', 'Dauer']} />

Wählen Sie 1, 2, 5 oder 10 Minuten oder einen „**Benutzerdefinierten Wert**“ von 10 Sekunden bis 24 Stunden (zum Beispiel `5m 30s`). Standardmäßig dauert der Raid-Modus 5 Minuten.

### Aktion während des Raids {#action}

<SettingsPath to={['Ankünfte', 'Auto RaidMode', 'Aktion während des Raids']} />

| Aktion | Was mit neuen Konten passiert | Verfügbarkeit |
|---|---|---|
| „**Einladungen sperren**“ (Standard) | Discord sperrt die Einladungen des Servers, niemand kommt herein. | Kostenlos, Community erforderlich |
| „**Ankömmlinge kicken**“ | Jeder Neuankömmling wird gekickt, mit einer Privatnachricht, die ihn einlädt, nach dem Raid zurückzukommen. | <PremiumTag /> |
| „**Zum Captcha schicken**“ | Die Neuankömmlinge müssen das Captcha bestehen, um hereinzukommen. | Kostenlos, aktives Captcha erforderlich |
| „**Captcha während des Raids eingefroren**“ | Die Neuankömmlinge warten das Ende der Welle ab, bevor sie das Captcha lösen. | Kostenlos, aktives Captcha erforderlich |

:::warning
„**Einladungen sperren**“ benötigt die Community-Funktionen von Discord. [Prüfen Sie, ob die Community auf Ihrem Server aktiviert ist.](../guides/community.md) Die anderen Aktionen funktionieren ohne.

Wenn Sie eine Captcha-Aktion wählen, das Captcha aber nicht nutzbar ist, kickt RaidProtect die Welle und sperrt dann die Einladungen.
:::

:::tip
Stellen Sie bei einer Captcha-Aktion den [Auslöser des Captchas](./captcha.md#trigger) auf **Automatisch**: Ihre neuen Mitglieder lösen es dann nur während eines Raids.
:::

#### Ankömmlinge kicken <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Die Aktion „**Ankömmlinge kicken**“ funktioniert ohne Discord-Community. Sie ersetzt den früheren Schalter „**Kick-Modus**“. Läuft Premium ab, fällt die Aktion auf „**Einladungen sperren**“ zurück.

</PremiumCard>

### DMs während eines Raids schließen {#close-dm}

<SettingsPath to={['Ankünfte', 'Auto RaidMode', 'DMs schließen']} />

Raider nutzen ihren Besuch oft, um Ihren Mitgliedern [Betrug](/learn/token-grabber) und Phishing per Privatnachricht zu schicken. Mit dieser Option werden die Privatnachrichten zwischen Servermitgliedern geschlossen, sobald der Auto RaidMode aktiv wird, und danach wieder auf die vorherige Einstellung gesetzt.

Sie gilt nur mit der Aktion „**Einladungen sperren**“. Um die Privatnachrichten dauerhaft zu schließen, nutzen Sie die [DM-Sperre](./dm-lock.mdx).

## <BotIcon name="Alert" />Den Raid-Modus manuell aktivieren oder stoppen {#enable}

Sie sehen einen Raid unterhalb des Schwellenwerts beginnen oder erwarten einen Angriff? Warten Sie nicht auf die Erkennung.

<Command name="/raidmode [status] [duration]" />

- **Ohne Option** zeigt der Befehl den Status des Raid-Modus an, mit einer Schaltfläche zum Aktivieren oder Stoppen.
- <Anchor id="disable" />**`[status]`**: `True` zum Aktivieren, `False` zum Stoppen.
- **`[duration]`**: zum Beispiel `30m` oder `2h`, höchstens 24 Stunden. Ohne Dauer gilt die des Auto RaidMode.

Der manuelle Raid-Modus wendet dieselbe [Aktion](#action) an wie der Auto RaidMode. Der Befehl ist auch [per Präfix nutzbar](../guides/prefix.md).

Um den Server länger als 24 Stunden für neue Mitglieder zu schließen, nutzen Sie stattdessen die [Beitrittssperre](./join-lock.mdx) mit `/joinlock`.

## <BotIcon name="User" />Ein Mitglied während eines Raids hereinlassen {#bypass-raid}

Sie erwarten jemanden, dem Sie vertrauen? Geben Sie der Person 10 Minuten, um dem Server beizutreten, ohne gekickt zu werden.

<Command name="/bypass raid [@user]" />

Ersetzen Sie `[@user]` durch seine [ID](../guides/id.mdx). Ohne Benutzer zeigt der Befehl die Liste der zugelassenen Mitglieder an, höchstens 7 gleichzeitig.

:::warning
Dieser Befehl ist nur mit der Aktion „**Ankömmlinge kicken**“ sinnvoll. Sind die Einladungen gesperrt, lässt Discord niemanden herein. Bei einer Captcha-Aktion nutzen Sie den [Captcha-Bypass](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Zu neue Konten ablehnen {#minage}

Raids nutzen oft Konten, die am selben Tag erstellt wurden. Sie können diese das ganze Jahr über ablehnen, nicht nur während einer Welle.

<FeatureCard icon="Calendar" title="Mindestalter des Kontos" to="/docs/features/onboarding#minage">

Wählen Sie das erforderliche Alter und was mit zu jungen Konten passiert: Kick, Quarantäne bis zum erforderlichen Alter oder Warten hinter dem Captcha.

</FeatureCard>

### Ein neues Konto zulassen {#bypass-minage}

<Command name="/bypass minage [@user]" />

Alles ist im [Bypass des Mindestalters](./onboarding.md#bypass-minage) erklärt.

## Häufig gestellte Fragen {#faq}

### Mein Discord-Server wird geraidet, was tun?

Aktivieren Sie sofort den Raid-Modus mit `/raidmode`, um die Beitritte zu stoppen. Wenn die bereits beigetretenen Raider spammen, sperren Sie die betroffenen Kanäle mit [`/lock`](./channel-lock.md) oder stellen Sie [DISCON](./discon.md) auf Stufe 1, um `@everyone` das Schreibrecht zu entziehen. Sobald Ruhe eingekehrt ist, bannen Sie die übrigen Konten und stellen betroffene Kanäle oder Rollen mit den [Backups](./backup.md) wieder her.

### Wie schützt man seinen Discord-Server vor Raids?

Aktivieren Sie den Auto RaidMode, verlangen Sie ein [Mindestalter des Kontos](./onboarding.md#minage) und fügen Sie beim Beitritt ein [Captcha](./captcha.md) hinzu. Der [Anti-Spam](./anti-spam.mdx) kümmert sich um die Nachrichten derjenigen, die trotzdem durchkommen.

### Ist der Anti-Raid von RaidProtect kostenlos?

Ja. Die automatische Erkennung, der Befehl `/raidmode`, das Sperren der Einladungen und die beiden Captcha-Aktionen sind kostenlos. Nur die Aktion „**Ankömmlinge kicken**“ ist [Premium](/premium)-Servern vorbehalten.

### Der Raid-Modus hat sich ohne Raid aktiviert, wie vermeide ich das?

Viele Mitglieder sind gleichzeitig beigetreten, zum Beispiel nach einer Ankündigung. Stoppen Sie ihn mit `/raidmode` und erhöhen Sie dann die [Anzahl der Beitritte](#threshold) in den Einstellungen des Auto RaidMode.

### Was ist der Unterschied zwischen Anti-Raid und Anti-Spam?

Der Anti-Raid überwacht die **Beitritte**: Er stoppt eine Welle von Konten, die dem Server beitreten. Der [Anti-Spam](./anti-spam.mdx) überwacht die **Nachrichten**: Er sanktioniert ein Mitglied, das zu viele sendet.

### Wird der Raid-Modus automatisch aktiviert?

Ja. Standardmäßig aktivieren wir den Raid-Modus, sobald 10 Benutzer Ihrem Server innerhalb von 10 Sekunden beitreten. Dieser Schwellenwert ist in den Einstellungen des Auto RaidMode konfigurierbar.

### Was macht der Raid-Modus mit den Neuankömmlingen?

Das hängt von der gewählten Aktion ab: die Einladungen blockieren (Standard), die Neuankömmlinge kicken ([Premium](/premium)), sie zum Captcha schicken oder sie bis zum Ende der Welle hinter einem eingefrorenen Captcha warten lassen.

### Wie aktiviere ich den Raid-Modus manuell?

Ein Nutzer mit Kick-Berechtigung führt den Befehl `/raidmode` aus. Anschließend wird eine Nachricht im Log-Kanal veröffentlicht, um die Aktivierung zu signalisieren, und die gewählte Aktion gilt für die Neuankömmlinge.

### Deaktiviert sich der Raid-Modus von selbst?

Ja. Er endet nach der in `/raidmode` gewählten Dauer oder, falls keine angegeben wurde, nach der Dauer des Auto RaidMode (standardmäßig 5 Minuten, höchstens 24 Stunden). Sie können ihn mit demselben Befehl früher stoppen.

### Muss man die Discord-Community aktivieren?

Nur für die Aktion „**Einladungen sperren**“, die das Schließen der Einladungen von Discord nutzt. Die Aktionen „**Ankömmlinge kicken**“, „**Zum Captcha schicken**“ und „**Captcha während des Raids eingefroren**“ funktionieren ohne.

### Kann man ein legitimes Mitglied während eines Raids beitreten lassen?

Ja, mit dem Befehl `/bypass raid [@user]`, wenn die Aktion „**Ankömmlinge kicken**“ ist: Das Mitglied hat dann 10 Minuten, um beizutreten, ohne gekickt zu werden (höchstens 7 Bypass-Benutzer gleichzeitig). Bei den Captcha-Aktionen nutzen Sie `/bypass captcha [@user]`.
