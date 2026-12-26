---
title: "Discord Meldungen: Mitglieder Inhalte melden lassen"
heading: "Meldungen: Ihre Mitglieder Sie alarmieren lassen"
sidebar_label: Meldungen
description: "Lassen Sie Mitglieder Nachrichten oder Profile melden. Ihre Moderatoren erhalten eine Warnung und bearbeiten sie in einem einzigen Kanal."
keywords: ["Beschwerde", "Mitglied melden", "Nachricht melden", "Mods pingen", "Moderatoren alarmieren", "Report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Ihre Moderatoren können nicht ständig alle Kanäle Ihres Discord-Servers lesen, aber Ihre Mitglieder sehen die Probleme. Mit den **Meldungen** von RaidProtect machen sie Ihr Team auf eine verdächtige Nachricht oder ein verdächtiges Mitglied aufmerksam: per Rechtsklick, Schaltfläche oder mit dem Befehl `/report`. Jede Meldung geht in einem Kanal ein, in dem Ihre Moderatoren sie bearbeiten und sanktionieren können.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Wofür:** alles, was Ihre Mitglieder für verdächtig halten, an einer Stelle erhalten.
- <BotIcon name="ChannelText" />**Standard:** Die Warnungen gehen in Ihren allgemeinen Log-Kanal und erwähnen `@here`.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Moderation', 'Meldungen']} />

</InBrief>

## <BotIcon name="Report" />Wie meldet man eine Nachricht oder ein Mitglied? {#working}

Sind die Meldungen [aktiviert](#config), haben Ihre Mitglieder 4 Möglichkeiten. Nach einem Rechtsklick oder dem Befehl öffnet sich ein Fenster, in dem sie den Grund angeben.

1. **Rechtsklick auf eine Nachricht:** „**Apps**“ und dann „**Nachricht melden**“ wählen.
2. **Rechtsklick auf ein Profil:** „**Apps**“ und dann „**Benutzer melden**“ wählen.
3. **Schaltfläche eines Informationspanels:** Ist die Funktion „Meldung“ auf einem [Panel `/display public`](./display.mdx) aktiviert, erscheint direkt unter dem Panel eine Schaltfläche „**Mitglied melden**“.
4. **Befehl `/report`:** Er funktioniert in jedem Kanal des Servers.

<Command name="/report (@member)" />

Ersetzen Sie `(@member)` durch den gewünschten Nutzer.

### Was das Mitglied melden kann {#content}

Bei einem Mitglied, das per Rechtsklick auf sein Profil oder mit `/report` gemeldet wird, fragt das Fenster auch, was das Problem ist: Profilbild, Benutzername, Bio, Aktivität im Sprachkanal oder Aktivität in Direktnachrichten.

Es bietet außerdem „**Nachrichten auf dem Server**“. Der Meldungs-Thread enthält dann die letzten Nachrichten des Kanals, **gelöschte Nachrichten eingeschlossen**: Sie sind als gelöscht markiert, und das gemeldete Mitglied erscheint fett. RaidProtect geht so weit zurück wie die [gespeicherten Nachrichten](./logs.md#cache): 30 Minuten oder 24 Stunden auf einem <PremiumTag />-Server.

:::info
Das Aktivieren der Meldungen aktiviert auch die [Zwischenspeicherung von Nachrichten](./moderation.mdx#snipe): Sie ermöglicht es, den gemeldeten Inhalt der Warnung beizufügen.
:::

## <BotIcon name="Settings" />Meldungen konfigurieren {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Moderation**“.
3. Klicken Sie neben „**Meldungen**“ auf „**Konfigurieren**“.
4. Klicken Sie rechts vom Titel des Bildschirms auf „**Aktivieren**“, um das Meldesystem einzuschalten.

Alle folgenden Einstellungen finden Sie auf diesem Bildschirm.

<Settings start="reports" />

### Den Kanal konfigurieren {#config-channel}

<SettingsPath to={['Moderation', 'Meldungen', 'Meldungen empfangen']} />

Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann den gewünschten Kanal (_z. B. #meldungen oder #reports_). Sie können auch „**Kanal für mich erstellen**“ ankreuzen, damit RaidProtect einen privaten Kanal `meldungen` erstellt.

Wählen Sie keinen Kanal oder den Log-Kanal, folgen die Meldungen Ihrem allgemeinen Log-Kanal.

<SettingsModal name="reportChannel" />

:::warning
Der Kanal muss Moderatoren und Administratoren vorbehalten sein, um eine ordnungsgemäße Bearbeitung der Meldungen zu gewährleisten.
:::

### Die Benachrichtigungsrolle konfigurieren {#config-role}

<SettingsPath to={['Moderation', 'Meldungen', 'Benachrichtigungsrolle']} />

Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann die zu erwähnende Rolle (_z. B. @Moderator oder @Meldungs-Benachrichtigung_) oder kreuzen Sie eine „**Andere Erwähnung**“ an: `@everyone`, `@here` oder „**Rolle für mich erstellen**“ (RaidProtect erstellt die Rolle `Neue Meldung`).

Ohne konfigurierte Rolle wird `@here` erwähnt.

<SettingsModal name="reportRole" />

### Gruppierung der Meldungen {#group}

<SettingsPath to={['Moderation', 'Meldungen', 'Gruppierung']} />

Wenn mehrere Meldungen dasselbe Mitglied betreffen, können Sie sie gemeinsam oder getrennt erhalten. Klicken Sie auf „**Aktivieren**“ oder „**Deaktivieren**“:

- **Aktiviert** *(Standard)*: Sie werden in einer einzigen Warnung gebündelt. Weitere Meldungen kommen dazu, zum Beispiel „**3 Nachrichten & 1 Profil gemeldet von 2 Nutzern**“.
- **Deaktiviert**: Jede Meldung erzeugt ihre eigene Warnung.

<a id="config-notify"></a>

### Benachrichtigung des Melders {#notify}

<SettingsPath to={['Moderation', 'Meldungen', 'Benachrichtigung des Melders']} />

Klicken Sie auf „**Bearbeiten**“, um zu wählen, was das Mitglied, das die Meldung abgegeben hat, per DM erhält, sobald seine Meldung bearbeitet wurde:

| Stufe | Wirkung |
|---|---|
| **Deaktiviert** | Die Melder erhalten keine Benachrichtigung. |
| **Nur Bearbeitung** *(Standard)* | Dem Melder wird mitgeteilt, dass seine Meldung bearbeitet wurde. |
| **Mit Ergebnis** | Es wird mitgeteilt, ob die Meldung akzeptiert oder abgelehnt wurde. |
| **Mit Moderator** | Es wird außerdem mitgeteilt, welcher Moderator die Meldung bearbeitet hat. |

Der Melder erhält pro Meldung nur eine einzige Nachricht, auch wenn sie mit anderen gruppiert wurde.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Vertrauensrolle <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderation', 'Meldungen', 'Vertrauensrolle']} />

<PremiumCard only compact>

Die „**Vertrauensrolle**“ erlaubt Ihren zuverlässigsten Mitgliedern, in einem Notfall sofort zu handeln. Gibt ein Mitglied mit dieser Rolle eine Meldung ab, kann es „**Präventive Maßnahme**“ ankreuzen: Der gemeldete Nutzer erhält einen **präventiven Timeout von 24 Stunden**, bis ein Moderator die Meldung bearbeitet.

Klicken Sie auf „**Bearbeiten**“ und wählen Sie dann die Rolle oder kreuzen Sie „**Rolle für mich erstellen**“ an (RaidProtect erstellt die Rolle `Vertrauenswürdiger Melder`). Lassen Sie das Feld leer, um die Vertrauensrolle zu deaktivieren.

Funktionsweise des präventiven Timeouts:

- Er ist **still**: Der gemeldete Nutzer erhält keine DM, solange ein Moderator die Sanktion nicht bestätigt hat.
- Sein Grund lautet „**Präventive Sanktion:**“ gefolgt vom Grund der Meldung.
- Betrifft die Meldung eine Nachricht, wird diese gelöscht.
- Die Warnung wird als dringend gekennzeichnet: Der Erwähnung geht „**🛑 Dringende Meldung**“ voran.
- Die Sanktion ist mit der Meldung verknüpft: Der Moderator, der sie bearbeitet, kann sie bestätigen oder aufheben.

</PremiumCard>

### Reputation der Melder {#bad-reporters}

<SettingsPath to={['Moderation', 'Meldungen', 'Falschmelder']} />

Manche Mitglieder melden immer wieder zu Unrecht. Klicken Sie auf „**Bearbeiten**“, um das Fenster „**Reputation der Melder**“ zu öffnen und festzulegen, was geschieht, wenn zu viele ihrer Meldungen abgelehnt werden:

| Einstellung | Funktion | Werte | Standard |
|---|---|---|---|
| **Schwellenwert** | Anzahl abgelehnter Meldungen vor einer Maßnahme | 3, 5, 6, 10 oder 15 | „**Deaktiviert**“ |
| **Zeitraum** | Berechnungszeitraum | 7, 14, 30, 60 oder 90 Tage | 30 Tage |
| **Maßnahme** | Was geschieht, sobald der Schwellenwert erreicht ist | Siehe unten | „**Moderatoren benachrichtigen**“ |
| **Sanktion** | Die Sanktion, die gegen den Falschmelder verhängt wird | Verwarnung, Timeout, Kick oder Bann | Verwarnung |

Die möglichen Maßnahmen:

- „**Moderatoren benachrichtigen**“: Eine Warnung wird gesendet, mit der Schaltfläche „**Meldungen blockieren**“ und einer Sanktionsschaltfläche (z. B. „**Melder verwarnen**“).
- „**Automatisch blockieren**“: Das Mitglied kann keine Meldungen mehr abgeben.
- „**Automatisch sanktionieren**“: Die eingestellte Sanktion wird verhängt.
- „**Blockieren und sanktionieren**“: kombiniert die beiden vorherigen Maßnahmen.

<SettingsModal name="reportBad" />

Sie können ein Mitglied auch jederzeit selbst mit dem [Befehl `/block`](./utilities.mdx#block) von Meldungen ausschließen.

:::info
Wenn Ihr Server eine [Mute-Rolle](./sanctions.mdx#mute) hat, läuft ein Timeout, das länger als Ihre [Mute-Schwelle](./sanctions.mdx#mute-threshold) ist, über diese Rolle.
:::

## <BotIcon name="Sanctions" />Meldungen bearbeiten {#manage}

Jede Meldung landet im konfigurierten Kanal als Warnung mit mehreren Aktionen:

- „**Übernehmen**“ zeigt den anderen Moderatoren an, dass Sie diese Meldung bearbeiten. Die Schaltfläche wird dann zu „**Übernommen**“.
- „**Dieses Mitglied sanktionieren…**“ ist ein Menü, das verfügbar ist, sobald die Meldung übernommen wurde. Es verhängt direkt eine Sanktion gegen den gemeldeten Nutzer, ohne den Meldekanal zu verlassen.
- „**Erledigt**“ markiert die Meldung als akzeptiert, ohne den gemeldeten Nutzer zu sanktionieren. Nutzen Sie es, wenn die Meldung berechtigt ist, die Situation aber schon geklärt ist: Ermahnung, von seinem Autor gelöschte Nachricht …
- „**Ablehnen**“ weist eine nicht berechtigte Meldung ab. Ablehnungen zählen für die [Reputation der Melder](#bad-reporters).

:::note
Stellen Sie sicher, dass Ihre Moderatoren diese Aktionen zu nutzen wissen, und ermutigen Sie Ihre aktiven Mitglieder, verantwortungsvoll zu melden.
:::

## Häufig gestellte Fragen {#faq}

### Wie meldet man ein Mitglied oder eine Nachricht?

Ein Mitglied kann per Rechtsklick auf eine Nachricht oder ein Profil „**Apps**“ und dann „**Nachricht melden**“ oder „**Benutzer melden**“ wählen. Es kann auch die Schaltfläche eines Informationspanels oder den Befehl `/report (@member)` in einem beliebigen Kanal nutzen: Der Grund wird danach in einem Fenster eingegeben.

### Wie fügt man auf einem Discord-Server eine Meldeschaltfläche hinzu?

Erstellen Sie mit `/display public` ein [Informationspanel](./display.mdx) und aktivieren Sie die Funktion „Meldung“. Eine Schaltfläche „**Mitglied melden**“ erscheint unter dem Panel, im Kanal Ihrer Wahl.

### Wo gehen die Meldungen ein?

Sie werden an den von Ihnen konfigurierten Meldekanal gesendet oder andernfalls an Ihren allgemeinen Log-Kanal. Dieser Kanal muss Moderatoren und Administratoren vorbehalten sein, damit die Meldungen ordnungsgemäß bearbeitet werden.

### Welche Rolle wird bei jeder Meldung erwähnt?

Die von Ihnen konfigurierte Benachrichtigungsrolle oder `@everyone`. Ohne Einstellung erwähnt RaidProtect `@here`.

### Wird das meldende Mitglied über den Ausgang informiert?

Ja, standardmäßig: Es erhält eine Privatnachricht, sobald seine Meldung bearbeitet wurde. Sie können ihm auch das Ergebnis und den Namen des Moderators mitteilen oder nichts senden, mit der Einstellung [Benachrichtigung des Melders](#notify).

### Kann man die gelöschten Nachrichten eines gemeldeten Mitglieds sehen?

Ja, wenn die Meldung die „**Nachrichten auf dem Server**“ betrifft: Der Thread enthält die letzten Nachrichten des Kanals, auch gelöschte, bis zu 30 Minuten zurück (24 Stunden auf einem [Premium](/premium)-Server).

### Wie begrenzt man falsche Meldungen?

Die Einstellung „**Falschmelder**“ wirkt auf Mitglieder, deren Meldungen regelmäßig abgelehnt werden. Sie legen einen Schwellenwert und einen Berechnungszeitraum fest, dann eine Maßnahme: Moderatoren benachrichtigen, Meldungen blockieren, sanktionieren oder beides. Sie können ein Mitglied auch manuell mit dem [Befehl `/block`](./utilities.mdx#block) blockieren.

### Sind die Meldungen von RaidProtect kostenlos?

Ja. Nur die [Vertrauensrolle](#trusted-role) und die auf 24 Stunden erhöhte Speicherung von Nachrichten sind [Premium](/premium)-Servern vorbehalten.
