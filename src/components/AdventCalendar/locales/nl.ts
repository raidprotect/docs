import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventskalender',
    day: 'Dag {n}',
    newBadge: 'Nieuw vakje',
    title: 'De RaidProtect-adventskalender',
    subtitle: 'Elke dag iets nieuws, van 1 tot 24 december.',
    close: 'Sluiten',
    pick: 'Open het vakje van vandaag, of ga terug naar een vakje dat je al hebt geopend.',
    locked: 'Beschikbaar op {n} december',
    soon: 'Dit vakje kan nog niet worden geopend. Kom vanavond of morgen terug.',
    christmas: 'Vrolijk kerstfeest! Bedankt dat je de hele maand met ons hebt meegekeken.',
    christmasLocked: 'Op 25 december wacht je een verrassing.',
    changelog: 'Bekijk de hele changelog',
    notify: 'Melding ontvangen',
    embedTitle: 'Open de vakjes van de kalender',
    embedText: 'Bekijk elke nieuwigheid dag na dag en open die van vandaag.',
    embedCta: 'De kalender openen',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Uitzonderingen voor het filter Andere servers',
      items: [
        'Het filter [Andere servers](/docs/features/automod#servers) negeert nu ook **rollen** en **leden**, naast kanalen.',
        'Alles stel je in op het nieuwe scherm [Uitzonderingen](/docs/features/automod#servers-ignored).',
        'Het instellingenscherm van de [sancties](/docs/features/sanctions#config) wordt compacter.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'De captcha wordt interactief',
      items: [
        'De captcha met code maakt op alle servers plaats voor de [interactieve captcha](/blog/3.7.0-interactive-captcha).',
        'Als de Activity niet opent, [verifieert het lid zich in de browser](/docs/features/captcha#fallback).',
        'Jij kiest bij wie de Activity [om toestemming vraagt](/docs/features/captcha#consent).',
        'Kicks via de [tijd tot kick](/docs/features/captcha#timeout) blijven gelden, ook als de bot opnieuw opstart.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Je serverlijsten, nu groter',
      items: [
        'De [serverlijsten](/docs/features/automod#servers-lists) krijgen hun eigen scherm en gaan met **Premium** van 25 naar 50 plaatsen.',
        'Nieuwe [schakelaars](/docs/features/automod#servers-switches): geverifieerde servers, grote servers, 18+-servers en kleine servers.',
        'Elke [ScamLens](/docs/features/scam-images#list-sanction)-lijst heeft zijn eigen sanctie (**Premium**).',
        'Een knop **Captcha testen** bovenaan het scherm Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Een gloednieuw welkomstbericht',
      items: [
        'Een venster [Uiterlijk](/docs/features/onboarding#welcome-look): embed of nieuwe opmaak, en de achtergrond van de welkomstkaart.',
        '[Meerdere welkomstteksten](/docs/features/onboarding#welcome-text), bij elke nieuwe aankomst willekeurig gekozen.',
        'De acties van de Servergids worden [knoppen met één klik](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Een captcha zonder de Activity',
      items: [
        'Een [captcha in Discord](/docs/features/captcha#keypad): het lid typt de code van een afbeelding op een door elkaar gehusseld toetsenbord.',
        'Een nieuwe opdracht in de [Activity](/docs/features/captcha#activity): de punten in de juiste volgorde verbinden.',
        'Het captchabericht wordt vanzelf opnieuw geplaatst als het is verwijderd.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Alles weten over een rol, een kanaal of een emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) toont alles over een rol, gevaarlijke machtigingen inbegrepen.',
        '[`/channel info`](/docs/features/utilities#channel-info) laat zien wie een kanaal ziet en meldt riskante machtigingen van @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) en [`/emojis roles`](/docs/features/utilities#emojis-roles) geven details over een emoji en zijn rollen.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Je uitnodigingen onder controle',
      items: [
        '[`/invites`](/docs/features/invites) laat zien hoe ver je zit ten opzichte van de limiet van 1.000 uitnodigingen van Discord.',
        'De meest gebruikte uitnodigingen, hun makers en een [grafiek](/docs/features/invites#chart) over 15 dagen.',
        '[Geavanceerde uitnodigingen](/docs/features/invites#create): duur, aantal keer te gebruiken, rollen bij binnenkomst, lijst met personen.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Opruimen na een sanctie',
      items: [
        'De optie `delete-invites` [verwijdert de uitnodigingen van het gesanctioneerde lid](/docs/features/sanctions#delete-invites), automatisch met **Premium**.',
        'De [automatische limiet voor uitnodigingen](/docs/features/invites#auto-limit) (**Premium**) maakt ruimte vrij vóór het maximum.',
        'Een scherm [Hiërarchie](/docs/setup#hierarchy) toont de rollen die RaidProtect niet kan beheren.',
        'De [antispam](/docs/features/anti-spam#config) wordt een menu, met een item per soort spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderatie als team',
      items: [
        'De antwoorden van `/sanctions` en `/modview` kun je met de knop **Openbaar maken** [in het kanaal delen](/docs/features/sanctions#public).',
        '[`/sanctions clear`](/docs/features/sanctions#clear) maakt het dossier van een lid leeg, of dat van de hele server voor de eigenaar.',
        'Een [slotje 🔒 voor de bijnaam](/docs/features/sanctions#jail-nickname) van leden in jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sancties in cijfers',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): de sancties van de server over 7 dagen tot 12 maanden, in een grafiek.',
        'De knop **Omzetten naar jail** [heft een ban op](/docs/features/sanctions#ban-to-jail) en zet het lid in jail zodra het terugkomt.',
        '`/sanctions search` vindt een sanctie via de reden, en [`/sanctions clear`](/docs/features/sanctions#clear) accepteert filters.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Terug naar de captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): stuur een lid terug naar de captcha, het krijgt zijn rollen terug zodra het is geverifieerd.',
        '**Premium**: de [herinnering voor niet-geverifieerden](/docs/features/captcha#reminder) meldt het aan wie de captcha niet heeft opgelost.',
        'Het [welkomstbericht](/docs/features/onboarding#welcome-mention) wordt verwijderd als het lid snel weer vertrekt.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Alle logs van je server",
      items: [
        'De nieuwe [serverlogs](/docs/features/logs) komen op alle servers: vijf families, elk in een eigen kanaal.',
        'Elke log zegt [wie heeft gehandeld](/docs/features/logs#families) en toont de situatie voor en na een wijziging.',
        '**Premium**: spraaklogs, het formaat Compact en 24 uur aan [berichten in het geheugen](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens reageert sneller',
      items: [
        'Een herkende oplichtingsafbeelding wordt meteen [verwijderd en gesanctioneerd](/docs/features/scam-images#sanction).',
        'Een afbeelding die lijkt op een bekende oplichting, zonder zekerheid, wordt zonder sanctie verwijderd en in de logs gekopieerd.',
        'Een oplichting die meer dan 15 minuten na het verzenden wordt herkend, vermeldt wie hem heeft geplaatst, waar en waarom er niets is toegepast, met de knoppen **Sanctioneren** en **Negeren**.',
        'De [logs](/docs/features/logs) van hetzelfde kanaal worden in één bericht gebundeld.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Niveaus voor de Tagrol',
      items: [
        'De [Tagrol](/docs/features/tag-role#tiers) heeft **niveaus**: hoe langer een lid de servertag blijft dragen, hoe meer rollen het krijgt.',
        '1 niveau in de gratis versie naast de tagrol, 4 met **Premium**, en een anciënniteit die je per lid handmatig kunt instellen.',
        'Een uitstel behoudt de rollen wanneer de tag wordt weggehaald: 1 minuut, tot 1 uur met **Premium**.',
        '[ScamLens](/docs/features/scam-images): één log per oplichtingsincident, bijgewerkt bij elk verwijderd bericht.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Een antispam voor uitnodigingen',
      items: [
        '[Antispam](/docs/features/anti-spam) voor uitnodigingen: een lid dat er in één keer te veel maakt, wordt gesanctioneerd en zijn uitnodigingen worden verwijderd.',
        'Bots (uitnodigingen bijhouden, partnerschappen) worden standaard genegeerd.',
        'Meer wijzigingen van instellingen worden in de logs van RaidProtect vastgelegd, met de waarde ervoor en erna.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect spreekt 30 talen',
      items: [
        'RaidProtect is beschikbaar in alle [talen](/docs/language) van Discord: 19 erbij, 30 in totaal.',
        '[Antispam](/docs/features/anti-spam) voor threads: een lid dat in één keer te veel threads of forumberichten maakt, krijgt een sanctie en zijn threads worden verwijderd.',
        '[Logs](/docs/features/logs): meerdere logtypes van een familie gaan in één keer naar een ander kanaal.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "De AutoMod-filters van Discord in RaidProtect",
      items: [
        "De [filters van Discord](/docs/features/automod#discord) stel je in via `/settings`: vermeldingsspam, spam en gemarkeerde woorden.",
        "Per filter: uitzonderingen, bericht aan de auteur, waarschuwingskanaal en een RaidProtect-sanctie.",
        "Een filter dat al in Discord is ingesteld, wordt met zijn instellingen overgenomen en nooit vervangen.",
        "De kleurkiezer van Discord voor het [welkomstbericht](/docs/features/onboarding#welcome-color), en \"...\"-menu's in `/display` en in de details van een sanctie.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "De back-ups van de server met /backup",
      items: [
        "[`/backup`](/docs/features/backup) legt de kanalen, rollen, machtigingen, instellingen, emoji's, stickers en geluiden van de server vast.",
        "1 back-up zonder Premium, 5 met Premium, bewaard tot ze worden verwijderd.",
        "Het [herstel](/docs/features/backup#restore) maakt opnieuw aan wat ontbreekt of vervangt de server, na een voorvertoning.",
        "De eigenaar kiest [wie mag herstellen](/docs/features/backup#access): alleen hijzelf, of ook de beheerders.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Je eigen AutoMod-regels voor berichten",
      items: [
        "Blokkeer [woorden, regexen of kant-en-klare regels](/docs/features/automod#rules): alfabetten, zalgo, links, emoji's…",
        "Tot 100 regels, toegepast door Discord vóór het versturen, elk met eigen uitzonderingen, bericht en sanctie.",
        "Elke regel wordt [getest vóór het opslaan](/docs/features/automod#rules-checks), op voorbeelden en gewone berichten.",
        "Een [log](/docs/features/logs#families) wanneer de kanalen worden herschikt, en leden die in logs worden vermeld, verschijnen met hun naam.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "De AutoMod let ook op namen",
      items: [
        "De [profielregels](/docs/features/automod#profile) zetten namen bovenaan de lijst, gestileerde namen en namen in een ander alfabet in quarantaine.",
        "Met een [rol voor naamswijziging](/docs/features/automod#profile-common) kunnen leden in quarantaine hun bijnaam aanpassen.",
        "De [meest geblokkeerde woorden](/docs/features/automod#discord-words) uit de lijsten van Discord, met één klik toe te staan (Premium).",
        "Een regel voor berichten bundelt woorden en regexen, en de regel Links vangt ook links zonder https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "De AutoMod is compleet",
      items: [
        "De [hernoemrol](/docs/features/automod#profile-common) kies je op het scherm met profielen, en RaidProtect kan hem voor je aanmaken.",
        "De [door RaidProtect toegestane woorden](/docs/features/automod#discord-words) laten door wat Discord ten onrechte blokkeert.",
        "[Automatisch hernoemen](/docs/features/automod#profile-rename) past de bijnaam aan van leden die om hun naam in quarantaine staan (Premium).",
        "Als de plaatsen bij Discord vol zijn, [past RaidProtect je regels zelf toe](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect controleert links",
      items: [
        "De [linkanalyse](/docs/features/automod#links-scan) volgt elke link tot aan de bestemming en vergelijkt die met lijsten van kwaadaardige sites.",
        "Gevaarlijke, verdachte of schokkende links, of links voor volwassenen: [verwijder ze, waarschuw je team of geef een sanctie](/docs/features/automod#links-action).",
        "Twijfel je? Plak een link in [Een link testen](/docs/features/automod#links-test) om te zien wat RaidProtect ermee zou doen.",
        "[Oplichtersafbeeldingen](/docs/features/scam-images) worden ook gecontroleerd in WebP, zelfs geanimeerd.",
        "Een [`/display`](/docs/features/display#plain)-paneel kan zonder container worden getoond, zodat het opgaat in je kanaal.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Draai je server terug",
      items: [
        "Een [automatische back-up](/docs/features/backup#automatic) bewaart de staat van de server van 2 dagen geleden (30 dagen met Premium). Hij start bij je eerste `/backup`.",
        "Met [terugdraaien](/docs/features/backup#undo) maak je alleen de wijzigingen ongedaan die je kiest.",
        "Een gekaapt account? Kies het lid, en [alles wat het lid heeft veranderd](/docs/features/backup#undo-member) is al aangevinkt.",
        "Filter ook [op periode of type](/docs/features/backup#undo-filters), zoals “gisteren 18:00” of alleen de rollen.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Escalatie van sancties",
      items: [
        "De [escalatie van sancties](/docs/features/sanctions#escalation) past de volgende voor je toe. Voorbeeld: 3 waarschuwingen, time-out van een uur, daarna 5 waarschuwingen, time-out van een dag.",
        "Stel [elke stap](/docs/features/sanctions#escalation-steps) in: de sanctie die wordt geteld, het te bereiken aantal en wat er daarna gebeurt. 3 stappen, of 10 met Premium.",
        "De log toont de bereikte stap en de sancties die ertoe hebben geleid.",
        "De regel die links blokkeert, [laat nu GIF's door](/docs/features/automod#links-gifs) van Tenor, Klipy, Giphy en Imgur.",
      ],
    },
  },
};

export default locale;
