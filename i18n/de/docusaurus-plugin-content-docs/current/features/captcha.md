---
title: Captcha (Verifizierung)
description: "Das Captcha von RaidProtect blockiert Selfbots und Raids: Jedes neue Mitglied beweist, dass es ein Mensch ist, bevor es Ihren Discord-Server betritt."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

Das **Captcha** von RaidProtect fordert jedes neue Mitglied auf, ein kleines Puzzle zu lösen, bevor es Ihren Discord-Server betritt. So blockiert es [Selfbots](/de/learn/self-bot) und [Raids](/de/learn/discord-raid), indem es Konten herausfiltert, die keine Menschen sind.

Es ist eine der beliebtesten Funktionen von RaidProtect und bleibt vollständig optional. Sie wählen, wann es verlangt wird: bei jedem Beitritt, nur während eines Raids oder auch für verdächtige Konten.

:::tip Warum ein Captcha?
Ein Raid beruht fast immer auf Wegwerfkonten, die in Serie erstellt werden und alle innerhalb weniger Sekunden beitreten. Ein Mensch löst ein kleines Puzzle mühelos; ein Skript schafft es nicht oder fällt auf. Das Captcha stoppt diese Konten also, **bevor** sie auch nur eine einzige Nachricht schreiben können.
:::

## ❓ Funktionsweise des Captchas {#working}

