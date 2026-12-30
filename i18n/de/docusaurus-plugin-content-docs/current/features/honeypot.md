---
title: "Discord-HoneyPot: der Fallenkanal gegen Spammer"
heading: "HoneyPot: ein Fallenkanal gegen Spammer"
sidebar_label: HoneyPot
description: "Richten Sie einen Fallenkanal auf Ihrem Discord-Server ein: Gehackte Konten und Spam-Roboter, die dort schreiben, werden sanktioniert und ihre Nachrichten gelöscht."
keywords: ["Fallenkanal", "Bot-Falle", "Köderkanal", "Honigtopf", "Spambots fangen"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ein [gehacktes Konto](/learn/token-grabber) oder ein Spam-Roboter postet oft dieselbe Nachricht in alle Kanäle eines Discord-Servers. Der **HoneyPot** von RaidProtect nutzt das, um ihn zu fangen: ein Antispam-Fallenkanal, in dem **[niemand schreiben darf](/learn/honeypot-warming)**. Ihre echten Mitglieder meiden ihn, und wer trotzdem dort postet, wird automatisch sanktioniert.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Wofür:** [gehackte Konten](/learn/hacked-account) und Roboter fangen, die Links oder Text spammen.
- <BotIcon name="Sanctions" />**Standard:** Einmal aktiviert, verhängt er einen sofortigen Softban.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Schutz', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Wie funktioniert der Fallenkanal? {#working}

Wenn Sie den HoneyPot aktivieren, erstellt RaidProtect einen Textkanal **ganz oben auf Ihrem Server** mit einem klaren, zufällig gewählten Namen. Dieser Kanal hat drei Eigenschaften:

- **Jeder kann dort schreiben**, einschließlich der Mitglieder, die das Captcha noch nicht bestätigt haben, und derjenigen mit der [Jail-Rolle](./sanctions.mdx#jail). Das ist Absicht: Ein gehacktes Konto oder ein Bot soll die Falle nicht umgehen können.
- **Eine Warnnachricht** („SENDE HIER KEINE NACHRICHT“) wird bei der Erstellung des Kanals gepostet, mit einer Schaltfläche „**Translate**“, damit jeder sie in seiner Sprache lesen kann.
- **Ein Zähler gemeldeter Konten** erscheint ab dem ersten gefangenen Konto als Schaltfläche neben „**Translate**“.

Sobald ein Mitglied in diesem Kanal postet:

1. RaidProtect wendet die **von Ihnen gewählte Sanktion** an (Bann, Softban, Kick, Timeout oder Jail), ohne ihm eine private Nachricht zu senden.
2. Die **Nachrichten, die dieses Mitglied in den letzten 10 Minuten gesendet hat**, werden auf dem ganzen Server gelöscht, um den Spam zu stoppen, falls er sich schon auf andere Kanäle ausgebreitet hat.
3. Die Aktion wird den Logs der automatischen Moderation hinzugefügt (Grund: *Spam über kompromittiertes Benutzerkonto*).

Wenn Sie eine [Frist vor der Sanktion](#grace) gewählt haben, hat das Mitglied zuerst die Möglichkeit zu sagen, dass es ein Irrtum war.

## <BotIcon name="Settings" />Den HoneyPot einrichten {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**HoneyPot**“ auf „**Konfigurieren**“.
4. Klicken Sie oben rechts auf „**Aktivieren**“: RaidProtect erstellt den Kanal, richtet die Berechtigungen ein und postet die Warnnachricht.

<Settings start="honeypot" />

Sobald der Kanal erstellt ist, können Sie:

- **Kanal regenerieren** (Schaltfläche neben „**HoneyPot-Kanal**“): Löscht den alten und erstellt einen neuen (mit einem neuen Namen). Nützlich, wenn Sie vermuten, dass ein Mitglied den Namen des Fallenkanals geteilt hat, um anderen Konten zu helfen, ihn zu vermeiden.
- **Deaktivieren** (Schalter oben rechts): Löscht den Kanal und stoppt die Funktion.

:::warning Erforderliche Berechtigungen
RaidProtect benötigt die Berechtigungen `Kanäle verwalten` und `Mitglieder bannen`. Ohne sie wird ein Fehlerkasten angezeigt und die Schaltflächen bleiben ausgegraut.
:::

### Den Bildschirm mit /honeypot öffnen {#command}

Der Befehl `/honeypot` öffnet diesen Bildschirm direkt, ohne den Umweg über `/settings`.

<Command name="/honeypot" />

### Die Sanktion auswählen {#sanction}

<SettingsPath to={['Schutz', 'HoneyPot', 'Angewendete Sanktion']} />

Standardmäßig verhängt der HoneyPot einen **Softban**. Das ist ein guter Kompromiss: Er räumt die Nachrichten auf und wirft das gehackte Konto hinaus, aber sein rechtmäßiger Besitzer kann zurückkehren, sobald das Konto gesichert ist. Weitere [Sanktionen](/learn/discord-sanctions) stehen zur Verfügung:

| Sanktion | Wirkung | Angebotene Dauern | Verfügbarkeit |
|---|---|---|---|
| **Bann** | Schließt das Mitglied vom Server aus und löscht seine letzten Nachrichten. Befristet (standardmäßig 1 Tag). | Dauerhaft, 1 Tag, 7 Tage, 30 Tage | Kostenlos |
| **Softban** | Bannt und entbannt: löscht die Nachrichten, aber das Mitglied kann zurückkehren | Keine | Kostenlos |
| **Kick** | Wirft das Mitglied hinaus, das frei zurückkehren kann | Keine | <PremiumTag /> |
| **Timeout** | Hindert das Mitglied für eine gewählte Zeit am Sprechen (höchstens 28 Tage ohne Mute-Rolle) | 5 Minuten, 1 Stunde, 1 Tag, 28 Tage | <PremiumTag /> |
| **Jail** | Vergibt die auf Ihrem Server eingestellte [Jail-Rolle](./sanctions.mdx#jail) | Dauerhaft, 1 Stunde, 1 Tag, 7 Tage | <PremiumTag /> |

Bei Sanktionen mit Dauer wählen Sie sie in der Auswahl „**Dauer**“ (standardmäßig 1 Tag) oder „**Eigener Wert**“, um Ihre eigene einzugeben (zum Beispiel `5m`, `1h`, `2d`; mindestens 1 Minute). Die Auswahl ist beim Softban und beim Kick ausgegraut.

Ein **dauerhafter Bann oder ein dauerhaftes Jail** wird nicht von selbst aufgehoben. Wechseln Sie die Sanktion, bleibt die gewählte Dauer erhalten, wenn sie möglich bleibt (ein dauerhafter Wert wird nicht zu einem Timeout).

Nur **Bann** und **Softban** ermöglichen es Discord, die Nachrichten des gehackten Kontos **überall auf dem Server** auf einen Schlag nativ zu löschen.

<PremiumCard only>

Für die anderen Sanktionen (Kick, Timeout, Jail) löscht RaidProtect die Nachrichten selbst.

</PremiumCard>

:::info Wenn sich die Sanktion ändert
- Ein **Jail** ohne konfigurierte Rolle wird zu einem **Timeout**. Die Auswahl weist unter der Sanktion darauf hin.
- Wenn Ihr Server eine [Mute-Rolle](./sanctions.mdx#mute) hat, läuft ein Timeout, das länger als Ihre [Mute-Schwelle](./sanctions.mdx#mute-threshold) ist, über diese Rolle.
- Verliert Ihr Server das Premium, fällt eine Premium-Sanktion beim nächsten Auslösen automatisch auf **Softban** zurück.
:::

### Frist vor der Sanktion {#grace}

<SettingsPath to={['Schutz', 'HoneyPot', 'Frist vor der Sanktion']} />

Ein gutgläubiges Mitglied kann aus Versehen im HoneyPot schreiben. Die **Frist vor der Sanktion** lässt ihm Zeit, es zu melden, bevor es sanktioniert wird. Wählen Sie „**Sofortige Sanktion**“ (Standard) oder „**Erst nachfragen, Sanktion nach**“ 30 Sekunden, 1 Minute, 2 Minuten oder 5 Minuten.

Mit einer Frist:

- die Nachricht wird **entfernt** und das Mitglied im Fallenkanal **erwähnt**, mit der Schaltfläche „**Das war ein Versehen**“;
- nur dieses Mitglied kann auf die Schaltfläche klicken. Klickt es rechtzeitig, wird keine Sanktion verhängt;
- ohne Klick vor Ablauf der Frist greift die Sanktion.

:::info
Ein Spam-Bot postet in der Regel überall denselben Text. Ein Konto, das **dieselbe Nachricht** anderswo postet, wird **sofort** sanktioniert, ohne zu warten.
:::

### Ignorierte Mitglieder {#ignore}

<SettingsPath to={['Schutz', 'HoneyPot', 'Ignorierte Mitglieder']} />

Wählen Sie, **wer nicht sanktioniert wird**, wenn eine Nachricht im HoneyPot landet:

- „**Niemand (außer nicht moderierbare Mitglieder)**“ *(Standard)*: Alle werden sanktioniert, sogar das Staff-Team. Nur Mitglieder, die der Bot nicht moderieren kann (Rolle höher als die von RaidProtect), werden automatisch verschont.
- „**Staff (Admin / Server verwalten / Kanäle verwalten)**“: Mitglieder mit der Berechtigung `Administrator`, `Server verwalten` oder `Kanäle verwalten` werden nicht sanktioniert.
- „**Vom Antispam ignorierte Mitglieder**“: RaidProtect verwendet die ignorierten Rollen und Mitglieder des [Anti-Spam](./anti-spam.mdx#ignore) erneut. Ist diese Liste leer, werden Mitglieder mit der Berechtigung `Administrator`, `Server verwalten` oder `Nachrichten verwalten` ignoriert.

In jedem Fall **sanktioniert RaidProtect weder sich selbst noch andere Bots**: Bots lösen den HoneyPot nicht aus.

## <BotIcon name="ScamLens" />HoneyPot und ScamLens: wer macht was? {#scamlens-combo}

**[ScamLens](./scam-images.md)** ist der Betrugsschutz von RaidProtect. Er ist auf Ihrem Server standardmäßig und ohne Einrichtung aktiv: Er analysiert Bilder, löscht bekannte Betrugsbilder (Krypto, falsche Giveaways, falsche Casino-Aktionen) und sanktioniert das kompromittierte Konto, mit sehr hoher Zuverlässigkeit.

Bei Betrugsmaschen per Bild genügt ScamLens also völlig. Der HoneyPot ergänzt ihn, wenn Sie maximale Sicherheit wollen und die **anderen Spam-Arten** blockieren möchten. Wenn beide aktiv sind:

- **ScamLens kommt zuerst.** Ist das im HoneyPot geposteten Bild bereits bekannt, löscht ScamLens die Nachricht und sanktioniert das kompromittierte Konto; die Sanktion des HoneyPots greift nicht zusätzlich. Löscht ScamLens die Nachricht ohne Sanktion, sanktioniert der HoneyPot sofort, ohne [Frist](#grace).
- **Der HoneyPot übernimmt** den gesamten Rest: neue, noch nicht bekannte Bilder, Link-Spam, Massen-Erwähnungen, Text-Raids, Bots.
- **Jedes neue, von einem HoneyPot abgefangene Bild bereichert ScamLens**, das es anschließend auf allen geschützten Servern blockieren kann.
- **ScamLens folgt Ihrem HoneyPot**: Solange Sie ihm keine eigene Einstellung geben, wendet es die [Sanktion und Dauer](./scam-images.md#config) Ihres HoneyPot an.

## Häufig gestellte Fragen {#faq}

### Wie blockiere ich Spam-Bots auf Discord?

Aktivieren Sie den HoneyPot in `/settings`, Tab Schutz: Ein Roboter, der in alle Kanäle postet, schreibt auch im Fallenkanal und wird automatisch sanktioniert. Der [Anti-Spam](./anti-spam.mdx) kümmert sich um Mitglieder, die in den anderen Kanälen zu viele Nachrichten senden, und [ScamLens](./scam-images.md) um Betrugsbilder.

### Wie erstelle ich einen HoneyPot-Kanal auf Discord?

Sie müssen den Kanal nicht selbst erstellen. Geben Sie den Befehl `/honeypot` ein und klicken Sie dann auf „**Aktivieren**“: RaidProtect erstellt den Fallenkanal oben im Server, stellt seine Berechtigungen ein und postet dort die Warnmeldung.

### Ist der HoneyPot kostenlos?

Ja. Der Fallenkanal ist kostenlos, mit Softban oder Bann als Sanktion. Kick, Timeout und Jail sind [Premium](/premium)-Servern vorbehalten.

### Ist der HoneyPot nützlich, wenn ich schon ScamLens habe?

Für Betrugsmaschen per Bild reicht ScamLens völlig aus: Es ist standardmäßig aktiv und erkennt, löscht und sanktioniert sie ganz von selbst. Der HoneyPot ist vor allem nützlich, um die anderen Spam-Arten zu blockieren, etwa Link-Spam, Text-Raids und Bots.

### Welche Sanktion verhängt der HoneyPot?

Standardmäßig einen Softban. Sie können eine andere Sanktion wählen: Bann und Softban sind kostenlos, während Kick, Timeout und Jail Premium-Servern vorbehalten sind. Der Bann des HoneyPot dauert standardmäßig 1 Tag, eine Dauer, die Sie ändern können.

### Ein Mitglied hat aus Versehen im HoneyPot geschrieben, was tun?

Aktivieren Sie die Frist vor der Sanktion: Die Nachricht wird entfernt, das Mitglied erwähnt, und es hat 30 Sekunden bis 5 Minuten, um auf „**Das war ein Versehen**“ zu klicken. Klickt es rechtzeitig, wird es nicht sanktioniert. Ein Konto, das dieselbe Nachricht anderswo gepostet hat, wird dagegen sofort sanktioniert.

### Werden Teammitglieder sanktioniert, wenn sie im HoneyPot schreiben?

Das hängt von der Option „**Ignorierte Mitglieder**“ ab. Standardmäßig wird jeder sanktioniert, auch das Team. RaidProtect sanktioniert sich nie selbst, und Bots lösen die Falle nie aus.

### Was passiert mit den Nachrichten eines vom HoneyPot gefangenen Kontos?

Zusätzlich zur Sanktion werden die in den letzten 10 Minuten von diesem Mitglied gesendeten Nachrichten auf dem gesamten Server gelöscht, um den Spam zu stoppen, falls er sich bereits in andere Kanäle ausgebreitet hat.
