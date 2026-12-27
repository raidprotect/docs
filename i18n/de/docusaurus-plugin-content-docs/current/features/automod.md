---
title: "Discord AutoMod: Links, Wörter und Bilder filtern"
heading: "AutoMod: Links, Wörter und Bilder filtern"
sidebar_label: Automod
description: "Blockieren Sie Links, verbotene Wörter, Einladungen und Betrugsbilder auf Ihrem Discord-Server mit dem AutoMod, eingestellt über RaidProtect."
keywords: ["Beleidigungen", "Schimpfwörter", "verbotene Wörter", "Wortfilter", "Wort blockieren", "Links blockieren", "Anti-Link", "Discord-Einladungen", "Werbung"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ein [Betrugslink](/learn/discord-scams), eine Beleidigung oder eine Einladung zu einem anderen Server kann zu jeder Zeit gepostet werden, auch wenn kein Moderator da ist. Der **Automod** von RaidProtect entfernt solche Inhalte von selbst, mit eigenen Filtern und denen des **AutoMod von Discord**, vereint auf einem Bildschirm. Jeder Filter hat seine eigene Sanktion für den Verfasser der Nachricht.

<InBrief>

- <BotIcon name="Filter" />**Wozu er dient:** Links, Dateien, Wörter, Einladungen und Spitznamen blockieren, die Sie nicht wollen.
- <BotIcon name="ScamLens" />**Standardmäßig:** Der Filter [Bilder](#images) ist aktiv. Die anderen aktivieren Sie nach Bedarf.
- <BotIcon name="Settings" />**Wo Sie ihn einstellen:** <SettingsPath to={['Schutz', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Wie funktioniert der Automod? {#working}

Zwei Werkzeuge tragen fast denselben Namen:

- **Der AutoMod von Discord** ist in Discord integriert. Er blockiert die Nachricht **vor dem Senden**: Niemand sieht sie. RaidProtect erstellt und stellt seine Regeln für Sie ein.
- **Der Automod von RaidProtect** ist der Bildschirm, der alle Filter vereint. Bei Filtern, die Discord nicht anbietet, liest RaidProtect die Nachricht und löscht sie **direkt nach dem Senden**.

Hier sind die Filter, in der Reihenfolge, in der der Bildschirm sie anzeigt:

| Filter | Worauf er abzielt | Wer ihn anwendet |
| --- | --- | --- |
| [Bilder](#images) | Bekannte Betrugsbilder | RaidProtect |
| [Dateien](#files) | Abgelehnte Dateiendungen, etwa `.exe` | RaidProtect |
| [Links](#links) | Alle Links oder nur die gefährlichen | Discord zum Blockieren, RaidProtect zum Analysieren |
| [Nachrichten](#rules) | Wörter, Regex und fertige Regeln | Discord, und RaidProtect mit <PremiumTag /> |
| [Andere Server](#servers) | Einladungen, weitergeleitete Nachrichten und Server-Tags | RaidProtect, oder Discord, wenn alle Einladungen abgelehnt werden |
| [Profile der Mitglieder](#profile) | Problematische Spitznamen | Discord, und RaidProtect mit <PremiumTag /> |
| [Filter von Discord](#discord) | Spam, Erwähnungsspam und markierte Wörter | Discord |

## <BotIcon name="Settings" />Den Automod einrichten {#config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Schutz**“.
3. Klicken Sie neben „**Automod**“ auf „**Konfigurieren**“.
4. Klicken Sie neben dem Filter, den Sie einstellen möchten, auf „**Konfigurieren**“.

<Settings start="automod" />

Solange ein Filter deaktiviert ist, weist der untere Rand seines Bildschirms darauf hin: „**Der Filter ist deaktiviert**: Die Regeln oben werden nicht angewendet“, mit einer Schaltfläche „**Aktivieren**“. Verlassen Sie den Bildschirm eines Filters, den Sie geändert, aber nicht aktiviert haben, schlägt RaidProtect vor, ihn vor dem Verlassen zu aktivieren („**Deaktiviert lassen**“ ist vorausgewählt).

## <BotIcon name="ScamLens" />Betrugsbilder {#images}

Der Filter **Bilder** ist **standardmäßig aktiv**, ohne dass Sie etwas einstellen.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens löscht bekannte Betrugsbilder (Krypto-Betrug, falsche Giveaways, falsche Casino-Aktionen) und sanktioniert ihren Verfasser. Erfahren Sie, wie es funktioniert, wie Sie die Sanktion wählen und was der Bildkatalog enthält.

</FeatureCard>

## <BotIcon name="Rules" />Dateiendungen {#files}

Der Filter **Dateiendungen** löscht Dateien, deren Endung abgelehnt wird. Sie können bestimmte Endungen blockieren (Sperrliste) oder nur bestimmte zulassen (Zulassungsliste), auf dem ganzen Server oder Kanal für Kanal.

- Ihr Team (Berechtigungen **Server verwalten** oder **Nachrichten verwalten**) wird nie erfasst.
- Dateien einer weitergeleiteten Nachricht zählen ebenfalls.
- Ein Thread folgt den Regeln seines Kanals.

### Konfiguration {#files-config}

<SettingsPath to={['Schutz', 'Automod', 'Dateien']} />

1. Aktivieren Sie den Filter mit dem Schalter oben rechts.
2. Wählen Sie unter „**Ganzer Server**“ einen Modus: „**Deaktiviert**“, „**Sperrliste**“ oder „**Zulassungsliste**“.
3. Kreuzen Sie **Gruppen** an: Ausführbare Dateien, Bilder, Videos, Audio, Archive, Dokumente.
4. Geben Sie bei Bedarf weitere Endungen durch Kommas getrennt ein, etwa `exe, msi`. Der Punkt ist optional.

Eine Regel akzeptiert höchstens 50 freie Endungen, zusätzlich zu den Gruppen.

<Settings start="files" />

:::warning
Eine Zulassungsliste ohne Endung akzeptiert keine Datei: Jede gesendete Datei wird gelöscht.
:::

### Regeln pro Kanal und pro Kategorie {#files-channels}

Die Auswahl „**Kanal hinzufügen, bearbeiten oder entfernen**“ dient für alles:

- **Regel hinzufügen:** Wählen Sie „**Kanal hinzufügen**“, dann einen Kanal, einen Thread oder eine Kategorie. Eine Kategorieregel gilt für alle ihre Kanäle.
- **Regel bearbeiten:** Wählen Sie einen bereits eingestellten Kanal.
- **Regel entfernen:** Wählen Sie den Modus „**Löschen**“.

Die Regeln addieren sich: Eine Endung, die keine Regel nennt, geht durch alle Regeln durch. Nennen mehrere Regeln dieselbe Endung, entscheidet **die genaueste**: Kanal, dann Kategorie, dann Server. Eine `.exe`, die in einem Kanal erlaubt ist, geht zum Beispiel trotz der Sperrliste des Servers durch.

| | Kostenlos | <PremiumTag /> |
|---|---|---|
| **Regeln pro Kanal** | 1 (der erste eingestellte Kanal) | 20 Kanäle oder Kategorien |
| **Kategorieregel** | Nein | Ja |

Ohne Premium werden die überzähligen Regeln behalten, sind aber inaktiv.

### Beschädigte Dateien {#files-disguised}

Eine Datei, die umbenannt wurde, um als Bild oder Video zu gelten (eine in `.png` umbenannte `.exe`), wird erkannt: Discord kann sie nicht als echtes Bild lesen.

Eine Zulassungsliste lehnt sie immer ab. Die Option „**Beschädigte Dateien immer ablehnen**“ löscht sie auch in allen Kanälen, selbst ohne Zulassungsliste.

### Sanktion {#files-sanction}

Jede abgelehnte Datei wird mit ihrer Nachricht gelöscht. Wählen Sie unter „**Sanktion für gelöschte Nachrichten**“ zusätzlich eine Sanktion für ihren Autor oder „**Nur Nachricht löschen**“. Die Sanktion wird höchstens einmal pro Minute und Mitglied angewendet.

Jede gelöschte Nachricht wird in Ihren [Moderations-Logs](./moderation.mdx#logs) vermerkt, mit der betroffenen Datei, dem Kanal und der Endung. Die Sanktionen erscheinen im [Sanktionsverlauf](./sanctions.mdx) mit dem Grund „Datei mit abgelehnter Endung“.

### Ausnahmen {#files-ignored}

Klicken Sie unten auf dem Bildschirm neben „**Ausnahmen**“ auf „**Bearbeiten**“, um die Rollen und Mitglieder zu wählen, deren Dateien immer durchkommen, höchstens 25 pro Menü. Geben Sie einem Kanal stattdessen [seine eigene Regel](#files-channels).

## <BotIcon name="Search" />Links {#links}

Der Bildschirm **Links** vereint alles, was mit in Nachrichten geposteten Links zu tun hat. Es gibt zwei Wege:

- **[Links blockieren](#links-block)**: Alle Links werden abgelehnt, außer denen, die Sie erlauben.
- **[Links analysieren](#links-scan)**: Links gehen durch, und RaidProtect löscht nur die problematischen.

Sie können beides aktivieren: Die Analyse prüft dann, was die Blockierung durchlässt (ausgenommene Rollen und Kanäle, erlaubte Domains). Eine einzige Liste [erlaubter Domains](#links-domains) gilt für beide.

<SettingsPath to={['Schutz', 'Automod', 'Links']} />

<Settings start="links" />

### Links blockieren {#links-block}

Discord lehnt jede Nachricht mit einem Link vor dem Senden ab, außer zu Ihren [erlaubten Domains](#links-domains) und den [GIF-Seiten](#links-gifs).

Das ist die [fertige Regel](#rules-catalog) „**Links**“ der Nachrichten: Sie hat dieselben Einstellungen (Ausnahmen, Nachricht an den Verfasser, Sanktion) und geht an Discord, wenn Sie auf „**Speichern**“ klicken.

#### GIFs {#links-gifs}

Ein in Discord gewähltes GIF ist eigentlich ein Link. Die Regel lässt deshalb **Tenor**, **Klipy**, **Giphy** und **Imgur** durch. Um eine dieser Seiten zu blockieren, wählen Sie sie unter „**Erlaubte GIF- und Bild-Seiten**“ ab und speichern Sie dann.

### Link-Analyse {#links-scan}

RaidProtect folgt jedem geposteten Link bis zu seinem Ziel, auch wenn er gekürzt oder ohne `https://` geschrieben ist, und vergleicht es mit Listen bösartiger Seiten. Auch bearbeitete Nachrichten werden geprüft. Die Analyse ist standardmäßig deaktiviert.

<SettingsPath to={['Schutz', 'Automod', 'Links', 'Link-Analyse']} />

1. Aktivieren Sie die Analyse mit dem Schalter oben rechts.
2. Kreuzen Sie unter „**Gelöschte Links**“ an, was RaidProtect löscht.
3. Wählen Sie unter „**Aktion**“, was danach geschieht.

<Settings start="linkScan" />

| Linktyp | Was dazugehört | Standardmäßig |
| --- | --- | --- |
| **Gefährliche Links** | Phishing, Betrug, Viren oder IP-Logger, die die IP-Adresse der Mitglieder aufzeichnen. | Werden gelöscht |
| **Verdächtige Links** | Ahmen eine bekannte Seite nach oder leiten auffällig weiter. Ohne Beweis: Die Seite kann harmlos sein. | Werden gemeldet |
| **Seiten für Erwachsene** | Pornografie und Erotik. | Gehen durch |
| **Schockierende Seiten (Gore)** | Echte Gewalt, Verletzungen. | Gehen durch |
| **Glücksspiel** <PremiumTag /> | Online-Casinos und Wetten. | Gehen durch |
| **Dating-Seiten** <PremiumTag /> | Tinder, Badoo, Meetic und andere Dating-Seiten. | Gehen durch |
| **Piraterie** <PremiumTag /> | Illegal geteilte Filme, Serien, Spiele und Software. | Gehen durch |
| **Gekürzte Links und Weiterleitungen** <PremiumTag /> | bit.ly und andere, oder ein Link, der zu einer anderen Seite führt. | Gehen durch |

- Ein gefährlicher oder verdächtiger Link, den Sie **abwählen**, wird Ihrem Team weiterhin gemeldet.
- Seiten für Erwachsene und schockierende Seiten sind in **18+-Kanälen** weiterhin erlaubt.
- Einem **gekürzten Link** wird immer gefolgt: Führt er zu einer gefährlichen Seite, wird er wie ein gefährlicher Link behandelt, ohne Premium.

### Aktion {#links-action}

Die Aktion gilt für alle angekreuzten Links:

- „**Nur Nachricht löschen**“: Die Nachricht verschwindet, ohne Sanktion.
- „**Löschen und Alarm senden**“: Die Nachricht verschwindet, und Ihr Team wählt die Sanktion über den [Alarm](#links-alerts).
- **Eine Sanktion**: Die Nachricht verschwindet und ihr Verfasser wird automatisch sanktioniert, mit der Dauer Ihrer Wahl. Ein Mitglied erhält höchstens eine Sanktion pro Minute.

Der Autor einer gelöschten Nachricht wird im Kanal durch eine kurze Nachricht informiert, die nach 8 Sekunden entfernt wird. Sie können sie unter „**Alarme**“ abschalten.

### Alarme {#links-alerts}

Jeder Alarm ist eine [Meldung](./reports.md): Er zeigt den Link, die Adresse, zu der er führt, und den Grund. Ihr Team übernimmt ihn und kann dann:

- eine Sanktion wählen;
- die Nachricht mit „**Nachricht löschen**“ löschen (Berechtigung **Nachrichten verwalten**);
- die Seite mit „**Diese Domain erlauben**“ künftig durchlassen (Berechtigung **Server verwalten**).

Die Alarme landen in Ihrem [Meldekanal](./reports.md#config-channel) oder in Ihren Moderationslogs, wenn Sie keinen haben. Klicken Sie neben „**Alarme**“ auf „**Bearbeiten**“, um einen anderen Kanal oder die zu erwähnende Rolle zu wählen oder niemanden zu erwähnen. Eine Erwähnung wird höchstens alle 5 Minuten gesendet.

### Erlaubte Domains {#links-domains}

Dieselbe Liste gilt für die Blockierung und für die Analyse, Subdomains eingeschlossen. Schreiben Sie die Domains wie `beispiel.de`, eine pro Zeile oder durch Kommas getrennt. Jede Änderung gilt sofort.

Die Analyse löscht nie eine erlaubte Domain, bleibt aber aufmerksam:

- Steht sie auf einer Liste bösartiger Seiten, erhalten Sie einen Alarm;
- leitet sie zu einer anderen Seite weiter, wird das Ziel geprüft.

**Grenzen:** 25 Domains, 100 mit <PremiumTag />.

### Einladungen {#links-invites}

Discord-Einladungen stellen Sie unter [Andere Server](#servers) ein, und der Bildschirm Links erinnert daran, was mit ihnen geschieht. Ist „**Links blockieren**“ aktiv:

- Sortiert Andere Server sie mit einer Liste, lässt die Blockierung sie durch, und Ihre Listen entscheiden;
- andernfalls werden sie wie die anderen Links blockiert.

Die Option „**Einladungen ebenfalls blockieren**“ in der Regel Links lehnt sie alle ab, auch die, die Ihre Listen akzeptieren.

### Link testen {#links-test}

Klicken Sie unten auf dem Bildschirm der Analyse auf „**Link testen**“ und fügen Sie die Adresse ein: RaidProtect folgt ihr und sagt Ihnen, was es damit tun würde, ohne etwas zu löschen.

### Ausnahmen {#links-ignored}

Standardmäßig prüft die Analyse weder Ihr Team (Berechtigungen **Server verwalten** oder **Nachrichten verwalten**) noch Bots. Unter „**Ausnahmen**“ können Sie:

- sie einbeziehen, außer dem Serverbesitzer;
- Kanäle, Rollen und Mitglieder wählen, deren Links immer durchgehen.

Ein Bot wird nie sanktioniert, nur seine Nachricht wird gelöscht.

### Erweiterte Einstellungen <span className="badge-premium">Premium</span> {#links-advanced}

Mit <PremiumTag /> hat jeder Linktyp seine eigene Aktion: melden, löschen, löschen und alarmieren oder löschen und sanktionieren. Sie wählen auch die Themen, die in 18+-Kanälen erlaubt sind.

## <BotIcon name="Custom" />Nachrichten {#rules}

Die Regeln für **Nachrichten** blockieren Wörter, Regex (Textmuster) oder die [fertigen Regeln](#rules-catalog) von RaidProtect. Wie die [Filter von Discord](#discord) laufen sie über den AutoMod von Discord: Die Nachricht wird blockiert, bevor sie gesendet wird.

Discord akzeptiert nur **6 Wortregeln pro Server**. RaidProtect bringt dort alle Ihre Regeln unter, bis zu **25 Regeln**. „**Platz bei Discord**“ zeigt, wie viele der 6 belegt sind, auch von anderen Administratoren oder anderen Bots. Mit <PremiumTag /> [wendet RaidProtect](#rules-raidprotect) die Regeln, die dort nicht Platz finden, selbst an.

<SettingsPath to={['Schutz', 'Automod', 'Nachrichten']} />

<Settings start="contentRules" />

### Eine Regel hinzufügen {#rules-add}

Wählen Sie die Regelart im Menü „**Regel hinzufügen …**“:

| Typ | Was die Regel blockiert |
| --- | --- |
| **Wortliste** | Nachrichten, die eines der Wörter oder Ausdrücke enthalten, eines pro Zeile. |
| **Regex** | Nachrichten, in denen eine der Regex eine Stelle findet, eine Regex pro Zeile. Nur für Geübte: Eine falsch geschriebene Regex blockiert ganz normale Nachrichten. |
| **Erwähnungen** | Erwähnungen von Mitgliedern und Rollen in einer Nachricht: alle außer den gewählten oder nur die gewählten. |
| **Fertige Regel** | Siehe [Fertige Regeln](#rules-catalog). |

- **Platzhalter:** `mot*` blockiert alles, was mit „mot“ beginnt, `*mot*` alles, was es enthält.
- **Wörter und Regex zusammen:** Eine Wortregel kann auch Regex erhalten und umgekehrt. Ihr Bildschirm hat eine Zeile „**Blockierte Wörter**“ und eine Zeile „**Regex**“, und sie blockiert die Nachricht, sobald eine der beiden etwas findet.
- **Erwähnungen:** Der Ping einer Antwort geht immer durch, und `@everyone` und `@here` sind nicht betroffen.
- **Beispiel:** Eine zu blockierende Nachricht wird empfohlen, für die [Prüfungen](#rules-checks).

Ab 25 Regeln für Nachrichten müssen Sie eine löschen, um eine andere hinzuzufügen.

<details>
<summary>Grenzen der Regeln und Syntax der Regex</summary>

| Element | Grenze |
| --- | --- |
| **Blockierte Wörter** | 1 000 pro Regel, höchstens 60 Zeichen pro Wort |
| **Regex** | 10 pro Regel, höchstens 260 Zeichen pro Regex |
| **Mitglieder und Rollen einer Erwähnungsregel** | 25 Mitglieder und 25 Rollen |
| **Erlaubte Wörter** | 100 pro Regel, höchstens 60 Zeichen pro Wort |
| **Ausnahmen** | 25 Rollen und 25 Kanäle oder Kategorien |
| **Beispiele** | 10 zu blockierende und 10 durchzulassende Nachrichten |

Regex werden im Dialekt von Discord (Rust) geschrieben: ohne Lookahead, Lookbehind oder Rückreferenzen. Testen Sie sie zuerst auf [regex101](https://regex101.com/?flavor=rust). Eine Regex, die Discord ablehnen würde, wird vor dem Speichern gemeldet, mit der betroffenen Stelle.

</details>

### Fertige Regeln {#rules-catalog}

RaidProtect schreibt und pflegt diese Regeln für Sie:

| Regel | Was sie blockiert |
| --- | --- |
| **Native Emojis** | Unicode-Emojis (😀, 🎉…), einschließlich Flaggen. Benutzerdefinierte Emojis der Server gehen durch, ebenso die, die Sie unter „**Erlaubte Emojis**“ hinzufügen. |
| **Erlaubte Alphabete** | Nachrichten in einem anderen Alphabet als den ausgewählten (Lateinisch, Kyrillisch, Griechisch, Hebräisch, Arabisch, Koreanisch, Japanisch, Chinesisch, Thai, Indisch). Ziffern, Satzzeichen und Emojis gehen immer durch. |
| **Zalgo** | Text, der mit gestapelten Akzenten überladen ist und in benachbarte Nachrichten hineinragt. |
| **Unsichtbare Zeichen** | Unsichtbare Leerzeichen, mit denen Filter umgangen oder leere Nachrichten gesendet werden. |
| **Links** | Nachrichten, die einen Link enthalten, auch versteckte Links und ohne `https://` geschriebene Links zu den von Betrügern am häufigsten genutzten Domain-Endungen (`.top`, `.cfd`, `.sbs`, `.xin` …). |
| **Einladungen** | Alle Discord-Einladungen, außer der benutzerdefinierten Adresse Ihres Servers. |
| **Formatierung** | Die gewählte Formatierung: große Überschriften, kleiner Text, Zitate, Listen, Codeblöcke, Spoiler, versteckte Links. |

Zwei dieser Regeln aktivieren Sie auch an anderer Stelle im Automod:

- **Links**, über den Bildschirm [Links](#links-block). Sie folgt Ihren [erlaubten Domains](#links-domains) und lässt [GIFs](#links-gifs) durch, außer Sie wählen ihre Seite ab.
- **Einladungen**, mit dem Modus „**Alle abgelehnt**“ von [Andere Server](#servers-working).

Hat eine Regel eine neue Version, sagt das ihre Zeile „**Version**“. Ohne Premium klicken Sie auf „**Aktualisieren**“. Mit <PremiumTag /> wechselt sie von selbst zur neuesten Version.

### Einstellungen einer Regel {#rules-settings}

Klicken Sie in „**Regel bearbeiten …**“ auf eine Regel, um Folgendes einzustellen:

| Einstellung | Wirkung |
| --- | --- |
| „**Erlaubte Wörter & Ausnahmen**“ | Die Wörter, Rollen und Kanäle, die die Regel durchlässt. |
| „**Name, Nachricht und Grund**“ | Der Name der Regel, die Nachricht, die dem Verfasser der blockierten Nachricht anstelle der von Discord angezeigt wird, und der den Sanktionen beigefügte Grund. |
| „**Sanktion**“ | Die RaidProtect-Sanktion, die verhängt wird, wenn die Regel eine Nachricht blockiert. Eine neue Regel beginnt mit einem Timeout von 10 Minuten. „**Keine, nur die Nachricht wird blockiert**“ sanktioniert nicht. |
| „**Beispiele**“ | Nachrichten, die die Regel blockieren soll, und ähnliche, die sie durchlassen soll. Wird eine durchzulassende Nachricht blockiert, nennt der Bildschirm das verantwortliche Wort oder die Regex. |

- **Erlaubte Wörter:** Sie lösen die Regel nie aus, auch wenn sie ein blockiertes Wort enthalten. Die Platzhalter `*` werden akzeptiert. Die Regeln Zalgo, Unsichtbare Zeichen und Formatierung haben keine.
- **Ausnahmen:** Wählen Sie Rollen und Kanäle oder Kategorien, von jedem höchstens 25. Eine Kategorie umfasst alle ihre Kanäle. Ein einzelnes Mitglied kann nicht ausgenommen werden. Discord akzeptiert 20 Rollen pro Regel: Darüber hinaus muss die Regel [von RaidProtect angewendet werden](#rules-raidprotect).
- **Eigene Nachricht einer Regel:** Sie kostet einen der 6 Plätze bei Discord, geteilt nur mit Regeln, die dieselbe Nachricht haben.
- **Mehrere Regeln für dieselbe Nachricht:** Es gilt die schwerste Sanktion.

### Erkennen, wo eine Regel angewendet wird {#rules-placement}

Unter der Beschreibung der Regel sagt eine Zeile es:

- „**Discord, Regel „Nachrichten“**“: Discord wendet sie an.
- „**RaidProtect**“: RaidProtect wendet sie an, mit <PremiumTag />.
- „**Nicht angewendet**“, mit dem Grund: Die 6 Regeln von Discord sind voll, zu viele Ausnahmen oder ein Muster, das Discord nicht lesen kann.

Sind die 6 Regeln von Discord voll, gehen die Plätze an die ältesten Regeln. Ohne Premium weist die Liste darauf hin: Deaktivieren Sie eine Regel, die warten kann, und ihr Platz geht beim Speichern an die nächste.

### Von RaidProtect angewendete Regeln <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Eine Regel, die bei Discord nicht Platz findet, wird von RaidProtect angewendet, mit denselben Wörtern, denselben Ausnahmen und derselben Sanktion. Das ist der Fall, wenn:

- die 6 Wortregeln von Discord voll sind;
- die Regel mehr als 20 Rollen ausnimmt;
- Discord ihr Muster nicht lesen kann;
- eine [Profilregel](#profile-raidprotect) eigene Ausnahmen hat oder die Profilregel des Servers einem Administrator oder einem anderen Bot gehört.

Discord blockiert eine Nachricht, bevor sie gesendet wird. RaidProtect löscht sie direkt danach und prüft auch bearbeitete Nachrichten. Mitglieder mit der Berechtigung **Administrator** oder **Server verwalten** sind nie betroffen, wie bei Discord.

Das „**Ausführungsbudget**“ oben in der Liste zeigt, welcher Anteil von diesen Regeln schon verbraucht ist. Eine Regel, die es überschreiten würde, wird abgelehnt: Vereinfachen Sie sie oder deaktivieren Sie eine andere. Wird eine Regel zu aufwendig zu prüfen, schaltet RaidProtect sie ab und ihr Bildschirm sagt es: Ändern Sie ihr Muster, um sie neu zu starten.

Verliert der Server Premium, bleiben diese Regeln erhalten, werden aber nicht mehr angewendet.

</PremiumCard>

### Prüfungen vor dem Speichern {#rules-checks}

Vor dem Speichern testet RaidProtect jede Regel:

- **An Ihren Beispielen**, bei jeder Änderung: Sie muss die zu blockierenden Nachrichten blockieren und die anderen durchlassen.
- **An gewöhnlichen Nachrichten und Spitznamen**, in mehreren Sprachen. Würde sie einen nennenswerten Teil davon blockieren, warnt RaidProtect Sie mit Beispielen und lehnt das Speichern ab einer Grenze ab.
- **Im Vergleich zu den anderen Regeln**: Eine Regel, die alle Nachrichten blockieren würde oder doppelt existiert, wird abgelehnt.

Eine Regel, die korrigiert werden muss, verhindert das Speichern: Der Bildschirm sagt, welche und warum.

### Speichern {#rules-save}

Ihre Änderungen bleiben ausstehend, bis Sie auf „**Speichern**“ klicken: Dann gehen sie auf einmal an Discord. „**Änderungen verwerfen**“ kehrt zur zuletzt gespeicherten Version zurück. Der Bildschirm des Automod erinnert an nicht gespeicherte Änderungen und nennt, wer sie vorgenommen hat.

:::warning
RaidProtect benötigt die Berechtigung **Server verwalten**, um seine AutoMod-Regeln zu erstellen, und **Mitglieder timeouten**, um Timeouts zu verhängen.
:::

### Regeln anderer Administratoren {#rules-adopt}

RaidProtect ändert keine Wortregeln, die ein Administrator oder ein anderer Bot erstellt hat. Sie werden unter „**Regeln anderer Administratoren**“ aufgelistet.

Wählen Sie unter „**Regel übernehmen …**“ eine aus, um sie von RaidProtect aus zu verwalten: Sie wird zu einer einzigen Regel, mit ihren Wörtern, Regex, Ausnahmen und ihrer Nachricht, und die ursprüngliche wird gelöscht, sobald die Regeln von RaidProtect erstellt sind.

Findet eine übernommene Regel bei Discord keinen Platz, warnt der Bildschirm, dass die ursprüngliche gelöscht wird, ohne ersetzt zu werden: Schaffen Sie ihr Platz oder entfernen Sie sie, um die ursprüngliche zu behalten.

## <BotIcon name="Invite" />Andere Server {#servers}

Der Filter **Andere Server** kontrolliert alles, was auf andere Discord-Server verweist: **Einladungen**, **weitergeleitete Nachrichten**, **Kanallinks** und **Event-Links** sowie die von Ihren Mitgliedern angezeigten **Server-Tags**. Er blockiert wilde Werbung und konkurrierende oder bösartige Server, ohne Ihre Partner zu beeinträchtigen.

### So funktioniert es {#servers-working}

Drei Verhaltensweisen werden getrennt eingestellt:

| Verhalten | Was bei einer Ablehnung geschieht |
|---|---|
| **Einladung** | Die Nachricht mit der Einladung wird gelöscht. |
| **Weitergeleitete Nachricht oder Kanallink** | Die von diesem Server weitergeleitete Nachricht oder die Nachricht mit einem Link zu einem seiner Kanäle oder Events wird gelöscht. |
| **Angezeigter Server-Tag** | Das Mitglied wird mit der [Jail-Rolle](./sanctions.mdx#jail) in **Quarantäne** gesetzt. Sie wird aufgehoben, sobald es den Tag entfernt. |

Jedes folgt einem dieser Modi:

| Modus | Wirkung |
|---|---|
| „**Deaktiviert**“ | Nichts wird gefiltert. |
| „**Sperrliste**“ | Die Server der Liste werden abgelehnt, die anderen gehen durch. |
| „**Zulassungsliste**“ | Nur die Server der Liste gehen durch, alle anderen werden abgelehnt. |
| „**Alle abgelehnt**“, nur für Einladungen | Discord lehnt jede Einladung vor dem Senden ab, ohne Ihre Listen zu beachten. Das ist die [fertige Regel](#rules-catalog) „**Einladungen**“. |

**Was gelesen wird.** Einladungslinks mit `ptb.` und `canary.` zählen ebenfalls. In einem Embed, einer Komponente oder einer weitergeleiteten Nachricht versteckte Einladungen werden gelesen, ebenso nachträglich bearbeitete Nachrichten.

**Was immer durchgeht.** Ihr eigener Server, über jede seiner Einladungen, sowie die Einladungen und Tags der RaidProtect-Server. Ihr Team (Berechtigungen **Server verwalten** oder **Nachrichten verwalten**) wird nie erfasst.

### Konfiguration {#servers-config}

<SettingsPath to={['Schutz', 'Automod', 'Andere Server']} />

Aktivieren Sie den Filter mit dem Schalter oben rechts und wählen Sie dann für jedes Verhalten einen Modus.

<Settings start="serverRefs" />

:::tip
Um nur die Einladungen Ihrer Partner zuzulassen, stellen Sie „**Einladung**“ auf „**Zulassungsliste**“ und fügen Sie Ihre Partner der Zulassungsliste hinzu. Eine leere Zulassungsliste lehnt alle Einladungen zu anderen Servern ab.
:::

### Serverlisten {#servers-lists}

<SettingsPath to={['Schutz', 'Automod', 'Andere Server', 'Listen']} />

Dieser Bildschirm vereint von oben nach unten die Sperrliste und ihre zwei [Schalter](#servers-switches), die Zulassungsliste und ihre zwei Schalter, dann die [Freundes- und Gruppeneinladungen](#servers-private). Jede Liste hat ihre Auswahl, „**Sperrliste**“ und „**Zulassungsliste**“, mit der Zahl der Server, die sie enthält.

1. Wählen Sie in der Auswahl der Liste „**Server hinzufügen**“.
2. Fügen Sie eine oder mehrere noch gültige Einladungen ein (z. B. `discord.gg/beispiel`), getrennt durch Kommas, Leerzeichen oder Zeilenumbrüche.

RaidProtect liest daraus den Namen und die ID jedes Servers. Eine ID allein wird nicht akzeptiert. Eine ungültige oder abgelaufene Einladung wird gemeldet, ohne die anderen zu blockieren. Ein Server, der schon auf der anderen Liste steht, wechselt die Liste.

Um Server zu entfernen, wählen Sie sie in der Auswahl ihrer Liste aus.

**Grenzen:** 25 Server pro Liste, 50 pro Liste mit <PremiumTag />. Eine zweite Auswahl zeigt den Rest der Liste ab 25 Servern. Ohne Premium ist sie ausgegraut und kündigt die 25 zusätzlichen Plätze an. Ein Server, der zu Kostenlos zurückkehrt, behält seine Einträge.

#### Schalter der Listen {#servers-switches}

Vier Schalter ergänzen die Listen, ohne dort Platz zu belegen. Jeder liest sich wie ein Eintrag seiner Liste: „**Einbeziehen**“ fügt ihn hinzu, „**Entfernen**“ nimmt ihn heraus.

| Schalter | Liste | Wirkung auf Einladungen |
|---|---|---|
| „**18+-Server**“ | Sperrliste | Lehnt Einladungen zu einem Server ab, den Discord als 18+ markiert. |
| „**Server mit weniger als 1 000 Mitgliedern**“ | Sperrliste | Lehnt Einladungen zu kleinen Servern ab. |
| „**Verifizierte Server**“ | Zulassungsliste | Akzeptiert Einladungen zu einem von Discord verifizierten Server (Marken, Publisher, Creator) und zu offiziellen Discord-Servern, wie Discord Town Hall und Discord Developers. |
| „**Server mit mehr als 10 000 Mitgliedern**“ | Zulassungsliste | Akzeptiert Einladungen zu großen Servern. |

Die Schalter der Sperrliste greifen nur, wenn „**Einladung**“ auf der Sperrliste steht, und die der Zulassungsliste nur, wenn es auf der Zulassungsliste steht. Ein wirkungsloser Schalter weist unter seinem Namen darauf hin.

Weitergeleitete Nachrichten, Kanallinks und Tags tragen nur die Server-ID: Die Mitgliederschwellen und 18+ betreffen sie nicht. Die verifizierten Server gelten dagegen auch für die anderen Verhaltensweisen, die auf Zulassungsliste stehen.

Mit <PremiumTag /> lassen sich die beiden Mitgliederschwellen anpassen: Die Schaltfläche „**Konfigurieren**“ ersetzt „**Einbeziehen**“ und öffnet ein Fenster, in dem Sie den Schalter ankreuzen und die Mitgliederzahl eingeben (bis 1 000 000). Bleibt sie leer, gilt der Standardwert, 1 000 für kleine und 10 000 für große Server.

#### Freundes- und Gruppeneinladungen <span className="badge-premium">Premium</span> {#servers-private}

Eine Freundes- oder private Gruppeneinladung führt zu keinem Server. Unten auf dem Bildschirm der Listen regelt die Auswahl „**Freundes- und Gruppeneinladungen**“ ihr Schicksal getrennt, sobald der Modus „**Einladung**“ nicht auf „**Deaktiviert**“ steht:

- „**Liste folgen**“ *(Standard)*: Mit Sperrliste sind sie erlaubt, mit Zulassungsliste werden sie gelöscht.
- „**Immer erlaubt**“: akzeptiert, unabhängig von der Liste.
- „**Immer gelöscht**“: gelöscht, unabhängig von der Liste.

Ohne Premium folgen sie immer der Liste.

### Sanktion {#servers-sanction}

Jede abgelehnte Nachricht wird gelöscht. Wählen Sie unter „**Sanktion für gelöschte Nachrichten**“ zusätzlich eine Sanktion für ihren Autor oder „**Nur Nachricht löschen**“. Bei einem Timeout, Jail oder Bann wählen Sie außerdem die Dauer.

Die Sanktion wird höchstens einmal pro Minute und Mitglied angewendet: Ein Mitglied, das mehrere Einladungen hintereinander einfügt, wird nur einmal sanktioniert.

Hat der [AutoMod von Discord](./anti-spam.mdx#automod) die Nachricht bereits blockiert, gibt es nichts zu löschen: Wir wenden unsere Sanktion nur an, wenn sie schwerer ist als die von Discord.

### Ausnahmen {#servers-ignored}

Der Bildschirm „**Ausnahmen**“ fasst zusammen, was der Filter immer durchlässt, höchstens 25 pro Auswahl. Die betroffenen Nachrichten werden weder gelöscht noch sanktioniert:

- „**Ignorierte Kanäle und Kategorien**“: alle Nachrichten in diesen Kanälen, ihren Threads und den Kanälen dieser Kategorien. Zum Beispiel Ihr Partnerschaftskanal. Auch Ankündigungskanäle und Foren können gewählt werden.
- „**Ignorierte Rollen**“: alle Nachrichten eines Mitglieds mit einer dieser Rollen.
- „**Ignorierte Mitglieder**“: alle Nachrichten dieser Mitglieder. Praktisch für ein Teammitglied, das die Einladungen Ihrer Partner postet, ohne die Berechtigung Nachrichten verwalten zu haben.

Die Prüfung des angezeigten **Server-Tags** bleibt in den ignorierten Kanälen aktiv: Sie betrifft das Mitglied, nicht den Kanal, in dem es schreibt.

### Logs {#servers-logs}

Jede Sanktion und jede Quarantäne wird in Ihren [Moderations-Logs](./moderation.mdx#logs) vermerkt, mit dem betroffenen Server und Kanal. Eine ohne Sanktion gelöschte Nachricht („**Nur Nachricht löschen**“) wird ebenfalls vermerkt.

Die Sanktionen erscheinen im [Sanktionsverlauf](./sanctions.mdx), mit einem dieser Gründe:

- „Einladung zu einem abgelehnten Server“;
- „Freundes- oder Gruppeneinladung abgelehnt“ <PremiumTag />;
- „Weitergeleitete Nachricht oder Kanallink eines abgelehnten Servers“;
- „Tag eines abgelehnten Servers“.

## <BotIcon name="User" />Profile der Mitglieder {#profile}

Die Regeln für **Profile der Mitglieder** erkennen problematische Namen: Symbole, um ganz oben in der Mitgliederliste zu erscheinen, stilisierte Buchstaben, andere Alphabete oder Wörter und Regex Ihrer Wahl.

Das Mitglied wird **von Discord unter Quarantäne gestellt**: Solange sein Name zutrifft, kann es weder schreiben noch reagieren noch einem Sprachkanal beitreten. Die Quarantäne endet, sobald es den Namen ändert.

Discord akzeptiert nur **eine Profilregel pro Server**, mit höchstens 10 Regex und 1 000 Wörtern. RaidProtect bringt dort alle Ihre Profilregeln unter, bis zu **10 Regeln**: „**Profilregel von Discord**“ zeigt den belegten Platz. Mit <PremiumTag /> [wendet RaidProtect](#profile-raidprotect) die, die dort nicht Platz finden, selbst an.

<SettingsPath to={['Schutz', 'Automod', 'Profile der Mitglieder']} />

<Settings start="profileRules" />

### Eine Regel hinzufügen {#profile-add}

Wählen Sie die Regelart im Menü „**Regel hinzufügen …**“:

| Typ | Was die Regel erkennt |
| --- | --- |
| **Wortliste** | Namen, die eines der Wörter enthalten. Dieselben Grenzen und dieselben Platzhalter wie bei [Nachrichten](#rules-add). |
| **Regex** | Namen, in denen eine der Regex eine Stelle findet. Höchstens 10, im Dialekt von Discord. |
| **Hoisting** | Namen, die mit einem Symbol (`!`, `.`, `(` …) beginnen, um ganz oben in der Mitgliederliste zu erscheinen. |
| **Sonderzeichen im Namen** | Namen in stilisierten Buchstaben (𝓐, Ⓐ, Ａ, ᴀ), die der Suche und den Filtern entgehen. |
| **Erlaubte Alphabete im Namen** | Namen, die in einem anderen Alphabet als den gewählten geschrieben sind (lateinisch, kyrillisch, griechisch, hebräisch, arabisch, koreanisch, japanisch, chinesisch, thailändisch, indisch). Ziffern, Satzzeichen und Emojis gehen immer durch. |

Die letzten drei sind fertige Regeln, die RaidProtect wie die für [Nachrichten](#rules-catalog) pflegt.

### Ausgenommene Rollen und Umbenennungsrolle {#profile-common}

Zwei Einstellungen gelten für alle Ihre Profilregeln. Sie werden oben auf dem Bildschirm „**Profile der Mitglieder**“ gewählt:

| Einstellung | Wirkung |
| --- | --- |
| „**Ausgenommene Rollen**“ | Ihre Mitglieder werden wegen ihres Namens nie unter Quarantäne gestellt. Höchstens 20 Rollen. |
| „**Umbenennungsrolle**“ | Wird Mitgliedern unter Quarantäne gegeben und entfernt, sobald ihr Name korrigiert ist. Mit der Berechtigung **Spitznamen ändern** können sie ihren Namen selbst korrigieren. „**Für mich erstellen**“ erstellt eine Rolle, die nur diese Berechtigung hat. |

:::warning
Um die Umbenennungsrolle zu vergeben, braucht RaidProtect die Berechtigung **Rollen verwalten**, und seine Rolle muss über der Umbenennungsrolle stehen. Eine Rolle, die Moderationsberechtigungen hat oder von einer Integration verwaltet wird, wird nie vergeben. Der Bildschirm warnt, wenn es ein Problem gibt.
:::

### Einstellungen einer Regel {#profile-settings}

Klicken Sie in „**Regel bearbeiten …**“ auf eine Regel, um ihren Namen, ihren Grund, ihre erlaubten Wörter und, bei einer Wort- oder Regex-Regel, ihre Beispiele einzustellen.

Eine Wort- oder Regex-Regel kann zusätzlich zur Quarantäne auch eine „**Zusätzliche Sanktion**“ verhängen, mit dem Grund als Begründung. „**Keine, nur die Quarantäne**“ sanktioniert nicht. Die fertigen Regeln setzen unter Quarantäne, ohne Sanktion.

Profilregeln durchlaufen dieselben [Prüfungen](#rules-checks) und dasselbe [Speichern](#rules-save) wie die Regeln für Nachrichten.

### Automatische Umbenennung <span className="badge-premium">Premium</span> {#profile-rename}

Mit <PremiumTag /> kann RaidProtect den Spitznamen eines Mitglieds unter Quarantäne selbst korrigieren, wodurch die Quarantäne endet. Der Schalter „**Automatische Umbenennung**“ befindet sich auf dem Bildschirm jeder der drei fertigen Regeln:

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

Mit <PremiumTag /> kann eine Profilregel eigene ausgenommene Rollen haben, zusätzlich zu denen aller Regeln: Klicken Sie auf dem Bildschirm der Regel neben „**Erlaubte Wörter & Ausnahmen**“ auf „**Bearbeiten**“. Discord kann das nicht, daher wendet RaidProtect diese Regel selbst an, wie die, die nicht in die Profilregel von Discord passen.

Der Name der Mitglieder wird beim Beitritt und bei jeder Änderung geprüft. Ein abgelehnter Name setzt das Mitglied mit der [Jail-Rolle](./sanctions.mdx#jail) unter Quarantäne, und sie endet, sobald sein Name nicht mehr problematisch ist. Ist keine Jail-Rolle eingerichtet, setzen diese Regeln niemanden unter Quarantäne: Der Bildschirm weist darauf hin.

### Profilregel eines Administrators {#profile-adopt}

Hat ein Administrator oder ein anderer Bot die Profilregel des Servers bereits erstellt, belegt sie den einzigen Platz: Ihre Regeln kommen nicht hinein, solange sie existiert. Mit <PremiumTag /> [wendet RaidProtect sie](#profile-raidprotect) trotzdem an.

Um sie zu übernehmen, wählen Sie sie unter „**Regel übernehmen …**“ aus:

- ihre Wörter und Regex werden zu Ihren Regeln;
- ihre ausgenommenen Rollen werden zu denen aller Ihrer Profilregeln;
- die ursprüngliche wird beim Speichern gelöscht, kurz vor der Erstellung der von RaidProtect.

## <BotIcon name="Discord" />Filter von Discord {#discord}

Die **Filter von Discord** sind die drei Filter des AutoMod von Discord, eingestellt über RaidProtect. Discord wendet sie selbst an: Die Nachricht wird blockiert, bevor sie gesendet wird, und niemand sieht sie.

- **Erwähnungsspam**: Blockiert eine Nachricht, die zu viele Mitglieder und Rollen auf einmal erwähnt.
- **Spam**: Blockiert Nachrichten, die Discord als Spam erkennt. Was Spam ist, entscheidet Discord allein.
- **Markierte Wörter**: Blockiert die Wörter aus den Listen, die Discord aktuell hält.

<SettingsPath to={['Schutz', 'Automod', 'Filter von Discord']} />

Wählen Sie einen Filter und aktivieren Sie ihn dann mit seinem Schalter. Ein nie eingestellter Filter startet deaktiviert. RaidProtect braucht die Berechtigung **Server verwalten**, um die AutoMod-Regeln von Discord zu erstellen und zu ändern.

### Erwähnungsspam {#discord-mentions}

- „**Erwähnungen pro Nachricht**“: Wählen Sie höchstens 5, 10, 15, 20, 30 oder 50 Erwähnungen pro Nachricht (standardmäßig 20) oder klicken Sie auf „**Benutzerdefiniert**“ für eine beliebige Zahl von 1 bis 50. Jedes Mitglied und jede Rolle zählt einmal.
- „**Erkennung von Erwähnungs-Raids**“: Discord erkennt auch Erwähnungen, die in einem Schwall über mehrere Nachrichten gesendet werden. Sie ist standardmäßig aktiviert.

### Markierte Wörter {#discord-words}

- „**Listen von Discord**“: Kreuzen Sie die zu blockierenden Listen an, „**Obszönitäten**“, „**Sexuelle Inhalte**“ und „**Beleidigungen und Schimpfwörter**“. Die letzten beiden sind standardmäßig angekreuzt.
- „**Erlaubte Wörter**“: Wörter, die nie blockiert werden, auch wenn sie in einer Liste stehen. Ein Wort pro Zeile oder durch Kommas getrennt, höchstens 60 Zeichen pro Wort und höchstens 1 000 Wörter. Die Platzhalter `*` von Discord werden akzeptiert.
- „**Am häufigsten blockierte Wörter**“ <PremiumTag />: die 20 Wörter der Listen von Discord, die in den letzten 30 Tagen die meisten Nachrichten blockiert haben. Wählen Sie sie unter „**Erlauben**“ aus, um sie zu Ihren erlaubten Wörtern hinzuzufügen. RaidProtect behält nur das Wort, nie die Nachricht.

#### Von RaidProtect erlaubte Wörter {#discord-allowed-words}

Die Listen von Discord blockieren in der Sprache des Servers manche Wörter zu Unrecht. Die Option „**Von RaidProtect erlaubte Wörter**“ lässt sie durch: Auf einem französischsprachigen Server erlaubt eine Liste zum Beispiel „retard“ und alle seine Formen. Kreuzen Sie sie im Fenster der erlaubten Wörter an.

RaidProtect hält diese Listen aktuell: Sie folgen der neuesten Version mit <PremiumTag />, oder wenn Sie ohne Premium auf „**Regeln aktualisieren**“ klicken.

### Gemeinsame Einstellungen {#discord-common}

Jeder Filter hat seine eigenen Einstellungen:

| Einstellung | Wirkung |
|---|---|
| „**Ausnahmen**“ | Die Rollen (höchstens 20) und die Kanäle oder Kategorien (höchstens 25), die der Filter durchlässt. Eine Kategorie umfasst alle ihre Kanäle. Discord erlaubt es nicht, ein einzelnes Mitglied auszunehmen. |
| „**Nachricht an den Verfasser**“ | Die Nachricht, die Discord dem Verfasser der blockierten Nachricht anzeigt. Lassen Sie das Feld leer, um keine anzuzeigen. |
| „**Alarmkanal**“ | Der Kanal, in dem Discord einen Alarm mit der blockierten Nachricht postet. Ohne Kanal gibt es keinen Alarm. |
| „**Sanktion**“ | Die RaidProtect-Sanktion, die verhängt wird, wenn Discord eine Nachricht blockiert: Verwarnung, Timeout (standardmäßig 10 Minuten), Jail, Kick, Softban oder Bann. „**Keine, nur die Nachricht wird blockiert**“ sanktioniert nicht. |

Die Änderungen gehen an Discord, wenn Sie speichern.

### Bereits in Discord erstellte Regeln {#discord-existing}

Discord akzeptiert pro Server nur einen Filter jedes Typs. Wenn Sie in den Servereinstellungen schon einen eingestellt haben, übernimmt RaidProtect ihn mit seinen Einstellungen und seinem Namen: Es ändert ihn, es ersetzt ihn nie.

## Häufig gestellte Fragen {#faq}

### Wie blockiere ich Links auf meinem Discord-Server?

Aktivieren Sie in `/settings` > Schutz > Automod > Links die Option „**Links blockieren**“, fügen Sie Ihre [erlaubten Domains](#links-domains) hinzu und speichern Sie. Um Links durchzulassen und nur die gefährlichen zu löschen, aktivieren Sie stattdessen die [Link-Analyse](#links-scan).

### Wie verbiete ich Wörter auf Discord?

Fügen Sie in `/settings` > Schutz > Automod > Nachrichten eine Regel „**Wortliste**“ hinzu, schreiben Sie ein Wort pro Zeile und speichern Sie. Discord blockiert die Nachricht dann vor dem Senden. Für Beleidigungen und sexuelle Inhalte können Sie auch die fertigen Listen von Discord unter [Markierte Wörter](#discord-words) aktivieren.

### Wie blockiere ich Einladungen zu anderen Discord-Servern?

Aktivieren Sie den Filter [Andere Server](#servers) und stellen Sie „**Einladung**“ auf „**Alle abgelehnt**“: Discord lehnt dann jede Einladung vor dem Senden ab. Um bestimmte Server durchzulassen, wählen Sie „**Zulassungsliste**“ und fügen Sie sie der Liste hinzu.

### Was ist der Unterschied zwischen dem AutoMod von Discord und dem Automod von RaidProtect?

Der AutoMod von Discord ist in Discord integriert und blockiert eine Nachricht vor dem Senden. Der Automod von RaidProtect stellt diese Filter für Sie ein und ergänzt eigene: Betrugsbilder, Dateiendungen, Link-Analyse und Sortierung der Einladungen. RaidProtect löscht die Nachricht dann direkt nach dem Senden.

### Warum blockiert der AutoMod eine Nachricht nicht?

Discord erfasst nie Mitglieder mit der Berechtigung Administrator oder Server verwalten: Testen Sie mit einem Konto ohne diese Berechtigungen. Prüfen Sie dann, ob Sie auf „**Speichern**“ geklickt haben, ob die Rolle oder der Kanal nicht in den Ausnahmen steht und ob die Regel nicht als „[**Nicht angewendet**](#rules-placement)“ markiert ist.

### Ist der Automod von RaidProtect kostenlos?

Ja, alle Filter sind kostenlos nutzbar. [Premium](/premium) bringt vor allem höhere Grenzen (Domains, Server, Regeln pro Kanal), weitere Linktypen zum Löschen, die automatische Umbenennung und die Regeln, die bei Discord nicht Platz finden.

### Können meine Partner weiterhin ihre Einladung teilen?

Ja. Fügen Sie sie der Zulassungsliste des Filters „Andere Server“ hinzu oder lassen Sie sie außerhalb der Sperrliste. Sie können auch [den Kanal ignorieren](#servers-ignored), in dem Sie Ihre Partnerschaften veröffentlichen.

### Was passiert, wenn ein Mitglied das abgelehnte Tag entfernt?

Seine Quarantäne wird automatisch aufgehoben.

### Werden Moderatoren gefiltert?

Nein. Mitglieder mit der Berechtigung „Server verwalten“ oder „Nachrichten verwalten“ werden vom Filter „Andere Server“ nie erfasst.
