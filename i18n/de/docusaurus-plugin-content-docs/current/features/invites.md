---
title: Einladungen
description: "Der Befehl /invites von RaidProtect zeigt die Einladungen Ihres Discord-Servers im Verhältnis zum Limit von 1.000 mit ihren Statistiken an, erstellt erweiterte Einladungen und hält den Server unter dem Limit."
---

Discord erlaubt höchstens **1.000 Einladungen** pro Server: Ist diese Zahl erreicht, kann niemand mehr eine erstellen, weder Ihre Mitglieder noch Ihre Partner. Der Befehl `/invites` zeigt Ihnen, wo Ihr Server steht, wer die Einladungen erstellt und welche wirklich genutzt werden, und erstellt Einladungen mit Einstellungen, die Discord in seiner Oberfläche nicht anbietet.

Verwenden Sie den Befehl: ```/invites```

Die Antwort ist ephemer: Nur Sie sehen sie, und niemand wird darin erwähnt. Der Befehl erfordert standardmäßig die Berechtigung **Server verwalten**, und RaidProtect braucht sie ebenfalls, um die Einladungen zu lesen.

## 📊 Statistiken der Einladungen {#stats}

Das Panel „**Einladungen des Servers**“ zeigt die Anzahl der Einladungen des Servers von 1.000 an. Nähert sich der Server dem Limit oder hat er es erreicht, weist ein Hinweis darauf hin und erinnert daran, unnötige Einladungen unter Servereinstellungen > Einladungen zu löschen.

Darunter schlüsselt der Abschnitt „**Statistiken**“ auf:

| Statistik | Was sie zeigt |
|---|---|
| „**Ablauf**“ | Den Anteil der Einladungen ohne Ablauf als Anzeige, die Anzahl der Einladungen mit und ohne Ablauf und wie viele innerhalb von 24 Stunden ablaufen. |
| „**Verwendungen**“ | Den Anteil der bereits verwendeten Einladungen als Anzeige, die Gesamtzahl der Verwendungen und die Anzahl der nie verwendeten Einladungen. |
| „**Am häufigsten verwendet**“ | Die 3 am häufigsten verwendeten Einladungen mit ihrer Anzahl an Verwendungen und ihrem Ersteller. Die eigene URL erscheint dort, sobald sie mindestens einmal verwendet wurde. |
| „**Häufigste Ersteller**“ | Die 3 Mitglieder, die die meisten Personen auf den Server gebracht haben. Jede Zeile nennt beide Zahlen: fett die der Rangliste, in Klammern die andere. Die Schaltfläche neben dem Titel sortiert entweder „**Nach eingeladenen Personen**“ *(Standard, die Summe der Verwendungen ihrer Einladungen)* oder „**Nach Einladungen**“, die sie erstellt haben. |

### Diagramm über 15 Tage {#chart}

Ein Diagramm zeigt die an jedem Tag der letzten 15 Tage erstellten Einladungen mit der Gesamtzahl, dem Zeitraum und dem Tag der Spitze. Es wird aus dem Audit-Log von Discord gelesen, daher zählen auch inzwischen gelöschte Einladungen. Ohne die Berechtigung **Audit-Log anzeigen** sieht RaidProtect nur die noch aktiven Einladungen, und das Diagramm weist darauf hin.

