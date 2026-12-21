---
title: Automod
description: "Der Automod von RaidProtect stellt den AutoMod von Discord ein (Erwähnungsspam, Spam, markierte Wörter, Ihre eigenen Wörter, Regex, fertige Regeln, Namen der Mitglieder) und entfernt automatisch Betrugsbilder, Dateien mit abgelehnten Endungen und Verweise auf andere Discord-Server: Einladungen, weitergeleitete Nachrichten, Kanal- oder Event-Links und Server-Tags."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Der **Automod** von RaidProtect bündelt die Filter, die unerwünschte Inhalte automatisch entfernen, sobald sie gepostet werden. Jeder Filter hat seine eigene Sanktion für den Autor der Nachricht.

Die Filter werden in der Reihenfolge Bilder, Dateien, Nachrichten, Andere Server, Mitgliederprofile, dann Filter von Discord angezeigt.

So öffnen Sie ihn:

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**Automod**“ auf „**Konfigurieren**“.

<Settings start="automod" />

:::tip
Solange ein Filter deaktiviert ist, weist der untere Teil seines Bildschirms darauf hin: „**Der Filter ist deaktiviert**: Die Regeln oben werden nicht angewendet“, mit einer Schaltfläche „**Aktivieren**“.
:::

## 🖼️ Betrugsbilder {#images}

Der Filter **Bilder** löscht bekannte Betrugsbilder (Krypto-Betrug, gefälschte Giveaways, gefälschte Casino-Werbung) und sanktioniert ihren Autor. Er ist **standardmäßig aktiv**, ohne jede Konfiguration.

Alle Details, die Sanktion und der Bilderkatalog stehen auf der Seite [Betrugsbilder](./scam-images.md).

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

## ✉️ Nachrichten {#rules}

