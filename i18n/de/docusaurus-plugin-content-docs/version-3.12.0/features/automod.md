---
title: Automod
description: "Der Automod von RaidProtect stellt die Filter des AutoMod von Discord ein (Erwähnungsspam, Spam, markierte Wörter) und entfernt automatisch Betrugsbilder, Dateien mit abgelehnten Endungen und Verweise auf andere Discord-Server: Einladungen, weitergeleitete Nachrichten, Kanal- oder Event-Links und Server-Tags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Der **Automod** von RaidProtect bündelt die Filter, die unerwünschte Inhalte automatisch entfernen, sobald sie gepostet werden. Jeder Filter hat seine eigene Sanktion für den Autor der Nachricht.

Die Filter werden in der Reihenfolge Dateien, Bilder, dann Andere Server angezeigt.

So öffnen Sie ihn:

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**Automod**“ auf „**Konfigurieren**“.

<Settings start="automod" />

:::tip
Solange ein Filter deaktiviert ist, weist der untere Teil seines Bildschirms darauf hin: „**Der Filter ist deaktiviert**: Die Regeln oben werden nicht angewendet“, mit einer Schaltfläche „**Aktivieren**“.
:::

## 🛡️ Filter von Discord {#discord}

Die **Filter von Discord** sind die drei Filter des AutoMod von Discord, eingestellt über RaidProtect. Discord wendet sie selbst an: Die Nachricht wird blockiert, bevor sie gesendet wird, und niemand sieht sie.

- **Erwähnungsspam**: Blockiert eine Nachricht, die zu viele Mitglieder und Rollen auf einmal erwähnt.
- **Spam**: Blockiert Nachrichten, die Discord als Spam erkennt. Was Spam ist, entscheidet Discord allein.
- **Markierte Wörter**: Blockiert die Wörter aus den Listen, die Discord aktuell hält.

Um sie zu öffnen, klicken Sie im Automod neben „**Filter von Discord**“ auf „**Konfigurieren**“ und wählen Sie dann einen Filter. Jeder Filter wird mit seinem Schalter aktiviert. Ein noch nie eingestellter Filter startet deaktiviert.

:::warning
RaidProtect benötigt die Berechtigung **Server verwalten**, um die AutoMod-Regeln von Discord zu erstellen und zu ändern.
:::

### Erwähnungsspam {#discord-mentions}

- „**Erwähnungen pro Nachricht**“: Wählen Sie höchstens 5, 10, 15, 20, 30 oder 50 Erwähnungen pro Nachricht (standardmäßig 20) oder klicken Sie auf „**Benutzerdefiniert**“ für eine beliebige Zahl von 1 bis 50. Jedes Mitglied und jede Rolle zählt einmal.
- „**Erkennung von Erwähnungs-Raids**“: Discord erkennt auch Erwähnungen, die in einem Schwall über mehrere Nachrichten gesendet werden. Sie ist standardmäßig aktiviert.

### Markierte Wörter {#discord-words}

- „**Listen von Discord**“: Kreuzen Sie die zu blockierenden Listen an, „**Obszönitäten**“, „**Sexuelle Inhalte**“ und „**Beleidigungen und Schimpfwörter**“. Die letzten beiden sind standardmäßig angekreuzt.
- „**Erlaubte Wörter**“: Wörter, die nie blockiert werden, auch wenn sie in einer Liste stehen. Ein Wort pro Zeile oder durch Kommas getrennt, höchstens 60 Zeichen pro Wort und höchstens 1 000 Wörter. Die Platzhalter `*` von Discord werden akzeptiert.

### Gemeinsame Einstellungen {#discord-common}

Jeder Filter hat seine eigenen Einstellungen:

