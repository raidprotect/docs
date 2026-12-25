---
title: "RaidProtect funktioniert nicht: Was tun?"
sidebar_label: Fehlfunktionen
description: "Befehlsfehler, Anti-Spam reagiert nicht, Captcha umgangen: die Lösungen für die häufigsten Probleme von RaidProtect auf Discord."
keywords: ["antwortet nicht", "geht nicht", "funktioniert nicht mehr", "Bug", "offline", "Problem", "fehlende Berechtigung"]
---

RaidProtect zeigt einen Fehler an, sanktioniert einen Spammer nicht oder lässt Mitglieder ohne Captcha herein? Diese Seite bündelt die häufigsten Probleme auf einem Discord-Server und zeigt, wie Sie sie lösen.

Prüfen Sie zuerst zwei Dinge, die in den meisten der folgenden Fälle helfen:
- RaidProtect hat die Berechtigung **Administrator**;
- seine Rolle steht auf derselben Ebene wie die der Administratoren. Der Bildschirm [„**Hierarchie**“](../setup.md#hierarchy) in `/settings` listet die Rollen auf, die über ihm stehen.

Steht Ihr Problem nicht auf dieser Seite oder reicht die Lösung nicht aus, [kontaktieren Sie unseren Support](https://raidprotect.bot/discord).

## Der Bot zeigt einen Fehler an, wenn ich einen Befehl ausführe {#commands}

Die Fehlermeldung nennt oft, was nicht stimmt, kann aber auch allgemeiner sein. Versuchen Sie in dieser Reihenfolge:

1. **Folgen Sie dem Hinweis.** Bittet der Bot Sie, etwas zu tun, tun Sie es.
2. **Prüfen Sie die Parameter des Befehls.** Schauen Sie in der [Befehlsliste](../commands.mdx) nach, wie er geschrieben wird. Die eckigen Klammern (`[]`) werden nicht mitgetippt.
3. **Prüfen Sie die Berechtigungen des Bots**: die Berechtigung **Administrator** und eine Rolle auf derselben Ebene wie die der Administratoren.
4. **Wiederholen Sie den Befehl.** Das Problem kann vorübergehend sein.

Der Fehler bleibt bestehen? [Kontaktieren Sie unseren Support](https://raidprotect.bot/discord).

## Der Log-Kanal des Bots wurde nicht automatisch erstellt {#logs}

RaidProtect informiert Sie in einem Logkanal über seine Aktionen. Er erstellt ihn, wenn er Ihrem Server zum ersten Mal beitritt. Wenn der Kanal nicht existiert:

1. **Geben Sie dem Bot die Berechtigung Administrator.** Öffnen Sie die Rolleneinstellungen Ihres Servers und erteilen Sie sie der Rolle RaidProtect.
2. **Starten Sie die Installation neu** mit dem [Befehl `/setup`](../setup.md#install): Der Logkanal wird dabei erstellt.
3. **Wählen Sie selbst einen Kanal**, wenn nichts hilft: <SettingsPath to={['Werkzeuge', 'RaidProtect-Logs']} />, Schaltfläche „**Konfigurieren**“.

Auf diesem Bildschirm wählen Sie einen allgemeinen Kanal und, wenn Sie möchten, je einen Kanal für die Moderation und für das Captcha. Bleiben diese beiden leer, nutzen sie den allgemeinen Kanal.

## Ein Benutzer hat gespammt, aber der Bot hat ihn nicht sanktioniert {#anti-spam}

Beginnen Sie mit einer Simulation. Klicken Sie auf dem Bildschirm „**Nachrichten**“ des [Anti-Spam](../features/anti-spam.mdx) auf „**Simulieren**“. Für ein bestimmtes Mitglied, einen Kanal und eine Spam-Art sagt RaidProtect Ihnen, ob der Anti-Spam auslösen würde, und wenn nicht, warum (Modul ausgeschaltet, Kanal oder Rolle ignoriert, Mitglied über dem Bot …). Der [Befehl `/feedback`](../features/utilities.mdx#feedback) bietet diese Diagnose ebenfalls an, wenn Sie einen Anti-Spam-Fehler melden.

Mögliche Ursachen:

- **Der Bot fordert auf, den Spam zu beenden, sanktioniert aber nicht.** Wahrscheinlich fehlt ihm eine Berechtigung: Er muss Administrator sein, mit einer Rolle auf derselben Ebene wie die der Administratoren. Der Bildschirm [„**Hierarchie**“](../setup.md#hierarchy) in `/settings` listet die Rollen auf, die über ihm stehen.
- **Der Kanal wird ignoriert.** Prüfen Sie die ignorierten Kanäle in der Konfiguration des Anti-Spam. Ein Kanal, dessen Name „spam“ enthält, wird ebenfalls ignoriert, solange der Schalter „**„Spam“-Kanäle ignorieren**“ [aktiviert](../features/anti-spam.mdx#ignore) ist.
- **Der Spammer gehört zum Team.** Mitglieder mit Administrator, Server verwalten oder Nachrichten verwalten werden ignoriert, solange Sie selbst keine Rolle und kein Mitglied ignoriert haben. Wenn Sie den Anti-Spam auf Ihrem eigenen Server testen, erkennt er Sie daher möglicherweise nicht.
- **Der Spam ist zu kurz.** Der Anti-Spam reagiert auf eine Menge von Nachrichten, nicht auf eine einzelne Nachricht.
- **Die Sanktion ist deaktiviert.** Prüfen Sie die des betreffenden [Auslösers](../features/anti-spam.mdx#triggers).

Wird ein Spam weiterhin nicht erkannt, [kontaktieren Sie uns auf unserem Support-Server](https://raidprotect.bot/discord) mit einem **Screenshot des Problems**.

## Benutzer haben Zugang zum Server, ohne das Captcha zu bestehen {#captcha}

Die Ursache liegt meist in **der Konfiguration Ihres Servers**:

- **Ist das Captcha aktiviert?** Es ist eine optionale Funktion. Aktivieren Sie es unter <SettingsPath to={['Ankünfte', 'Captcha']} /> anhand der [Captcha-Seite](../features/captcha.md#config).
- **Wie ist der Auslöser eingestellt?** Bei „**Automatisch**“ gilt das Captcha nur während eines Raids oder bei einer hohen [DISCON](../features/discon.md)-Stufe: Sonst kommen Neuankömmlinge direkt herein. Wählen Sie „**Dauerhaft**“, damit jeder Neuankömmling das Captcha bestehen muss.
- **Vergibt ein anderer Bot beim Beitritt eine Rolle?** Diese Rolle kann Ihre Kanäle vor dem Captcha öffnen. Ersetzen Sie sie durch die [automatischen Rollen von RaidProtect](../features/onboarding.md#autorole), die nach bestandenem Captcha vergeben werden.
- **Umgeht eine Rolle oder ein Kanal es?** Der Captcha-Bildschirm meldet die Kanäle, die für die Verifizierungsrolle noch sichtbar sind, und die Rollen, die Zugang zum Server geben, ohne es zu bestehen, mit einer Schaltfläche zum Beheben.

Der Verifizierungskanal erscheint für neue Mitglieder nicht? Folgen Sie der Anleitung [Discord-Willkommensprozess und Captcha](./onboarding.md).

## Der Befehl /snipe findet keine Nachricht {#snipe}

Der [Befehl `/snipe`](../features/moderation.mdx#snipe) liest die Nachrichten, die RaidProtect im Speicher hält, 30 Minuten lang (24 Stunden mit [Premium](/premium)). Ohne aktiven Anti-Spam oder aktive Meldungen wird standardmäßig nichts gespeichert.

Aktivieren Sie „**Nachrichten-Zwischenspeicher**“ unter <SettingsPath to={['Werkzeuge', 'Nachrichten-Zwischenspeicher']} />. Nur Nachrichten, die nach der Aktivierung gelöscht wurden, können wiedergefunden werden.

## Benutzer können weiterhin schreiben, wenn ich einen Kanal sperre {#lock}

Der [Befehl `/lock`](../features/channel-lock.md#lock) **wirkt nur auf die Rolle `@everyone`**. Hat eine andere Rolle die ausdrückliche Berechtigung, in diesem Kanal zu schreiben, können ihre Mitglieder weiterhin sprechen.

Setzen Sie in den Berechtigungen des Kanals „**Nachrichten senden**“ für diese Rolle auf den Schrägstrich (/) statt auf das grüne Häkchen:

![Screenshot Kanalsperre-Konfiguration](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
