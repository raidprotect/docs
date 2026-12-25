import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Julekalender',
    day: 'Dag {n}',
    newBadge: 'Ny luke',
    title: 'RaidProtects julekalender',
    subtitle: 'En nyhet om dagen, fra 1. til 24. desember.',
    close: 'Lukk',
    pick: 'Åpne dagens luke, eller gå tilbake til en luke du allerede har åpnet.',
    locked: 'Tilgjengelig {n}. desember',
    soon: 'Denne luken kan ikke åpnes ennå. Kom tilbake i kveld eller i morgen.',
    christmas: 'God jul! Takk for at du har fulgt oss hele måneden.',
    christmasLocked: 'En overraskelse venter på deg 25. desember.',
    changelog: 'Se hele endringsloggen',
    notify: 'Bli varslet',
    embedTitle: 'Åpne lukene i kalenderen',
    embedText: 'Finn hver nyhet dag for dag, og åpne dagens luke.',
    embedCta: 'Åpne kalenderen',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Unntak for filteret Andre servere',
      items: [
        'Filteret [Andre servere](/docs/features/automod#servers) ignorerer nå **roller** og **medlemmer**, i tillegg til kanaler.',
        'Alt stilles inn på den nye skjermen [Unntak](/docs/features/automod#servers-ignored).',
        'Innstillingsskjermen for [sanksjoner](/docs/features/sanctions#config) blir mer kompakt.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captchaen blir interaktiv',
      items: [
        'Captchaen med kode viker plassen for den [interaktive captchaen](/blog/3.7.0-interactive-captcha) på alle servere.',
        'Hvis Activity ikke åpnes, kan medlemmet [verifisere seg i nettleseren](/docs/features/captcha#fallback).',
        'Du velger hvem Activity [ber om samtykke](/docs/features/captcha#consent) fra.',
        'Utkastelsene fra [fristen før utkasting](/docs/features/captcha#timeout) gjelder også når boten starter på nytt.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Serverlistene dine, større',
      items: [
        '[Serverlistene](/docs/features/automod#servers-lists) får sin egen skjerm og går fra 25 til 50 plasser med **Premium**.',
        'Nye [brytere](/docs/features/automod#servers-switches): verifiserte servere, store servere, 18+-servere og små servere.',
        'Hver [ScamLens](/docs/features/scam-images#list-sanction)-liste har sin egen sanksjon (**Premium**).',
        'En knapp **Test captchaen** øverst på skjermen Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'En splitter ny velkomstmelding',
      items: [
        'Et vindu [Utseende](/docs/features/onboarding#welcome-look): embed eller ny utforming, og bakgrunnen til velkomstkortet.',
        '[Flere velkomsttekster](/docs/features/onboarding#welcome-text), trukket tilfeldig for hver ankomst.',
        'Handlingene i Server Guide blir [knapper med ett klikk](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'En captcha uten Activity',
      items: [
        'En [captcha i Discord](/docs/features/captcha#keypad): medlemmet skriver inn koden fra et bilde på et blandet tastatur.',
        'En ny oppgave i [Activity](/docs/features/captcha#activity): koble sammen punktene i rekkefølge.',
        'Captcha-meldingen postes på nytt av seg selv hvis den er slettet.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Alt om en rolle, en kanal eller en emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) viser alt om en rolle, farlige tillatelser inkludert.',
        '[`/channel info`](/docs/features/utilities#channel-info) forteller hvem som ser en kanal og varsler om risikable tillatelser for @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) og [`/emojis roles`](/docs/features/utilities#emojis-roles) viser detaljer om en emoji og rollene den har.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Invitasjonene dine under kontroll',
      items: [
        '[`/invites`](/docs/features/invites) viser hvor du står i forhold til Discords grense på 1 000 invitasjoner.',
        'De mest brukte invitasjonene, opphavspersonene deres og et [diagram](/docs/features/invites#chart) over 15 dager.',
        '[Avanserte invitasjoner](/docs/features/invites#create): varighet, antall bruk, roller ved ankomst, liste over personer.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Opprydding etter en sanksjon',
      items: [
        'Alternativet `delete-invites` [sletter invitasjonene til det sanksjonerte medlemmet](/docs/features/sanctions#delete-invites), automatisk med **Premium**.',
        'Den [automatiske invitasjonsgrensen](/docs/features/invites#auto-limit) (**Premium**) rydder plass før taket nås.',
        'En skjerm [Hierarki](/docs/setup#hierarchy) lister opp rollene RaidProtect ikke kan administrere.',
        '[Antispam](/docs/features/anti-spam#config) blir en meny, med én oppføring per type spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderering i team',
      items: [
        'Svarene fra `/sanctions` og `/modview` kan [deles i kanalen](/docs/features/sanctions#public) med knappen **Gjør offentlig**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) tømmer saksmappen til et medlem, eller hele serverens for eieren.',
        'En [hengelås 🔒 foran kallenavnet](/docs/features/sanctions#jail-nickname) til medlemmer i jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sanksjoner i tall',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): serverens sanksjoner over 7 dager til 12 måneder, som diagram.',
        'Knappen **Gjør om til jail** [opphever en utestengelse](/docs/features/sanctions#ban-to-jail) og setter medlemmet i jail når det kommer tilbake.',
        '`/sanctions search` finner en sanksjon via begrunnelsen, og [`/sanctions clear`](/docs/features/sanctions#clear) godtar filtre.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Tilbake til captchaen',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): send et medlem tilbake til captchaen, og det får rollene sine igjen når det er verifisert.',
        '**Premium**: [påminnelsen til uverifiserte](/docs/features/captcha#reminder) varsler de som ikke har løst captchaen.',
        '[Velkomstmeldingen](/docs/features/onboarding#welcome-mention) slettes hvis medlemmet raskt drar igjen.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Alle loggene på serveren din",
      items: [
        'De nye [serverloggene](/docs/features/logs) kommer til alle servere: fem familier, hver i sin kanal.',
        'Hver logg forteller [hvem som handlet](/docs/features/logs#families) og viser før og etter en endring.',
        '**Premium**: stemmeloggene, formatet Kompakt og 24 timer med [meldinger i minnet](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Raskere ScamLens',
      items: [
        'Et gjenkjent svindelbilde blir [slettet og sanksjonert](/docs/features/scam-images#sanction) på stedet.',
        'Et bilde som ligner på en kjent svindel, uten sikkerhet, slettes uten sanksjon og kopieres til loggene.',
        'En svindel som gjenkjennes mer enn 15 minutter etter at den ble sendt, forteller hvem som postet den, hvor og hvorfor ingenting ble gjort, med knappene **Sanksjoner** og **Hopp over**.',
        '[Loggene](/docs/features/logs) fra samme kanal samles i én enkelt melding.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Trinn for Servermerke-rollen',
      items: [
        '[Servermerke-rollen](/docs/features/tag-role#tiers) har **trinn**: jo lenger et medlem beholder serverens merke, jo flere roller får det.',
        '1 trinn i gratisversjonen i tillegg til merkerollen, 4 med **Premium**, og en ansiennitet som kan stilles inn for hånd for hvert medlem.',
        'En utsettelse beholder rollene når merket fjernes: 1 minutt, opptil 1 time med **Premium**.',
        '[ScamLens](/docs/features/scam-images): én enkelt logg per svindelhendelse, oppdatert for hver slettede melding.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'En anti-spam for invitasjoner',
      items: [
        '[Anti-spam](/docs/features/anti-spam) for invitasjoner: et medlem som oppretter for mange på én gang, blir sanksjonert, og invitasjonene slettes.',
        'Boter (sporing av invitasjoner, partnerskap) ignoreres som standard.',
        'Flere endringer i innstillingene skrives i loggene til RaidProtect, med verdien før og etter.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect snakker 30 språk',
      items: [
        'RaidProtect er tilgjengelig på alle Discords [språk](/docs/language): 19 flere, 30 til sammen.',
        '[Anti-spam](/docs/features/anti-spam) for tråder: et medlem som oppretter for mange tråder eller forumposter på én gang, blir sanksjonert, og trådene slettes.',
        '[Logger](/docs/features/logs): flere logtyper i en familie bytter kanal på én gang.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discords AutoMod-filtre i RaidProtect",
      items: [
        "[Discords filtre](/docs/features/automod#discord) stilles inn fra `/settings`: omtalespam, spam og flaggede ord.",
        "For hvert filter: unntak, melding til forfatteren, varselkanal og en RaidProtect-sanksjon.",
        "Et filter som allerede er stilt inn i Discord, tas over med innstillingene sine og erstattes aldri.",
        "Discords fargevelger for [velkomstmeldingen](/docs/features/onboarding#welcome-color), og «...»-menyer i `/display` og i detaljene til en sanksjon.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Sikkerhetskopier av serveren med /backup",
      items: [
        "[`/backup`](/docs/features/backup) fryser kanalene, rollene, tillatelsene, innstillingene, emojiene, klistremerkene og lydene på serveren.",
        "1 sikkerhetskopi uten Premium, 5 med Premium, beholdt til de slettes.",
        "[Gjenopprettingen](/docs/features/backup#restore) oppretter på nytt det som mangler eller erstatter serveren, etter en forhåndsvisning.",
        "Eieren velger [hvem som kan gjenopprette](/docs/features/backup#access): bare eieren, eller også administratorene.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Dine egne AutoMod-regler for meldinger",
      items: [
        "Blokker [ord, regex eller ferdiglagde regler](/docs/features/automod#rules): alfabeter, zalgo, lenker, emojier …",
        "Opptil 100 regler, brukt av Discord før sending, hver med egne unntak, egen melding og egen sanksjon.",
        "Hver regel [testes før lagring](/docs/features/automod#rules-checks) på eksempler og vanlige meldinger.",
        "En [logg](/docs/features/logs#families) når kanalene får ny rekkefølge, og medlemmer som omtales i loggene, vises med navn.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod holder også øye med navnene",
      items: [
        "[Profilreglene](/docs/features/automod#profile) setter navn øverst i listen, stiliserte navn eller navn i et annet alfabet i karantene.",
        "En [rolle for navnebytte](/docs/features/automod#profile-common) lar medlemmer i karantene rette kallenavnet sitt.",
        "De [mest blokkerte ordene](/docs/features/automod#discord-words) på Discords lister, til å tillate med ett klikk (Premium).",
        "En regel for meldinger samler ord og regex, og regelen Lenker fanger lenker uten https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod er komplett",
      items: [
        "[Rollen for navnebytte](/docs/features/automod#profile-common) velges på profilskjermen, og RaidProtect kan opprette den for deg.",
        "[Ord tillatt av RaidProtect](/docs/features/automod#discord-words) slipper gjennom det Discord feilaktig blokkerer.",
        "[Automatisk omdøping](/docs/features/automod#profile-rename) retter kallenavnet til medlemmer som er satt i karantene på grunn av navnet (Premium).",
        "Når plassene hos Discord er fulle, [bruker RaidProtect reglene dine selv](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect kontrollerer lenker",
      items: [
        "[Lenkeanalysen](/docs/features/automod#links-scan) følger hver lenke helt til målet og sammenligner den med lister over skadelige nettsteder.",
        "Farlige, mistenkelige eller støtende lenker og lenker for voksne: [slett, varsle teamet ditt eller sanksjoner](/docs/features/automod#links-action).",
        "I tvil? Lim inn en lenke i [Test en lenke](/docs/features/automod#links-test) for å se hva RaidProtect ville gjort med den.",
        "[Svindelbilder](/docs/features/scam-images) kontrolleres også i WebP, selv animerte.",
        "Et [`/display`](/docs/features/display#plain)-panel kan vises uten beholder, for å gli inn i kanalen.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Gå tilbake i tid på serveren din",
      items: [
        "En [automatisk sikkerhetskopi](/docs/features/backup#automatic) beholder tilstanden til serveren fra for 2 dager siden (30 dager med Premium). Den starter med din første `/backup`.",
        "Med [å gå tilbake i tid](/docs/features/backup#undo) angrer du bare endringene du velger.",
        "En kapret konto? Velg medlemmet, så er [alt vedkommende har endret](/docs/features/backup#undo-member) allerede merket.",
        "Filtrer også [etter periode eller type](/docs/features/backup#undo-filters), som «14/12 18:00» eller bare rollene.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalering av sanksjoner",
      items: [
        "[Eskalering av sanksjoner](/docs/features/sanctions#escalation) gir neste sanksjon for deg. Eksempel: 3 advarsler, timeout på én time, og så 5 advarsler, timeout på én dag.",
        "Still inn [hvert trinn](/docs/features/sanctions#escalation-steps): sanksjonen som telles, antallet som må nås og det som skjer etterpå. 3 trinn, eller 10 med Premium.",
        "Loggen viser hvilket trinn som er nådd, og sanksjonene som førte dit.",
        "Regelen som blokkerer lenker, [slipper nå gjennom GIF-er](/docs/features/automod#links-gifs) fra Tenor, Klipy, Giphy og Imgur.",
      ],
    },
  },
};

export default locale;