Die Regeln für **Nachrichten** blockieren Wörter, Regex oder die [fertigen Regeln](#rules-catalog) von RaidProtect in Nachrichten. Wie die [Filter von Discord](#discord) laufen sie über den AutoMod von Discord: Die Nachricht wird blockiert, bevor sie gesendet wird.

Discord akzeptiert nur 6 Wortregeln pro Server. RaidProtect bringt alle Ihre Regeln darin unter, bis zu **25 Regeln**: „**Platz bei Discord**“ zeigt, wie viele der 6 belegt sind, auch durch andere Administratoren oder andere Bots. Mit [Premium](/de/premium) [wendet RaidProtect die Regeln selbst an](#rules-raidprotect), die dort keinen Platz finden.

Um sie zu öffnen, klicken Sie im Automod neben „**Nachrichten**“ auf „**Konfigurieren**“.

<Settings start="contentRules" />

### Eine Regel hinzufügen {#rules-add}

Wählen Sie den Regeltyp im Menü „**Regel hinzufügen …**“:

| Typ | Was die Regel blockiert |
| --- | --- |
| **Wortliste** | Nachrichten, die eines der Wörter enthalten. Ein Wort oder Ausdruck pro Zeile, jeweils höchstens 60 Zeichen und höchstens 1 000 Wörter. Die Platzhalter von Discord werden akzeptiert: `wort*` blockiert alles, was mit „wort“ beginnt, `*wort*` alles, was es enthält. |
| **Regex** | Nachrichten, in denen eine der Regex eine Stelle findet. Eine Regex pro Zeile, höchstens 10, jeweils höchstens 260 Zeichen, im Dialekt von Discord (Rust): ohne Lookahead- oder Lookbehind-Assertions und ohne Rückverweise. Eine Regex, die Discord ablehnen würde, wird vor dem Speichern gemeldet, mit der betroffenen Stelle. Nur für Geübte: Eine schlecht geschriebene Regex blockiert gewöhnliche Nachrichten. Testen Sie sie zuerst auf [regex101](https://regex101.com/?flavor=rust). |
| **Erwähnungen** | Erwähnungen von Mitgliedern und Rollen in einer Nachricht: alle außer den ausgewählten oder nur die ausgewählten (höchstens 25 Mitglieder und 25 Rollen). Der Ping einer Antwort geht immer durch, und `@everyone` und `@here` sind nicht betroffen. |
| **Fertige Regel** | Siehe [Fertige Regeln](#rules-catalog). |

Eine Wortregel kann auch Regex erhalten und umgekehrt: Ihr Bildschirm hat eine Zeile „**Blockierte Wörter**“ und eine Zeile „**Regex**“, und sie blockiert die Nachricht, sobald eine der beiden etwas findet. Ein **Beispiel** für eine zu blockierende Nachricht wird empfohlen: siehe [Prüfungen](#rules-checks).

Ein Server hat höchstens 25 Regeln für Nachrichten. Um darüber hinaus eine hinzuzufügen, löschen Sie eine andere.

### Fertige Regeln {#rules-catalog}

RaidProtect schreibt und pflegt diese Regeln für Sie:

| Regel | Was sie blockiert |
| --- | --- |
| **Native Emojis** | Unicode-Emojis (😀, 🎉…), einschließlich Flaggen. Benutzerdefinierte Emojis der Server gehen durch. |
| **Erlaubte Alphabete** | Nachrichten in einem anderen Alphabet als den ausgewählten (Lateinisch, Kyrillisch, Griechisch, Hebräisch, Arabisch, Koreanisch, Japanisch, Chinesisch, Thai, Indisch). Ziffern, Satzzeichen und Emojis gehen immer durch. |
| **Zalgo** | Text, der mit gestapelten Akzenten überladen ist und in benachbarte Nachrichten hineinragt. |
| **Unsichtbare Zeichen** | Unsichtbare Leerzeichen, mit denen Filter umgangen oder leere Nachrichten gesendet werden. |
| **Links** | Nachrichten, die einen Link enthalten, auch maskierte Links und ohne `https://` geschriebene Links zu den von Betrügern am häufigsten genutzten Domain-Endungen (`.top`, `.cfd`, `.sbs`, `.xin` …). GIFs aus der Auswahl und Discord-Links gehören dazu: Fügen Sie `*tenor.com*` oder `*discord.com/channels*` zu den erlaubten Wörtern hinzu, um sie durchzulassen. |
| **Formatierung** | Die ausgewählte Formatierung: große Überschriften, kleiner Text, Zitate, Listen, Codeblöcke, Spoiler, maskierte Links. |

Wenn es eine neue Version einer Regel gibt, zeigt ihre Zeile „**Version**“ das an. Ohne Premium klicken Sie auf „**Aktualisieren**“. Mit [Premium](/de/premium) wechselt sie von selbst zur neuesten Version.

### Einstellungen einer Regel {#rules-settings}

Klicken Sie in „**Regel bearbeiten …**“ auf eine Regel, um Folgendes einzustellen:

| Einstellung | Wirkung |
| --- | --- |
| „**Erlaubte Wörter & Ausnahmen**“ | Erlaubte Wörter lösen die Regel nie aus, auch wenn sie ein blockiertes Wort enthalten: höchstens 100, jeweils höchstens 60 Zeichen, Platzhalter `*` werden akzeptiert. Ausnahmen sind die Rollen und die Kanäle oder Kategorien (jeweils höchstens 25), deren Nachrichten durchgehen. Eine Kategorie umfasst alle ihre Kanäle. Discord akzeptiert 20 Rollen pro Regel: Darüber hinaus muss die Regel [von RaidProtect angewendet](#rules-raidprotect) werden. Ein einzelnes Mitglied kann nicht ausgenommen werden. |
| „**Name, Nachricht und Grund**“ | Der Name der Regel, die Nachricht, die dem Verfasser der blockierten Nachricht anstelle der von Discord angezeigt wird, und der Grund, der den Sanktionen beigefügt wird. Eine eigene Nachricht kostet die Regel eine der 6 Regeln von Discord, die sie nur mit Regeln mit derselben Nachricht teilt. |
| „**Sanktion**“ | Die RaidProtect-Sanktion, die verhängt wird, wenn die Regel eine Nachricht blockiert. Eine neue Regel beginnt mit einem Timeout von 10 Minuten. „**Keine, nur die Nachricht wird blockiert**“ sanktioniert nicht. Blockieren mehrere Regeln dieselbe Nachricht, gilt die schwerste Sanktion. |
| „**Beispiele**“ | Nachrichten, die die Regel blockieren muss, und andere, ähnliche, die sie durchlassen muss. Höchstens 10 in jeder Liste. Wird eine Nachricht blockiert, die durchgehen soll, nennt der Bildschirm das verantwortliche Wort oder die verantwortliche Regex. |

Unter der Beschreibung der Regel zeigt eine Zeile, wo sie läuft: „**Discord, Regel „Nachrichten“**“, „**RaidProtect**“ mit Premium oder „**Nicht angewendet**“ mit dem Grund (die 6 Regeln von Discord sind voll, zu viele Ausnahmen, ein Muster, das Discord nicht lesen kann).

Wenn die 6 Regeln von Discord voll sind, gehen die Plätze an die ältesten Regeln. Ohne Premium weist die Liste darauf hin: Deaktivieren Sie eine Regel, die warten kann, und ihr Platz geht beim Speichern an die nächste. Findet eine übernommene Regel keinen Platz, warnt der Bildschirm, dass das Original aus Discord gelöscht wird, ohne ersetzt zu werden: Schaffen Sie ihr Platz oder entfernen Sie sie, um das Original zu behalten.

### Von RaidProtect angewendete Regeln <span className="badge-premium">Premium</span> {#rules-raidprotect}

Mit [Premium](/de/premium) wird eine Regel, die bei Discord keinen Platz findet, von RaidProtect angewendet, mit denselben Wörtern, denselben Ausnahmen und derselben Sanktion. Das ist der Fall, wenn:

- die 6 Wortregeln von Discord voll sind;
- die Regel mehr als 20 Rollen ausnimmt;
- Discord ihr Muster nicht lesen kann;
- eine [Profilregel](#profile-raidprotect) eigene Ausnahmen hat oder die Profilregel des Servers einem Administrator oder einem anderen Bot gehört.

Discord blockiert eine Nachricht, bevor sie gesendet wird. RaidProtect löscht sie direkt danach und prüft auch bearbeitete Nachrichten. Mitglieder mit der Berechtigung **Administrator** oder **Server verwalten** sind nie betroffen, wie bei Discord.

„**Ausführungsbudget**“ oben in der Liste zeigt den Anteil, den diese Regeln bereits verbrauchen. Eine Regel, die es überschreiten würde, wird abgelehnt: Vereinfachen Sie sie oder deaktivieren Sie eine andere. Wird die Prüfung einer Regel zu aufwendig, schaltet RaidProtect sie ab und ihr Bildschirm weist darauf hin: Ändern Sie ihr Muster, um sie neu zu starten.

Verliert der Server Premium, bleiben diese Regeln erhalten, werden aber nicht mehr angewendet.

### Prüfungen vor dem Speichern {#rules-checks}

Vor dem Speichern testet RaidProtect jede Regel:

- ihre Beispiele werden bei jeder Änderung erneut geprüft: Die Regel muss die zu blockierenden Nachrichten blockieren und die anderen durchlassen;
- sie wird an gewöhnlichen Nachrichten und Benutzernamen in mehreren Sprachen ausprobiert. Würde sie einen nennenswerten Teil davon blockieren, warnt RaidProtect Sie mit Beispielen und lehnt das Speichern ab einer Grenze ab;
- eine Regel, die alle Nachrichten blockieren würde oder die bereits doppelt existiert, wird abgelehnt.

Eine Regel, die korrigiert werden muss, verhindert das Speichern: Die Ansicht zeigt, welche und warum.

### Speichern {#rules-save}

Ihre Änderungen bleiben ausstehend, bis Sie auf „**Speichern**“ klicken: Dann gehen sie auf einmal an Discord. „**Änderungen verwerfen**“ kehrt zur zuletzt gespeicherten Version zurück. Die Ansicht des Automod erinnert an nicht gespeicherte Änderungen und zeigt, wer sie vorgenommen hat.

:::warning
RaidProtect benötigt die Berechtigung **Server verwalten**, um seine AutoMod-Regeln zu erstellen, und **Mitglieder timeouten**, um Timeouts zu verhängen.
:::

### Regeln anderer Administratoren {#rules-adopt}

RaidProtect ändert keine Wortregeln, die ein Administrator oder ein anderer Bot erstellt hat. Sie werden unter „**Regeln anderer Administratoren**“ aufgelistet.

Wählen Sie eine in „**Regel übernehmen …**“ aus, um sie über RaidProtect zu verwalten: Sie wird zu einer einzigen Regel, mit ihren Wörtern, Regex, Ausnahmen und ihrer Nachricht, und das Original wird gelöscht, sobald die Regeln von RaidProtect erstellt sind.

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

## 👤 Mitgliederprofile {#profile}

Die Regeln für **Mitgliederprofile** erkennen problematische Namen: Symbole, um ganz oben in der Mitgliederliste zu erscheinen, stilisierte Buchstaben, andere Alphabete oder Wörter und Regex Ihrer Wahl. Das Mitglied wird **von Discord unter Quarantäne gestellt**: Solange sein Name passt, kann es weder schreiben noch reagieren noch einem Sprachkanal beitreten. Die Quarantäne endet, sobald es seinen Namen ändert.

Discord akzeptiert nur **eine Profilregel pro Server**, mit höchstens 10 Regex und 1 000 Wörtern. RaidProtect bringt alle Ihre Profilregeln darin unter, bis zu **10 Regeln**: „**Profilregel von Discord**“ zeigt den belegten Platz. Mit [Premium](/de/premium) [wendet RaidProtect die Regeln selbst an](#profile-raidprotect), die dort keinen Platz finden.

Um sie zu öffnen, klicken Sie im Automod neben „**Mitgliederprofile**“ auf „**Konfigurieren**“.

<Settings start="profileRules" />

### Eine Regel hinzufügen {#profile-add}

Wählen Sie den Regeltyp im Menü „**Regel hinzufügen …**“:

| Typ | Was die Regel erkennt |
| --- | --- |
| **Wortliste** | Namen, die eines der Wörter enthalten. Dieselben Grenzen und dieselben Platzhalter wie bei [Nachrichten](#rules-add). |
| **Regex** | Namen, in denen eine der Regex eine Stelle findet. Höchstens 10, im Dialekt von Discord. |
| **Hoisting** | Namen, die mit einem Symbol (`!`, `.`, `(` …) beginnen, um ganz oben in der Mitgliederliste zu erscheinen. |
| **Sonderzeichen im Namen** | Namen in stilisierten Buchstaben (𝓐, Ⓐ, Ａ, ᴀ), die der Suche und den Filtern entgehen. |
| **Erlaubte Alphabete im Namen** | Namen, die in einem anderen Alphabet als den gewählten geschrieben sind (lateinisch, kyrillisch, griechisch, hebräisch, arabisch, koreanisch, japanisch, chinesisch, thailändisch, indisch). Ziffern, Satzzeichen und Emojis gehen immer durch. |

Die letzten drei sind fertige Regeln, die RaidProtect wie die für [Nachrichten](#rules-catalog) pflegt.

### Ausgenommene Rollen und Umbenennungsrolle {#profile-common}

Zwei Einstellungen gelten für alle Ihre Profilregeln. Sie werden oben auf dem Bildschirm „**Mitgliederprofile**“ gewählt:

| Einstellung | Wirkung |
| --- | --- |
| „**Ausgenommene Rollen**“ | Ihre Mitglieder werden wegen ihres Namens nie unter Quarantäne gestellt. Höchstens 20 Rollen. |
| „**Umbenennungsrolle**“ | Wird Mitgliedern unter Quarantäne gegeben und entfernt, sobald ihr Name korrigiert ist. Mit der Berechtigung **Spitznamen ändern** können sie ihren Namen selbst korrigieren. „**Für mich erstellen**“ erstellt eine Rolle, die nur diese Berechtigung hat. |

:::warning
Um die Umbenennungsrolle zu vergeben, braucht RaidProtect die Berechtigung **Rollen verwalten**, und seine Rolle muss über der Umbenennungsrolle stehen. Eine Rolle, die Moderationsberechtigungen hat oder von einer Integration verwaltet wird, wird nie vergeben. Der Bildschirm warnt, wenn es ein Problem gibt.
:::

### Einstellungen einer Regel {#profile-settings}

Klicken Sie in „**Regel bearbeiten …**“ auf eine Regel, um ihren Namen, ihren Grund, ihre erlaubten Wörter und, bei einer Wort- oder Regex-Regel, ihre Beispiele festzulegen. Eine Wort- oder Regex-Regel kann zusätzlich zur Quarantäne eine „**Zusätzliche Sanktion**“ verhängen, mit dem Grund als Begründung. „**Keine, nur die Quarantäne**“ sanktioniert nicht. Die fertigen Regeln stellen unter Quarantäne, ohne Sanktion.

Profilregeln durchlaufen dieselben [Prüfungen](#rules-checks) und dasselbe [Speichern](#rules-save) wie die Regeln für Nachrichten.

### Automatische Umbenennung <span className="badge-premium">Premium</span> {#profile-rename}

Mit [Premium](/de/premium) kann RaidProtect den Spitznamen eines Mitglieds unter Quarantäne selbst korrigieren, wodurch die Quarantäne endet. Der Schalter „**Automatische Umbenennung**“ befindet sich auf dem Bildschirm jeder der drei fertigen Regeln:

| Regel | Was RaidProtect macht |
| --- | --- |
| **Hoisting** | Entfernt die Symbole am Anfang des Spitznamens. |
| **Sonderzeichen im Namen** | Ersetzt stilisierte Buchstaben durch gewöhnliche Buchstaben. |
| **Erlaubte Alphabete im Namen** | Entfernt die Buchstaben anderer Alphabete oder übernimmt einen anderen Namen des Mitglieds (seinen Anzeigenamen oder seinen Benutzernamen). |

Ein Mitglied wird erst umbenannt, wenn die Regel es unter Quarantäne gestellt hat. Lässt sich kein passender Name finden, erhält es stattdessen die [Umbenennungsrolle](#profile-common).

:::warning
RaidProtect benötigt die Berechtigung **Spitznamen verwalten**, um ein Mitglied umzubenennen. Ohne sie ist die Umbenennung pausiert und der Bildschirm weist darauf hin.
:::

### Von RaidProtect angewendete Profilregeln <span className="badge-premium">Premium</span> {#profile-raidprotect}

Mit [Premium](/de/premium) kann eine Profilregel eigene ausgenommene Rollen haben, zusätzlich zu denen aller Regeln: Klicken Sie auf dem Bildschirm der Regel neben „**Erlaubte Wörter & Ausnahmen**“ auf „**Bearbeiten**“. Discord kann das nicht, also wendet RaidProtect diese Regel selbst an, wie auch die Regeln, die in der Profilregel von Discord keinen Platz finden.

Die Namen der Mitglieder werden beim Beitritt und bei jeder Änderung geprüft. Ein abgelehnter Name stellt das Mitglied mit der [Jail-Rolle](./sanctions.mdx#jail) unter Quarantäne, und sie wird aufgehoben, sobald der Name kein Problem mehr darstellt. Ohne eingerichtete Jail-Rolle stellen diese Regeln niemanden unter Quarantäne: Der Bildschirm weist darauf hin.

### Profilregel eines Administrators {#profile-adopt}

Hat ein Administrator oder ein anderer Bot die Profilregel des Servers bereits erstellt, belegt sie den einzigen Platz: Ihre Regeln finden dort keinen Platz, solange sie existiert (mit Premium [wendet RaidProtect sie an](#profile-raidprotect)). Wählen Sie sie in „**Regel übernehmen …**“ aus: Ihre Wörter und Regex werden zu Ihren Regeln, ihre ausgenommenen Rollen gelten dann für alle Ihre Profilregeln, und das Original wird beim Speichern gelöscht, kurz bevor die von RaidProtect erstellt wird.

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
- „**Von RaidProtect erlaubte Wörter**“: Wörter, die die Listen von Discord in der Sprache des Servers zu Unrecht blockieren. Für Französisch erlaubt eine Liste „retard“ (französisch für „Verspätung“) und alle seine Formen. Kreuzen Sie sie im Fenster der erlaubten Wörter an. RaidProtect hält diese Listen aktuell: Sie folgen der neuesten Version mit [Premium](/de/premium) oder, ohne Premium, wenn Sie auf „**Regeln aktualisieren**“ klicken.
- „**Meistblockierte Wörter**“ <span className="badge-premium">Premium</span>: die 20 Wörter aus den Listen von Discord, die in den letzten 30 Tagen die meisten Nachrichten blockiert haben. Wählen Sie sie in „**Zulassen**“ aus, um sie zu Ihren erlaubten Wörtern hinzuzufügen. RaidProtect behält nur das Wort, nie die Nachricht.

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

## Häufig gestellte Fragen {#faq}

### Können meine Partner weiterhin ihre Einladung teilen?

Ja. Fügen Sie sie der Zulassungsliste des Filters „Andere Server“ hinzu oder lassen Sie sie außerhalb der Sperrliste. Sie können auch [den Kanal ignorieren](#servers-ignored), in dem Sie Ihre Partnerschaften veröffentlichen.

### Was passiert, wenn ein Mitglied den abgelehnten Tag entfernt?

Seine Quarantäne wird automatisch aufgehoben.

### Werden Moderatoren gefiltert?

Nein. Mitglieder mit der Berechtigung „Server verwalten“ oder „Nachrichten verwalten“ werden vom Filter „Andere Server“ nie erfasst.
