---
title: "Doppelkonten auf Discord erkennen und sanktionieren"
heading: "Doppelkonten: erkennen und sanktionieren"
sidebar_label: Doppelkonten
description: "Erkennen Sie Doppelkonten auf Ihrem Discord-Server, verknüpfen Sie sie mit /alt und verhindern Sie, dass ein gebannter Nutzer mit einem Zweitkonto zurückkehrt."
keywords: ["Zweitaccount", "Doppelaccount", "Zweitkonto", "Multi-Account", "Bann umgehen", "gebannter wieder da", "Ban Evasion"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Sie bannen ein Mitglied von Ihrem Discord-Server, und am nächsten Tag kommt es mit einem Zweitkonto zurück. Mit den **Doppelkonten** von RaidProtect legt Ihr Team fest, dass mehrere Konten zur selben Person gehören. Die [Sanktionen](./sanctions.mdx) eines Kontos gelten dann auch für die anderen.

<ExperimentCard title="Identity Update">

Die **Identity Update** ist ein Experiment, das <PremiumTag />-Servern vorbehalten ist.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Wofür:** die Konten einer Person verknüpfen, damit sie ihre Sanktionen nicht umgeht.
- <BotIcon name="Alert" />**Standard:** Beim Captcha meldet ein wahrscheinliches Doppelkonto sich bei Ihrem Team. Der Bot verknüpft nur Konten mit dem Vertrauen „**Hoch**“ von selbst.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Moderation', 'Doppelkonten']} />

</InBrief>

## <BotIcon name="User" />Wie funktionieren Doppelkonten? {#working}

Eine **Gruppe** vereint die Konten, die Ihr Team für dieselbe Person hält. Gruppen gehören zu Ihrem Server: Nichts wird mit anderen Servern geteilt. Ein Konto kommt auf zwei Wegen in eine Gruppe:

- **Durch Ihr Team**, mit dem [Befehl `/alt`](#alt).
- **Durch das Captcha**: Die [Activity des Captchas](./captcha.md#activity-alts) kann zwei Konten, bei denen sie sich sicher ist, selbst verknüpfen oder [Ihr Team warnen](#alerts), wenn eine Verbindung wahrscheinlich ist. Sie stützt sich auf das Gerät, [nie auf die IP-Adresse](#ip).

Sobald Konten verknüpft sind:

- **Geteilte Sanktionen** <PremiumTag />: Bann, Kick, Mute, Jail und Timeout gelten auch für die anderen Konten der Gruppe, je nach [Modus](#modes), den Sie für jede Sanktion wählen Sie. Die Sanktion bleibt auf den Namen des betroffenen Kontos eingetragen, die anderen erhalten ihren Status. Auch Timeouts und Mutes durch den AutoMod von Discord gelten für die Gruppe.
- **Gemeinsame Aufhebung**: Wird die Sanktion eines Kontos aufgehoben, egal welches, gilt das für alle.
- **Gruppierte Suche**: Die [Suche nach Sanktionen](./sanctions.mdx#search) eines Kontos zeigt auch die der anderen Konten der Gruppe.
- **Logs**: Verknüpfungen, Entfernungen und Wechsel des Hauptkontos werden in den [Moderationslogs](./moderation.mdx#logs) aufgezeichnet. Das Log einer Sanktion nennt die verknüpften Konten mit ihrem Benutzernamen und trägt im Embed-Format eine Schaltfläche „**Verknüpfte Konten**“, die das `/alt`-Panel des sanktionierten Mitglieds öffnet.

Eine Sanktion gilt **nie** für Konten, die den Server moderieren (Administration, Serververwaltung, Bannen, Kicken oder Ausschließen von Mitgliedern), für den Besitzer und für Bots.

**Grenzen:** keine für die Anzahl der Konten pro Gruppe und der Gruppen. Eine Sanktion gilt für höchstens **10 verknüpfte Konten** auf einmal: Die übrigen werden bei ihrer nächsten Nachricht oder ihrer Ankunft sanktioniert, und die Schaltfläche unter der Sanktion sanktioniert sie sofort.

## <BotIcon name="Invite" />Konten mit /alt verknüpfen {#alt}

<Command name="/alt [mitglied] [anderes]" />

<Settings start="alt:panel" />

- **Ohne Option** zeigt der Befehl die Liste der Gruppen verknüpfter Konten des Servers. Mit der Schaltfläche „**Konten verknüpfen**“ verknüpfen Sie dort zwei Mitglieder des Servers oder zwei Konten, die nicht auf dem Server sind, über ihre Kennungen.
- **Mit `[mitglied]`** zeigt er die Gruppe dieses Kontos oder das Konto allein, wenn es mit keinem anderen verknüpft ist. Jedes Konto erscheint mit seinem Status (auf dem Server gebannt, auf dem Server, nicht auf dem Server, in Quarantäne), das Hauptkonto zuerst.
- **Mit `[mitglied]` und `[anderes]`** verknüpft er die beiden Konten direkt als dieselbe Person.

Ersetzen Sie `[mitglied]` und `[anderes]` durch die Erwähnung oder die [Kennung](../guides/id.mdx) der gewünschten Konten. Bots können nicht verknüpft werden. Die Schaltflächen von `/alt` erfordern dieselbe Berechtigung wie der Befehl.

Ist eines der Konten der Gruppe schon gebannt, teilen die verknüpften Konten einen gemeinsamen Bann <PremiumTag />. RaidProtect bietet Ihnen an, die anderen Konten „**Auch zu bannen**“, den Bann des gebannten Kontos für alle „**Aufzuheben**“ oder „**Später**“ zu entscheiden.

### Eine Gruppe verwalten {#manage-group}

Im Panel einer Gruppe fügt „**Mitglied verknüpfen**“ ein Konto hinzu: ein Mitglied des Servers oder die Discord-Kennung eines Kontos, das nicht auf dem Server ist. Jedes Konto hat außerdem sein Menü „...“:

- „**Hauptkonto**“ macht es zum Konto, das bleibt, wenn [Nur ein Konto pro Person](#single-account) aktiv ist.
- „**Sein /alt öffnen**“ zeigt sein Panel.
- „**Aus der Gruppe entfernen**“ löst die Verknüpfung. Ein entferntes Konto gilt nicht mehr als dieselbe Person, aber wurde es mit der Gruppe gebannt, bleibt es gebannt.

Die verknüpften Konten eines Mitglieds finden Sie auch in der [Moderationsansicht `/modview`](./moderation.mdx#modview), mit der Schaltfläche „**Verwalten**“.

## <BotIcon name="Settings" />Doppelkonten einstellen {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Moderation**“.
3. Klicken Sie neben „**Doppelkonten**“ auf „**Konfigurieren**“.

<Settings start="alts" />

Der Bildschirm öffnet sich mit der Einstellung [Nur ein Konto pro Person](#single-account), danach folgen die Sanktionen der verknüpften Konten.

### Sanktionen verknüpfter Konten <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderation', 'Doppelkonten', 'Sanktionen verknüpfter Konten']} />

<PremiumCard only compact>

Wählen Sie für jede Sanktion, wie sie sich auf die Gruppe ausdehnt: Klicken Sie auf „**Bearbeiten**“ und wähle dann für jede einen Modus. Die Auswahl „**Alle einstellen auf…**“ wendet denselben Modus auf alle Sanktionen auf einmal an.

</PremiumCard>

<SettingsModal name="altsModes" />

| Modus | Wirkung | Betroffene Sanktionen |
|---|---|---|
| „**Sofort**“ *(Standard)* | Bann: Alle verknüpften Konten werden sofort gebannt, ob anwesend oder nicht. Kick: Die auf dem Server anwesenden verknüpften Konten werden ebenfalls gekickt. Mute, Jail und Timeout: Die anwesenden Konten werden sofort sanktioniert, die anderen bei ihrer Ankunft. | Alle |
| „**Anwesende sofort, die anderen bei Ankunft**“ | Die anwesenden Konten werden sofort gebannt, die nicht anwesenden, wenn sie dem Server während des Banns beitreten. | Bann |
| „**Falle**“ | Nur das betroffene Konto wird sanktioniert. Ein anderes Konto der Gruppe, das während der Sanktion ankommt oder schreibt, gilt als Umgehung und erhält die [Umgehungssanktion](#evasion). | Alle außer Kick |
| „**Deaktiviert**“ | Die Sanktion betrifft nur das gewählte Konto. | Alle |

### Gruppensanktion {#group-sanction}

Wenn sich eine Sanktion auf mehrere Konten ausdehnt, zeigt der Verlauf ([`/sanctions`](./sanctions.mdx#search), `/modview`) **eine einzige Gruppensanktion**, zum Beispiel „**Gruppenbann**“. Sie listet die betroffenen Konten („**Konten**“) mit dem Status jedes Kontos auf.

- Eine Gruppensanktion aufzuheben, zu löschen oder zu ändern (Grund, Dauer) wirkt auf alle Konten gleichzeitig.
- Jedes Konto behält seine eigene Zeile, markiert mit „Teil der Gruppensanktion“. Nur diese sieht es in `/meine-sanktionen`.

### Sanktion bei Umgehung {#evasion}

<SettingsPath to={['Moderation', 'Doppelkonten', 'Sanktion bei Umgehung']} />

Sie gilt für ein verknüpftes Konto im Modus „**Falle**“: Es kommt auf den Server oder schreibt dort, während die Sanktion seiner Gruppe läuft. Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann die „**Sanktion**“ und bei Bedarf ihre „**Dauer**“:

- „**Rest der Sanktion**“ *(Standard)*: Das Konto teilt die Sanktion der Gruppe bis zu ihrem Ende, ohne Sanktion auf seinen Namen.
- **Eine Sanktion** (Bann, Kick, Mute, Jail oder Timeout): Sie wird auf seinen Namen verhängt, mit eigener Dauer, und gilt danach für die ganze Gruppe. Ein Mute oder Jail kehrt zurück, wenn das Konto den Server verlässt und ihm wieder beitritt. Lassen Sie die Dauer leer für eine endgültige Sanktion (z. B. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Ein Timeout erfordert immer eine Dauer von höchstens 28 Tagen. Mute und Jail erfordern, dass ihre [Rolle](./sanctions.mdx#config) konfiguriert ist.
:::

### Nur ein Konto pro Person {#single-account}

<SettingsPath to={['Moderation', 'Doppelkonten', 'Nur ein Konto pro Person']} />

Klicken Sie auf „**Aktivieren**“, damit nur das **Hauptkonto** jeder Gruppe sich auf dem Server bewegt. Die anderen Konten kommen mit der [Jail-Rolle](./sanctions.mdx#jail) in **Quarantäne** (Sanktion „**Quarantäne**“ im Verlauf). Sie verlassen sie von selbst, wenn sie das Hauptkonto werden oder aus der Gruppe entfernt werden.

:::info
Diese Einstellung erfordert eine [Jail-Rolle](./sanctions.mdx#jail). Fehlt sie, bietet Ihnen ein Fenster „**Aktivieren und Jail einrichten**“ an: Die Einstellung wird aktiviert, und die Zweitkonten werden in Quarantäne gesetzt, sobald die Rolle existiert.
:::

Um das Hauptkonto einer Gruppe zu ändern, verwenden Sie `/alt` mit einem der Konten und dann die Auswahl „**Ein Konto der Gruppe bearbeiten**“.

RaidProtect merkt sich, ob eine Verknüpfung von Ihrem Team oder vom Bot stammt (dem [Captcha](./captcha.md#activity-alts)). Bestätigen Sie eine vom Bot gesetzte Verknüpfung von Hand, wird sie zu einer Verknüpfung Ihres Teams, und eine von Ihrem Team gesetzte Verknüpfung wird nie wieder zu einer des Bots.

### Doppelkonto-Warnungen {#alerts}

<SettingsPath to={['Moderation', 'Doppelkonten', 'Doppelkonto-Warnungen']} />

Dein Team wird in zwei Fällen gewarnt:

- **Beim Captcha**, wenn ein Neuankömmling wahrscheinlich mit einem Mitglied Ihres Servers verknüpft ist. Dein Team entscheidet, ob es verknüpft. Eine automatisch gesetzte Verknüpfung löst keine Warnung aus.
- **Bei einer Sanktion**, wenn RaidProtect wahrscheinliche Doppelkonten des sanktionierten Mitglieds kennt. Sie werden Ihnen in der Bestätigung der Sanktion oder durch eine Warnung „**Wahrscheinliches Doppelkonto: … (sanktioniertes Mitglied)**“ gemeldet.

Klicken Sie auf „**Schwellen**“ oder „**Kanal und Rolle**“, um diese Warnungen einzustellen. Die Zusammenfassung der Zeile beschreibt jede Schwelle und nennt den Kanal und die Rolle.

**Schwellen:**

| Einstellung | Werte | Standard |
|---|---|---|
| „**Warnschwelle**“ | „**Nie**“ (Zweifel bleiben in den Captcha-Logs), „**Niedrig**“, „**Wahrscheinlich**“ oder „**Hoch**“: die Sicherheit, ab der das Team alarmiert wird | Wahrscheinlich |
| „**Schwelle für automatische Verknüpfung**“ | „**Wahrscheinlich**“, „**Hoch**“ oder „**Nie automatisch**“: die Sicherheit, ab der das Captcha selbst verknüpft. Das Team und bereits gebildete Gruppen werden nie automatisch verknüpft | Hoch |

Die Warnschwelle bleibt strikt unter der Schwelle für die automatische Verknüpfung.

**Kanal und Rolle:**

- „**Warnkanal**“: optional. Ohne gewählten Kanal gehen die Warnungen in den Kanal der [Meldungen](./reports.md), dann in die Captcha-Logs, ohne Erwähnung.
- „**Erwähnung**“: eine Rolle, `@everyone` oder `@here`. Die Rolle wird beim ersten Verdacht benachrichtigt, danach alle 5 Warnungen oder jede Stunde.
- „**Kanal erstellen**“ und „**Rolle erstellen**“: RaidProtect erstellt einen Kanal #zweitaccount-warnungen, der für `@everyone` gesperrt ist, und eine Rolle „Zweitaccount-Warnungen“. Ein angehaktes Feld hat Vorrang vor dem gewählten Kanal oder der gewählten Rolle.

**Eine Warnung bearbeiten:** Jedes wahrscheinliche Konto hat seine Zeile und sein Menü „...“. Wählen Sie „**Verknüpfen**“ oder „**Unverknüpft lassen**“ bei einem Zweifel, „**Trennen**“ oder „**Verknüpft lassen**“ bei einer automatisch gesetzten Verknüpfung. Eine Auswahl ersetzt das Menü durch das Ergebnis und den Namen der Person, die entschieden hat. Die Warnung ist erledigt, wenn alle ihre Zeilen erledigt sind.

## Häufig gestellte Fragen {#faq}

### Wie erkenne ich, ob ein Mitglied ein Doppelkonto auf Discord hat?

Mit dem [Captcha](./captcha.md#activity-alts) von RaidProtect wird Ihr Team auf einen Neuankömmling hingewiesen, der wahrscheinlich von derselben Person geführt wird wie ein Mitglied Ihres Servers. Um die Konten zu sehen, die bereits mit einem Mitglied verknüpft sind, verwenden Sie `/alt` mit seiner Erwähnung oder seiner [Kennung](../guides/id.mdx).

### Wie verhindere ich, dass ein gebannter Nutzer mit einem anderen Konto zurückkehrt?

Verknüpfen Sie seine Konten mit `/alt`. Im Modus „**Sofort**“ bannt der Bann eines Kontos auch alle anderen, selbst die, die nicht auf dem Server sind. Die Ausdehnung der Sanktionen ist [Premium](/premium)-Servern vorbehalten.

### Wie verbiete ich Doppelkonten auf einem Discord-Server?

Aktivieren Sie [Nur ein Konto pro Person](#single-account): Nur das Hauptkonto jeder Gruppe behält Zugang zum Server, die anderen kommen mit der Jail-Rolle in Quarantäne. Die Einstellung wirkt auf Konten, die Ihr Team oder das Captcha verknüpft hat.

### Werden Doppelkonten zwischen Servern geteilt?

Nein. Die Gruppen gehören zu Ihrem Server, und nichts wird mit anderen Servern geteilt.

### Verwendet RaidProtect die IP-Adresse, um Doppelkonten zu erkennen? {#ip}

Nein. Wir rufen die IP-Adresse nie ab: Der Bot erhält sie nicht von Discord, und die [Activity des Captchas](./captcha.md#privacy) läuft über den Proxy von Discord, der sie nicht weitergibt. Zweitkonten werden von Ihrem Team mit `/alt` verknüpft oder durch die Geräteprüfung erkannt, die mit dem Einverständnis des Mitglieds erfolgt. Eine Verknüpfung, die nur auf dem Gerät beruht, wird nie automatisch angewendet: Sie wird Ihrem Team vorgeschlagen. Mehr dazu erfahren Sie in unserem Artikel über [das Captcha und die Verifizierung auf Discord](/learn/captcha-discord#alts).

### Was passiert, wenn ich eines der Konten entbanne?

Die Aufhebung der Sanktion eines Kontos hebt sie für alle Konten der Gruppe auf.

### Kann ich ein Konto verknüpfen, das nicht auf meinem Server ist?

Ja. Klicken Sie im `/alt`-Panel auf „**Mitglied verknüpfen**“ und geben Sie seine Discord-Kennung ein.

### Wer kann /alt verwenden?

Mitglieder mit der Berechtigung **Mitglieder bannen**.
