---
title: "Discord Slowmode automatisch: Kanal verlangsamen"
heading: "Präventiver Slowmode: einen überhitzten Kanal bremsen"
sidebar_label: Präventiver Slowmode
description: "Der präventive Slowmode stellt den Langsam-Modus Ihrer Discord-Kanäle von selbst ein: Er steigt bei Nachrichtenflut und sinkt, wenn Ruhe einkehrt."
keywords: ["Slowmode", "Langsammodus", "verlangsamen", "zu viele Nachrichten", "Chat zu schnell"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Eine Ankündigung, ein Live, ein Zustrom neuer Mitglieder oder der Beginn eines [Raids](/learn/discord-raid), und der Kanal läuft zu schnell, um gelesen zu werden. Der **präventive Slowmode** von RaidProtect passt dann den [Langsam-Modus](./moderation.mdx#slowmode) Ihrer Discord-Kanäle automatisch an: Er steigt, wenn ein Kanal ausufert, und sinkt, wenn er sich beruhigt. Ihre Moderatoren müssen ihn nicht mehr von Hand einstellen.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Wofür:** einen Kanal lesbar halten, wenn viele Nachrichten eintreffen, ohne jemanden zu sanktionieren.
- <BotIcon name="Filter" />**Standard:** 30 Nachrichten pro Minute, mit einem Langsam-Modus zwischen 0 Sekunden und 2 Minuten.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Schutz', 'Präventiver Slowmode']} />

</InBrief>

## <BotIcon name="Time" />Wie funktioniert der präventive Slowmode? {#working}

Ein fester Langsam-Modus stört alle, wenn der Kanal ruhig ist, und reicht womöglich nicht, wenn er ausufert. RaidProtect passt ihn daher an die Zahl der tatsächlich gesendeten Nachrichten an.

1. **Sie legen eine Rate fest.** Für jeden regulierten Kanal wählen Sie, wie viele Nachrichten pro Minute er erhalten darf (standardmäßig 30).
2. **Der Langsam-Modus steigt.** Sobald der Kanal diese Rate überschreitet, erhöhen wir sofort die Wartezeit zwischen zwei Nachrichten desselben Mitglieds.
3. **Er sinkt wieder.** Wenn sich der Kanal beruhigt, kehrt der Langsam-Modus allmählich zum Minimum zurück.

Der Langsam-Modus bleibt immer zwischen dem **minimalen Slowmode** und dem **maximalen Slowmode**, die Sie für den Kanal festgelegt haben. Im Audit-Log von Discord trägt jede Änderung den Grund „Automatischer Slowmode“.

## <BotIcon name="Settings" />Den präventiven Slowmode einrichten {#config}

### Einen regulierten Kanal hinzufügen {#add}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**Präventiver Slowmode**“ auf „**Konfigurieren**“.
4. Klicken Sie neben einem freien Platz auf „**Hinzufügen**“.
5. Wählen Sie den Kanal: Text-, Ankündigungs-, Sprach- oder Bühnenkanal.

<Settings start="slowmode" />

Sie können **6 Kanäle** pro Server regulieren. Bei einem Sprachkanal gilt der Langsam-Modus für seinen integrierten Textkanal.

:::warning Erforderliche Berechtigungen
RaidProtect muss in jedem regulierten Kanal die Berechtigung `Kanäle verwalten` haben.
:::

### Einen Kanal einstellen {#channel}

<SettingsPath to={['Schutz', 'Präventiver Slowmode']} />

Klicken Sie neben dem Kanal auf „**Bearbeiten**“ und wählen Sie dann die „**Nachrichtenrate**“, den „**Minimaler Slowmodus**“ und den „**Maximaler Slowmodus**“.

<Settings start="slowmodeChannel" />

| Einstellung | Angebotene Werte | Standard |
|---|---|---|
| **Nachrichtenrate** | 5 bis 120 Nachrichten pro Minute | 30 Nachrichten / Min. |
| **Minimaler Slowmodus** | 0 bis 10 Sekunden | 0 Sekunden (kein Minimum) |
| **Maximaler Slowmodus** | 5 Sekunden bis 10 Minuten | 2 Minuten |

Für einen Wert, der nicht in der Liste steht, klicken Sie auf „**Anpassen**“ und geben Sie Ihre eigenen Werte ein (zum Beispiel `40` Nachrichten pro Minute, ein Minimum von `0s`, ein Maximum von `2m 30s`). Der Langsam-Modus darf 6 Stunden nicht überschreiten, das Limit von Discord.

<SettingsModal name="slowmodeCustom" />

Auf dem Bildschirm eines Kanals können Sie außerdem:

- die Regulierung mit dem Schalter oben rechts **stoppen oder wieder starten**. Das Stoppen setzt den Langsam-Modus des Kanals auf 0 zurück;
- **diese Einstellungen übertragen** auf alle Ihre regulierten Kanäle mit „**Auf alle regulierten Kanäle anwenden**“;
- **den Platz freigeben** mit „**Löschen**“.

## <BotIcon name="ChannelText" />Den Langsam-Modus von Hand mit /slowmode einstellen {#manual}

Verwendet ein Moderator den [Befehl `/slowmode`](./moderation.mdx#slowmode) auf einem regulierten Kanal, wird sein Wert angewendet und die **automatische Regulierung wird für diesen Kanal deaktiviert**. Eine Nachricht weist darauf hin. Um sie wieder zu starten, aktivieren Sie sie auf dem Bildschirm des Kanals in `/settings` erneut.

## Häufig gestellte Fragen {#faq}

### Wie stellt man auf Discord einen automatischen Slowmode ein?

Öffnen Sie mit einem [Premium](/premium)-Server `/settings`, Tab „**Schutz**“, dann „**Präventiver Slowmode**“, und [fügen Sie einen Kanal hinzu](#add). RaidProtect passt den Langsam-Modus danach an die Zahl der Nachrichten pro Minute an.

### Ist der präventive Slowmode kostenlos?

Nein, er ist [Premium](/premium)-Servern vorbehalten. Der [Befehl `/slowmode`](./moderation.mdx#slowmode), der den Langsam-Modus eines Kanals von Hand einstellt, ist davon nicht betroffen.

### Wie lang darf der Slowmode auf Discord höchstens sein?

6 Stunden zwischen zwei Nachrichten: Das ist die Grenze von Discord. Beim präventiven Slowmode wählen Sie das Maximum jedes Kanals, standardmäßig 2 Minuten.

### Was ist der Unterschied zwischen dem präventiven Slowmode und dem Anti-Spam?

Der [Anti-Spam](./anti-spam.mdx) sanktioniert Mitglieder, die spammen. Der präventive Slowmode sanktioniert niemanden: Er bremst einen ganzen Kanal, wenn die Gesamtrate zu hoch wird, damit die Unterhaltung lesbar bleibt.

### Wie viele Kanäle lassen sich regulieren?

Bis zu 6 Kanäle pro Server, jeder mit eigener Nachrichtenrate, eigenem Minimum und eigenem Maximum.

### Was passiert, wenn ich den Langsam-Modus von Hand einstelle?

Der Befehl `/slowmode` wendet Ihren Wert an und deaktiviert die automatische Regulierung dieses Kanals. Sie können sie in `/settings`, Tab „**Schutz**“, „**Präventiver Slowmode**“ wieder aktivieren.
