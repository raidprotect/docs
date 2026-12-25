---
title: "Discord-Onboarding und Captcha: So funktionieren sie zusammen"
sidebar_label: Onboarding-Prozess und Captcha
description: "Ist der Verifizierungskanal für neue Mitglieder unsichtbar? Stellen Sie das Onboarding von Discord so ein, dass sie das Captcha bestehen können."
keywords: ["Discord-Onboarding", "Willkommensfragen", "Standardkanäle", "Serverregeln"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Das **Onboarding** von Discord legt fest, welche Kanäle Ihre neuen Mitglieder sehen. Gehört `#verifizierung` nicht dazu, finden sie das [Captcha](../features/captcha.md) nicht und bleiben am Eingang hängen. In den meisten Fällen behebt RaidProtect das Problem für Sie: Beginnen Sie mit Schritt 1.

Das Onboarding finden Sie unter **Servereinstellungen** > **Onboarding**. Für die Willkommensnachricht und die automatischen Rollen von RaidProtect lesen Sie stattdessen die Seite [Ankünfte und Empfang](../features/onboarding.md).

## <BotIcon name="Settings" />Schritt 1: RaidProtect das Problem beheben lassen {#auto-fix}

1. Führen Sie den [Befehl `/settings`](../setup.md#settings) aus.
2. Öffnen Sie den Tab „**Ankünfte**“.
3. Klicken Sie neben „**Captcha**“ auf „**Konfigurieren**“.
4. Weist ein Hinweis darauf hin, dass der Verifizierungskanal **nicht standardmäßig sichtbar ist**, klicken Sie auf:
   - „**Verschieben nach** _Kategorie_“, um den Kanal in eine Kategorie zu legen, die neue Mitglieder bereits sehen;
   - oder „**Neue Kategorie erstellen**“, damit wir eine Kategorie „Willkommen“ erstellen, die zu den Standardkanälen hinzugefügt wird.

Der Kanal behält beim Verschieben seine Berechtigungen.

<Settings start="captcha" />

Derselbe Bildschirm weist auf die **Lücken** der Rolle `@Unverifiziert` hin: eine vom Onboarding vergebene Rolle, die die Verifizierung umgeht, oder ein Kanal, der für Mitglieder in der Verifizierung noch sichtbar ist. Die Schaltfläche „**Beheben**“ schließt die betroffenen Kanäle. Siehe die [Warnungen des Captcha-Bildschirms](../features/captcha.md#alerts).

## <BotIcon name="Key" />Schritt 2: Die Berechtigungen des Kanals prüfen {#permissions}

RaidProtect setzt die Berechtigungen des Kanals `#verifizierung` und der Rolle `@Unverifiziert` selbst. Falls Sie sie geändert haben, überprüfen Sie sie:

1. Klicken Sie mit der rechten Maustaste auf den Kanal `#verifizierung` und dann auf „**Kanal bearbeiten**“.
2. Öffnen Sie den Tab „**Berechtigungen**“ und prüfen Sie, dass:
   - `@everyone` die Berechtigung, den Kanal zu sehen, **nicht** hat;
   - `@Unverifiziert` die Berechtigungen **Kanal ansehen** und **Nachrichtenverlauf anzeigen** **hat**;
   - `@Unverifiziert` Nachrichten **nicht** senden kann. Das ist normal: Die Verifizierung läuft über die Schaltfläche „**Verifizieren**“.

## <BotIcon name="ChannelText" />Schritt 3: Die Standardkanäle prüfen {#default-category}

Wenn Sie lieber von Hand korrigieren, ohne Schritt 1:

1. Öffnen Sie **Servereinstellungen** > **Onboarding**.
2. Prüfen Sie im Abschnitt **Standardkanäle**, dass die Kategorie, die `#verifizierung` enthält, angehakt ist.
3. Ist sie es nicht, haken Sie sie an oder verschieben Sie `#verifizierung` in eine angehakte Kategorie.
4. Speichern Sie die Änderungen.

![Screenshot Überprüfung der Onboarding-Kategorie](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Schritt 4: Die Prüfung in RaidProtect neu starten {#refresh-config}

<SettingsPath to={['Ankünfte', 'Captcha']} />

Wird noch ein Kasten angezeigt, klicken Sie auf „**Aktualisieren**“. Verschwindet der Kasten, funktioniert das Captcha korrekt.

## <BotIcon name="User" />Schritt 5: Mit einem anderen Konto testen {#test-account}

1. Treten Sie dem Server mit einem anderen Discord-Konto bei.
2. Prüfen Sie, dass der Kanal `#verifizierung` beim Beitritt sichtbar ist.
3. Klicken Sie auf „**Verifizieren**“ und lösen Sie dann das Puzzle.
4. Prüfen Sie, dass das Konto jetzt Zugriff auf die anderen Kanäle hat.

## <BotIcon name="Warning" />Häufige Probleme und Lösungen {#common-issues}

| Problem | Lösung |
|---------|----------|
| Der Kanal `#verifizierung` bleibt unsichtbar | Klicken Sie auf dem Captcha-Bildschirm auf „**Verschieben nach** _Kategorie_“ oder legen Sie den Kanal in eine **angehakte Kategorie** des Onboardings. |
| Die Rolle `@Unverifiziert` kann nicht schreiben | Das ist normal: Das Mitglied klickt auf „**Verifizieren**“. |
| Ein nicht verifiziertes Mitglied sieht andere Kanäle | Klicken Sie im Lücken-Kasten des Captcha-Bildschirms auf „**Beheben**“ und entfernen Sie die Rollen, die das Onboarding beim Beitritt vergibt. |
| Das Captcha funktioniert nach einer Änderung nicht | Klicken Sie auf dem Captcha-Bildschirm auf „**Aktualisieren**“. |

Bei anderen Captcha-Problemen lesen Sie die [Fehlfunktionen](./malfunctions.md#captcha).
