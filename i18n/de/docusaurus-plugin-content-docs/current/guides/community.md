---
title: "Community auf einem Discord-Server aktivieren"
sidebar_label: Community aktivieren
description: "Aktivieren Sie die Community auf Ihrem Discord-Server in vier Schritten, um die DM-Sperre und das Sperren der Einladungen von RaidProtect freizuschalten."
keywords: ["Community-Server", "Community aktivieren", "Community einschalten", "Community-Funktionen"]
---

Die Community ist ein Modus von Discord, der zusätzliche Sicherheitseinstellungen auf Ihrem Server freischaltet. Einige Schutzfunktionen von RaidProtect setzen ihn voraus. Diese Anleitung zeigt Ihnen, wie Sie ihn aktivieren.

Die Community ist notwendig für:
- die [DM-Sperre](../features/dm-lock.mdx);
- der [Raid-Modus](../features/raid-mode.md) und die [Beitrittssperre](../features/join-lock.mdx), **nur** mit der Aktion während des Raids „**Einladungen sperren**“ (der Standardeinstellung).

Das [Captcha](../features/captcha.md) und die anderen Aktionen des Raid-Modus („**Ankömmlinge kicken**“, „**Zum Captcha schicken**“, „**Captcha während des Raids eingefroren**“) funktionieren ohne die Community.

## <BotIcon name="ServerOwner" />Bevor Sie beginnen {#requirement}

Sie müssen Administrator des Discord-Servers sein.

## <BotIcon name="Succeed" />Die Community aktivieren {#steps}

1. **Öffnen Sie die Einstellungen Ihres Servers.** Klicken Sie oben links auf den Servernamen und dann auf „**Servereinstellungen**“.

2. **Öffnen Sie in der Seitenleiste den Tab „Community aktivieren“** und klicken Sie dann auf „**Los geht’s**“. Heißt der Tab „**Community-Überblick**“, ist sie bereits aktiviert: Sie müssen nichts tun.

   ![Screenshot zur Aktivierung der Discord-Community](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Folgen Sie dem Assistenten von Discord**:
   - Aktivieren Sie die E-Mail-Verifizierung für alle Mitglieder;
   - aktivieren Sie den Filter für explizite Inhalte;
   - wählen Sie einen Regelkanal und einen Ankündigungskanal;
   - akzeptieren Sie die Richtlinien für Community-Server.

4. **Klicken Sie auf „Einrichtung abschließen“.** Das Abzeichen „Community“ erscheint dann auf Ihrem Server.

## <BotIcon name="Settings" />Die Schutzfunktionen von RaidProtect aktivieren {#use}

Die Community ist aktiv? Stellen Sie jetzt die Schutzfunktionen ein, die sie brauchten, mit dem [Befehl `/settings`](../setup.md#settings):

- **[DM-Sperre](../features/dm-lock.mdx)**: <SettingsPath to={['Schutz', 'DM-Sperre']} />, Schaltfläche „**Bearbeiten**“.
- **[Raid-Modus](../features/raid-mode.md#config)**: <SettingsPath to={['Ankünfte', 'Auto RaidMode']} />, Schaltfläche „**Konfigurieren**“.

Wenn ein Hinweis Sie aufgefordert hatte, die Community zu aktivieren, klicken Sie auf „**Aktualisieren**“: Er verschwindet, sobald die Community aktiviert ist.

## Häufig gestellte Fragen {#faq}

### Macht die Aktivierung der Community den Discord-Server öffentlich?

Nein. Discord weist auf der Aktivierungsseite darauf hin: Die Community macht Ihren Server nicht in der Suche der Server-Entdeckung sichtbar.

### Kann man RaidProtect nutzen, ohne die Community zu aktivieren?

Ja. Das [Captcha](../features/captcha.md) funktioniert ohne, ebenso der [Raid-Modus](../features/raid-mode.md#action), wenn Sie eine andere Aktion als „**Einladungen sperren**“ wählen. Die [DM-Sperre](../features/dm-lock.mdx) erfordert dagegen immer die Community.