:::tip
Viele Einladungen ohne Ablauf, die nie verwendet wurden? Genau sie füllen das Limit. Löschen Sie sie unter Servereinstellungen > Einladungen und erstellen Sie stattdessen Einladungen, die ablaufen. Das [automatische Limit](#auto-limit) übernimmt das für Sie.
:::

## ➕ Eine Einladung erstellen {#create}

Die Schaltfläche „**Einladung erstellen**“ neben dem Titel des Panels öffnet einen Editor. Stellen Sie die Einladung mit seinen Menüs ein und klicken Sie dann auf „**Erstellen**“.

| Einstellung | Auswahl |
|---|---|
| „**Kanal**“ | Der Kanal, in dem die Eingeladenen ankommen: Text-, Ankündigungs-, Sprach-, Stage-, Forum- oder Medienkanal. |
| „**Ablauf**“ | 30 Minuten, 1 Stunde, 6 Stunden, 12 Stunden, 1 Tag, 7 Tage *(Standard)* oder Nie, oder „**Benutzerdefiniert**“: eine Dauer von 1 Minute bis 7 Tagen, zum Beispiel `2h30m` oder `3d`. |
| „**Max. Verwendungen**“ | Unbegrenzt *(Standard)*, 1, 5, 10, 25, 50 oder 100 Verwendungen, oder „**Benutzerdefiniert**“: eine Zahl von 1 bis 100. |
| „**Rollen beim Beitritt**“ | Die Rollen, die ein Mitglied erhält, das über diese Einladung beitritt. |
| „**Befristete Mitgliedschaft**“ | Ist sie aktiviert, wird ein über diese Einladung beigetretenes Mitglied gekickt, wenn es die Verbindung trennt, außer es hat in der Zwischenzeit eine Rolle erhalten. |
| „**Nutzerliste**“ | Optional: Nur diese Nutzer können die Einladung verwenden. Sie wird beim Klick auf „**Erstellen**“ ausgefüllt. |

**Nutzerliste:** Fügen Sie in dem Fenster, das sich beim Erstellen öffnet, durch Kommas getrennte [IDs](../guides/id.mdx) ein oder hängen Sie eine `.csv`- oder `.txt`-Datei mit einer ID pro Zeile an, auch für Nutzer, die nicht auf dem Server sind. Lassen Sie das Feld leer, damit alle die Einladung verwenden können. Discord wendet die Liste im Hintergrund an: Es kann einen Moment dauern, bis sie wirkt.

Sobald die Einladung erstellt ist, fasst RaidProtect ihre Einstellungen zusammen: Kanal, Ablauf, Verwendungen, Rollen und Nutzerliste.

:::warning Abgelehnte Rollen
Eine Einladung vergibt nie eine Rolle mit einer sensiblen Berechtigung (Administrator, Verwaltung, Moderation…), selbst wenn der Eigentümer sie erstellt: Das [Sicherheitsaudit](./audit.md) würde eine solche Einladung sofort melden. Der Editor lehnt die Rolle ab und nennt die betroffenen Berechtigungen.
:::

:::info
Um eine Einladung zu erstellen, brauchen Sie die Berechtigung **Einladung erstellen** im gewählten Kanal, und RaidProtect ebenfalls. Die Schaltfläche ist ausgegraut, wenn der Server 1.000 Einladungen erreicht hat.
:::

## 🔢 Automatisches Limit <span className="badge-premium">Premium</span> {#auto-limit}

Sind die 1.000 Einladungen erreicht, kann niemand mehr eine erstellen: weder das Mitglied, das einen Freund in seinen Sprachkanal holen will, noch Ihr Team, noch Ihre Partner. Das automatische Limit hält den Server unter den 1.000 von Discord: Jeder kann weiterhin eine Einladung erstellen, wenn er eine braucht, ohne dass jemand aufräumen muss.

Wählen Sie im Panel von `/invites` das Limit in der Auswahl des Abschnitts „**Automatisches Limit**“: „**Deaktiviert**“ *(Standard)*, höchstens 999, 990 oder 950 Einladungen.

Oberhalb des Limits löscht jede neue Einladung eine alte, egal ob sie mit `/invites`, über Discord oder von einem anderen Bot erstellt wurde:

- **die ältesten und am wenigsten verwendeten gehen zuerst.** Eine 300 Tage alte, nie verwendete Einladung geht lange vor einer gleich alten Einladung, die 50-mal verwendet wurde;
- **nie gelöscht werden**: die eigene URL, eine Einladung, die jünger als ein Tag ist, die Einladung von RaidProtect für Ihren Server und die gerade erstellte.

Jede Löschung wird im Audit-Log von Discord festgehalten. Wenn Sie einen Kanal für die [Logs](./logs.md) des Servers haben, fasst RaidProtect dort jeden Durchgang zusammen: die gelöschten Einladungen und wie viele über dem Limit bleiben, weil es nicht genug ältere Einladungen gibt.

:::tip
Der Server liegt bereits über dem gewählten Limit? Das Panel zeigt es an: Bei der nächsten Erstellung löscht RaidProtect die ältesten und am wenigsten verwendeten Einladungen, um wieder darunter zu kommen.
:::

:::warning
Ohne die Berechtigung **Server verwalten** kann RaidProtect keine Einladung löschen, und das Panel weist darauf hin.
:::

## 🛡️ Anti-Spam für Einladungen {#antispam}

Ein Mitglied, das in kurzer Zeit zu viele Einladungen erstellt, wird sanktioniert, und die Einladungen der Serie werden gelöscht. Die Einstellung öffnet sich über `/invites` oder über den Anti-Spam in `/settings`: siehe [Anti-Spam für Einladungen](./anti-spam.mdx#invites).

## 🧹 Prune der Einladungen <span className="badge-experiment">Experiment</span> {#prune}

Der Prune wird auf einigen Servern getestet. Die Schaltfläche „**Prune**“ unter dem Panel löscht auf einmal die Einladungen, die **alle** gewählten Bedingungen erfüllen:

| Bedingung | Was sie erfasst |
|---|---|
| „**Ersteller der Einladung**“ | „**Hat den Server verlassen**“, „**Ohne jede Rolle**“ oder „**Ohne eine Rolle aus einer Liste**“: Wählen Sie dann die Rollen. Standardmäßig „**Ersteller egal**“. |
| „**Kanal der Einladung**“ | Nur die Einladungen in diesen Kanal. |
| „**Nie verwendet**“ | Die Einladungen, die nie verwendet wurden. |
| „**Ohne Ablauf**“ | Die Einladungen, die nie ablaufen. |
| „**Befristet**“ | Die Einladungen mit befristeter Mitgliedschaft. |
| „**Alter und Verwendungen**“ | Die Einladungen, die älter als eine Anzahl von Tagen sind oder öfter als eine bestimmte Anzahl verwendet wurden. |

„**Vorschau**“ zählt die betroffenen Einladungen und zeigt einige davon mit ihrem Ersteller, ihren Verwendungen und ihrem Kanal. Nichts wird gelöscht, bevor Sie auf „**N Einladungen löschen**“ klicken. Die Löschung läuft weiter, auch wenn Sie die Nachricht schließen: Die Zusammenfassung erscheint in der Nachricht und in den Logs des Servers. Die eigene URL wird nie gelöscht.

| | Kostenlos | <span className="badge-premium">Premium</span> |
|---|---|---|
| Häufigkeit | Ein Prune pro Woche | Ein Prune pro Tag |
| Einladungen pro Prune | Höchstens 100: die am wenigsten verwendeten, dann die ältesten | Unbegrenzt |

## Häufig gestellte Fragen {#faq}

### Was passiert, wenn ein Server 1.000 Einladungen erreicht?

Discord lehnt jede neue Einladung ab: Weder Ihre Mitglieder noch Ihr Team noch Ihre Partner können eine erstellen, solange Sie keine gelöscht haben. `/invites` warnt Sie, wenn das Limit näher rückt. Löschen Sie unnötige Einladungen unter Servereinstellungen > Einladungen oder aktivieren Sie das [automatische Limit](#auto-limit), um es nie wieder zu erreichen.

### Warum zeigt das Diagramm die gelöschten Einladungen nicht an?

RaidProtect liest sie aus dem Audit-Log von Discord, wofür die Berechtigung **Audit-Log anzeigen** nötig ist. Ohne sie werden nur die noch aktiven Einladungen gezählt.

### Kann man eine Einladung bestimmten Personen vorbehalten?

Ja: Füllen Sie beim Erstellen die Nutzerliste mit ihren IDs aus oder hängen Sie eine Datei an. Nur diese Nutzer können mit dieser Einladung beitreten.

### Bleiben die Einladungen eines gebannten Mitglieds aktiv?

Ja, solange niemand sie löscht: Über sie kommen weiterhin Leute auf den Server. RaidProtect kann [die Einladungen eines sanktionierten Mitglieds löschen](./sanctions.mdx#delete-invites), auf Anfrage oder, mit Premium, nach jeder Sanktion Ihrer Wahl.

### Wie prüft man eine Einladung eines anderen Servers?

Verwenden Sie [`/inviteinfo`](./utilities.mdx#inviteinfo): Der Befehl analysiert eine Einladung, bevor Sie darauf klicken.