Das Captcha basiert auf einer Rolle **@Nicht verifiziert** und einem Kanal **#verifizierung**. Wenn ein Benutzer Ihrem Server beitritt:
- **Warteposition:** Wir weisen ihm die Rolle **@Nicht verifiziert** zu, die seinen Zugang auf den Kanal **#verifizierung** beschränkt. Er wird dort erwähnt, danach wird die Erwähnung gelöscht: So findet er den Kanal wieder.
- **Aufgabe:** Im Kanal klickt er auf die Schaltfläche „**Verifizieren**“ der Nachricht „**Verifizierungssystem**“ und löst ein Puzzle in der [RaidProtect-Activity](#activity), ohne Discord zu verlassen. Haben Sie das [Tastenfeld in Discord](#keypad) gewählt, tippt er stattdessen einen in einem Bild angezeigten Code ein.
- **Bestanden:** Die Rolle **@Nicht verifiziert** wird entfernt und das Mitglied erhält Zugang zum Server. Seine [automatischen Rollen](./onboarding.md#autorole) und die [Willkommensnachricht](./onboarding.md#welcome-message) gehen in diesem Moment raus.
- **Nicht bestanden:** Sind seine Versuche aufgebraucht, wird er gekickt, ins Jail gesteckt oder für einige Minuten gesperrt, bevor er es erneut versuchen kann, je nach Ihrer Einstellung. Jeder aufgebrauchte Versuchszyklus wird beim Mitglied vermerkt, auch wenn es den Server verlässt (auch nach einem verpatzten Versuch): Ein [zweiter Fehlschlag innerhalb von 24 Std.](#lock) verriegelt das Captcha für 24 Std.
- **Logs:** Jeder Beitritt wird mit dem Erstellungsdatum des Kontos im Log-Kanal festgehalten, ebenso bestandene und nicht bestandene Captchas und abgelaufene Fristen. Der Log eines bestandenen Captchas nennt die bestandene Aufgabe („**Puzzle der Activity**“, „**Ziffernblock in Discord**“ oder „**Eingegebener Code**“) und die benötigte Zeit.
- **Diagnose:** RaidProtect erkennt selbst Probleme mit Berechtigungen, mit der Sichtbarkeit des Kanals im [Onboarding-Prozess](../guides/onboarding.md) von Discord und Lücken der Rolle **@Nicht verifiziert** und schlägt vor, sie zu beheben.

Die Nachricht „**Verifizierungssystem**“ bleibt für alle Neuankömmlinge bestehen: eine einzige Nachricht, immer dieselbe, und niemand kann in **#verifizierung** schreiben. Ihre Schaltfläche „**Translate**“ übersetzt sie in die Sprache des Mitglieds. Wird die Nachricht gelöscht, postet RaidProtect sie von selbst neu, beim nächsten Beitritt, beim Öffnen des Captcha-Bildschirms oder mit `/display`.

:::info
**Standardmäßig kein Kick.** Ein neues Captcha kickt Mitglieder, die es nicht lösen, nicht: Sie bleiben ohne Zugang auf dem Server, bis sie verifiziert sind. Sie können eine [Frist vor dem Kick](#timeout) einstellen.
:::
:::warning
**Verwaltung der Berechtigungen:** Die Berechtigungen der Rolle **@Nicht verifiziert** werden von RaidProtect automatisch konfiguriert. Sie können die Rolle und den Kanal umbenennen, aber nicht löschen. RaidProtect benötigt die Berechtigungen `KICK_MEMBERS` und `MANAGE_ROLES` und muss über der Rolle **@Nicht verifiziert** stehen.
:::

### Das Puzzle in der Activity {#activity}

Die Schaltfläche „**Verifizieren**“ öffnet die **RaidProtect-Activity**: Das Mitglied löst ein kleines Puzzle direkt in Discord, am Computer wie auf dem Handy, in den Farben Ihres Servers und mit den Kanal-Links Ihres [Onboarding-Prozesses](../guides/onboarding.md). Auf einem [Premium](/de/premium)-Server mit Symbol wird das Serversymbol anstelle des RaidProtect-Logos angezeigt. Nach der Verifizierung entdeckt es dort seine [Willkommenskarte](./onboarding.md#welcome-message).

Die Activity wählt zufällig eine ihrer zwei Aufgaben, unter denen, die bei der [Schwierigkeit](#difficulty) angehakt sind:

- **Das Teil verschieben:** Das Mitglied zieht das Logo (oder das Symbol Ihres Servers) an seinen Platz.
- **Die Punkte verbinden:** Das Mitglied zieht eine Linie, die die Punkte in der richtigen Reihenfolge verbindet (zum Beispiel von 1 bis 4), ohne den Finger abzusetzen.

Während eines Raids oder für ein Mitglied, das gerade gescheitert ist, kann die Activity eine anspruchsvollere Aufgabe stellen. Jede Aufgabe prüft auch die Bewegung des Mitglieds: Eine zu perfekte, wiederholte oder von einem Skript erzeugte Bewegung wird erkannt, selbst wenn das Teil an der richtigen Stelle ankommt.

<details>
<summary>Alle Fälle: Puzzle nicht geschafft, Roboter, Prüfung durch das Team, Zustimmung verweigert</summary>

- **Puzzle nicht geschafft:** Jeder Fehlschlag kostet einen Versuch, und die vorgesehene Sanktion greift, wenn die Versuche aufgebraucht sind. Die Activity teilt dem Mitglied zuerst das Ergebnis mit, danach wird die Sanktion angewendet.
- **Erfolg:** Das Mitglied wird verifiziert, sobald es den Erfolgsbildschirm verlässt. Klickt es in der Zwischenzeit auf „**Verifizieren**“, gilt seine Validierung sofort, statt die Activity neu zu starten.
- **Roboter:** Ein von einem Automaten gelöstes Captcha wird sofort sanktioniert, wie bei aufgebrauchten Versuchen: Kick, Jail oder Sperre je nach Ihrer Einstellung.
- **Prüfung durch Ihr Team:** Im Zweifelsfall bleibt das Mitglied am Eingang blockiert, ohne laufende Frist, und Ihr Team erhält einen automatischen Captcha-Bericht. Er landet im Kanal der [Meldungen](./reports.md), andernfalls in den [Captcha-Logs](#logs), andernfalls in den Server-Logs. Sobald der Bericht übernommen ist, bietet er „**Einlassen**“, „**Mit anderem Mitglied verknüpfen**“ (mit der [Identity Update](#activity-alts)) und „**Ablehnen**“ an, das Ihre Captcha-Fehlschlag-Aktion anwendet (Kick, Jail oder Sperre): Das Sanktionsmenü ist dort nicht vorhanden.
- **Jail nach aufgebrauchten Versuchen:** Dieses Jail hat keine Dauer und eröffnet ebenfalls einen Prüfbericht. „**Einlassen**“ hebt das Jail auf und verifiziert das Mitglied; andernfalls sanktionieren Sie es.
- **Zustimmung verweigert:** Wird der Schritt der [Zustimmung](#consent) angezeigt und lehnt das Mitglied ab, dass sein Gerät geprüft wird, erhält es die Fehlschlag-Aktion wie nach aufgebrauchten Versuchen (Kick, Jail oder Sperre).
- **Löschung der Daten:** Ein Mitglied kann die Löschung seiner Verifizierungsdaten unter [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) beantragen. Es durchläuft das Captcha dann erneut, und seine Sanktionen bleiben bestehen.

</details>

### Wenn sich die Activity nicht öffnet {#fallback}

Auf manchen Geräten startet die Activity nicht. Nach einigen Sekunden erhält das Mitglied dann eine Schaltfläche „**Im Browser verifizieren**“: Dieselbe Prüfung öffnet sich in seinem Browser, wo es sich mit Discord anmeldet. Der Link läuft über den Proxy von Discord, daher sieht RaidProtect auch dort seine IP-Adresse nicht. Öffnet sich auch die Seite nicht, sendet ein erneuter Klick auf „**Verifizieren**“ denselben Link noch einmal.

### Das Tastenfeld in Discord {#keypad}

Manche Mitglieder zögern, eine Activity zu öffnen, weil sie sie für Betrug halten. Sie können ihnen stattdessen ein Captcha anbieten, das vollständig in Discord bleibt: Wählen Sie in der Auswahl „**Status**“ die Option „**Tastenfeld in Discord (nicht empfohlen)**“.

- Die Schaltfläche „**Verifizieren**“ sendet dem Mitglied als ephemere Nachricht ein Bild mit einem Code aus 5 Zeichen (Ziffern und Buchstaben von A bis F) und ein Tastenfeld mit 16 Tasten, die bei jedem Captcha neu gemischt werden. „**Löschen**“ setzt die Eingabe zurück.
- Der Code wird bewertet, sobald er vollständig ist. Ein falscher Code kostet einen Versuch, mit denselben [Versuchen und derselben Fehlschlag-Aktion](#difficulty) wie das Puzzle.
- Bei Erfolg sieht das Mitglied, in wie viel Zeit es Zugang zum Server erhält (etwa fünfzehn Sekunden), und kann auf „**Benachrichtigungen über Sanktionen erhalten**“ klicken, um RaidProtect zu seinem Konto hinzuzufügen: Es wird dann über eine Sanktion informiert, selbst nachdem es den Server verlassen hat.
- Die Nachricht „**Verifizierungssystem**“ bleibt dieselbe, und der [Teamtest](#test-mode) verwendet das Tastenfeld: Nur das Ergebnis wird angezeigt, nichts wird angewendet.

:::warning Warum nicht empfohlen?
Das Tastenfeld erkennt keine Zweitkonten, und ein Roboter löst es leichter als die Activity. Der Captcha-Bildschirm weist unter dem Status darauf hin. Behalten Sie die Activity, außer Ihre Mitglieder lehnen sie wirklich ab.
:::

Ein Wechsel von der Activity zum Tastenfeld oder umgekehrt lässt die Captcha-Nachricht bestehen. Die [Zustimmung der Activity](#consent) gilt nicht für das Tastenfeld: Ihre Auswahl verschwindet vom Bildschirm.

### Datenschutz: keine IP-Adresse {#privacy}

RaidProtect ruft die IP-Adresse der Mitglieder, die das Captcha durchlaufen, nicht ab, und die Activity zeigt das dem Mitglied selbst an.

- **Geräteprüfung:** Um Automaten und Zweitkonten zu erkennen, prüft die Activity das Gerät des Mitglieds. Was wir erfassen, dient dazu, ein bereits gesehenes Gerät wiederzuerkennen, nicht dazu, herauszufinden, wer es benutzt. Der Schritt, der das Mitglied informiert und um seine Zustimmung bittet, wird mit der [Zustimmung](#consent) eingestellt.

<details>
<summary>Was RaidProtect erfasst und was nicht</summary>

- **In Discord, ohne externe Website:** Die Activity öffnet sich in Discord, und ihr Datenverkehr läuft über den Proxy von Discord, der uns die IP-Adresse des Mitglieds nicht übermittelt. Wir sehen sie nie, also können wir sie weder speichern noch vergleichen. Das gilt auch für die [Verifizierung im Browser](#fallback). Auch der Bot selbst erhält sie nicht: Discord gibt sie an keinen Bot weiter.
- **Ihr Team sieht nur das Ergebnis:** Erfolg, Fehlschlag, Prüfung oder Verknüpfung von Zweitkonten, nie die Merkmale des Geräts.

</details>

Ein Mitglied kann die Löschung seiner Verifizierungsdaten unter [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot) beantragen. Um die verschiedenen Möglichkeiten zu verstehen, Mitglieder zu verifizieren, lesen Sie unseren Artikel über [das Captcha und die Verifizierung auf Discord](/de/learn/captcha-discord).

### Vom Captcha erkannte Zweitkonten <span className="badge-experiment">Experiment</span> {#activity-alts}

Mit der [Identity Update](./alt-accounts.md) erkennt die Activity auch Neuankömmlinge, die wahrscheinlich von derselben Person betrieben werden wie ein Mitglied Ihres Servers:

<details>
<summary>Sichere Verknüpfung, wahrscheinliche Verknüpfung, nicht angewendete Verknüpfung: was in jedem Fall passiert</summary>

- **Sichere Verknüpfung:** Die Konten werden automatisch in [`/alt`](./alt-accounts.md#alt) verknüpft. Die Captcha-Logs weisen darauf hin, mit „**Trennen**“ und „**Verknüpft lassen**“ im Menü „...“ des Kontos. Ist die Gruppe sanktioniert oder hält [Nur ein Konto pro Person](./alt-accounts.md#single-account) ihre Zweitkonten zurück, erhält der Neuankömmling die Sanktion der Gruppe oder kommt in Quarantäne.
- **Wahrscheinliche Verknüpfung:** Ist [Nur ein Konto pro Person](./alt-accounts.md#single-account) aktiv, kommt das Mitglied zur Prüfung. „**Mit anderem Mitglied verknüpfen**“ verknüpft die Konten in `/alt` und lässt es herein; wurde kein Konto erkannt, bittet Sie ein Fenster, das Mitglied auszuwählen („**Konto bereits auf dem Server**“). Andernfalls tritt das Mitglied bei, und Ihr Team erhält eine [Doppelkonto-Warnung](./alt-accounts.md#alerts): Jedes wahrscheinliche Konto hat dort seine Zeile, mit „**Verknüpfen**“ und „**Getrennt lassen**“ in seinem Menü „...“. Eine Auswahl entscheidet die Zeile und nennt, wer es getan hat; die Warnung ist erledigt, wenn alle ihre Zeilen erledigt sind.
- **Sichere Verknüpfung nicht angewendet:** Es wird nichts automatisch verknüpft, wenn ein Konto der Gruppe zum Serverteam gehört, wenn der Neuankömmling mit mehreren `/alt`-Gruppen verknüpft ist oder wenn beide Konten bereits jeweils eine eigene Gruppe haben (zwei Gruppen werden nie automatisch zusammengeführt). Die Verknüpfung wird Ihnen dann auf die gleiche Weise vorgeschlagen.

</details>

Es werden Ihnen nur die Konten Ihres Servers gezeigt: Über andere Server wird nichts gesagt. Die Sicherheit, ab der das Team alarmiert wird, und die, ab der das Captcha selbst verknüpft, werden in den [Doppelkonto-Warnungen](./alt-accounts.md#alerts) eingestellt.

<ExperimentCard title="Identity Update">

Die Erkennung von Zweitkonten gehört zur **Identity Update**, die sich in der Experimentierphase befindet: Sie ist noch nicht auf allen Servern verfügbar.

</ExperimentCard>

## 🚪 Wie konfiguriere ich das Captcha? {#config}

Das Einrichten des Captchas ist einfach und schnell.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Captcha**“ auf „**Konfigurieren**“.
4. Wählen Sie den Kanal, in dem die Captchas durchgeführt werden, oder verwenden Sie die Schaltfläche „**Für mich erstellen**“.
5. Klicken Sie auf „**Aktivieren**“. Die Rolle **@Nicht verifiziert** wird erstellt und ihre Berechtigungen werden in allen Kanälen gesetzt.

Das Captcha startet mit dem Auslöser **Dauerhaft**, 3 Versuchen, 30 Sekunden zum Lösen des Puzzles und ohne Frist vor dem Kick. Anschließend passen Sie jede Einstellung auf dem Captcha-Bildschirm an; die folgenden Abschnitte folgen seiner Reihenfolge von oben nach unten.

<Settings start="captcha" />

### Status {#display-mode}

Die Auswahl „**Status**“ schaltet das Captcha ein oder aus:

| Auswahl | Wirkung |
|---|---|
| „**Aktiviert**“ | Die Nachricht „**Verifizierungssystem**“ wird im Kanal gepostet, und die Neuankömmlinge durchlaufen das Captcha gemäß seinem [Auslöser](#trigger). |
| „**Tastenfeld in Discord (nicht empfohlen)**“ | Wie „**Aktiviert**“, aber die Aufgabe ist ein Code, der auf einem [Tastenfeld in Discord](#keypad) eingetippt wird, ohne Activity. |
| „**Deaktiviert**“ | Keine Verifizierung mehr: Die Neuankömmlinge erhalten direkt Zugang zum Server. Ihre Konfiguration bleibt erhalten. |
| „**Löschen**“ | Löscht die Konfiguration und die Verifizierungsrolle. RaidProtect bittet Sie um eine Bestätigung. |

:::tip
Damit das Captcha außerhalb von Raids unauffällig bleibt, stellen Sie lieber seinen [Auslöser](#trigger) auf **Automatisch**, statt es zu deaktivieren.
:::

### Auslöser {#trigger}

Die Auswahl „**Auslösung**“ legt fest, wann die Neuankömmlinge das Captcha durchlaufen:

| Auslöser | Wann das Captcha gilt |
|---|---|
| **Dauerhaft**, Standard | Bei jedem Beitritt, ohne Bedingung. |
| **Automatisch** | Nur während eines Raids oder bei einer hohen DISCON-Stufe. Die übrigen Neuankömmlinge treten direkt bei. |
| **Intelligent** | Wie Automatisch, zuzüglich der Konten, die verdächtig erscheinen. |

Mit **Automatisch** wird das Captcha während eines Raids nur verlangt, wenn der [Auto RaidMode](./raid-mode.md#action) auf „**Zum Captcha schicken**“ oder „**Captcha während des Raids eingefroren**“ steht, sowie bei einem [DISCON](./discon.md)-Alarm ab Stufe 3.

Der Auslöser **Intelligent** bewertet das Profil jedes Neuankömmlings. Ein von Ihrem Team von Hand genehmigtes Mitglied gilt nie als verdächtig.

### Kanal und Rolle {#channel}

- **Verifizierungskanal:** Die Schaltfläche „**Bearbeiten**“ ändert den Kanal, in dem die Nachricht „**Verifizierungssystem**“ gepostet wird. Ein Warnsymbol erscheint dort, wenn der Kanal ein Problem verursacht, siehe die [Warnungen des Bildschirms](#alerts). Derselbe Bildschirm wählt auch den Kanal der [Captcha-Logs](#logs).
- **Rolle der Mitglieder in Verifizierung:** Die Rolle **@Nicht verifiziert**, die beim Aktivieren erstellt wird. Sie lässt sich nicht über den Bildschirm ändern, aber Sie können sie in den Servereinstellungen umbenennen.

### Schwierigkeit {#difficulty}

Die Zeile „**Schwierigkeit**“ fasst diese Einstellungen zusammen. Klicken Sie daneben auf „**Bearbeiten**“, um sie in einem Fenster zu ändern.

<SettingsModal name="captchaDifficulty" />

| Einstellung | Werte | Standard |
|---|---|---|
| „**Versuche**“ | 1 bis 10 Versuche | 3 Versuche |
| „**Versuche aufgebraucht**“ | „**Versuche aufgebraucht: Kicken**“, „**Versuche aufgebraucht: Jail**“ oder „**Versuche aufgebraucht: 10 Min. sperren**“ | Kicken |
| „**Lösungszeit**“ | Deaktiviert, 15, 30 oder 45 Sekunden, 1, 2, 3 oder 5 Minuten: die Zeit zum Lösen des Puzzles, gezählt ab der ersten Aufgabe | 30 Sekunden |
| „**Angebotene Aufgaben**“ | „**Puzzle**“ (das Teil an seinen Platz ziehen) und „**Punkte verbinden**“, mindestens eine: Jede neue Aufgabe wird zufällig unter den angehakten gezogen. Nur mit der Activity | Beide |

:::info
Die Wahl „**Versuche aufgebraucht: Jail**“ steckt das Mitglied ins [Jail](./sanctions.mdx#jail), statt es zu kicken. Dafür ist eine Jail-Rolle erforderlich, die im Tab „**Moderation**“ > „**Sanktionen**“ konfiguriert wird. Die Wahl „**Versuche aufgebraucht: 10 Min. sperren**“ lässt das Mitglied auf dem Server: Es wartet 10 Minuten und beginnt dann mit neuen Versuchen von vorn.
:::

:::note
Unabhängig von der gewählten Aktion verriegelt ein zweiter Zyklus aufgebrauchter Versuche innerhalb von 24 Std. das Captcha für 24 Std.: siehe die [24-Std.-Verriegelung](#lock).
:::

:::tip Beispiel für eine Einstellung
Für einen für alle offenen Community-Server behalten Sie den Auslöser **Dauerhaft**, 3 Versuche und 30 Sekunden, mit „**Versuche aufgebraucht: 10 Min. sperren**“: Ein echtes Mitglied, das sich irrt, versucht es schnell erneut, während ein Skript seine Zeit verliert. Für einen geschlosseneren Server, den man vor allem auf Einladung betritt, wählen Sie lieber den Auslöser **Automatisch**: Das Captcha wird nur während eines Raids oder eines hohen DISCON-Alarms verlangt, je nach [Auto RaidMode](./raid-mode.md#action).
:::

### Erinnerung an Unverifizierte <span className="badge-premium">Premium</span> {#reminder}

Ein Mitglied, das das Captcha nicht gelöst hat, vergisst es oft. Mit [Premium](/de/premium) erinnert RaidProtect es daran: An den gewählten Tagen erwähnt es die Rolle **@Nicht verifiziert** im Captcha-Kanal und löscht seine Nachricht ein bis zwei Sekunden später. Jedes Mitglied, das es nicht gelöst hat, erhält eine Benachrichtigung, die es zum Captcha zurückführt, und der Kanal behält keine Spur.

Klicken Sie neben der Zeile „**Erinnerung an Unverifizierte**“ auf „**Erinnerung**“, um sie in einem Fenster einzustellen:

| Einstellung | Werte |
|---|---|
| „**Häufigkeit**“ | „**Jeden Tag**“ oder alle 2 bis 7 Tage |
| „**Zeitfenster, in der Zeitzone des Servers**“ | ein Zeitfenster von 3 Stunden, von „**Zwischen 0 und 3 Uhr**“ bis „**Zwischen 21 und 0 Uhr**“ |
| „**Außer an diesen Tagen**“ | die Wochentage, an denen keine Erinnerung gesendet wird, zum Beispiel das Wochenende |

Die Uhrzeit des Versands wechselt täglich innerhalb des Zeitfensters, gemäß der [Zeitzone des Servers](./transparency.md#recap-schedule). Es wird nichts gesendet, wenn kein Mitglied die Rolle **@Nicht verifiziert** hat. Kann RaidProtect nicht im Captcha-Kanal schreiben, zeigt die Zeile „**Erinnerung an Unverifizierte**“ eine Warnung an und nennt die fehlenden Berechtigungen.

### 24-Std.-Verriegelung beim zweiten Fehlschlag {#lock}

Jeder aufgebrauchte Versuchszyklus wird beim Mitglied vermerkt, auch wenn es den Server anschließend verlässt; auch ein Mitglied, das nach einem verpatzten Versuch geht, wird mitgezählt. Ein **zweiter Fehlschlag innerhalb von 24 Std.** verriegelt das Captcha für 24 Std.: Das Mitglied kann es nicht mehr versuchen, auch nicht, wenn es den Server verlässt und wieder beitritt.

- Bei der Aktion „**Sperren**“ wird die Sperre bis zum Ende der Verriegelung verlängert, und der Fehlschlag-Log weist darauf hin.
- Ein bestandenes Captcha hebt die Verriegelung auf.
- Keine Einstellung nötig: Die Verriegelung gilt für jeden Server, der das Captcha nutzt, und betrifft nur diesen Server.

### Frist vor dem Kick {#timeout}

Die Auswahl „**Zeit bis zum Kick**“ bietet „**Deaktiviert**“ (Standard), 5, 15 oder 30 Minuten, 1 Stunde oder „**Benutzerdefinierter Wert**“ von 30 Sekunden bis 1 Stunde, mit [Premium](/de/premium) bis zu 24 Stunden. Diese Frist läuft ab der Ankunft des Mitglieds: Ist es nicht rechtzeitig verifiziert, erhält es Ihre Fehlschlag-Aktion (Kick, Jail oder Sperre). Die Frist überdauert einen Neustart des Bots.

:::warning
Bei deaktivierter Frist bleiben nicht verifizierte Konten auf dem Server und können Ihren Mitgliedern per DM schreiben. Stellen Sie eine Frist ein oder sperren Sie die DMs mit der [DM-Sperre](./dm-lock.mdx). Ab 15 Minuten fordert Sie der Bildschirm außerdem auf, die DM-Sperre zu aktivieren: Während dieser ganzen Frist bleiben nicht verifizierte Konten auf dem Server.
:::

:::tip Welche Frist wählen?
Eine Frist von 15 bis 30 Minuten lässt einem echten Mitglied Zeit, zu Discord zurückzukehren und das Captcha zu lösen, und räumt zugleich die Konten ab, die nie zurückkommen werden.
:::

### Zustimmung der Activity {#consent}

Vor dem Puzzle kann die Activity einen Schritt anzeigen, der das Mitglied über die erfassten Daten informiert und um seine Zustimmung bittet. Die Auswahl „**Zustimmung der Activity**“ legt fest, wem er angezeigt wird:

| Auswahl | Wem der Schritt angezeigt wird |
|---|---|
| „**EWR-Mitglieder**“, Standard | Mitgliedern des Europäischen Wirtschaftsraums und Mitgliedern mit unbekanntem Land, die als EWR-Mitglieder behandelt werden. |
| „**Alle**“ | Allen Mitgliedern, unabhängig von ihrem Land. |

Ein Mitglied, das ablehnt, erhält Ihre Fehlschlag-Aktion, wie nach aufgebrauchten Versuchen.

### Logs {#logs}

Wenn Ihr Server beliebt ist, können die Logs zum Captcha Ihren Haupt-Log-Kanal überfüllen. Um sie in einen anderen Kanal zu senden, klicken Sie neben dem Verifizierungskanal auf „**Bearbeiten**“ und wählen dann unter diesem Kanal einen in „**Captcha-Logs**“. Ohne gewählten Kanal gehen sie in den Log-Kanal des Servers. Diese Einstellung finden Sie auch im Tab „**Werkzeuge**“ > „**RaidProtect-Logs**“, in der Zeile „**Captcha**“.

### Warnungen des Captcha-Bildschirms {#alerts}

Der Captcha-Bildschirm zeigt Kästen an, wenn etwas die korrekte Funktion der Verifizierung verhindert:

<details>
<summary>Die vier möglichen Warnungen und wie man sie behebt</summary>

- **Kanal bei der Ankunft unsichtbar:** Der Verifizierungskanal gehört zu keinem Standardkanal des Discord-Onboarding-Prozesses. Klicken Sie auf „**Verschieben nach** _Kategorie_“ oder „**Neue Kategorie erstellen**“, damit wir es beheben, oder folgen Sie der [Anleitung zum Onboarding-Prozess](../guides/onboarding.md).
- **Lücken der Rolle @Nicht verifiziert:** Rollen, die der Discord-Onboarding-Prozess gleichzeitig mit **@Nicht verifiziert** vergibt, umgehen die Verifizierung, die Rolle **@Nicht verifiziert** trägt Berechtigungen, **@everyone** hat die Berechtigung `ADMINISTRATOR`, oder Kanäle bleiben für Mitglieder in der Verifizierung (oder im Jail) sichtbar. Die Schaltfläche „**Beheben**“ schließt die betroffenen Kanäle. Wenn es beabsichtigt ist, hält „**Als OK markieren**“ die Warnung dauerhaft aus, wie die Ausnahmen des [Audits](./audit.md#ignore).
- **Verifizierungsstufe Hoch:** Diese Discord-Stufe lässt 10 Minuten warten, bevor man schreiben kann. Das Captcha filtert bereits den Eingang: Die mit dem Captcha empfohlene Stufe ist **Mittel**.
- **Fehlende Berechtigungen:** RaidProtect benötigt `KICK_MEMBERS` und `MANAGE_ROLES`.

</details>

Klicken Sie nach der Behebung des Problems auf „**Aktualisieren**“.

### Das Captcha testen {#test-mode}

Es muss nichts aktiviert werden: Ein bereits verifiziertes Mitglied Ihres Teams (der Eigentümer oder ein Mitglied mit der Berechtigung **Administrator** oder **Server verwalten**) kann jederzeit auf „**Verifizieren**“ klicken, um das Captcha zu wiederholen. Versuche und Lösungszeit gelten wie für einen Neuankömmling. Es wird nichts angewendet: Das Captcha-Log („**Teamtest**“) sagt, was getan worden wäre.

Die Schaltfläche „**Captcha testen**“ oben auf dem Captcha-Bildschirm öffnet die Activity ebenfalls auf dieselbe Weise (gleiche Berechtigung erforderlich), auch bevor ein Verifizierungskanal gewählt wurde.

## ✨ Zusätzliche Funktionen {#additional-features}

### Automatische Rolle {#autorole}

Die automatische Rolle wird nicht mehr im Captcha eingestellt: Sie ist zu den [Automatischen Rollen](./onboarding.md#autorole) im Tab „**Ankünfte**“ gewandert, die mehrere Rollen akzeptieren. Ihre frühere Einstellung wurde dort automatisch übernommen. Ist das Captcha aktiv, werden diese Rollen nach bestandenem Captcha vergeben.

:::tip Vergeben Sie die Mitgliederrolle nach der Verifizierung
Nehmen Sie in die automatischen Rollen diejenige auf, die Ihre Kanäle öffnet: Sie wird erst nach bestandenem Captcha vergeben, sodass ein nicht verifiziertes Konto Ihre Kanäle nicht sieht, wenn sie dieser Rolle vorbehalten sind.
:::

### Ein Mitglied zum Captcha zurückschicken {#reverify}

Ein Konto kommt Ihnen nach dem Beitritt verdächtig vor oder wurde verifiziert, bevor Sie das Captcha aktiviert haben? Schicken Sie es zum Captcha zurück:

- mit dem Befehl ```/reverify (member) [reason]```;
- oder per Rechtsklick auf das Mitglied: **Apps** → **Zum Captcha schicken**.

Das Mitglied verliert seine Rollen, erhält **@Nicht verifiziert** und durchläuft die Verifizierung wie ein Neuankömmling. Besteht es, bekommt es seine Rollen zurück. Scheitert es, greift Ihre Fehlschlag-Regel (Kick, Jail oder Sperre), ebenso die [Frist vor dem Kick](#timeout). Das Zurückschicken wird in seiner Akte als Sanktion „**Zurück zum Captcha**“ festgehalten.

Dafür ist die Berechtigung **Mitglieder timeouten** nötig, und RaidProtect braucht **Rollen verwalten** und **Mitglieder kicken**. Das Zurückschicken wird abgelehnt für den Server-Eigentümer, für ein Mitglied, dessen höchste Rolle auf Ihrer Höhe oder darüber liegt, für ein Mitglied, das bereits in der Verifizierung ist, und für ein Mitglied im Jail: Heben Sie zuerst sein Jail auf, sonst würde ihm das Bestehen des Captchas den Zugang zurückgeben, den das Jail ihm nimmt.

### Bypass des Captchas {#bypass}

Verwenden Sie den Befehl: ```/bypass captcha [@user]```

Ersetzen Sie `[@user]` durch die gewünschte [Kennung](../guides/id.mdx); diese Person hat dann 10 Minuten Zeit, dem Server beizutreten, ohne das Captcha lösen zu müssen. Ist der Benutzer bereits anwesend, wird das Captcha automatisch gelöst. Sie können den Befehl auch ohne Angabe eines Benutzers verwenden, um die aktuelle Liste der Bypass-Benutzer anzuzeigen.

:::tip Für wen?
Für eine vertrauenswürdige Person, die ohne Wartezeit eintreten soll: einen Partner, einen Gast, einen gerade angeworbenen Moderator. Sagen Sie ihr, dass sie innerhalb von 10 Minuten nach dem Befehl beitreten soll.
:::

## 🤝 Captcha und Anti-Raid, gemeinsam besser {#raid}

Das Captcha arbeitet mit den anderen Schutzmaßnahmen für Neuzugänge zusammen:
- **[Auto RaidMode](./raid-mode.md#action):** Mit der Aktion „**Zum Captcha schicken**“ durchlaufen die Neuankömmlinge einer Welle das Captcha, statt gekickt zu werden. Mit „**Captcha während des Raids eingefroren**“ warten sie hinter dem Captcha und durchlaufen es nach der Welle.
- **[Mindestalter des Kontos](./onboarding.md#minage):** Die Aktion „**Am Eingang festhalten**“ blockiert ein zu junges Konto an einem Captcha, das es erst lösen kann, wenn das Alter erreicht ist.
- **[DISCON](./discon.md#captcha):** Ab Stufe 4 wird das Captcha aktiviert, falls es konfiguriert ist, auch wenn Sie es deaktiviert hatten. Ab Stufe 3 gilt es für alle Neuankömmlinge, unabhängig von seinem Auslöser.

## Häufig gestellte Fragen {#faq}

### Wie viel Zeit hat man, um das Captcha zu lösen?

Das Mitglied hat standardmäßig 3 Versuche (1 bis 10) und standardmäßig 30 Sekunden, um das Puzzle zu lösen (deaktivierbar, bis zu 5 Minuten), gezählt ab der ersten Aufgabe. Standardmäßig gilt keine Kick-Frist, aber Sie können eine von bis zu 1 Stunde einstellen (24 Stunden mit [Premium](/de/premium)).

### Was passiert, wenn ein Mitglied das Captcha nicht besteht?

Sind seine Versuche aufgebraucht, wird es vom Server gekickt oder ins Jail gesteckt oder 10 Minuten gesperrt, bevor es es erneut versuchen kann, wenn Sie das gewählt haben. Jeder aufgebrauchte Zyklus wird beim Mitglied vermerkt, auch wenn es den Server verlässt, nach einem verpatzten Versuch ebenso wie bei aufgebrauchten Versuchen: Scheitert es ein zweites Mal innerhalb von 24 Std., wird das Captcha für 24 Std. verriegelt, und es kann es nicht mehr versuchen, auch nicht durch Verlassen und erneutes Beitreten. Ein bestandenes Captcha hebt die Verriegelung auf. Siehe die [24-Std.-Verriegelung](#lock).

### Werden nicht verifizierte Mitglieder automatisch gekickt?

Nicht bei einem neuen Captcha: Die Frist vor dem Kick ist standardmäßig deaktiviert. Nicht verifizierte Mitglieder bleiben ohne Zugang zu den Kanälen auf dem Server. Stellen Sie eine Frist vor dem Kick ein oder sperren Sie die DMs des Servers, damit sie Ihren Mitgliedern nicht privat schreiben. Mit Premium erinnert die [Erinnerung an nicht Verifizierte](#reminder) sie daran, sich zu verifizieren.

### Und wenn ein Mitglied die Activity nicht öffnen kann?

Es erhält einen Link, um dieselbe Prüfung in seinem Browser durchzuführen, wobei es sich mit Discord anmeldet. Siehe [Wenn sich die Activity nicht öffnet](#fallback).

### Meine Mitglieder weigern sich, die Activity zu öffnen. Was tun?

Stellen Sie den Status des Captchas auf „**Tastenfeld in Discord (nicht empfohlen)**“: Die Aufgabe wird zu einem Code, der auf einem Tastenfeld eingetippt wird, ohne Discord zu verlassen. Das Tastenfeld ist weniger sicher als die Activity und erkennt keine Zweitkonten. Siehe [Das Tastenfeld in Discord](#keypad).

### Kann man das Captcha nur während eines Raids aktivieren?

Ja. Stellen Sie seinen Auslöser auf **Automatisch** und die Aktion des Auto RaidMode auf „**Zum Captcha schicken**“ oder „**Captcha während des Raids eingefroren**“. In der übrigen Zeit treten die Neuankömmlinge direkt bei.

### Muss man die Discord-Community aktivieren, um das Captcha zu nutzen?

Nein, das Captcha funktioniert ohne die Community. Ist sie aktiviert, prüfen Sie, dass der Verifizierungskanal zu den Standardkanälen des [Onboarding-Prozesses](../guides/onboarding.md) gehört.

### Kann man ein Mitglied vom Captcha ausnehmen?

Ja, mit dem Befehl `/bypass captcha [@user]`. Das Mitglied hat 10 Minuten Zeit, ohne Lösen des Captchas beizutreten, und ist es bereits anwesend, wird das Captcha automatisch gelöst.

### Kann man die Rolle @Nicht verifiziert und den Kanal #verifizierung umbenennen?

Ja, Sie können sie frei umbenennen. Löschen Sie sie nicht, denn RaidProtect braucht sie, damit das Captcha funktioniert, und konfiguriert ihre Berechtigungen automatisch.