| Einstellung | Wirkung |
|---|---|
| „**Ausnahmen**“ | Die Rollen (höchstens 20) und die Kanäle oder Kategorien (höchstens 25), die der Filter durchlässt. Eine Kategorie umfasst alle ihre Kanäle. Discord erlaubt es nicht, ein einzelnes Mitglied auszunehmen. |
| „**Nachricht an den Verfasser**“ | Die Nachricht, die Discord dem Verfasser der blockierten Nachricht anzeigt. Lassen Sie das Feld leer, um keine anzuzeigen. |
| „**Alarmkanal**“ | Der Kanal, in dem Discord einen Alarm mit der blockierten Nachricht postet. Ohne Kanal gibt es keinen Alarm. |
| „**Sanktion**“ | Die RaidProtect-Sanktion, die verhängt wird, wenn Discord eine Nachricht blockiert: Verwarnung, Timeout (standardmäßig 10 Minuten), Mute, Jail, Kick, Softban oder Bann. „**Keine, nur die Nachricht wird blockiert**“ sanktioniert nicht. |

Die Änderungen gehen an Discord, wenn Sie speichern.

### Bereits in Discord erstellte Regeln {#discord-existing}

Discord akzeptiert pro Server nur einen Filter jedes Typs. Wenn Sie in den Servereinstellungen schon einen eingestellt haben, übernimmt RaidProtect ihn mit seinen Einstellungen und seinem Namen: Es ändert ihn, es ersetzt ihn nie.

## 🖼️ Betrugsbilder {#images}

Der Filter **Bilder** löscht bekannte Betrugsbilder (Krypto-Betrug, gefälschte Giveaways, gefälschte Casino-Werbung) und sanktioniert ihren Autor. Er ist **standardmäßig aktiv**, ohne jede Konfiguration.

Alle Details, die Sanktion und der Bilderkatalog stehen auf der Seite [Betrugsbilder](./scam-images.md).

## 🔗 Andere Server {#servers}

Der Filter **Andere Server** kontrolliert alles, was auf andere Discord-Server verweist: **Einladungen**, **weitergeleitete Nachrichten**, **Kanallinks** und **Event-Links** sowie die von Ihren Mitgliedern angezeigten **Server-Tags**. Er blockiert wilde Werbung und konkurrierende oder bösartige Server, ohne Ihre Partner zu beeinträchtigen.

### Wie funktioniert es? {#servers-working}

Drei Verhaltensweisen lassen sich getrennt einstellen, jeweils in einem dieser Modi:

- „**Deaktiviert**“: Es wird nichts gefiltert.
- „**Sperrliste**“: Die Server der Liste werden abgelehnt, alle anderen kommen durch.
- „**Zulassungsliste**“: Nur die Server der Liste kommen durch, alle anderen werden abgelehnt.

