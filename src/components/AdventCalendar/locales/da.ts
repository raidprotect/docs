import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Julekalender',
    day: 'Dag {n}',
    newBadge: 'Ny låge',
    title: 'RaidProtects julekalender',
    subtitle: 'En nyhed om dagen, fra 1. til 24. december.',
    close: 'Luk',
    pick: 'Åbn dagens låge, eller gå tilbage til en låge, du allerede har åbnet.',
    locked: 'Åbner den {n}. december',
    soon: 'Denne låge kan ikke åbnes endnu. Kom tilbage i aften eller i morgen.',
    christmas: 'Glædelig jul! Tak, fordi du fulgte med hele måneden.',
    christmasLocked: 'En overraskelse venter dig den 25. december.',
    changelog: 'Se hele changeloggen',
    notify: 'Få besked',
    embedTitle: 'Åbn kalenderens låger',
    embedText: 'Find hver nyhed dag for dag, og åbn dagens.',
    embedCta: 'Åbn kalenderen',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Undtagelser til filteret Andre servere',
      items: [
        'Filteret [Andre servere](/docs/features/automod#servers) ignorerer nu **roller** og **medlemmer** ud over kanaler.',
        'Det hele indstilles på den nye skærm [Undtagelser](/docs/features/automod#servers-ignored).',
        'Skærmen til indstilling af [sanktioner](/docs/features/sanctions#config) er blevet mere kompakt.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captchaen bliver interaktiv',
      items: [
        'Kodecaptchaen viger pladsen for den [interaktive captcha](/blog/3.7.0-interactive-captcha) på alle servere.',
        'Hvis Activity ikke åbner, [verificerer medlemmet sig i sin browser](/docs/features/captcha#fallback).',
        'Du vælger, hvem Activity [beder om samtykke](/docs/features/captcha#consent).',
        'Udsmidninger fra [fristen før udsmidning](/docs/features/captcha#timeout) holder nu, selv når botten genstarter.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Dine serverlister, i større format',
      items: [
        '[Serverlisterne](/docs/features/automod#servers-lists) har fået deres egen skærm og går fra 25 til 50 pladser med **Premium**.',
        'Nye [kontakter](/docs/features/automod#servers-switches): verificerede servere, store servere, 18+-servere og små servere.',
        'Hver [ScamLens](/docs/features/scam-images#list-sanction)-liste har sin egen sanktion (**Premium**).',
        'En knap **Test captchaen** øverst på skærmen Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'En splinterny velkomstbesked',
      items: [
        'Et vindue [Udseende](/docs/features/onboarding#welcome-look): embed eller nyt layout samt baggrund til velkomstkortet.',
        '[Flere velkomsttekster](/docs/features/onboarding#welcome-text), der vælges tilfældigt ved hver ankomst.',
        'Handlingerne i Serverguiden bliver til [knapper med ét klik](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'En captcha uden Activity',
      items: [
        'En [captcha i Discord](/docs/features/captcha#keypad): medlemmet taster koden fra et billede på et blandet tastatur.',
        'En ny opgave i [Activity](/docs/features/captcha#activity): forbind prikkerne i rækkefølge.',
        'Captchabeskeden sendes automatisk igen, hvis den er blevet slettet.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Alt om en rolle, en kanal eller en emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) viser alt om en rolle, også farlige tilladelser.',
        '[`/channel info`](/docs/features/utilities#channel-info) fortæller, hvem der kan se en kanal, og advarer om risikable tilladelser for @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) og [`/emojis roles`](/docs/features/utilities#emojis-roles) viser detaljer om en emoji og dens roller.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Dine invitationer under kontrol',
      items: [
        '[`/invites`](/docs/features/invites) viser, hvor du står i forhold til Discords grænse på 1.000 invitationer.',
        'De mest brugte invitationer, deres skabere og en [graf](/docs/features/invites#chart) over 15 dage.',
        '[Avancerede invitationer](/docs/features/invites#create): varighed, antal brug, roller ved ankomst, liste over personer.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Oprydning efter en sanktion',
      items: [
        'Indstillingen `delete-invites` [sletter det sanktionerede medlems invitationer](/docs/features/sanctions#delete-invites), automatisk med **Premium**.',
        'Den [automatiske grænse for invitationer](/docs/features/invites#auto-limit) (**Premium**) gør plads, før loftet nås.',
        'En skærm [Hierarki](/docs/setup#hierarchy) viser de roller, som RaidProtect ikke kan administrere.',
        '[Antispam](/docs/features/anti-spam#config) bliver til en menu med ét punkt pr. type spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderering som et team',
      items: [
        'Svarene fra `/sanctions` og `/modview` kan [deles i kanalen](/docs/features/sanctions#public) med knappen **Gør offentlig**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) rydder et medlems register, eller hele serverens for ejeren.',
        'En [hængelås 🔒 foran kaldenavnet](/docs/features/sanctions#jail-nickname) på medlemmer i jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sanktioner i tal',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): serverens sanktioner over 7 dage til 12 måneder, som graf.',
        'Knappen **Gør om til jail** [ophæver en bandlysning](/docs/features/sanctions#ban-to-jail) og sætter medlemmet i jail, når vedkommende vender tilbage.',
        '`/sanctions search` finder en sanktion ud fra dens begrundelse, og [`/sanctions clear`](/docs/features/sanctions#clear) accepterer filtre.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Tilbage til captchaen',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): send et medlem tilbage til captchaen, og vedkommende får sine roller igen, når verificeringen er klaret.',
        '**Premium**: [påmindelsen til ikke-verificerede](/docs/features/captcha#reminder) giver besked til dem, der ikke har løst captchaen.',
        '[Velkomstbeskeden](/docs/features/onboarding#welcome-mention) slettes, hvis medlemmet hurtigt forlader serveren igen.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Alle logs på din server",
      items: [
        'De nye [serverlogs](/docs/features/logs) kommer på alle servere: fem familier, hver i sin kanal.',
        'Hver log fortæller [hvem der handlede](/docs/features/logs#families) og viser før og efter en ændring.',
        '**Premium**: stemmelogs, formatet Kompakt og 24 timers [beskeder i hukommelsen](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens reagerer hurtigere',
      items: [
        'Et genkendt svindelbillede bliver [slettet og sanktioneret](/docs/features/scam-images#sanction) med det samme.',
        'Et billede, der ligner en kendt svindel uden sikkerhed, slettes uden sanktion og kopieres til logs.',
        'En svindel, der genkendes mere end 15 minutter efter afsendelsen, fortæller, hvem der postede den, hvor, og hvorfor intet blev gjort, med knapperne **Giv sanktion** og **Ignorer**.',
        '[Logs](/docs/features/logs) fra samme kanal samles i én besked.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Trin til Tagrolle',
      items: [
        '[Tagrolle](/docs/features/tag-role#tiers) har **trin**: jo længere et medlem beholder serverens tag, jo flere roller får det.',
        '1 trin i den gratis version ud over tagrollen, 4 med **Premium**, og en anciennitet, der kan indstilles manuelt for hvert medlem.',
        'En udsættelsesfrist bevarer rollerne, når tagget fjernes: 1 minut, op til 1 time med **Premium**.',
        '[ScamLens](/docs/features/scam-images): én enkelt log pr. svindelhændelse, opdateret for hver slettet besked.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Anti-spam for invitationer',
      items: [
        '[Anti-spam](/docs/features/anti-spam) for invitationer: et medlem, der opretter for mange på én gang, sanktioneres, og dets invitationer slettes.',
        'Bots (invitationssporing, partnerskaber) ignoreres som standard.',
        'Flere ændringer af indstillinger skrives i RaidProtects logs, med værdien før og efter.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'Sprog, anti-spam for tråde og logs',
      items: [
        'RaidProtect findes på alle Discords [sprog](/docs/language): 19 flere, 30 i alt.',
        '[Anti-spam](/docs/features/anti-spam) for tråde: et medlem, der opretter for mange tråde eller forumindlæg på én gang, sanktioneres, og dets tråde slettes.',
        '[Logs](/docs/features/logs): flere typer logs fra en familie skifter kanal på én gang.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discords AutoMod-filtre i RaidProtect",
      items: [
        "[Discords filtre](/docs/features/automod#discord) indstilles fra `/settings`: omtalespam, spam og markerede ord.",
        "For hvert filter: undtagelser, besked til forfatteren, advarselskanal og en RaidProtect-sanktion.",
        "Et filter, der allerede er indstillet i Discord, overtages med sine indstillinger og erstattes aldrig.",
        "Discords farvevælger til [velkomstbeskeden](/docs/features/onboarding#welcome-color) og \"...\"-menuer i `/display` og i en sanktions detaljer.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Serverens sikkerhedskopier med /backup",
      items: [
        "[`/backup`](/docs/features/backup) fastholder serverens kanaler, roller, tilladelser, indstillinger, emojis, stickers og lyde.",
        "1 sikkerhedskopi uden Premium, 5 med Premium, gemt, indtil de slettes.",
        "[Gendannelsen](/docs/features/backup#restore) genopretter det, der mangler, eller erstatter serveren, efter en forhåndsvisning.",
        "Ejeren vælger, [hvem der kan gendanne](/docs/features/backup#access): kun ejeren selv eller også administratorerne.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Dine egne AutoMod-regler for beskeder",
      items: [
        "Bloker [ord, regex eller færdige regler](/docs/features/automod#rules): alfabeter, zalgo, links, emojis…",
        "Op til 100 regler, anvendt af Discord før afsendelse, hver med egne undtagelser, besked og sanktion.",
        "Hver regel [testes før gemning](/docs/features/automod#rules-checks) på eksempler og almindelige beskeder.",
        "En [log](/docs/features/logs#families), når kanalerne får ny rækkefølge, og medlemmer nævnt i logs vises med deres navn.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod holder også øje med navnene",
      items: [
        "[Profilreglerne](/docs/features/automod#profile) sætter navne øverst på listen, stiliserede navne eller navne i et andet alfabet i karantæne.",
        "En [omdøbningsrolle](/docs/features/automod#profile-common) lader medlemmer i karantæne rette deres kaldenavn.",
        "De [mest blokerede ord](/docs/features/automod#discord-words) på Discords lister, til at tillade med et klik (Premium).",
        "En regel for beskeder samler ord og regex, og reglen Links fanger links uden https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod er komplet",
      items: [
        "[Omdøbningsrollen](/docs/features/automod#profile-common) vælges på skærmen med profiler, og RaidProtect kan oprette den for dig.",
        "[Ord, der er tilladt af RaidProtect](/docs/features/automod#discord-words), slipper igennem, når Discord fejlagtigt blokerer dem.",
        "[Automatisk omdøbning](/docs/features/automod#profile-rename) retter kaldenavnet på medlemmer, der er i karantæne på grund af deres navn (Premium).",
        "Når pladserne hos Discord er fyldt op, [anvender RaidProtect selv dine regler](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect kontrollerer links",
      items: [
        "[Linkanalysen](/docs/features/automod#links-scan) følger hvert link til dets destination og sammenligner det med lister over ondsindede sider.",
        "Farlige, mistænkelige eller chokerende links eller links til voksensider: [slet dem, giv dit team besked, eller sanktionér](/docs/features/automod#links-action).",
        "I tvivl? Indsæt et link i [Test et link](/docs/features/automod#links-test) for at se, hvad RaidProtect ville gøre ved det.",
        "[Svindelbilleder](/docs/features/scam-images) kontrolleres også i WebP, selv animerede.",
        "Et [`/display`](/docs/features/display#plain)-panel kan vises uden container, så det falder i ét med din kanal.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Gå tilbage på din server",
      items: [
        "En [automatisk sikkerhedskopi](/docs/features/backup#automatic) gemmer serverens tilstand fra for 2 dage siden (30 dage med Premium). Den starter med din første `/backup`.",
        "Med [tilbagegang](/docs/features/backup#undo) fortryder du kun de ændringer, du vælger.",
        "En kapret konto? Vælg medlemmet, og [alt, medlemmet har ændret](/docs/features/backup#undo-member), er allerede markeret.",
        "Filtrer også [efter periode eller type](/docs/features/backup#undo-filters), som »14/12 18:00« eller kun roller.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalering af sanktioner",
      items: [
        "[Eskalering af sanktioner](/docs/features/sanctions#escalation) giver den næste for dig. Eksempel: 3 advarsler, timeout på en time, derefter 5 advarsler, timeout på en dag.",
        "Indstil [hvert trin](/docs/features/sanctions#escalation-steps): den sanktion, der skal tælles, antallet, der skal nås, og hvad der så sker. 3 trin, eller 10 med Premium.",
        "Loggen viser det nåede trin og de sanktioner, der førte til det.",
        "Reglen, der blokerer links, [lader nu GIF'er slippe igennem](/docs/features/automod#links-gifs) fra Tenor, Klipy, Giphy og Imgur.",
      ],
    },
  },
};

export default locale;
