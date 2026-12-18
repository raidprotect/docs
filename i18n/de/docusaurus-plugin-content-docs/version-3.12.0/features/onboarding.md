---
title: Ankunft und Empfang
description: "Der Empfang von RaidProtect begrüßt die neuen Mitglieder Ihres Discord-Servers, gibt ihnen ihre Rollen und filtert zu junge Konten heraus."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Der **Empfang** von RaidProtect kümmert sich um die neuen Mitglieder Ihres Discord-Servers, sobald sie ankommen: eine **Willkommensnachricht** mit einer Karte auf ihren Namen, **automatische Rollen** und ein **Mindestalter des Kontos**, das eigens für den Anlass erstellte Konten fernhält, die oft bei [Raids](/de/learn/discord-raid) eingesetzt werden. Diese drei Einstellungen finden Sie im Tab „**Ankünfte**“ von `/settings`, neben dem [Captcha](./captcha.md) und dem [Auto RaidMode](./raid-mode.md).

## ❓ Wie funktioniert es? {#working}

Wenn ein Nutzer Ihrem Server beitritt, greifen vor seiner Aufnahme der [Raid-Modus](./raid-mode.md#action), das [Mindestalter des Kontos](#minage) und dann das [Captcha](./captcha.md). Nach der Aufnahme erhält er seine [automatischen Rollen](#autorole) und seine [Willkommensnachricht](#welcome-message).

## 👋 Willkommensnachricht {#welcome-message}

Die Willkommensnachricht wird im Kanal Ihrer Wahl gesendet, wenn ein Mitglied auf dem Server aufgenommen wird. Sie enthält eine für jedes Mitglied erzeugte **Willkommenskarte** (sein Avatar, „Willkommen auf“ gefolgt vom Servernamen und seine Mitgliedsnummer, ohne Bots gezählt), der Ihr Text vorangestellt ist, falls Sie einen geschrieben haben. Um Bots zu erkennen, braucht RaidProtect die Berechtigung **Server verwalten**: Ohne sie warnt Sie der Bildschirm der Willkommensnachricht, und sowohl die Nummer auf der Karte als auch `{server.human_count}` zählen dann auch die Bots.

<Settings start="welcome" />

### Die Willkommensnachricht aktivieren {#welcome-config}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Willkommensnachricht**“ auf „**Konfigurieren**“.
4. Wählen Sie unter „**Willkommenskanal**“ den Textkanal, in dem die Nachricht gesendet wird. Die Wahl eines Kanals aktiviert die Nachricht.

Die Schaltfläche „**Kanal entfernen**“, die unter der Auswahl erscheint, sobald ein Kanal gewählt ist, entfernt ihn: Die Nachricht wird dann nicht mehr öffentlich gepostet, nur die Willkommenskarte der [Activity des Captchas](./captcha.md#activity) bleibt aktiv.

Der Schalter oben rechts auf dem Bildschirm aktiviert oder deaktiviert die Willkommensnachricht. Eine Vorschau der Nachricht erscheint unter dem Bildschirm und aktualisiert sich bei jeder Änderung.

:::info
Der Willkommenskanal darf nicht der Kanal des Captchas, des Jails, des HoneyPots oder des DISCON sein. Wird der Kanal gelöscht, wird die Einstellung geleert.
:::

### Text und Variablen {#welcome-text}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Willkommensnachricht**“ auf „**Konfigurieren**“.
4. Klicken Sie unter „**Nachrichteninhalt**“ auf „**Text**“.
5. Schreiben Sie Ihre Nachricht in „**Nachricht 1**“ (höchstens 400 Zeichen pro Nachricht) und bestätigen Sie. Lassen Sie alle Felder leer, um nur die Karte zu senden: Die Nachricht wird dann ohne Text gesendet, und die Karte und die [Schaltflächen](#welcome-buttons) erscheinen allein, ohne die Farbleiste.

<SettingsModal name="welcomeText" />

**Mehrere zufällig gewählte Nachrichten:** Füllen Sie auch „**Nachricht 2**“ aus, um die Begrüßung abwechslungsreicher zu gestalten. Jeder Neuankömmling erhält eine der ausgefüllten Nachrichten, zufällig ausgewählt, und die Vorschau des Bildschirms zeigt die erste. Sie haben 2 Nachrichten in der kostenlosen Version, 4 mit [Premium](/de/premium) („**Nachricht 3 (Premium)**“ und „**Nachricht 4 (Premium)**“).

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

Die Schaltfläche „**Aussehen**“ unter „**Nachrichteninhalt**“ öffnet ein Fenster mit zwei Einstellungen:

<SettingsModal name="welcomeLook" />

| Einstellung | Auswahl |
|---|---|
| „**Nachrichtenformat**“ | „**Embed**“ *(Standard)*: das klassische Format, der Text und die Karte in einem Embed. „**Komponenten V2**“: der Text, die Karte und die Schaltflächen in einem einzigen Block, mit dem neuen Layout von Discord. |
| „**Kartenhintergrund**“ | „**RaidProtect**“ *(Standard)*: der RaidProtect-Farbverlauf. „**Einfarbig hell**“ oder „**Einfarbig dunkel**“: ein einfarbiger Hintergrund ohne Farbverlauf. „**Eigene Farbe**“ (**Premium**): die Farbe Ihrer Wahl, mit dem Farbwähler „**Hintergrundfarbe (Premium)**“. |

Ohne Premium wird eine eigene Farbe nicht gespeichert, Ihre anderen Einstellungen jedoch schon.

### Optionen {#welcome-mention}

Die Zeile „**Optionen**“ fasst die Optionen der Nachricht zusammen. Klicken Sie auf „**Einstellen**“, um sie in einem Fenster zu ändern:

<SettingsModal name="welcomeOptions" />

- „**Mitglied erwähnen**“, standardmäßig angekreuzt: Seine Erwähnung benachrichtigt das Mitglied, wenn seine Willkommensnachricht gepostet wird. Sie erwähnt nur die Neuankömmlinge, niemals @everyone oder Rollen.
- „**Willkommensnachricht löschen, wenn das Mitglied schnell geht**“, standardmäßig nicht angekreuzt: Verlässt das Mitglied den Server innerhalb von 30 Minuten (24 Stunden mit [Premium](/de/premium)), wird seine Willkommensnachricht gelöscht. Gruppenweise Abgänge, zum Beispiel nach einem Raid, werden gemeinsam behandelt.

### Schaltflächen {#welcome-buttons}

Sie können unter der Nachricht Schaltflächen hinzufügen, die zu einem Kanal des Servers führen, zum Beispiel „Regeln lesen“.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Willkommensnachricht**“ auf „**Konfigurieren**“.
4. Wählen Sie unter „**Buttons verwalten**“ die Option „**Button hinzufügen**“.
5. Geben Sie der Schaltfläche einen Namen, wählen Sie den zu verlinkenden Kanal und, wenn Sie möchten, ein **Emoji**: ein Standard-Emoji oder ein Emoji dieses Servers (`<:nom:id>`, `:nom:` oder seine ID). Ein ungültiges Emoji verhindert das Speichern nicht: Die Schaltfläche wird ohne Emoji erstellt.

Um eine Schaltfläche zu ändern oder zu löschen, wählen Sie sie in derselben Liste aus.

Hat Ihr Server einen Server-Guide mit Aktionen, bietet „**Schaltflächen verwalten**“ auch „**Aus dem Server-Guide hinzufügen**“ („Übernimmt die Aktionen Ihres Server-Guides“). Ein Fenster „**Schaltflächen des Server-Guides**“ listet die Aktionen des Guides auf: Jede angekreuzte Aktion wird zu einer Schaltfläche zu ihrem Kanal, mit ihrem Titel und ihrem Emoji. Eine bereits vorhandene Schaltfläche für denselben Kanal wird ersetzt. Die Gesamtzahl bleibt innerhalb der unten genannten Grenze: Wird sie überschritten, wird nichts gespeichert und eine Meldung nennt das Maximum.

**Grenzen:** 2 Schaltflächen in der kostenlosen Version, 4 Schaltflächen in der [Premium](/de/premium)-Version. Läuft das Premium ab, bleiben nur die ersten 2 Schaltflächen sichtbar.

### Farbe <span className="badge-premium">Premium</span> {#welcome-color}

Mit [Premium](/de/premium) klicken Sie unter „**Nachrichteninhalt**“ auf „**Farbe**“, um die Farbe der Leiste links neben der Nachricht zu wählen: eine RaidProtect-Farbe aus der Liste oder eine beliebige Farbe mit dem Farbwähler „**Eigene Farbe**“. Wenn Sie sie ändern, ersetzt sie die Farbe aus der Liste. Ohne Auswahl übernimmt die Nachricht die Farbe des Bot-Namens, wenn Sie es [angepasst](/de/premium) haben, andernfalls die Standardfarbe. Die Willkommenskarte wird in derselben Farbe getönt.

### Ansturm und Raids {#welcome-raid}

- **Bündelung:** Wenn viele Mitglieder gleichzeitig ankommen, werden die Beitritte gebündelt, um den Kanal nicht zu überfluten.
- **Pause während eines Raids:** Solange der [Raid-Modus](./raid-mode.md) von RaidProtect oder die [Beitrittssperre](./join-lock.mdx) aktiv ist, wird keine Willkommensnachricht gesendet.

## 🏷️ Automatische Rollen {#autorole}

Automatische Rollen werden jedem neuen Mitglied direkt bei der Ankunft vergeben oder nach bestandenem [Captcha](./captcha.md), falls dieses aktiv ist. Sie ersetzen die frühere automatische Rolle des Captchas, deren Einstellung automatisch übernommen wurde.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Auto-Rollen**“ auf „**Konfigurieren**“.
4. Wählen Sie eine oder mehrere Rollen aus.

Um alle automatischen Rollen zu entfernen, klicken Sie auf „**Zurücksetzen**“.

<Settings start="autorole" />

**Grenzen:** 3 Rollen in der kostenlosen Version, 10 Rollen in der [Premium](/de/premium)-Version.

:::warning
Wählen Sie Rollen ohne Berechtigungen: Eine bei der Ankunft vergebene Rolle sollte keinerlei Befugnisse gewähren. RaidProtect lehnt Rollen ab, die von einer Integration verwaltet werden, Rollen über seiner eigenen oder Ihrer, Rollen mit einer Moderationsberechtigung und die nicht verifizierte Rolle des Captchas. Es warnt Sie, wenn eine gewählte Rolle später Berechtigungen erhält. Trägt eine gewählte Rolle abgelehnte Berechtigungen, bietet der Fehlerhinweis eine Schaltfläche „**Diese Berechtigungen entfernen**“ („**@Rolle korrigieren**“ bei mehreren Rollen) an, die sie für Sie entfernt, unter denselben Bedingungen wie bei der [Tag-Rolle](./tag-role.md): Berechtigung **Rollen verwalten**, höher platzierte Rolle und keine Berechtigung, die Sie selbst nicht haben.
:::
:::info
Wenn Ihr Server einen anderen Bot für seine automatische Rolle verwendet, vergibt dieser die Rolle möglicherweise vor dem Captcha. Ersetzen Sie ihn durch die automatischen Rollen von RaidProtect.
:::

## 🤖 Ankunft der Bots {#bots}

Das ist der **Antibot** von RaidProtect: Er kontrolliert die Bots, die Ihrem Server beitreten.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Bots**“ auf „**Konfigurieren**“.

- **Rollen der Bots**: werden jedem Bot direkt bei seiner Ankunft **anstelle** der [automatischen Rollen](#autorole) vergeben. Ohne gewählte Rolle erhalten die Bots die automatischen Rollen. **Grenzen:** 1 Rolle in der kostenlosen Version, 15 mit [Premium](/de/premium).
- **Nicht freigegebene Bots kicken**: Jeder hinzugefügte Bot wird gekickt, es sei denn, er wurde zuvor [freigegeben](#bypass-bot). Standardmäßig deaktiviert.
- **Verwaltung der Bot-Ankunft**: wer den Kick aktivieren oder deaktivieren und einen Bot mit `/bypass bot` freigeben darf: „**Nur Besitzer**“, „**Authentifizierte Administratoren**“ (Administrator-Berechtigung und eine offene [Authentication-Manager](./authentication-manager.mdx)-Sitzung auf dem Server) oder „**Administratoren**“ (die Administrator-Berechtigung genügt). Der Eigentümer des Servers darf es immer, und nur er ändert diese Einstellung. Standard: nur Besitzer auf Servern, die RaidProtect schon hatten, authentifizierte Administratoren auf neuen.

RaidProtect lehnt Rollen ab, die von einer Integration verwaltet werden, Rollen über seiner eigenen oder Ihrer und Rollen, die die Berechtigung **Administrator** gewähren. Eine Rolle mit einer Moderationsberechtigung wird mit einer Warnung akzeptiert: Behalten Sie sie vertrauenswürdigen Bots vor.

### Einen Bot freigeben {#bypass-bot}

Verwenden Sie den Befehl: ```/bypass bot [bot]```

Ersetzen Sie `[bot]` durch den freizugebenden Bot: Er kann dem Server **einmal** innerhalb der folgenden 10 Minuten beitreten, ohne gekickt zu werden. Ohne Bot listet der Befehl die aktuell freigegebenen Bots auf. Jede Freigabe wird in Ihren Logs festgehalten.

:::info
RaidProtect benötigt die Berechtigung „**Mitglieder kicken**“ und eine Rolle über der des Bots, um ihn zu kicken. Andernfalls weist das Log darauf hin, und der Bot bleibt.
:::

## 🎂 Mindestalter des Kontos {#minage}

Zur Erhöhung der Sicherheit können Sie ein Mindestalter für die Discord-Konten neuer Mitglieder verlangen. Kurz vor einem Raid erstellte Konten kommen nicht durch die Tür. Der Filter gilt bei jedem Beitritt.

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Mindestalter des Kontos**“ auf „**Konfigurieren**“.
4. Wählen Sie unter „**Mindestalter des Kontos**“ 2 Stunden, 12 Stunden, 1 Tag oder 2 Tage oder „**Benutzerdefinierter Wert**“ (zum Beispiel `0y 3d 1h`, maximal 10 Jahre).
5. Wählen Sie unter „**Aktion**“, was mit zu jungen Konten geschieht.

Um den Filter zu deaktivieren, klicken Sie auf „**Zurücksetzen**“. RaidProtect benötigt die Berechtigung `KICK_MEMBERS`.

<Settings start="minage" />

### Aktionen {#minage-action}

| Aktion | Wirkung auf ein zu junges Konto |
|---|---|
| „**Kicken**“ (Standard) | Es wird bei jedem Versuch gekickt, solange sein Konto zu jung ist. |
| „**Quarantäne bis zum erforderlichen Alter**“ | Es tritt bei, ohne etwas vom Server zu sehen (über die [Jail-Rolle](./sanctions.mdx#jail)), und verlässt seine Quarantäne, sobald es das erforderliche Alter hat, zum angegebenen Datum. |
| „**Am Eingang festhalten**“ | Es wird an einem [Captcha](./captcha.md) festgehalten, das es erst lösen kann, wenn das Alter erreicht ist. |

Das Konto erhält eine Privatnachricht mit dem Datum, ab dem es Zugang zum Server hat. Kicks, Quarantänen und Banns werden im Log-Kanal festgehalten.

:::info
- „**Quarantäne bis zum erforderlichen Alter**“ erfordert eine Jail-Rolle, die im Tab „**Moderation**“ > „**Sanktionen**“ konfiguriert wird. Ohne sie schlägt RaidProtect Ihnen vor, sie zu konfigurieren oder auf „**Bis zum erforderlichen Alter bannen**“ zurückzufallen: Das Konto verlässt den Server und sein Bann wird zum richtigen Zeitpunkt automatisch aufgehoben.
- „**Am Eingang festhalten**“ erfordert ein aktives [Captcha](./captcha.md).
:::

### 🎫 Bypass des Mindestalters {#bypass-minage}

Verwenden Sie den Befehl: ```/bypass minage [@user]```

Ersetzen Sie `[@user]` durch die gewünschte [Kennung](../guides/id.mdx); diese Person hat dann 10 Minuten Zeit, dem Server beizutreten, ohne durch das erforderliche Alter blockiert zu werden. Sie können den Befehl auch ohne Angabe eines Nutzers verwenden, um die aktuelle Liste der Bypass-Nutzer anzuzeigen. Er hebt auch die Quarantäne eines zu jungen Kontos auf. `/unjail` hebt sie nicht auf: Es gibt den zu verwendenden Befehl an.

## Häufig gestellte Fragen {#faq}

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
