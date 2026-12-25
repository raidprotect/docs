import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventskalender',
    day: 'Tag {n}',
    newBadge: 'Neues Türchen',
    title: 'Der Adventskalender von RaidProtect',
    subtitle: 'Jeden Tag eine Neuerung, vom 1. bis 24. Dezember.',
    close: 'Schließen',
    pick: 'Öffnen Sie das Türchen des Tages oder schauen Sie sich ein bereits geöffnetes noch einmal an.',
    locked: 'Verfügbar am {n}. Dezember',
    soon: 'Dieses Türchen lässt sich noch nicht öffnen. Schauen Sie heute Abend oder morgen wieder vorbei.',
    christmas: 'Frohe Weihnachten! Danke, dass Sie uns den ganzen Monat begleitet haben.',
    christmasLocked: 'Am 25. Dezember wartet eine Überraschung auf Sie.',
    changelog: 'Den ganzen Changelog ansehen',
    notify: 'Benachrichtigt werden',
    embedTitle: 'Öffnen Sie die Türchen des Kalenders',
    embedText: 'Entdecken Sie jede Neuerung Tag für Tag, und öffnen Sie die von heute.',
    embedCta: 'Kalender öffnen',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Ausnahmen für den Filter Andere Server',
      items: [
        'Der Filter [Andere Server](/docs/features/automod#servers) ignoriert jetzt neben Kanälen auch **Rollen** und **Mitglieder**.',
        'Alles wird auf dem neuen Bildschirm [Ausnahmen](/docs/features/automod#servers-ignored) eingestellt.',
        'Der Einstellungsbildschirm der [Sanktionen](/docs/features/sanctions#config) ist kompakter.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Das Captcha wird interaktiv',
      items: [
        'Das Captcha mit Code macht auf allen Servern dem [interaktiven Captcha](/blog/3.7.0-interactive-captcha) Platz.',
        'Öffnet sich die Activity nicht, [verifiziert sich das Mitglied im Browser](/docs/features/captcha#fallback).',
        'Sie legen fest, wen die Activity [um Zustimmung bittet](/docs/features/captcha#consent).',
        'Die Kicks der [Frist vor dem Kick](/docs/features/captcha#timeout) greifen auch nach einem Neustart des Bots.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Größere Serverlisten',
      items: [
        'Die [Serverlisten](/docs/features/automod#servers-lists) haben ihren eigenen Bildschirm und wachsen mit **Premium** von 25 auf 50 Plätze.',
        'Neue [Schalter](/docs/features/automod#servers-switches): verifizierte Server, große Server, 18+-Server und kleine Server.',
        'Jede [ScamLens](/docs/features/scam-images#list-sanction)-Liste hat ihre eigene Sanktion (**Premium**).',
        'Eine Schaltfläche **Captcha testen** oben auf dem Captcha-Bildschirm.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Eine ganz neue Willkommensnachricht',
      items: [
        'Ein Fenster [Aussehen](/docs/features/onboarding#welcome-look): Embed oder neues Layout, und der Hintergrund der Willkommenskarte.',
        '[Mehrere Willkommenstexte](/docs/features/onboarding#welcome-text), bei jedem Beitritt zufällig ausgewählt.',
        'Die Aktionen des Server-Guides werden zu [Schaltflächen mit einem Klick](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Ein Captcha ohne Activity',
      items: [
        'Ein [Captcha in Discord](/docs/features/captcha#keypad): Das Mitglied tippt den Code eines Bildes auf einem gemischten Tastenfeld ein.',
        'Eine neue Aufgabe in der [Activity](/docs/features/captcha#activity): die Punkte in der richtigen Reihenfolge verbinden.',
        'Die Captcha-Nachricht wird automatisch neu gepostet, wenn sie gelöscht wurde.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Alles über eine Rolle, einen Kanal oder ein Emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) zeigt alles über eine Rolle, gefährliche Berechtigungen inklusive.',
        '[`/channel info`](/docs/features/utilities#channel-info) zeigt, wer einen Kanal sieht, und meldet riskante Berechtigungen von @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) und [`/emojis roles`](/docs/features/utilities#emojis-roles) zeigen ein Emoji und seine Rollen im Detail.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Ihre Einladungen unter Kontrolle',
      items: [
        '[`/invites`](/docs/features/invites) zeigt, wo Sie im Verhältnis zum Limit von 1.000 Einladungen von Discord stehen.',
        'Die am häufigsten verwendeten Einladungen, ihre Ersteller und ein [Diagramm](/docs/features/invites#chart) über 15 Tage.',
        '[Erweiterte Einladungen](/docs/features/invites#create): Dauer, Verwendungen, Rollen beim Beitritt, Liste von Personen.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Aufräumen nach einer Sanktion',
      items: [
        'Die Option `delete-invites` [löscht die Einladungen des sanktionierten Mitglieds](/docs/features/sanctions#delete-invites), mit **Premium** automatisch.',
        'Das [automatische Limit der Einladungen](/docs/features/invites#auto-limit) (**Premium**) schafft Platz vor der Obergrenze.',
        'Ein Bildschirm [Hierarchie](/docs/setup#hierarchy) listet die Rollen auf, die RaidProtect nicht verwalten kann.',
        'Der [Anti-Spam](/docs/features/anti-spam#config) wird zu einem Menü, ein Eintrag pro Spam-Art.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderation im Team',
      items: [
        'Die Antworten von `/sanctions` und `/modview` lassen sich mit der Schaltfläche **Veröffentlichen** [im Kanal teilen](/docs/features/sanctions#public).',
        '[`/sanctions clear`](/docs/features/sanctions#clear) leert das Sanktionsregister eines Mitglieds oder, für den Eigentümer, des ganzen Servers.',
        'Ein [Schloss 🔒 vor dem Spitznamen](/docs/features/sanctions#jail-nickname) eingesperrter Mitglieder.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Sanktionen in Zahlen",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): die Sanktionen Ihres Servers über 7 Tage bis 12 Monate, als Diagramm.",
        "Die Schaltfläche **In Jail umwandeln** [hebt einen Bann auf](/docs/features/sanctions#ban-to-jail) und setzt das Mitglied bei seiner Rückkehr ins Jail.",
        "`/sanctions search` findet eine Sanktion über ihren Grund, und [`/sanctions clear`](/docs/features/sanctions#clear) nimmt Filter an.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Zurück zum Captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): Schicken Sie ein Mitglied zurück zum Captcha, nach der Verifizierung erhält es seine Rollen zurück.",
        "**Premium**: Die [Erinnerung für Unverifizierte](/docs/features/captcha#reminder) benachrichtigt alle, die das Captcha nicht gelöst haben.",
        "Die [Willkommensnachricht](/docs/features/onboarding#welcome-mention) wird gelöscht, wenn das Mitglied schnell wieder geht.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Alle Logs Ihres Servers",
      items: [
        "Die neuen [Server-Logs](/docs/features/logs) kommen auf alle Server: fünf Familien, jede in ihrem eigenen Kanal.",
        "Jeder Log zeigt, [wer gehandelt hat](/docs/features/logs#families), und das Vorher und Nachher einer Änderung.",
        "**Premium**: Sprach-Logs, das Format Kompakt und 24 Stunden [zwischengespeicherte Nachrichten](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "Ein schnelleres ScamLens",
      items: [
        "Ein erkanntes Betrugsbild wird sofort [gelöscht und bestraft](/docs/features/scam-images#sanction).",
        "Ein Bild, das einem bekannten Betrug ähnelt, ohne Gewissheit, wird ohne Strafe gelöscht und in die Logs kopiert.",
        "Ein Betrug, der erst mehr als 15 Minuten nach dem Senden erkannt wird, zeigt, wer ihn gepostet hat, wo und warum nichts angewendet wurde, mit den Buttons **Bestrafen** und **Ignorieren**.",
        "[Logs](/docs/features/logs) desselben Kanals werden in einer einzigen Nachricht gebündelt.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Stufen für die Tag-Rolle",
      items: [
        "Die [Tag-Rolle](/docs/features/tag-role#tiers) hat **Stufen**: Je länger ein Mitglied den Server-Tag behält, desto mehr Rollen erhält es.",
        "1 Stufe in der kostenlosen Version zusätzlich zur Tag-Rolle, 4 mit **Premium**, und eine von Hand einstellbare Zugehörigkeit für jedes Mitglied.",
        "Eine Schonfrist behält die Rollen, wenn der Tag entfernt wird: 1 Minute, mit **Premium** bis zu 1 Stunde.",
        "[ScamLens](/docs/features/scam-images): ein einziger Log pro Betrugsvorfall, bei jeder gelöschten Nachricht aktualisiert.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Ein Anti-Spam für Einladungen",
      items: [
        "[Anti-Spam](/docs/features/anti-spam) für Einladungen: Ein Mitglied, das auf einmal zu viele erstellt, wird bestraft, und seine Einladungen werden gelöscht.",
        "Bots (Einladungs-Tracking, Partnerschaften) werden standardmäßig ignoriert.",
        "Mehr Änderungen an den Einstellungen werden in die Logs von RaidProtect geschrieben, mit dem Vorher und Nachher.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect spricht 30 Sprachen",
      items: [
        "RaidProtect ist in allen [Sprachen](/docs/language) von Discord verfügbar: 19 mehr, 30 insgesamt.",
        "[Anti-Spam](/docs/features/anti-spam) für Threads: Ein Mitglied, das auf einmal zu viele Threads oder Forenbeiträge erstellt, wird bestraft, und seine Threads werden gelöscht.",
        "[Logs](/docs/features/logs): Mehrere Log-Typen einer Familie wechseln auf einmal den Kanal.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Die AutoMod-Filter von Discord in RaidProtect",
      items: [
        "Die [Filter von Discord](/docs/features/automod#discord) werden in `/settings` eingestellt: Erwähnungsspam, Spam und markierte Wörter.",
        "Für jeden Filter: Ausnahmen, Nachricht an den Autor, Warnkanal und eine RaidProtect-Sanktion.",
        "Ein bereits in Discord eingestellter Filter wird mit seinen Einstellungen übernommen, nie ersetzt.",
        "Die Farbauswahl von Discord für die [Willkommensnachricht](/docs/features/onboarding#welcome-color) und „...“-Menüs in `/display` und in den Details einer Sanktion.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Die Server-Backups mit /backup",
      items: [
        "[`/backup`](/docs/features/backup) hält die Kanäle, Rollen, Berechtigungen, Einstellungen, Emojis, Sticker und Sounds des Servers fest.",
        "1 Backup ohne Premium, 5 mit Premium, aufbewahrt bis zum Löschen.",
        "Die [Wiederherstellung](/docs/features/backup#restore) erstellt nach einer Vorschau Fehlendes neu oder ersetzt den Server.",
        "Der Besitzer legt fest, [wer wiederherstellen darf](/docs/features/backup#access): nur er selbst oder auch die Administratoren.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Ihre eigenen AutoMod-Regeln für Nachrichten",
      items: [
        "Blockieren Sie [Wörter, Regex oder fertige Regeln](/docs/features/automod#rules): Alphabete, Zalgo, Links, Emojis…",
        "Bis zu 100 Regeln, von Discord vor dem Senden angewendet, jede mit eigenen Ausnahmen, eigener Nachricht und eigener Sanktion.",
        "Jede Regel wird [vor dem Speichern getestet](/docs/features/automod#rules-checks), an Beispielen und an gewöhnlichen Nachrichten.",
        "Ein [Log](/docs/features/logs#families), wenn Kanäle neu geordnet werden, und in Logs erwähnte Mitglieder erscheinen mit ihrem Namen.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "Der AutoMod überwacht auch die Namen",
      items: [
        "Die [Profilregeln](/docs/features/automod#profile) stellen Namen am Listenanfang, stilisierte Namen oder Namen in einem anderen Alphabet unter Quarantäne.",
        "Mit einer [Umbenennungsrolle](/docs/features/automod#profile-common) können Mitglieder unter Quarantäne ihren Spitznamen korrigieren.",
        "Die [meistblockierten Wörter](/docs/features/automod#discord-words) der Listen von Discord, mit einem Klick zulassen (Premium).",
        "Eine Regel für Nachrichten vereint Wörter und Regex, und die Regel Links fängt Links ohne https:// ab.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "Der AutoMod ist komplett",
      items: [
        "Die [Umbenennungsrolle](/docs/features/automod#profile-common) wird auf dem Bildschirm der Profile gewählt, und RaidProtect kann sie für Sie erstellen.",
        "Die [von RaidProtect erlaubten Wörter](/docs/features/automod#discord-words) lassen durch, was Discord zu Unrecht blockiert.",
        "Die [automatische Umbenennung](/docs/features/automod#profile-rename) korrigiert den Spitznamen von Mitgliedern, die wegen ihres Namens unter Quarantäne stehen (Premium).",
        "Wenn die Plätze bei Discord voll sind, [wendet RaidProtect Ihre Regeln selbst an](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect prüft Links",
      items: [
        "Die [Link-Analyse](/docs/features/automod#links-scan) verfolgt jeden Link bis zu seinem Ziel und vergleicht ihn mit Listen schädlicher Seiten.",
        "Gefährliche, verdächtige, nicht jugendfreie oder schockierende Links: [löschen, Team alarmieren oder sanktionieren](/docs/features/automod#links-action).",
        "Sie sind unsicher? Fügen Sie einen Link unter [Link testen](/docs/features/automod#links-test) ein, um zu erfahren, was RaidProtect damit machen würde.",
        "[Betrugsbilder](/docs/features/scam-images) werden auch als WebP geprüft, selbst animiert.",
        "Ein [`/display`](/docs/features/display#plain)-Panel kann ohne Container angezeigt werden, damit es sich in Ihren Kanal einfügt.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Gehen Sie auf Ihrem Server zurück",
      items: [
        "Ein [automatisches Backup](/docs/features/backup#automatic) hält den Zustand des Servers von vor 2 Tagen fest (30 Tage mit Premium). Es startet mit Ihrem ersten `/backup`.",
        "Mit dem [Rückgängigmachen](/docs/features/backup#undo) nehmen Sie nur die Änderungen zurück, die Sie auswählen.",
        "Ein gehacktes Konto? Wählen Sie das Mitglied, und [alles, was es geändert hat](/docs/features/backup#undo-member), ist schon angehakt.",
        "Filtern Sie auch [nach Zeitraum oder Typ](/docs/features/backup#undo-filters), etwa „gestern 18 Uhr“ oder nur die Rollen.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalation der Sanktionen",
      items: [
        "Die [Eskalation der Sanktionen](/docs/features/sanctions#escalation) verhängt die nächste für Sie. Beispiel: 3 Verwarnungen, Timeout von einer Stunde, dann 5 Verwarnungen, Timeout von einem Tag.",
        "Stellen Sie [jede Stufe](/docs/features/sanctions#escalation-steps) ein: die zu zählende Sanktion, die zu erreichende Anzahl und was dann passiert. 3 Stufen, oder 10 mit Premium.",
        "Das Log zeigt die erreichte Stufe und die Sanktionen, die dazu geführt haben.",
        "Die Regel, die Links blockiert, [lässt jetzt GIFs durch](/docs/features/automod#links-gifs) von Tenor, Klipy, Giphy und Imgur.",
      ],
    },
  },
};

export default locale;
