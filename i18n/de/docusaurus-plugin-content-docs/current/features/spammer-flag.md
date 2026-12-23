---
title: Von Discord markierte Konten
description: "RaidProtect sanktioniert Konten, die Discord als Spammer oder mit ungewöhnlicher DM-Aktivität markiert: Quarantäne, Kick oder Bann, sobald das Konto beitritt."
---

Discord markiert bestimmte Konten als Spammer, lässt sie aber Server betreten. Die Funktion **Von Discord markierte Konten** von RaidProtect, [Premium](/de/premium)-Servern vorbehalten, wendet auf diese Konten eine Sanktion an: bei ihrem Beitritt und sobald ein bereits anwesendes Mitglied markiert wird.

<PremiumCard only />

## ❓ Funktionsweise {#working}

RaidProtect liest die Markierungen, die Discord sichtbar macht, ohne zusätzliche Anfrage. Es gibt zwei Markierungen, jede mit ihrer eigenen Sanktion:

| Markierung | Was es ist | Dauer |
|---|---|---|
| „**Konto als Spammer markiert**“ | Discord blendet die Nachrichten des Kontos hinter einer Warnung aus. | Die Markierung bleibt, bis Discord sie entfernt. |
| „**Ungewöhnliche DM-Aktivität**“ | Das Konto verschickt massenhaft private Nachrichten. | Discord entfernt sie von selbst, oft nach einigen Stunden. |

:::info Nur Beta
Die Markierung „**Ungewöhnliche DM-Aktivität**“ ist nur in der Beta-Version von RaidProtect verfügbar.
:::

## 🛠️ Konfiguration {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Von Discord markierte Konten**“ auf „**Konfigurieren**“.
4. Aktivieren Sie die Funktion und wählen Sie dann die Sanktion jeder Markierung.

Auf markierte Konten zu reagieren ist Premium-Servern vorbehalten: Ohne Premium bleibt der Bildschirm einsehbar, aber es wird keine Sanktion angewendet.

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

Die Rolle von RaidProtect muss **über** der höchsten Rolle des Mitglieds stehen, und RaidProtect muss die entsprechende Berechtigung haben („**Rollen verwalten**“, „**Mitglieder kicken**“ oder „**Mitglieder bannen**“). Andernfalls wird die Sanktion nicht angewendet.

## Häufig gestellte Fragen {#faq}

### Warum wird ein markiertes Mitglied nicht sanktioniert?

Prüfen Sie, ob die Funktion aktiviert ist, ob der Server Premium hat, ob die Sanktion nicht „**Nichts tun**“ ist und ob das Mitglied weder ein Bot noch im Team ist. Die Rolle von RaidProtect muss außerdem über seiner eigenen stehen.

### Ein Mitglied ist in Quarantäne, wie befreie ich es?

Nicht mit `/unjail`: Die Quarantäne endet, wenn Discord die Markierung entfernt. Wenn Sie einen Irrtum vermuten, deaktivieren Sie die Funktion oder setzen Sie die Sanktion der Markierung auf „**Nichts tun**“.

### Was passiert, wenn mein Server Premium verliert?

Es wird keine Sanktion mehr angewendet, und laufende Quarantänen werden bei der nächsten Nachricht oder der nächsten Aktualisierung des Mitglieds aufgehoben.
