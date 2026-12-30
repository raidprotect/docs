---
title: "Discord-Captcha: neue Mitglieder verifizieren"
heading: "Captcha: neue Mitglieder verifizieren"
sidebar_label: Captcha (Verifizierung)
description: "Fügen Sie Ihrem Discord-Server ein Captcha hinzu: Jedes neue Mitglied beweist, dass es ein Mensch ist, und Raids und Selfbots bleiben draußen."
keywords: ["Verifizierung", "Verifikation", "Mensch oder Bot", "Bots beim Beitritt", "Mitglieder bestätigen", "Selfbots"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raids](/learn/discord-raid) und [Selfbots](/learn/self-bot) schleusen automatische Konten auf Ihren Discord-Server. Das **Captcha** von RaidProtect stoppt sie am Eingang: Jedes neue Mitglied muss ein kleines Puzzle lösen, bevor es Ihre Kanäle sieht. Es ist optional, und Sie wählen, wann es gilt: bei jedem Beitritt, nur während eines Raids oder auch für verdächtige Konten.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Wofür:** Menschen hereinlassen und automatische Konten vor ihrer ersten Nachricht blockieren.
- <BotIcon name="Time" />**Standard:** Einmal aktiviert, gilt es bei jedem Beitritt, mit 3 Versuchen und 30 Sekunden zum Lösen des Puzzles.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Ankünfte', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Wie funktioniert das Captcha? {#working}

Ein Raid beruht fast immer auf Wegwerfkonten, die in Serie erstellt werden und alle innerhalb weniger Sekunden beitreten. Ein Mensch löst ein kleines Puzzle mühelos, ein Skript schafft es nicht oder fällt auf. Das Captcha stoppt diese Konten daher, **bevor** sie eine einzige Nachricht schreiben können.

Es beruht auf einer Rolle **@Unverifiziert** und einem Kanal **#verifizierung**. Wenn ein Benutzer Ihrem Server beitritt:

