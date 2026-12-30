---
title: "Discord Willkommensnachricht und automatische Rollen"
heading: "Ankünfte: neue Mitglieder begrüßen und prüfen"
sidebar_label: Ankünfte und Empfang
description: "Begrüßen Sie neue Mitglieder Ihres Discord-Servers mit Nachricht und Karte, vergeben Sie automatische Rollen und halten Sie neue Konten fern."
keywords: ["Willkommensnachricht", "Begrüßung", "Beitrittsnachricht", "Abschiedsnachricht", "Autorole", "automatische Rolle", "Kontoalter", "neue Accounts", "Profilbild"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Ein neues Mitglied auf Ihrem Discord-Server soll sich erwartet fühlen und die richtige Rolle erhalten, ohne dass jemand aus dem Team sich darum kümmern muss. RaidProtect schickt ihm eine **Willkommensnachricht** mit einer Karte auf seinen Namen und vergibt seine **automatischen Rollen**. Es kontrolliert auch hinzugefügte **Bots** und hält **eigens erstellte Konten** fern, die oft bei [Raids](/learn/discord-raid) eingesetzt werden.

<InBrief>

- <BotIcon name="User" />**Wofür:** jedes neue Mitglied begrüßen, ihm seine Rollen geben und zu junge Konten abweisen.
- <BotIcon name="Time" />**Standard:** keine Willkommensnachricht, solange Sie keinen Kanal gewählt haben.
- <BotIcon name="Settings" />**Wo einstellen:** <SettingsPath to={['Ankünfte']} />, neben dem [Captcha](./captcha.md) und dem [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Was passiert, wenn ein Mitglied ankommt? {#working}

RaidProtect prüft zuerst das Konto und begrüßt es dann. Ein abgewiesenes Konto erhält also weder eine automatische Rolle noch eine Willkommensnachricht.

1. **Es kontrolliert die Ankunft.** Der [Raid-Modus](./raid-mode.md#action), das [Mindestalter des Kontos](#minage) und dann das [Captcha](./captcha.md) greifen, sofern sie aktiv sind.
2. **Es begrüßt das Mitglied.** Nach der Aufnahme erhält das Mitglied seine [automatischen Rollen](#autorole) und seine [Willkommensnachricht](#welcome-message).

## <BotIcon name="ChannelText" />Willkommensnachricht {#welcome-message}

Die Willkommensnachricht wird im Kanal Ihrer Wahl gesendet, wenn ein Mitglied auf dem Server aufgenommen wird. Sie enthält Ihren Text, falls Sie einen geschrieben haben, und eine für jedes Mitglied erzeugte **Willkommenskarte**: sein Avatar, „Willkommen auf“ gefolgt vom Servernamen und seine Mitgliedsnummer, ohne Bots gezählt.

<Settings start="welcome" />

### Die Willkommensnachricht aktivieren {#welcome-config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Willkommensnachricht**“ auf „**Konfigurieren**“.
4. Wählen Sie unter „**Willkommenskanal**“ den Textkanal, in dem die Nachricht gesendet wird. Die Wahl eines Kanals aktiviert die Nachricht.

Der Willkommenskanal darf nicht der Kanal des Captchas, des Jails, des HoneyPots oder des DISCON sein. Wird der Kanal gelöscht, wird die Einstellung geleert.

Der Schalter oben rechts auf dem Bildschirm aktiviert oder deaktiviert die Willkommensnachricht. Eine Vorschau der Nachricht erscheint unter dem Bildschirm und aktualisiert sich bei jeder Änderung.

Die Schaltfläche „**Kanal entfernen**“, die unter der Auswahl erscheint, sobald ein Kanal gewählt ist, entfernt ihn: Die Nachricht wird dann nicht mehr öffentlich gepostet, nur die Willkommenskarte der [Activity des Captchas](./captcha.md#activity) bleibt aktiv.

:::info
Um Bots zu erkennen, braucht RaidProtect die Berechtigung **Server verwalten**. Ohne sie warnt Sie der Bildschirm der Willkommensnachricht, und die Nummer der Karte sowie `{server.human_count}` zählen die Bots mit.
:::

### Text und Variablen {#welcome-text}

<SettingsPath to={['Ankünfte', 'Willkommensnachricht', 'Nachrichteninhalt', 'Text']} />

Schreiben Sie Ihre Nachricht in „**Nachricht 1**“ (höchstens 400 Zeichen pro Nachricht) und bestätigen Sie. Lassen Sie alle Felder leer, um nur die Karte zu senden: Die Nachricht geht dann ohne Text ab, und die Karte und die [Schaltflächen](#welcome-buttons) erscheinen allein, ohne Farbbalken.

<SettingsModal name="welcomeText" />

**Mehrere zufällig gewählte Nachrichten:** Füllen Sie auch „**Nachricht 2**“ aus, um die Begrüßung abwechslungsreicher zu gestalten. Jeder Neuankömmling erhält eine der ausgefüllten Nachrichten, zufällig ausgewählt, und die Vorschau des Bildschirms zeigt die erste. Sie haben 2 Nachrichten in der kostenlosen Version, 4 mit [Premium](/premium) („**Nachricht 3 (Premium)**“ und „**Nachricht 4 (Premium)**“).

Solange Sie nie einen Text festgelegt haben, verwendet die Nachricht den Standardtext „Willkommen `{user.mention}` auf **`{server.name}`**! 🎉“ in der Sprache des Servers. Sie können diese Variablen verwenden:

| Variable | Wird ersetzt durch |
|---|---|
| `{user.mention}` | Die Erwähnung des Mitglieds |
| `{user.name}` | Sein Benutzername |
| `{user.displayname}` | Sein Anzeigename |
| `{user.id}` | Seine [Kennung](../guides/id.mdx) |
| `{user.created}` | Das Erstellungsdatum seines Kontos, relativ (zum Beispiel „vor 3 Jahren“) |
| `{server.name}` | Der Name des Servers |
| `{server.member_count}` | Die Anzahl der Mitglieder des Servers |
| `{server.human_count}` | Die Anzahl der Mitglieder des Servers, ohne Bots |
| `{server.id}` | Die Kennung des Servers |

:::tip
`{user.created}` hilft Ihrem Team, auf einen Blick ein am selben Tag erstelltes Konto zu erkennen, zum Beispiel: „Willkommen `{user.mention}`, Konto erstellt `{user.created}`.“
:::

### Aussehen {#welcome-look}

<SettingsPath to={['Ankünfte', 'Willkommensnachricht', 'Nachrichteninhalt', 'Aussehen']} />

Die Schaltfläche „**Aussehen**“ öffnet ein Fenster mit zwei Einstellungen:

<SettingsModal name="welcomeLook" />

| Einstellung | Auswahl |
|---|---|
| „**Nachrichtenformat**“ | „**Embed**“ *(Standard)*: das klassische Format, der Text und die Karte in einem Embed. „**Komponenten V2**“: der Text, die Karte und die Schaltflächen in einem einzigen Block, mit dem neuen Layout von Discord. |
| „**Kartenhintergrund**“ | „**RaidProtect**“ *(Standard)*: der RaidProtect-Farbverlauf. „**Einfarbig hell**“ oder „**Einfarbig dunkel**“: ein einfarbiger Hintergrund ohne Verlauf. „**Eigene Farbe**“ (<PremiumTag />): die Farbe Ihrer Wahl, mit der Farbauswahl „**Hintergrundfarbe (Premium)**“. |

Ohne Premium wird eine eigene Farbe nicht gespeichert, Ihre anderen Einstellungen jedoch schon.

### Optionen {#welcome-mention}

<SettingsPath to={['Ankünfte', 'Willkommensnachricht', 'Optionen']} />

Die Zeile „**Optionen**“ fasst die Optionen der Nachricht zusammen. Klicken Sie auf „**Einstellen**“, um sie in einem Fenster zu ändern:

<SettingsModal name="welcomeOptions" />

- „**Mitglied erwähnen**“, standardmäßig angekreuzt: Seine Erwähnung benachrichtigt das Mitglied, wenn seine Willkommensnachricht gepostet wird. Sie erwähnt nur die Neuankömmlinge, niemals `@everyone` oder Rollen.
- „**Willkommensnachricht löschen, wenn das Mitglied schnell geht**“, standardmäßig nicht angekreuzt: Verlässt das Mitglied den Server innerhalb von 30 Minuten (24 Stunden mit [Premium](/premium)), wird seine Willkommensnachricht gelöscht. Gruppenweise Abgänge, zum Beispiel nach einem Raid, werden gemeinsam behandelt.

### Schaltflächen {#welcome-buttons}

<SettingsPath to={['Ankünfte', 'Willkommensnachricht', 'Buttons verwalten']} />

Sie können unter der Nachricht Schaltflächen hinzufügen, die zu einem Kanal des Servers führen, zum Beispiel „Regeln lesen“. Wählen Sie „**Button hinzufügen**“, geben Sie ihm einen Namen und wählen Sie den zu verlinkenden Kanal.

Sie können ihm auch ein **Emoji** geben: ein Standard-Emoji oder ein Emoji dieses Servers (`<:nom:id>`, `:nom:` oder seine ID). Ein ungültiges Emoji verhindert das Speichern nicht: Die Schaltfläche wird ohne Emoji erstellt.

Um eine Schaltfläche zu ändern oder zu löschen, wählen Sie sie in derselben Liste aus.

Hat Ihr Server einen Server-Guide mit Aktionen, bietet „**Buttons verwalten**“ auch „**Aus dem Server-Guide hinzufügen**“ („Übernimmt die Aktionen Ihres Server-Guides“). Ein Fenster „**Schaltflächen des Server-Guides**“ listet die Aktionen des Guides auf: Jede angekreuzte Aktion wird zu einer Schaltfläche zu ihrem Kanal, mit ihrem Titel und ihrem Emoji. Eine bereits vorhandene Schaltfläche für denselben Kanal wird ersetzt. Die Gesamtzahl bleibt innerhalb der unten genannten Grenze: Wird sie überschritten, wird nichts gespeichert und eine Meldung nennt das Maximum.

**Grenzen:** 2 Schaltflächen in der kostenlosen Version, 4 Schaltflächen in der [Premium](/premium)-Version. Läuft das Premium ab, bleiben nur die ersten 2 Schaltflächen sichtbar.

### Farbe <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Geben Sie der Willkommensnachricht Ihre Farbe: Der Balken links und die Karte erhalten denselben Farbton.

Klicken Sie unter „**Nachrichteninhalt**“ auf „**Farbe**“ und nehmen Sie eine Farbe aus der Liste oder wählen Sie mit „**Eigene Farbe**“ Ihre eigene.

Ohne Auswahl übernimmt die Nachricht die Farbe Ihres [angepassten Bots](/premium), sonst die Standardfarbe.

</PremiumCard>

### Ansturm und Raids {#welcome-raid}

- **Bündelung:** Wenn viele Mitglieder gleichzeitig ankommen, werden die Beitritte gebündelt, um den Kanal nicht zu überfluten.
- **Pause während eines Raids:** Solange der [Raid-Modus](./raid-mode.md) von RaidProtect oder die [Beitrittssperre](./join-lock.mdx) aktiv ist, wird keine Willkommensnachricht gesendet.

## <BotIcon name="Role" />Automatische Rollen {#autorole}

Automatische Rollen werden jedem neuen Mitglied direkt bei der Ankunft vergeben oder nach bestandenem [Captcha](./captcha.md), falls dieses aktiv ist. Sie ersetzen die frühere automatische Rolle des Captchas, deren Einstellung automatisch übernommen wurde.

<SettingsPath to={['Ankünfte', 'Auto-Rollen']} />

Wählen Sie eine oder mehrere Rollen. Um alle automatischen Rollen zu entfernen, klicken Sie auf „**Zurücksetzen**“.

<Settings start="autorole" />

**Grenzen:** 3 Rollen in der kostenlosen Version, 10 Rollen in der [Premium](/premium)-Version.

**Wählen Sie Rollen ohne Berechtigungen:** Eine bei der Ankunft vergebene Rolle sollte keinerlei Befugnisse gewähren. RaidProtect lehnt ab:

- Rollen, die von einer Integration verwaltet werden;
- Rollen über seiner eigenen oder Ihrer;
- Rollen mit einer Moderationsberechtigung;
- die nicht verifizierte Rolle des Captchas.

Es warnt Sie, wenn eine gewählte Rolle später Berechtigungen erhält. Trägt eine gewählte Rolle abgelehnte Berechtigungen, bietet der Fehlerhinweis eine Schaltfläche „**Berechtigungen entfernen**“ („**@Rolle korrigieren**“ bei mehreren Rollen) an, die sie für Sie entfernt. Die Bedingungen sind dieselben wie bei der [Tag-Rolle](./tag-role.md): Berechtigung **Rollen verwalten**, höher platzierte Rolle und keine Berechtigung, die Sie selbst nicht haben.

:::warning
Wenn Ihr Server einen anderen Bot für seine automatische Rolle verwendet, vergibt dieser die Rolle möglicherweise vor dem Captcha. Ersetzen Sie ihn durch die automatischen Rollen von RaidProtect.
:::

## <BotIcon name="Bots" />Ankunft der Bots {#bots}

Der **Antibot** von RaidProtect kontrolliert die Bots, die Ihrem Server beitreten.

<SettingsPath to={['Ankünfte', 'Bots']} />

- **Rollen der Bots:** werden jedem Bot direkt bei seiner Ankunft vergeben, **anstelle** der [automatischen Rollen](#autorole). Ohne gewählte Rolle erhalten die Bots die automatischen Rollen. **Grenzen:** 1 Rolle in der kostenlosen Version, 15 mit [Premium](/premium).
- **Nicht freigegebene Bots kicken:** Jeder hinzugefügte Bot wird gekickt, es sei denn, er wurde zuvor [freigegeben](#bypass-bot). Standardmäßig deaktiviert.
- **Verwaltung der Bot-Ankunft:** wer das Kicken aktivieren oder deaktivieren und einen Bot mit `/bypass bot` freigeben darf.

| Verwaltung der Bot-Ankunft | Wer es tun darf |
|---|---|
| „**Nur Besitzer**“ | Der Besitzer des Servers. |
| „**Authentifizierte Administratoren**“ | Mitglieder mit der Berechtigung Administrator und einer geöffneten Sitzung im [Authentication Manager](./authentication-manager.mdx) auf dem Server. |
| „**Administratoren**“ | Mitglieder mit der Berechtigung Administrator, ohne Sitzung. |

Standardmäßig ist es nur der Besitzer auf Servern, die RaidProtect schon hatten, und sind es die authentifizierten Administratoren auf neuen. Der Besitzer des Servers darf es immer, und nur er ändert diese Einstellung.

Bei den Rollen der Bots lehnt RaidProtect Rollen ab, die von einer Integration verwaltet werden, Rollen über seiner eigenen oder Ihrer und Rollen, die die Berechtigung **Administrator** gewähren. Eine Rolle mit einer Moderationsberechtigung wird mit einer Warnung akzeptiert: Behalten Sie sie vertrauenswürdigen Bots vor.

### Einen Bot freigeben {#bypass-bot}

<Command name="/bypass bot [bot]" />

Dieser Befehl folgt der [Verwaltung der Bot-Ankunft](#bots): Standardmäßig müssen Sie der Besitzer des Servers oder ein authentifizierter Administrator sein. Ersetzen Sie `[bot]` durch den freizugebenden Bot: Er kann dem Server **einmal** innerhalb der folgenden 10 Minuten beitreten, ohne gekickt zu werden. Ohne Bot listet der Befehl die aktuell freigegebenen Bots auf. Jede Freigabe wird in Ihren Logs festgehalten.

:::info
RaidProtect benötigt die Berechtigung „**Mitglieder kicken**“ und eine Rolle über der des Bots, um ihn zu kicken. Andernfalls weist das Log darauf hin, und der Bot bleibt.
:::

## <BotIcon name="Calendar" />Mindestalter des Kontos {#minage}

Raids nutzen oft kurz zuvor erstellte Konten. Verlangen Sie ein Mindestalter für die Discord-Konten neuer Mitglieder: Zu junge Konten werden gekickt oder zurückgehalten. Der Filter gilt bei jedem Beitritt, nicht nur während eines Raids.

<SettingsPath to={['Ankünfte', 'Mindestalter des Kontos']} />

1. Wählen Sie unter „**Mindestalter des Kontos**“ 2 Stunden, 12 Stunden, 1 Tag oder 2 Tage oder „**Benutzerdefinierter Wert**“ (zum Beispiel `0y 3d 1h`, maximal 10 Jahre).
2. Wählen Sie unter „**Aktion**“, was mit zu jungen Konten geschieht.

Um den Filter zu deaktivieren, klicken Sie auf „**Zurücksetzen**“. RaidProtect benötigt die Berechtigung `KICK_MEMBERS`.

<Settings start="minage" />

### Aktionen {#minage-action}

| Aktion | Wirkung auf ein zu junges Konto |
|---|---|
| „**Kicken**“ (Standard) | Es wird bei jedem Versuch gekickt, solange sein Konto zu jung ist. |
| „**Quarantäne bis zum erforderlichen Alter**“ | Es tritt bei, ohne etwas vom Server zu sehen (über die [Jail-Rolle](./sanctions.mdx#jail)), und verlässt seine Quarantäne, sobald es das erforderliche Alter hat, zum angegebenen Datum. |
| „**Am Eingang festhalten**“ | Es wird an einem [Captcha](./captcha.md) festgehalten, das es erst lösen kann, wenn das Alter erreicht ist. |

Das Konto erhält eine Privatnachricht mit dem Datum, ab dem es Zugang zum Server hat. Kicks, Quarantänen und Banns werden im Log-Kanal festgehalten.

Zwei Aktionen erfordern eine weitere Einstellung:

- „**Quarantäne bis zum erforderlichen Alter**“ erfordert eine Jail-Rolle, die im Tab „**Moderation**“ > „**Sanktionen**“ konfiguriert wird. Ohne sie schlägt RaidProtect Ihnen vor, sie zu konfigurieren oder stattdessen „**Bis zum erforderlichen Alter bannen**“ zu wählen: Das Konto verlässt den Server und sein Bann wird zum richtigen Zeitpunkt automatisch aufgehoben.
- „**Am Eingang festhalten**“ erfordert ein aktives [Captcha](./captcha.md).

### Ein zu junges Konto freigeben {#bypass-minage}

<Command name="/bypass minage [@user]" />

Ersetzen Sie `[@user]` durch die [Kennung](../guides/id.mdx) des Mitglieds: Es hat 10 Minuten Zeit, dem Server beizutreten, ohne durch das erforderliche Alter blockiert zu werden. Ohne Nutzer zeigt der Befehl die Liste der aktuell freigegebenen Nutzer an.

Der Befehl hebt auch die Quarantäne eines zu jungen Kontos auf. `/unjail` hebt sie nicht auf: Es gibt den zu verwendenden Befehl an.

## Häufig gestellte Fragen {#faq}

### Wie richte ich eine Willkommensnachricht auf Discord ein?

Führen Sie mit RaidProtect `/settings` aus, öffnen Sie den Tab „**Ankünfte**“ und klicken Sie neben „**Willkommensnachricht**“ auf „**Konfigurieren**“. Wählen Sie einen Kanal: Die Nachricht ist aktiviert, mit einem Standardtext und einer Karte auf den Namen des Mitglieds. Danach können Sie den [Text](#welcome-text), das [Aussehen](#welcome-look) und die [Schaltflächen](#welcome-buttons) ändern.

### Wie vergibt man auf Discord automatisch eine Rolle an neue Mitglieder?

Öffnen Sie in `/settings` den Tab „**Ankünfte**“, klicken Sie neben „**Auto-Rollen**“ auf „**Konfigurieren**“ und wählen Sie die Rollen. Jedes neue Mitglied erhält sie direkt bei seiner Ankunft oder nach bestandenem [Captcha](./captcha.md), falls es aktiv ist.

### Warum wird die Willkommensnachricht nicht gesendet?

Prüfen Sie, dass der Schalter aktiviert und ein Kanal gewählt ist: Wurde der Kanal gelöscht, ist die Einstellung leer. Bei einem Captcha geht die Nachricht erst nach bestandenem Captcha ab. Sie ist auch während eines Raids oder einer [Beitrittssperre](./join-lock.mdx) pausiert.

### Wie verhindert man das Hinzufügen von Bots auf einem Discord-Server?

Aktivieren Sie „**Nicht freigegebene Bots kicken**“ in den Einstellungen der [Bot-Ankunft](#bots): Jeder hinzugefügte Bot wird gekickt, außer Sie haben ihn zuvor mit `/bypass bot [bot]` freigegeben.

### Ist die Willkommensnachricht kostenlos?

Ja, mit der Karte, 2 zufällig gewählten Nachrichten und 2 Schaltflächen. [Premium](/premium) erhöht auf 4 Nachrichten und 4 Schaltflächen und fügt die Farbe der Nachricht und eine eigene Farbe für den Kartenhintergrund hinzu.

### Wann wird die Willkommensnachricht gesendet?

Wenn das Mitglied aufgenommen wird: direkt bei seiner Ankunft, wenn das Captcha nicht gilt, andernfalls nach bestandenem Captcha. Während eines Raids oder einer Beitrittssperre wird sie nicht gesendet.

### Kann man die Willkommenskarte entfernen?

Nein, die Willkommenskarte ist jeder Willkommensnachricht beigefügt. Sie können jedoch ihren Hintergrund im [Aussehen](#welcome-look) ändern: der RaidProtect-Farbverlauf, ein einfarbiger heller oder dunkler Hintergrund oder mit Premium eine Farbe Ihrer Wahl.

### Wie viele automatische Rollen kann man vergeben?

3 Rollen in der kostenlosen Version und 10 mit Premium. Rollen mit einer Moderationsberechtigung werden abgelehnt.

### Werden die automatischen Rollen vor dem Captcha vergeben?

Nein. Wenn das Captcha für das Mitglied gilt, erhält es seine automatischen Rollen nach bestandenem Captcha.

### Welches Mindestalter sollte man wählen?

Ein Wert von wenigen Stunden bis 1 Tag genügt, um die meisten für einen Raid erstellten Konten fernzuhalten, ohne echte Mitglieder zu stören. Der [Befehl `/setup`](../setup.md) setzt standardmäßig 6 Stunden.

### Wird ein zu junges Konto gebannt?

Nein, standardmäßig nicht: Es wird bei jedem Versuch gekickt. Sie können es auch bis zum erforderlichen Alter in Quarantäne setzen oder hinter dem Captcha zurückhalten. Der temporäre Bann ist nur eine Ausweichlösung, wenn die Jail-Rolle nicht konfiguriert ist.