| Verhalten | Was bei einer Ablehnung geschieht |
|---|---|
| **Einladung** | Die Nachricht mit der Einladung wird gelöscht. Auch `ptb.`- und `canary.`-Links zählen, und Einladungen, die in einem Embed, einer Komponente oder einer weitergeleiteten Nachricht versteckt sind, werden gelesen, ebenso nachträglich bearbeitete Nachrichten. |
| **Weitergeleitete Nachricht oder Kanallink** | Die von diesem Server weitergeleitete Nachricht oder die Nachricht mit einem Link zu einem seiner Kanäle oder Events wird gelöscht. |
| **Angezeigter Server-Tag** | Das Mitglied wird mit der [Jail-Rolle](./sanctions.mdx#jail) in **Quarantäne** gesetzt. Sie wird aufgehoben, sobald es den Tag entfernt. |

Ihr eigener Server kommt immer durch, mit jeder seiner Einladungen, und Ihr Team (Berechtigungen **Server verwalten** oder **Nachrichten verwalten**) wird nie erfasst. Die Einladungen und Tags der RaidProtect-Server kommen ebenfalls immer durch.

### Konfiguration {#servers-config}

1. Klicken Sie im Automod neben „**Andere Server**“ auf „**Konfigurieren**“.
2. Aktivieren Sie den Filter mit dem Schalter oben rechts und wählen Sie dann für jedes Verhalten einen Modus.

<Settings start="serverRefs" />

#### Freundes- und Gruppeneinladungen <span className="badge-premium">Premium</span> {#servers-private}

Eine Freundes- oder private Gruppeneinladung führt zu keinem Server. Unten auf dem Bildschirm der [Listen](#servers-lists) regelt die Auswahl „**Freundes- und Gruppeneinladungen**“ ihr Schicksal separat, sobald der Modus „**Einladung**“ nicht auf „**Deaktiviert**“ steht:

- „**Liste folgen**“ *(Standard)*: Mit Sperrliste sind sie erlaubt, mit Zulassungsliste werden sie gelöscht.
- „**Immer erlaubt**“: akzeptiert, unabhängig von der Liste.
- „**Immer gelöscht**“: gelöscht, unabhängig von der Liste.

Ohne Premium folgen sie immer der Liste.

:::tip
Wenn Sie den Bildschirm eines Filters verlassen, den Sie geändert, aber nicht aktiviert haben, schlägt RaidProtect Ihnen vor, ihn vor dem Verlassen zu aktivieren („**Deaktiviert lassen**“ ist vorausgewählt).
:::

### Sanktion {#servers-sanction}

Jede abgelehnte Nachricht wird gelöscht. Wählen Sie unter „**Sanktion für gelöschte Nachrichten**“ zusätzlich eine Sanktion für ihren Autor oder „**Nur Nachricht löschen**“. Bei einem Timeout, Mute, Jail oder Bann wählen Sie außerdem die Dauer.

Die Sanktion wird höchstens einmal pro Minute und Mitglied angewendet: Ein Mitglied, das mehrere Einladungen hintereinander einfügt, wird nur einmal sanktioniert.

Hat der [AutoMod von Discord](./anti-spam.mdx#automod) die Nachricht bereits blockiert, gibt es nichts zu löschen: Wir wenden unsere Sanktion nur an, wenn sie schwerer ist als die von Discord.

### Ausnahmen {#servers-ignored}

Der Bildschirm „**Ausnahmen**“ fasst zusammen, was der Filter immer durchlässt, höchstens 25 pro Auswahl:

- „**Ignorierte Kanäle und Kategorien**“: zum Beispiel Ihr Partnerschaftskanal. Keine Nachricht aus diesen Kanälen, ihren Threads oder den Kanälen dieser Kategorien wird gelöscht oder sanktioniert. Auch Ankündigungskanäle und Foren können gewählt werden.
- „**Ignorierte Rollen**“: Keine Nachricht eines Mitglieds, das eine dieser Rollen trägt, wird gelöscht oder sanktioniert.
- „**Ignorierte Mitglieder**“: Keine Nachricht dieser Mitglieder wird gelöscht oder sanktioniert. Praktisch für ein Mitglied Ihres Teams, das die Einladungen Ihrer Partner postet, ohne die Berechtigung „Nachrichten verwalten“ zu haben.

Die Prüfung des angezeigten **Server-Tags** bleibt in den ignorierten Kanälen aktiv: Sie betrifft das Mitglied, nicht den Kanal, in dem es schreibt.

### Serverlisten {#servers-lists}

Die Listen haben ihren eigenen Bildschirm: Klicken Sie auf dem Bildschirm des Filters neben „**Listen**“ auf „**Konfigurieren**“. Er vereint von oben nach unten die Sperrliste und ihre zwei Schalter, die Zulassungsliste und ihre zwei Schalter, dann die [Freundes- und Gruppeneinladungen](#servers-private).

Jede Liste hat ihre eigene Auswahl, „**Sperrliste**“ und „**Zulassungsliste**“, mit der Anzahl der enthaltenen Server. Eine zweite Auswahl zeigt die Fortsetzung der Liste ab 25 Servern.

1. Wählen Sie in der Auswahl der Liste „**Server hinzufügen**“.
2. Fügen Sie eine oder mehrere noch gültige Einladungen ein (z. B. `discord.gg/beispiel`), getrennt durch Kommas, Leerzeichen oder Zeilenumbrüche: Name und ID jedes Servers werden daraus gelesen. Eine ID allein wird nicht akzeptiert. Eine ungültige oder abgelaufene Einladung wird gemeldet, ohne die anderen zu blockieren.

Ein bereits vorhandener Server wechselt einfach die Liste. Um Server zu entfernen, wählen Sie sie in der Auswahl ihrer Liste aus.

**Grenzen:** 25 Server pro Liste, 50 pro Liste mit [Premium](/de/premium). Ohne Premium ist die zweite Auswahl ausgegraut und kündigt die 25 zusätzlichen Plätze an; ein Server, der wieder kostenlos wird, behält seine Einträge.

#### Schalter der Listen {#servers-switches}

Vier Schalter ergänzen die Listen, ohne dort Platz zu belegen. Jeder liest sich wie ein Eintrag seiner Liste: „**Einbeziehen**“ fügt ihn hinzu, „**Entfernen**“ nimmt ihn heraus. Unter der Sperrliste:

- „**18+-Server**“: lehnt Einladungen zu einem Server ab, den Discord als 18+ markiert.
- „**Server mit weniger als 1.000 Mitgliedern**“: lehnt Einladungen zu kleinen Servern ab.

Unter der Zulassungsliste:

- „**Verifizierte Server**“: akzeptiert Einladungen zu einem von Discord verifizierten Server (Marken, Publisher, Creator) und zu den offiziellen Discord-Servern wie Discord Town Hall und Discord Developers.
- „**Server mit mehr als 10.000 Mitgliedern**“: akzeptiert Einladungen zu großen Servern.

Die Schalter der Sperrliste wirken nur, wenn „**Einladung**“ auf Sperrliste steht, und die der Zulassungsliste nur, wenn es auf Zulassungsliste steht (die verifizierten Server gelten auch für die anderen Verhaltensweisen, die auf Zulassungsliste stehen). Ein wirkungsloser Schalter zeigt das unter seinem Namen an. Weitergeleitete Nachrichten, Kanallinks und Tags tragen nur die ID des Servers: Die Mitgliederschwellen und 18+ betreffen sie nicht. Ihr Server und die Server von RaidProtect werden immer durchgelassen.

Mit [Premium](/de/premium) lassen sich die beiden Mitgliederschwellen anpassen: Die Schaltfläche „**Konfigurieren**“ ersetzt „**Einbeziehen**“ und öffnet ein Fenster, in dem Sie den Schalter ankreuzen und die Mitgliederzahl eingeben (bis zu 1.000.000). Bleibt das Feld leer, nimmt die Schwelle wieder ihren Standardwert an: 1.000 für kleine Server und 10.000 für große.

:::tip
Um nur die Einladungen Ihrer Partner zuzulassen, stellen Sie „**Einladung**“ auf „**Zulassungsliste**“ und fügen Sie Ihre Partner der Zulassungsliste hinzu. Eine leere Zulassungsliste lehnt alle Einladungen zu anderen Servern ab.
:::

### Logs {#servers-logs}

Jede Sanktion und jede Quarantäne wird in Ihren [Moderationslogs](./moderation.mdx#logs) festgehalten, mit dem betroffenen Server und Kanal. Eine ohne Sanktion gelöschte Nachricht („**Nur Nachricht löschen**“) wird ebenfalls festgehalten. Die Sanktionen erscheinen im [Sanktionsverlauf](./sanctions.mdx) mit den Gründen „Einladung zu einem Server abgelehnt“, „Freundes- oder Gruppeneinladung abgelehnt“ (Premium), „Weitergeleitete Nachricht oder Kanallink eines Servers abgelehnt“ oder „Tag eines Servers abgelehnt“.

## 📎 Dateiendungen {#files}

Der Filter **Dateiendungen** löscht Dateien, deren Endung abgelehnt wird. Sie können bestimmte Endungen sperren (Sperrliste) oder nur bestimmte zulassen (Zulassungsliste), auf dem ganzen Server oder Kanal für Kanal. Ihr Team (Berechtigungen **Server verwalten** oder **Nachrichten verwalten**) wird nie erfasst.

Auch die Dateien einer weitergeleiteten Nachricht zählen, und ein Thread folgt den Regeln seines Kanals.

### Konfiguration {#files-config}

1. Klicken Sie im Automod neben „**Dateien**“ (dem Filter Dateiendungen) auf „**Konfigurieren**“.
2. Aktivieren Sie den Filter mit dem Schalter oben rechts.
3. Wählen Sie unter „**Ganzer Server**“ einen Modus: „**Deaktiviert**“, „**Sperrliste**“ oder „**Zulassungsliste**“.
4. Kreuzen Sie **Gruppen** an (Ausführbare Dateien, Bilder, Videos, Audio, Archive, Dokumente) und/oder geben Sie weitere Endungen durch Kommas getrennt ein, zum Beispiel `exe, msi`. Der Punkt ist optional. Eine Regel akzeptiert höchstens 50 freie Endungen, zusätzlich zu den Gruppen.

<Settings start="files" />

:::warning
Eine Zulassungsliste ohne Endung akzeptiert keine Datei: Jede gesendete Datei wird gelöscht.
:::

### Regeln pro Kanal und pro Kategorie {#files-channels}

Wählen Sie im Menü „**Kanal hinzufügen, bearbeiten oder entfernen**“ den Eintrag „**Kanal hinzufügen**“, um einem Kanal, einem Thread oder einer Kategorie eine Regel zu geben, oder einen bereits eingestellten Kanal, um seine Regel zu ändern. Um eine Regel zu entfernen, wählen Sie den Modus „**Löschen**“. Eine Kategorieregel gilt für alle ihre Kanäle.

Die Regeln addieren sich, außer bei einer Endung, die von mehreren Regeln genannt wird: Dann entscheidet die **genaueste** Regel (Kanal, dann Kategorie, dann Server). Zum Beispiel kommt eine in einem Kanal erlaubte `.exe` trotz der Sperrliste des Servers durch. Eine Endung, die keine Regel nennt, kommt durch alle Regeln.

| | Kostenlos | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Regeln pro Kanal** | 1 (der erste eingestellte Kanal) | 20 Kanäle oder Kategorien |
| **Kategorieregel** | Nein | Ja |

Ohne Premium werden die überzähligen Regeln behalten, sind aber inaktiv.

### Beschädigte Dateien {#files-disguised}

Eine umbenannte Datei, die sich als Bild oder Video ausgibt (eine in `.png` umbenannte `.exe`), wird erkannt: Discord kann sie nicht als echtes Bild lesen. Eine Zulassungsliste lehnt sie immer ab. Die Option „**Beschädigte Dateien immer ablehnen**“ löscht sie auch in allen Kanälen, selbst ohne Zulassungsliste.

### Sanktion {#files-sanction}

Jede abgelehnte Datei wird mit ihrer Nachricht gelöscht. Wählen Sie unter „**Sanktion für gelöschte Nachrichten**“ zusätzlich eine Sanktion für ihren Autor oder „**Nur Nachricht löschen**“. Die Sanktion wird höchstens einmal pro Minute und Mitglied angewendet.

Jede gelöschte Nachricht wird in Ihren [Moderationslogs](./moderation.mdx#logs) festgehalten, mit der Datei, dem Kanal und der betroffenen Endung. Die Sanktionen erscheinen im [Sanktionsverlauf](./sanctions.mdx) mit dem Grund „Datei mit abgelehnter Endung“.

### Ausnahmen {#files-ignored}

Klicken Sie unten auf dem Bildschirm neben „**Ausnahmen**“ auf „**Bearbeiten**“, um die Rollen und Mitglieder zu wählen, deren Dateien immer durchkommen, höchstens 25 pro Menü. Geben Sie einem Kanal stattdessen [seine eigene Regel](#files-channels).

## Häufig gestellte Fragen {#faq}

### Können meine Partner weiterhin ihre Einladung teilen?

Ja. Fügen Sie sie der Zulassungsliste des Filters „Andere Server“ hinzu oder lassen Sie sie außerhalb der Sperrliste. Sie können auch [den Kanal ignorieren](#servers-ignored), in dem Sie Ihre Partnerschaften veröffentlichen.

### Was passiert, wenn ein Mitglied den abgelehnten Tag entfernt?

Seine Quarantäne wird automatisch aufgehoben.

### Werden Moderatoren gefiltert?

Nein. Mitglieder mit der Berechtigung „Server verwalten“ oder „Nachrichten verwalten“ werden vom Filter „Andere Server“ nie erfasst.