1. **Es wartet am Eingang.** Wir weisen ihm die Rolle **@Unverifiziert** zu, die seinen Zugang auf den Kanal **#verifizierung** beschränkt. Es wird dort erwähnt, danach wird die Erwähnung gelöscht: So findet es den Kanal.
2. **Es besteht die Aufgabe.** Es klickt auf die Schaltfläche „**Verifizieren**“ der Nachricht „**Verifizierungssystem**“ und löst ein Puzzle in der [RaidProtect-Activity](#activity), ohne Discord zu verlassen. Haben Sie das [Tastenfeld in Discord](#keypad) gewählt, tippt es stattdessen einen Code, der in einem Bild angezeigt wird.
3. **Bei Erfolg tritt es ein.** Die Rolle **@Unverifiziert** wird entfernt und das Mitglied erhält Zugang zum Server. In diesem Moment erhält es seine [automatischen Rollen](./onboarding.md#autorole) und seine [Willkommensnachricht](./onboarding.md#welcome-message).
4. **Sind die Versuche aufgebraucht, wird es sanktioniert.** Je nach [Ihrer Einstellung](#difficulty) wird es gekickt, ins Jail gesteckt oder einige Minuten gesperrt, bevor es es erneut versuchen kann. Ein [zweites Scheitern innerhalb von 24 Std.](#lock) sperrt das Captcha für 24 Std.

**Ein Mitglied, das das Captcha nicht versucht, wird standardmäßig nicht gekickt.** Es bleibt ohne Zugang auf dem Server, bis es verifiziert ist. Sie können eine [Frist vor dem Kick](#timeout) einstellen.

**Die Nachricht „Verifizierungssystem“** ist für alle Neuankömmlinge dieselbe, und niemand kann in **#verifizierung** schreiben. Ihre Schaltfläche „**Translate**“ übersetzt sie in die Sprache des Mitglieds. Wird die Nachricht gelöscht, postet RaidProtect sie beim nächsten Beitritt, beim Öffnen des Captcha-Bildschirms oder mit `/display` von selbst neu.

**In den Logs** wird jeder Beitritt mit dem Erstellungsdatum des Kontos festgehalten, ebenso Erfolge, Fehlschläge und abgelaufene Fristen. Das Log eines Erfolgs nennt die bestandene Aufgabe („**Puzzle der Activity**“, „**Tastenfeld in Discord**“ oder „**Eingegebener Code**“) und die benötigte Zeit.

:::warning
RaidProtect stellt die Berechtigungen der Rolle **@Unverifiziert** selbst ein. Sie können die Rolle und den Kanal umbenennen, aber löschen Sie sie nicht. RaidProtect braucht die Berechtigungen `KICK_MEMBERS` und `MANAGE_ROLES` und muss über der Rolle **@Unverifiziert** stehen.
:::

### Das Puzzle in der Activity {#activity}

Die Schaltfläche „**Verifizieren**“ öffnet die **RaidProtect-Activity**: Das Mitglied löst ein kleines Puzzle direkt in Discord, am Computer wie auf dem Handy, in den Farben Ihres Servers und mit den Kanal-Links Ihres [Onboarding-Prozesses](../guides/onboarding.md). Auf einem [Premium](/premium)-Server mit Icon wird dieses statt des RaidProtect-Logos angezeigt. Ist es verifiziert, entdeckt es dort seine [Willkommenskarte](./onboarding.md#welcome-message).

Die Activity wählt zufällig eine ihrer beiden Aufgaben, unter denen, die in der [Schwierigkeit](#difficulty) angehakt sind:

- **Teil ziehen:** Das Mitglied zieht das Logo (oder das Icon Ihres Servers) an seinen Platz.
- **Punkte verbinden:** Das Mitglied zeichnet eine Linie, die die Punkte der Reihe nach verbindet (zum Beispiel von 1 bis 4), ohne den Finger abzusetzen.

Während eines Raids oder bei einem Mitglied, das gerade gescheitert ist, kann die Activity eine anspruchsvollere Aufgabe stellen. Jede Aufgabe prüft auch die Geste des Mitglieds: Eine zu perfekte, wiedergegebene oder von einem Skript erzeugte Linie fällt auf, auch wenn das Teil am richtigen Ort ankommt.

<details>
<summary>Alle Fälle: Puzzle verfehlt, Roboter, Prüfung durch das Team, Einwilligung verweigert</summary>

- **Puzzle verfehlt:** Jeder Fehlschlag verbraucht einen Versuch, und die vorgesehene Sanktion greift, wenn die Versuche aufgebraucht sind. Die Activity teilt dem Mitglied zuerst das Ergebnis mit, dann wird die Sanktion angewendet.
- **Erfolg:** Das Mitglied wird verifiziert, wenn es den Erfolgsbildschirm verlässt. Klickt es in der Zwischenzeit auf „**Verifizieren**“, gilt seine Bestätigung sofort, statt die Activity neu zu starten.
- **Roboter:** Ein von einem Automaten gelöstes Captcha wird sofort sanktioniert, wie beim Aufbrauchen der Versuche: Kick, Jail oder Sperre je nach Ihrer Einstellung.
- **Prüfung durch Ihr Team:** Bei Zweifel bleibt das Mitglied am Eingang blockiert, ohne laufende Frist, und Ihr Team erhält einen automatischen Captcha-Bericht. Er landet im Kanal der [Meldungen](./reports.md), ersatzweise in den [Captcha-Logs](#logs), ersatzweise in den Server-Logs. Sobald der Bericht bearbeitet wird, bietet er „**Hereinlassen**“, „**Mit einem anderen Mitglied verknüpfen**“ (mit der [Identity Update](#activity-alts)) und „**Ablehnen**“, das Ihre Fehlschlag-Aktion des Captchas anwendet (Kick, Jail oder Sperre): Das Menü der Sanktionen gehört nicht dazu.
- **Jail nach aufgebrauchten Versuchen:** Dieses Jail hat keine Dauer und öffnet ebenfalls einen Prüfbericht. „**Hereinlassen**“ hebt das Jail auf und verifiziert das Mitglied; sonst sanktionieren Sie es.
- **Einwilligung verweigert:** Wird der Schritt der [Zustimmung](#consent) angezeigt und das Mitglied lehnt die Prüfung seines Geräts ab, erhält es die Fehlschlag-Aktion wie nach aufgebrauchten Versuchen (Kick, Jail oder Sperre).

</details>

### Wenn sich die Activity nicht öffnet {#fallback}

Auf manchen Geräten startet die Activity nicht. Nach einigen Sekunden erhält das Mitglied dann eine Schaltfläche „**Im Browser verifizieren**“: Dieselbe Verifizierung öffnet sich in seinem Browser, wo es sich mit Discord anmeldet. Der Link läuft über den Proxy von Discord, daher sieht RaidProtect auch hier seine IP-Adresse nicht. Öffnet sich auch die Seite nicht, sendet ein erneuter Klick auf „**Verifizieren**“ denselben Link.

### Das Tastenfeld in Discord {#keypad}

Manche Mitglieder zögern, eine Activity zu öffnen, weil sie sie für Betrug halten. Sie können ihnen stattdessen einen Code anbieten, der in einer Discord-Nachricht auf einem Tastenfeld getippt wird: Wählen Sie in der Auswahl „**[Status](#display-mode)**“ die Option „**Tastenfeld in Discord (nicht empfohlen)**“.

- Die Schaltfläche „**Verifizieren**“ sendet dem Mitglied als flüchtige Nachricht ein Bild mit einem Code aus 5 Zeichen (Ziffern und Buchstaben von A bis F) und ein Tastenfeld mit 16 Tasten, die bei jedem Captcha gemischt werden. „**Löschen**“ setzt die Eingabe zurück.
- Der Code wird beurteilt, sobald er vollständig ist. Ein falscher Code kostet einen Versuch, mit denselben [Versuchen und derselben Fehlschlag-Aktion](#difficulty) wie das Puzzle.
- Bei Erfolg sieht das Mitglied, in wie viel Zeit es Zugang zum Server erhält (etwa fünfzehn Sekunden), und kann auf „**Sanktionsbenachrichtigungen erhalten**“ klicken, um RaidProtect seinem Konto hinzuzufügen: Es wird dann auch nach dem Verlassen des Servers über eine Sanktion informiert.
- Die Nachricht „**Verifizierungssystem**“ bleibt dieselbe, und der [Test des Teams](#test-mode) nutzt das Tastenfeld: Nur das Ergebnis wird angezeigt, nichts wird angewendet.

:::warning Warum nicht empfohlen?
Das Tastenfeld erkennt keine Doppelkonten, und ein Roboter löst es leichter als die Activity. Der Captcha-Bildschirm weist unter dem Status darauf hin. Behalten Sie die Activity, außer Ihre Mitglieder lehnen sie wirklich ab.
:::

Der Wechsel von der Activity zum Tastenfeld oder umgekehrt lässt die Captcha-Nachricht an ihrem Platz. Die [Zustimmung der Activity](#consent) gilt nicht für das Tastenfeld: Ihre Auswahl verschwindet vom Bildschirm.

### Datenschutz: keine IP-Adresse {#privacy}

RaidProtect ruft die IP-Adresse der Mitglieder, die das Captcha bestehen, nicht ab, und die Activity zeigt sie dem Mitglied selbst an.

Um Automaten und Doppelkonten zu erkennen, prüft die Activity das Gerät des Mitglieds. Was wir erfassen, dient dazu, ein bereits gesehenes Gerät wiederzuerkennen, nicht dazu, zu wissen, wer es nutzt. Der Schritt, der das Mitglied informiert und um seine Einwilligung bittet, wird mit der [Zustimmung](#consent) eingestellt.

<details>
<summary>Was RaidProtect erfasst und was nicht</summary>

- **In Discord, ohne externe Seite:** Die Activity öffnet sich in Discord, und ihr Datenverkehr läuft über den Proxy von Discord, der uns die IP-Adresse des Mitglieds nicht weitergibt. Wir sehen sie nie, können sie also weder speichern noch vergleichen. Das gilt auch für die [Verifizierung im Browser](#fallback). Auch der Bot selbst erhält sie nicht: Discord gibt sie keinem Bot.
- **Ihr Team sieht nur das Ergebnis:** Erfolg, Fehlschlag, Prüfung oder Doppelkonto-Verknüpfung, nie die Merkmale des Geräts.

</details>

Ein Mitglied kann die Löschung seiner Verifizierungsdaten unter [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) beantragen. Es besteht das Captcha dann erneut, und seine Sanktionen bleiben bestehen.

Wie sich Mitglieder auf verschiedene Weise verifizieren lassen, erfahren Sie in unserem Artikel über [das Captcha und die Verifizierung auf Discord](/learn/captcha-discord).

### Vom Captcha erkannte Doppelkonten <span className="badge-experiment">Experiment</span> {#activity-alts}

Mit der [Identity Update](./alt-accounts.md) erkennt die Activity auch Neuankömmlinge, die wahrscheinlich von derselben Person geführt werden wie ein Mitglied Ihres Servers:

<details>
<summary>Sichere Verknüpfung, wahrscheinliche Verknüpfung, nicht angewendete Verknüpfung: was in jedem Fall passiert</summary>

- **Sichere Verknüpfung:** Die Konten werden automatisch in [`/alt`](./alt-accounts.md#alt) verknüpft. Die Captcha-Logs weisen darauf hin, mit „**Trennen**“ und „**Verknüpft lassen**“ im Menü „...“ des Kontos. Wird die Gruppe sanktioniert oder hält [Nur ein Konto pro Person](./alt-accounts.md#single-account) ihre Zweitkonten zurück, erhält der Neuankömmling die Sanktion der Gruppe oder kommt in Quarantäne.
- **Wahrscheinliche Verknüpfung:** Ist [Nur ein Konto pro Person](./alt-accounts.md#single-account) aktiv, kommt das Mitglied in die Prüfung. „**Mit einem anderen Mitglied verknüpfen**“ verknüpft sie in `/alt` und lässt es herein; wurde kein Konto erkannt, bittet ein Fenster Sie, das Mitglied zu wählen („**Konto bereits auf dem Server**“). Sonst tritt das Mitglied ein, und Ihr Team erhält eine [Doppelkonto-Warnung](./alt-accounts.md#alerts): Jedes wahrscheinliche Konto hat dort seine Zeile, mit „**Verknüpfen**“ und „**Unverknüpft lassen**“ in seinem Menü „...“. Eine Auswahl entscheidet die Zeile und nennt, wer sie getroffen hat; die Warnung ist erledigt, wenn alle ihre Zeilen erledigt sind.
- **Sichere Verknüpfung nicht angewendet:** Nichts wird von selbst verknüpft, wenn ein Konto der Gruppe zum Serverteam gehört, wenn der Neuankömmling mit mehreren `/alt`-Gruppen verknüpft ist oder wenn beide Konten bereits je eine Gruppe haben (zwei Gruppen werden nie von selbst zusammengeführt). Die Verknüpfung wird Ihnen dann auf dieselbe Weise vorgeschlagen.

</details>

Es werden Ihnen nur die Konten Ihres Servers gezeigt: Über andere Server wird nichts gesagt. Das Vertrauen, ab dem das Team gewarnt wird, und das, ab dem das Captcha selbst verknüpft, stellen Sie in den [Doppelkonto-Warnungen](./alt-accounts.md#alerts) ein.

<ExperimentCard title="Identity Update">

Die **Identity Update** ist ein Experiment, das <PremiumTag />-Servern vorbehalten ist.

</ExperimentCard>

## <BotIcon name="Settings" />Wie richte ich das Captcha ein? {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Captcha**“ auf „**Konfigurieren**“.
4. Wählen Sie den Kanal, in dem die Captchas durchgeführt werden, oder nutzen Sie die Schaltfläche „**Einen für mich erstellen**“.
5. Klicken Sie auf „**Aktivieren**“. Die Rolle **@Unverifiziert** wird erstellt und ihre Berechtigungen werden in allen Kanälen gesetzt.

Das Captcha startet mit der Auslösung **Dauerhaft**, mit 3 Versuchen, 30 Sekunden zum Lösen des Puzzles und ohne Frist vor dem Kick. Danach ändern Sie jede Einstellung auf demselben Bildschirm. Die folgenden Abschnitte gehen ihn von oben nach unten durch.

<Settings start="captcha" />

### Status {#display-mode}

<SettingsPath to={['Ankünfte', 'Captcha', 'Status']} />

Die Auswahl „**Status**“ schaltet das Captcha ein oder aus:

| Auswahl | Wirkung |
|---|---|
| „**Aktiviert**“ | Die Nachricht „**Verifizierungssystem**“ wird im Kanal gepostet, und Neuankömmlinge bestehen das Captcha gemäß seiner [Auslösung](#trigger). |
| „**Tastenfeld in Discord (nicht empfohlen)**“ | Wie „**Aktiviert**“, aber die Aufgabe ist ein Code, der auf einem [Tastenfeld in Discord](#keypad) getippt wird, ohne Activity. |
| „**Deaktiviert**“ | Keine Verifizierung mehr: Neuankömmlinge erhalten direkt Zugang zum Server. Ihre Konfiguration bleibt erhalten. |
| „**Löschen**“ | Löscht die Konfiguration und die Verifizierungsrolle. RaidProtect bittet Sie um eine Bestätigung. |

:::tip
Damit das Captcha außerhalb von Raids unauffällig bleibt, stellen Sie lieber seine [Auslösung](#trigger) auf **Automatisch**, statt es zu deaktivieren.
:::

### Auslösung {#trigger}

<SettingsPath to={['Ankünfte', 'Captcha', 'Auslösung']} />

Die Auswahl „**Auslösung**“ legt fest, wann Neuankömmlinge das Captcha bestehen müssen:

| Auslösung | Wann das Captcha gilt |
|---|---|
| **Dauerhaft**, Standard | Bei jedem Beitritt, ohne Bedingung. |
| **Automatisch** | Nur während eines Raids oder bei hoher DISCON-Stufe. Die übrigen Neuankömmlinge treten direkt ein. |
| **Intelligent** | Wie Automatisch, plus Konten, die verdächtig wirken. |

Bei **Automatisch** gilt das Captcha während eines Raids nur, wenn der [Auto RaidMode](./raid-mode.md#action) auf „**Zum Captcha schicken**“ oder „**Captcha während des Raids eingefroren**“ eingestellt ist, und bei einer [DISCON](./discon.md)-Warnung ab Stufe 3.

Die Auslösung **Intelligent** bewertet das Profil jedes Neuankömmlings. Ein von Ihrem Team von Hand freigegebenes Mitglied gilt nie als verdächtig.

### Kanal und Rolle {#channel}

- **Verifizierungskanal:** Die Schaltfläche „**Bearbeiten**“ ändert den Kanal, in dem die Nachricht „**Verifizierungssystem**“ gepostet wird. Ein Warnsymbol erscheint dort, wenn der Kanal ein Problem hat, siehe die [Warnungen des Bildschirms](#alerts). Derselbe Bildschirm wählt auch den Kanal der [Captcha-Logs](#logs).
- **Rolle der Mitglieder in Verifizierung:** die Rolle **@Unverifiziert**, bei der Aktivierung erstellt. Sie lässt sich nicht über den Bildschirm ändern, aber Sie können sie in den Servereinstellungen umbenennen.

### Schwierigkeit {#difficulty}

<SettingsPath to={['Ankünfte', 'Captcha', 'Schwierigkeit']} />

Klicken Sie neben der Zeile „**Schwierigkeit**“, die diese Einstellungen zusammenfasst, auf „**Bearbeiten**“, um sie in einem Fenster zu ändern.

<SettingsModal name="captchaDifficulty" />

| Einstellung | Werte | Standard |
|---|---|---|
| „**Versuche**“ | 1 bis 10 Versuche | 3 Versuche |
| „**Aktion, wenn die Versuche aufgebraucht sind**“ | „**Versuche aufgebraucht: Kicken**“, „**Versuche aufgebraucht: Jail**“ oder „**Versuche aufgebraucht: 10 Min. sperren**“ | Kicken |
| „**Lösungszeit**“ | Deaktiviert, 15, 30 oder 45 Sekunden, 1, 2, 3 oder 5 Minuten: die Zeit zum Lösen des Puzzles, gezählt ab der ersten Aufgabe | 30 Sekunden |
| „**Angebotene Aufgaben**“ | „**Puzzle**“ (das Teil an seinen Platz ziehen) und „**Punkte verbinden**“, mindestens eine: Jede neue Aufgabe wird zufällig unter den angehakten gezogen. Nur mit der Activity | Beide |

Wenn die Versuche aufgebraucht sind:

- „**Versuche aufgebraucht: Kicken**“ wirft das Mitglied vom Server.
- „**Versuche aufgebraucht: Jail**“ setzt das Mitglied ins [Jail](./sanctions.mdx#jail). Dafür ist eine Jail-Rolle nötig, die im Tab „**Moderation**“ > „**Sanktionen**“ eingestellt wird.
- „**Versuche aufgebraucht: 10 Min. sperren**“ lässt das Mitglied auf dem Server: Es wartet 10 Minuten und beginnt dann mit neuen Versuchen von vorn.

In allen drei Fällen löst ein zweiter aufgebrauchter Versuchszyklus innerhalb von 24 Std. die [24-Std.-Sperre](#lock) aus.

:::tip Einstellungsbeispiel
Für einen Community-Server, der allen offensteht, behalten Sie die Auslösung **Dauerhaft**, 3 Versuche und 30 Sekunden, mit „**Versuche aufgebraucht: 10 Min. sperren**“: Ein echtes Mitglied, das sich vertut, versucht es schnell erneut, während ein Skript seine Zeit verliert. Für einen geschlosseneren Server, in den man meist per Einladung kommt, wählen Sie lieber die Auslösung **Automatisch**: Das Captcha gilt dann nur während eines Raids oder einer hohen DISCON-Warnung, je nach [Auto RaidMode](./raid-mode.md#action).
:::

### Erinnerung an Nicht-Verifizierte <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Ein Mitglied, das das Captcha nicht gelöst hat, vergisst es oft. RaidProtect erinnert es: An den gewählten Tagen erwähnt es die Rolle **@Unverifiziert** im Captcha-Kanal und löscht seine Nachricht ein bis zwei Sekunden später. Jedes Mitglied, das es nicht gelöst hat, erhält eine Benachrichtigung, die es zum Captcha zurückführt, ohne dass der Kanal eine Spur behält.

Klicken Sie in <SettingsPath to={['Ankünfte', 'Captcha', 'Erinnerung an Nicht-Verifizierte']} /> auf „**Erinnerung**“, um sie in einem Fenster einzustellen:

| Einstellung | Werte |
|---|---|
| „**Häufigkeit**“ | „**Jeden Tag**“ oder jeden 2. bis 7. Tag |
| „**Zeitfenster, in der Zeitzone des Servers**“ | ein Fenster von 3 Stunden, von „**Zwischen 0 und 3 Uhr**“ bis „**Zwischen 21 und 0 Uhr**“ |
| „**Außer an diesen Tagen**“ | die Wochentage, an denen die Erinnerung nicht gesendet wird, zum Beispiel am Wochenende |

Die Sendezeit ändert sich jeden Tag innerhalb des Zeitfensters, je nach [Zeitzone des Servers](./transparency.md#recap-schedule). Es wird nichts gesendet, wenn kein Mitglied die Rolle **@Unverifiziert** hat. Kann RaidProtect nicht in den Captcha-Kanal schreiben, zeigt die Zeile „**Erinnerung an Nicht-Verifizierte**“ eine Warnung und nennt die fehlenden Berechtigungen.

</PremiumCard>

### 24-Std.-Sperre beim zweiten Scheitern {#lock}

Jeder aufgebrauchte Versuchszyklus wird beim Mitglied vermerkt, auch wenn es den Server danach verlässt; auch ein Mitglied, das nach einem verfehlten Versuch geht, wird mitgezählt. Ein **zweites Scheitern innerhalb von 24 Std.** sperrt das Captcha für 24 Std.: Das Mitglied kann es nicht mehr versuchen, auch nicht, wenn es den Server verlässt und wieder beitritt.

- Bei der Aktion „**Sperren**“ wird die Sperre bis zum Ende der Blockade verlängert, und das Fehlschlag-Log weist darauf hin.
- Ein bestandenes Captcha hebt die Sperre auf.
- Nichts einzustellen: Die Sperre gilt für jeden Server, der das Captcha nutzt, und betrifft nur diesen Server.

### Frist vor dem Kick {#timeout}

<SettingsPath to={['Ankünfte', 'Captcha', 'Frist vor dem Kick']} />

Diese Frist läuft ab dem Beitritt des Mitglieds: Ist es nicht rechtzeitig verifiziert, erhält es Ihre Fehlschlag-Aktion (Kick, Jail oder Sperre). Die Frist bleibt auch bei einem Neustart des Bots erhalten.

Wählen Sie „**Deaktiviert**“ (Standard), 5, 15 oder 30 Minuten, 1 Stunde oder einen „**Eigenen Wert**“ von 30 Sekunden bis 1 Stunde, bis zu 24 Stunden mit <PremiumTag />. Eine Frist von 15 bis 30 Minuten gibt einem echten Mitglied Zeit, zu Discord zurückzukehren und das Captcha zu bestehen, und entfernt Konten, die nie zurückkommen.

:::warning
Ist die Frist deaktiviert, bleiben nicht verifizierte Konten auf dem Server und können Ihren Mitgliedern private Nachrichten schreiben. Stellen Sie eine Frist ein oder schließen Sie die privaten Nachrichten mit der [DM-Sperre](./dm-lock.mdx). Bei mehr als 15 Minuten bittet Sie der Bildschirm außerdem, die DM-Sperre zu aktivieren: Während dieser ganzen Frist bleiben nicht verifizierte Konten auf dem Server.
:::

### Zustimmung der Activity {#consent}

<SettingsPath to={['Ankünfte', 'Captcha', 'Zustimmung der Activity']} />

Vor dem Puzzle kann die Activity einen Schritt anzeigen, der das Mitglied über die erfassten Daten informiert und um seine Einwilligung bittet. Die Auswahl „**Zustimmung der Activity**“ legt fest, wem er angezeigt wird:

| Auswahl | Wem der Schritt angezeigt wird |
|---|---|
| „**EWR-Mitglieder**“, Standard | Mitgliedern des Europäischen Wirtschaftsraums und solchen mit unbekanntem Land, die wie EWR-Mitglieder behandelt werden. |
| „**Alle**“ | Allen Mitgliedern, unabhängig vom Land. |

Ein Mitglied, das ablehnt, erhält Ihre Fehlschlag-Aktion, wie nach aufgebrauchten Versuchen.

### Logs {#logs}

Ist Ihr Server beliebt, können die Captcha-Logs Ihren Haupt-Log-Kanal überfluten. Um sie in einen anderen Kanal zu senden, öffnen Sie <SettingsPath to={['Ankünfte', 'Captcha', 'Verifizierungskanal']} />, klicken Sie auf „**Bearbeiten**“ und wählen Sie dann unter „**Captcha-Logs**“, unterhalb des Verifizierungskanals, einen aus. Ohne gewählten Kanal gehen sie in den Log-Kanal des Servers. Diese Einstellung finden Sie auch im Tab „**Werkzeuge**“ > „**RaidProtect-Logs**“, in der Zeile „**Captcha**“.

Der Captcha-Kanal kann keine Logs empfangen, da nicht verifizierte Mitglieder Zugang dazu haben: RaidProtect lehnt es ab, ihn als Log-Kanal zu wählen, und lehnt einen Kanal, der Logs empfängt, als Captcha-Kanal ab.

### Warnungen des Captcha-Bildschirms {#alerts}

RaidProtect erkennt von selbst Berechtigungsprobleme, einen im [Onboarding-Prozess](../guides/onboarding.md) von Discord unsichtbaren Verifizierungskanal und Lücken der Rolle **@Unverifiziert**. Der Captcha-Bildschirm zeigt sie in Hinweisfeldern an und bietet an, sie zu beheben:

<details>
<summary>Die vier möglichen Warnungen und wie man sie behebt</summary>

- **Kanal beim Beitritt unsichtbar:** Der Verifizierungskanal steht in keinem Standardkanal des Discord-Onboarding-Prozesses. Klicken Sie auf „**Verschieben nach** _Kategorie_“ oder „**Neue Kategorie erstellen**“, damit wir es beheben, oder folgen Sie dem [Leitfaden zum Onboarding-Prozess](../guides/onboarding.md).
- **Lücken der Rolle @Unverifiziert:** Rollen, die der Discord-Onboarding-Prozess zusammen mit **@Unverifiziert** vergibt, umgehen die Verifizierung, die Rolle **@Unverifiziert** hat Berechtigungen, `@everyone` hat die Berechtigung `ADMINISTRATOR`, oder Kanäle bleiben für Mitglieder in Verifizierung (oder im Jail) sichtbar. Die Schaltfläche „**Beheben**“ schließt die betroffenen Kanäle. Ist das gewollt, hält „**Als OK markieren**“ die Warnung ausgeschaltet, wie die Ausnahmen des [Audits](./audit.md#ignore).
- **Verifizierungsstufe Hoch:** Diese Discord-Stufe lässt 10 Minuten warten, bevor man schreiben kann. Das Captcha filtert den Eingang bereits: Die mit dem Captcha empfohlene Stufe ist **Mittel**.
- **Fehlende Berechtigungen:** RaidProtect braucht `KICK_MEMBERS` und `MANAGE_ROLES`.

</details>

Ist das Problem behoben, klicken Sie auf „**Aktualisieren**“.

### Das Captcha testen {#test-mode}

Nichts zu aktivieren: Ein bereits verifiziertes Mitglied Ihres Teams (der Besitzer oder ein Mitglied mit der Berechtigung **Administrator** oder **Server verwalten**) kann immer auf „**Verifizieren**“ klicken, um das Captcha erneut zu durchlaufen. Versuche und Lösungszeit gelten wie bei einem Neuankömmling. Es wird nichts angewendet: Das Captcha-Log („**Test des Teams**“) sagt, was getan worden wäre.

Die Schaltfläche „**Captcha testen**“ oben im Captcha-Bildschirm öffnet die Activity ebenso (dieselbe Berechtigung erforderlich), auch bevor ein Verifizierungskanal gewählt wurde.

## <BotIcon name="Role" />Eine Rolle nach dem Captcha vergeben {#autorole}

<Anchor id="additional-features" />Ist das Captcha aktiv, werden die [automatischen Rollen](./onboarding.md#autorole) nach seinem Bestehen vergeben. Sie werden in <SettingsPath to={['Ankünfte', 'Automatische Rollen']} /> eingestellt und nicht mehr im Captcha. Sie können mehrere wählen, und Ihre alte Einstellung wurde dort automatisch übernommen.

Tragen Sie dort die Rolle ein, die Ihre Kanäle öffnet. Sind Ihre Kanäle dieser Rolle vorbehalten, sieht ein nicht verifiziertes Konto sie nicht.

## <BotIcon name="User" />Ein Mitglied zum Captcha zurückschicken {#reverify}

Ein Konto wirkt nach dem Beitritt verdächtig oder trat bei, bevor Sie das Captcha aktiviert haben? Schicken Sie es zum Captcha zurück:

<Command name="/reverify (member) [reason]" />

Sie können auch mit der rechten Maustaste auf das Mitglied klicken: **Apps** → **Zum Captcha schicken**.

Das Mitglied verliert seine Rollen, erhält **@Unverifiziert** und durchläuft die Verifizierung wie ein Neuankömmling. Besteht es, werden ihm seine Rollen zurückgegeben. Scheitert es, gilt Ihre Fehlschlag-Regel (Kick, Jail oder Sperre) sowie die [Frist vor dem Kick](#timeout). Das Zurückschicken wird in seiner Akte als Sanktion „**Zurück zum Captcha**“ festgehalten.

RaidProtect braucht die Berechtigungen **Rollen verwalten** und **Mitglieder kicken**. Das Zurückschicken wird abgelehnt bei:

- dem Serverbesitzer;
- einem Mitglied, dessen höchste Rolle auf Ihrer Stufe oder darüber liegt;
- einem Mitglied, das bereits in Verifizierung ist;
- einem Mitglied im Jail: Heben Sie zuerst sein Jail auf, sonst würde das Bestehen des Captchas ihm den Zugang zurückgeben, den das Jail ihm nimmt.

## <BotIcon name="Key" />Ein Mitglied ohne Captcha hereinlassen {#bypass}

Ein Partner, ein Gast oder ein gerade eingestellter Moderator muss ohne Wartezeit eintreten? Befreien Sie ihn vom Captcha:

<Command name="/bypass captcha [user]" />

Ersetzen Sie `[user]` durch seine [Kennung](../guides/id.mdx). Er hat 10 Minuten, um dem Server beizutreten, ohne das Captcha zu lösen: Sagen Sie ihm Bescheid. Ist er bereits anwesend, wird das Captcha automatisch gelöst. Ohne Benutzer zeigt der Befehl die Liste der aktuell befreiten Benutzer.

## <BotIcon name="AntiraidWhite" />Das Captcha mit dem Anti-Raid nutzen {#raid}

Das Captcha arbeitet mit den anderen Schutzfunktionen für Beitritte zusammen:
- **[Auto RaidMode](./raid-mode.md#action):** Mit der Aktion „**Zum Captcha schicken**“ bestehen die Neuankömmlinge einer Welle das Captcha, statt gekickt zu werden. Mit „**Captcha während des Raids eingefroren**“ warten sie hinter dem Captcha und bestehen es nach der Welle.
- **[Mindestalter des Kontos](./onboarding.md#minage):** Die Aktion „**Am Eingang zurückhalten**“ hält ein zu neues Konto bei einem Captcha fest, das es erst lösen kann, wenn das Alter erreicht ist.
- **[DISCON](./discon.md#captcha):** Ab Stufe 4 wird das Captcha aktiviert, wenn es eingerichtet ist, auch wenn Sie es deaktiviert hatten. Ab Stufe 3 gilt es für alle Neuankömmlinge, unabhängig von seiner Auslösung.

## Häufig gestellte Fragen {#faq}

### Wie richte ich ein Captcha auf meinem Discord-Server ein?

Fügen Sie RaidProtect Ihrem Server hinzu, geben Sie dann `/settings` ein, öffnen Sie den Tab „**Ankünfte**“ und klicken Sie neben „**Captcha**“ auf „**Konfigurieren**“. Wählen Sie einen Verifizierungskanal oder lassen Sie RaidProtect einen erstellen, und klicken Sie dann auf „**Aktivieren**“. Die Rolle **@Unverifiziert** und ihre Berechtigungen werden für Sie erstellt.

### Ist das Captcha von RaidProtect kostenlos?

Ja. [Premium](/premium) bietet zusätzliche Optionen: die [Erinnerung an Nicht-Verifizierte](#reminder), eine [Frist vor dem Kick](#timeout) von bis zu 24 Stunden und das Icon Ihres Servers in der Activity.

### Warum sehen neue Mitglieder den Verifizierungskanal nicht?

Prüfen Sie, ob der Kanal zu den Standardkanälen des Discord-Onboarding-Prozesses gehört. Falls nicht, zeigt der Captcha-Bildschirm eine [Warnung](#alerts) und bietet an, ihn in eine Kategorie zu verschieben oder eine zu erstellen. Sie können auch dem [Leitfaden zum Onboarding-Prozess](../guides/onboarding.md) folgen.

### Ruft das Captcha die IP-Adresse der Mitglieder ab?

Nein. Die Activity öffnet sich in Discord und läuft über dessen Proxy, der uns die IP-Adresse nicht weitergibt. Das gilt auch für die Verifizierung im Browser. Siehe [Datenschutz](#privacy).

### Wie lasse ich ein bereits anwesendes Mitglied das Captcha bestehen?

Verwenden Sie `/reverify (Mitglied)` oder klicken Sie mit der rechten Maustaste auf das Mitglied und wählen Sie **Apps** → **Zum Captcha schicken**. Es verliert seine Rollen für die Dauer der Verifizierung und erhält sie zurück, wenn es besteht.

### Wie viel Zeit hat man, das Captcha zu lösen?

Das Mitglied hat standardmäßig 3 Versuche (1 bis 10) und standardmäßig 30 Sekunden zum Lösen des Puzzles (abschaltbar, bis zu 5 Minuten), gezählt ab der ersten Aufgabe. Standardmäßig gilt keine Frist vor dem Kick, aber Sie können eine bis zu 1 Stunde einstellen (24 Stunden mit [Premium](/premium)).

### Was passiert, wenn ein Mitglied das Captcha nicht besteht?

Sind die Versuche aufgebraucht, wird es vom Server gekickt oder, wenn Sie das gewählt haben, ins Jail gesteckt oder 10 Minuten gesperrt, bevor es es erneut versuchen kann. Scheitert es ein zweites Mal innerhalb von 24 Std., wird das Captcha 24 Std. gesperrt, und es kann es nicht mehr versuchen, auch nicht, wenn es geht und zurückkommt. Ein bestandenes Captcha hebt die Sperre auf. Siehe die [24-Std.-Sperre](#lock).

### Werden nicht verifizierte Mitglieder automatisch gekickt?

Nicht bei einem neuen Captcha: Die Frist vor dem Kick ist standardmäßig deaktiviert. Nicht verifizierte Mitglieder bleiben ohne Zugang zu den Kanälen auf dem Server. Stellen Sie eine Frist vor dem Kick ein oder schließen Sie die privaten Nachrichten des Servers, damit sie Ihren Mitgliedern nicht privat schreiben. Mit Premium erinnert die [Erinnerung an Nicht-Verifizierte](#reminder) sie daran, sich zu verifizieren.

### Was, wenn ein Mitglied die Activity nicht öffnen kann?

Es erhält einen Link, um dieselbe Verifizierung in seinem Browser durchzuführen, indem es sich mit Discord anmeldet. Siehe [Wenn sich die Activity nicht öffnet](#fallback).

### Meine Mitglieder weigern sich, die Activity zu öffnen, was tun?

Stellen Sie den Status des Captchas auf „**Tastenfeld in Discord (nicht empfohlen)**“: Die Aufgabe wird zu einem Code, der auf einem Tastenfeld getippt wird, ohne Discord zu verlassen. Das Tastenfeld ist weniger sicher als die Activity und erkennt keine Doppelkonten. Siehe [Das Tastenfeld in Discord](#keypad).

### Kann man das Captcha nur während eines Raids aktivieren?

Ja. Stellen Sie seine Auslösung auf **Automatisch** und die Aktion des Auto RaidMode auf „**Zum Captcha schicken**“ oder „**Captcha während des Raids eingefroren**“. Die übrige Zeit treten Neuankömmlinge direkt ein.

### Muss die Discord-Community aktiviert sein, um das Captcha zu nutzen?

Nein, das Captcha funktioniert ohne die Community. Ist sie aktiviert, prüfen Sie, ob der Verifizierungskanal zu den Standardkanälen des [Onboarding-Prozesses](../guides/onboarding.md) gehört.

### Kann man ein Mitglied vom Captcha ausnehmen?

Ja, mit dem Befehl `/bypass captcha [Benutzer]`. Das Mitglied hat 10 Minuten, um beizutreten, ohne das Captcha zu lösen, und ist es bereits anwesend, wird das Captcha automatisch gelöst.

### Kann man die Rolle @Unverifiziert und den Kanal #verifizierung umbenennen?

Ja, Sie können sie frei umbenennen. Löschen Sie sie nicht, denn RaidProtect braucht sie, damit das Captcha funktioniert, und stellt ihre Berechtigungen automatisch ein.
