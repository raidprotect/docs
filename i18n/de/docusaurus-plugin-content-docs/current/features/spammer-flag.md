---
title: "Discord-Spammer-Konten beim Beitritt blockieren"
heading: "Von Discord markierte Konten blockieren"
sidebar_label: Von Discord markierte Konten
description: "Setzen Sie Konten, die Discord als Spammer markiert, in Quarantäne, kicken oder bannen Sie sie, sobald sie Ihrem Discord-Server beitreten."
keywords: ["verdächtiges Konto", "Spammer", "Spammer-Markierung", "gemeldeter Account", "Spam-Konto"]
---

Discord markiert manche Konten als Spammer, lässt sie aber Servern beitreten. Mit der Funktion **Von Discord markierte Konten** wendet RaidProtect eine Sanktion auf diese Konten an: bei ihrem Beitritt und sobald ein bereits anwesendes Mitglied markiert wird.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Wozu sie dient:** Spammer-Konten, die Discord schon kennt, fernhalten, bevor sie Ihre Mitglieder stören.
- <BotIcon name="Sanctions" />**Standardmäßig:** Ist die Funktion aktiviert, wird ein markiertes Konto in Quarantäne gesetzt.
- <BotIcon name="Settings" />**Wo Sie sie einstellen:** <SettingsPath to={['Ankünfte', 'Von Discord markierte Konten']} />

</InBrief>

## <BotIcon name="Warning" />Wie erkennt RaidProtect markierte Konten? {#working}

Discord setzt diese Markierung selbst auf die Konten. RaidProtect liest die Markierungen, die Discord sichtbar macht, ohne zusätzliche Anfrage. Es gibt zwei, und Sie wählen für jede eine Sanktion:

| Markierung | Was es ist | Dauer |
|---|---|---|
| „**Konto als Spammer markiert**“ | Discord blendet die Nachrichten des Kontos hinter einer Warnung aus. | Die Markierung bleibt, bis Discord sie entfernt. |
| „**Ungewöhnliche DM-Aktivität**“ | Das Konto verschickt massenhaft private Nachrichten. | Discord entfernt sie von selbst, oft nach einigen Stunden. |

<ExperimentCard title="Ungewöhnliche DM-Aktivität">

Diese Markierung ist ein Experiment und nur in der Beta-Version von RaidProtect verfügbar.

</ExperimentCard>

## <BotIcon name="Settings" />Die Sanktionen einstellen {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Von Discord markierte Konten**“ auf „**Konfigurieren**“.
4. Aktivieren Sie die Funktion und wählen Sie dann die Sanktion jeder Markierung.

Ohne Premium lässt sich der Bildschirm ansehen, aber es wird keine Sanktion angewendet.

### Die Sanktionen {#actions}

| Sanktion | Wirkung |
|---|---|
| „**Nichts tun**“ | Die Markierung wird ignoriert. |
| „**Quarantäne**“, Standard | Das Mitglied erhält die [Jail-Rolle](./sanctions.mdx#jail). Die Quarantäne wird aufgehoben, wenn Discord die Markierung entfernt. |
| „**Kick**“ | Das Mitglied wird gekickt, und bei seiner Rückkehr erneut, wenn es noch markiert ist. |
| „**Bann**“ | Dauerhaft bei der Markierung als Spammer-Konto; bei der DM-Aktivität bis zum Ende der Markierung. |

- **Die Quarantäne erfordert eine Jail-Rolle**, die im Tab „**Moderation**“ > „**Sanktionen**“ konfiguriert wird. Ohne sie weigert sich RaidProtect, sie zu aktivieren, und sagt es Ihnen.
- **`/unjail` hebt die Quarantäne nicht auf**: Sie endet, wenn Discord die Markierung entfernt oder wenn Sie die Funktion deaktivieren.
- **Zwei Markierungen gleichzeitig**: Es gilt die schwerere der beiden Sanktionen.

Die Sanktionen erscheinen in [`/sanctions`](./sanctions.mdx#search) mit dem Moderator „**Discord-Markierung**“.

### Wer nie betroffen ist {#exempt}

- die **Bots**;
- das **Team**: die Mitglieder mit der Berechtigung „**Server verwalten**“ oder „**Nachrichten verwalten**“ (Administratoren sind ebenfalls abgedeckt).

### Erforderliche Berechtigungen {#permissions}

Die Rolle von RaidProtect muss **über** der höchsten Rolle des Mitglieds stehen, und RaidProtect muss die zur Sanktion passende Berechtigung haben. Sonst wird die Sanktion nicht angewendet.

| Sanktion | Berechtigung von RaidProtect |
|---|---|
| Quarantäne | „**Rollen verwalten**“ |
| Kick | „**Mitglieder kicken**“ |
| Bann | „**Mitglieder bannen**“ |

## Häufig gestellte Fragen {#faq}

### Wie blockiere ich Spammer-Konten auf Discord?

Aktivieren Sie bei einem [Premium](/premium)-Server „**Von Discord markierte Konten**“ im Tab „**Ankünfte**“ von `/settings` und wählen Sie dann Quarantäne, Kick oder Bann. Die Sanktion gilt ab dem Beitritt des Kontos. Für Mitglieder, die spammen, ohne von Discord markiert zu sein, nutzen Sie den [Antispam](./anti-spam.mdx).

### Warum markiert Discord ein Konto als Spammer?

Das entscheidet Discord, nicht RaidProtect. Bei einem als Spammer markierten Konto werden die Nachrichten hinter einer Warnung ausgeblendet. Die Markierung „**Ungewöhnliche DM-Aktivität**“ zielt auf Konten, die massenhaft private Nachrichten senden.

### Kann RaidProtect eine Spam-Markierung entfernen?

Nein, nur Discord kann sie entfernen. RaidProtect hebt die Quarantäne auf, wenn die Markierung verschwindet.

### Warum wird ein markiertes Mitglied nicht sanktioniert?

Prüfen Sie, ob die Funktion aktiviert ist, ob der Server Premium hat, ob die Sanktion nicht „**Nichts tun**“ ist und ob das Mitglied weder ein Bot noch im Team ist. Die Rolle von RaidProtect muss außerdem über seiner eigenen stehen.

### Ein Mitglied ist in Quarantäne, wie befreie ich es?

Nicht mit `/unjail`: Die Quarantäne endet, wenn Discord die Markierung entfernt. Wenn Sie einen Irrtum vermuten, deaktivieren Sie die Funktion oder setzen Sie die Sanktion der Markierung auf „**Nichts tun**“.

### Was passiert, wenn mein Server Premium verliert?

Es wird keine Sanktion mehr angewendet, und laufende Quarantänen werden bei der nächsten Nachricht oder der nächsten Aktualisierung des Mitglieds aufgehoben.
