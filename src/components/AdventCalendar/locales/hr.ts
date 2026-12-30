import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventski kalendar',
    day: 'Dan {n}',
    newBadge: 'Novi prozorčić',
    title: 'RaidProtectov adventski kalendar',
    subtitle: 'Jedna novost dnevno, od 1. do 24. prosinca.',
    close: 'Zatvori',
    pick: 'Otvorite današnji prozorčić ili se vratite na neki već otvoren.',
    locked: 'Dostupno {n}. prosinca',
    soon: 'Ovaj se prozorčić još ne može otvoriti. Vratite se večeras ili sutra.',
    christmas: 'Sretan Božić! Hvala što ste nas pratili cijeli mjesec.',
    christmasLocked: 'Iznenađenje vas čeka 25. prosinca.',
    changelog: 'Pogledaj cijeli changelog',
    notify: 'Obavijesti me',
    embedTitle: 'Otvorite prozorčiće kalendara',
    embedText: 'Pronađite svaku novost dan po dan i otvorite današnju.',
    embedCta: 'Otvori kalendar',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Iznimke za filtar Drugi poslužitelji',
      items: [
        'Filtar [Drugi poslužitelji](/docs/features/automod#servers) sada uz kanale zanemaruje i **uloge** i **članove**.',
        'Sve se postavlja na novom zaslonu [Iznimke](/docs/features/automod#servers-ignored).',
        'Zaslon za postavljanje [sankcija](/docs/features/sanctions#config) postaje kompaktniji.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha postaje interaktivna',
      items: [
        'Captcha s kodom ustupa mjesto [interaktivnoj captchi](/blog/3.7.0-interactive-captcha) na svim poslužiteljima.',
        'Ako se Activity ne otvori, član se [provjerava u pregledniku](/docs/features/captcha#fallback).',
        'Vi birate od koga Activity [traži pristanak](/docs/features/captcha#consent).',
        'Izbacivanja nakon [roka prije izbacivanja](/docs/features/captcha#timeout) vrijede i kad se bot ponovno pokrene.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Vaši popisi poslužitelja, veći nego prije',
      items: [
        '[Popisi poslužitelja](/docs/features/automod#servers-lists) dobivaju vlastiti zaslon, a uz **Premium** rastu s 25 na 50 mjesta.',
        'Novi [prekidači](/docs/features/automod#servers-switches): provjereni poslužitelji, veliki poslužitelji, poslužitelji 18+ i mali poslužitelji.',
        'Svaki [ScamLens](/docs/features/scam-images#list-sanction) popis ima vlastitu sankciju (**Premium**).',
        'Gumb **Testiraj captchu** na vrhu zaslona Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Potpuno nova poruka dobrodošlice',
      items: [
        'Prozor [Izgled](/docs/features/onboarding#welcome-look): embed ili novi raspored te pozadina kartice dobrodošlice.',
        '[Više tekstova dobrodošlice](/docs/features/onboarding#welcome-text), nasumično odabranih pri svakom dolasku.',
        'Radnje Vodiča poslužitelja postaju [gumbi na jedan klik](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha bez Activityja',
      items: [
        '[Captcha unutar Discorda](/docs/features/captcha#keypad): član upisuje kod sa slike na izmiješanoj tipkovnici.',
        'Novi zadatak u [Activityju](/docs/features/captcha#activity): spajanje točaka redom.',
        'Poruka captche sama se ponovno objavljuje ako je izbrisana.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Sve o ulozi, kanalu ili emojiju',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) prikazuje sve o ulozi, uključujući opasna dopuštenja.',
        '[`/channel info`](/docs/features/utilities#channel-info) pokazuje tko vidi kanal i upozorava na rizična dopuštenja uloge @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) i [`/emojis roles`](/docs/features/utilities#emojis-roles) opisuju emoji i njegove uloge.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Vaše pozivnice pod kontrolom',
      items: [
        '[`/invites`](/docs/features/invites) pokazuje koliko ste blizu Discordova ograničenja od 1.000 pozivnica.',
        'Najkorištenije pozivnice, njihovi autori i [grafikon](/docs/features/invites#chart) za 15 dana.',
        '[Napredne pozivnice](/docs/features/invites#create): trajanje, broj korištenja, uloge pri dolasku, popis osoba.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Čišćenje nakon sankcije',
      items: [
        'Opcija `delete-invites` [briše pozivnice sankcioniranog člana](/docs/features/sanctions#delete-invites), automatski uz **Premium**.',
        '[Automatsko ograničenje pozivnica](/docs/features/invites#auto-limit) (**Premium**) oslobađa mjesto prije dosegnuća ograničenja.',
        'Zaslon [Hijerarhija](/docs/setup#hierarchy) navodi uloge kojima RaidProtect ne može upravljati.',
        '[Anti-spam](/docs/features/anti-spam#config) postaje izbornik, s jednom stavkom po vrsti spama.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderacija u timu',
      items: [
        'Odgovori naredbi `/sanctions` i `/modview` [dijele se u kanalu](/docs/features/sanctions#public) gumbom **Objavi javno**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) briše evidenciju člana, a vlasniku i cijelog poslužitelja.',
        '[Lokot 🔒 ispred nadimka](/docs/features/sanctions#jail-nickname) članova u jailu.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sankcije u brojkama',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): sankcije poslužitelja od 7 dana do 12 mjeseci, u grafikonu.',
        'Gumb **Pretvori u jail** [ukida ban](/docs/features/sanctions#ban-to-jail) i stavlja člana u jail pri povratku.',
        '`/sanctions search` pronalazi sankciju prema razlogu, a [`/sanctions clear`](/docs/features/sanctions#clear) prihvaća filtre.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Povratak na captchu',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): vratite člana na captchu, nakon provjere ponovno dobiva svoje uloge.',
        '**Premium**: [podsjetnik neprovjerenima](/docs/features/captcha#reminder) obavještava one koji nisu riješili captchu.',
        '[Poruka dobrodošlice](/docs/features/onboarding#welcome-mention) briše se ako član brzo ode.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Svi zapisnici vašeg poslužitelja",
      items: [
        'Novi [zapisnici poslužitelja](/docs/features/logs) stižu na sve poslužitelje: pet skupina, svaka u svom kanalu.',
        'Svaki zapisnik kaže [tko je djelovao](/docs/features/logs#families) i prikazuje stanje prije i poslije izmjene.',
        '**Premium**: glasovni zapisnici, format Kompaktno i 24 sata [poruka u memoriji](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens reagira brže',
      items: [
        'Prepoznata slika prijevare [briše se i sankcionira](/docs/features/scam-images#sanction) odmah.',
        'Slika koja nalikuje poznatoj prijevari, ali bez sigurnosti, briše se bez sankcije i kopira u zapisnike.',
        'Prijevara prepoznata više od 15 minuta nakon slanja navodi tko ju je objavio, gdje i zašto ništa nije primijenjeno, uz gumbe **Sankcioniraj** i **Zanemari**.',
        '[Zapisnici](/docs/features/logs) istog kanala grupiraju se u jednu poruku.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Razine za ulogu za tag',
      items: [
        '[Uloga za tag](/docs/features/tag-role#tiers) ima **razine**: što dulje član zadrži tag poslužitelja, to dobiva više uloga.',
        '1 razina u besplatnoj verziji uz ulogu za tag, 4 uz **Premium**, a staž svakog člana može se ručno podesiti.',
        'Odgodno razdoblje zadržava uloge kad se tag ukloni: 1 minuta, do 1 sata uz **Premium**.',
        '[ScamLens](/docs/features/scam-images): jedan zapisnik po incidentu prijevare, ažurira se sa svakom izbrisanom porukom.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Anti-spam za pozivnice',
      items: [
        '[Anti-spam](/docs/features/anti-spam) za pozivnice: član koji ih odjednom stvori previše dobiva sankciju, a njegove se pozivnice brišu.',
        'Botovi (praćenje pozivnica, partnerstva) prema zadanim se postavkama zanemaruju.',
        'Više promjena postavki zapisuje se u zapisnike RaidProtecta, s vrijednošću prije i poslije.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'Jezici, anti-spam za niti i zapisnici',
      items: [
        'RaidProtect je dostupan na svim Discordovim [jezicima](/docs/language): 19 više, ukupno 30.',
        '[Anti-spam](/docs/features/anti-spam) za niti: član koji odjednom stvori previše niti ili objava na forumu dobiva sankciju, a njegove se niti brišu.',
        '[Zapisnici](/docs/features/logs): više vrsta zapisnika iz jedne obitelji odjednom mijenja kanal.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discordovi AutoMod filtri u RaidProtectu",
      items: [
        "[Discordovi filtri](/docs/features/automod#discord) postavljaju se iz `/settings`: spam spominjanja, spam i označene riječi.",
        "Za svaki filtar: iznimke, poruka autoru, kanal upozorenja i RaidProtect sankcija.",
        "Filtar već postavljen u Discordu preuzima se sa svojim postavkama, nikad se ne zamjenjuje.",
        "Discordov birač boja za [poruku dobrodošlice](/docs/features/onboarding#welcome-color) i izbornici „...” u `/display` i u detaljima sankcije.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Sigurnosne kopije poslužitelja naredbom /backup",
      items: [
        "[`/backup`](/docs/features/backup) bilježi kanale, uloge, dopuštenja, postavke, emojije, naljepnice i zvukove poslužitelja.",
        "1 sigurnosna kopija bez Premiuma, 5 uz Premium, čuvaju se dok se ne izbrišu.",
        "[Vraćanje](/docs/features/backup#restore) ponovno stvara što nedostaje ili zamjenjuje poslužitelj, nakon pregleda.",
        "Vlasnik bira [tko može vraćati](/docs/features/backup#access): samo on ili i administratori.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Vaša vlastita pravila AutoModa za poruke",
      items: [
        "Blokirajte [riječi, regexe ili gotova pravila](/docs/features/automod#rules): pisma, zalgo, poveznice, emojiji…",
        "Do 100 pravila koja Discord primjenjuje prije slanja, svako sa svojim iznimkama, porukom i sankcijom.",
        "Svako se pravilo [testira prije spremanja](/docs/features/automod#rules-checks) na primjerima i običnim porukama.",
        "[Zapisnik](/docs/features/logs#families) kad se promijeni redoslijed kanala, a članovi spomenuti u zapisnicima prikazuju se svojim imenom.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod nadzire i imena",
      items: [
        "[Pravila profila](/docs/features/automod#profile) stavljaju u karantenu imena na vrhu popisa, stilizirana imena ili imena u drugom pismu.",
        "[Uloga za preimenovanje](/docs/features/automod#profile-common) omogućuje članovima u karanteni da isprave nadimak.",
        "[Najčešće blokirane riječi](/docs/features/automod#discord-words) s Discordovih popisa, za dopuštanje jednim klikom (Premium).",
        "Pravilo za poruke okuplja riječi i regexe, a pravilo Poveznice hvata poveznice bez https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod je potpun",
      items: [
        "[Uloga za preimenovanje](/docs/features/automod#profile-common) odabire se na zaslonu profila, a RaidProtect je može stvoriti umjesto vas.",
        "[Riječi koje RaidProtect dopušta](/docs/features/automod#discord-words) propuštaju ono što Discord pogrešno blokira.",
        "[Automatsko preimenovanje](/docs/features/automod#profile-rename) ispravlja nadimak članova stavljenih u karantenu zbog imena (Premium).",
        "Kad su mjesta u Discordu popunjena, RaidProtect [sam primjenjuje vaša pravila](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect provjerava poveznice",
      items: [
        "[Analiza poveznica](/docs/features/automod#links-scan) prati svaku poveznicu do odredišta i uspoređuje je s popisima zlonamjernih stranica.",
        "Opasne, sumnjive, za odrasle ili šokantne poveznice: [obrišite ih, upozorite svoj tim ili sankcionirajte](/docs/features/automod#links-action).",
        "Niste sigurni? Zalijepite poveznicu u [Testiraj poveznicu](/docs/features/automod#links-test) da saznate što bi RaidProtect s njom učinio.",
        "[Slike prijevara](/docs/features/scam-images) provjeravaju se i u WebP-u, čak i animirane.",
        "Ploča [`/display`](/docs/features/display#plain) može se prikazati bez spremnika, da se stopi s vašim kanalom.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Poništite promjene na svom poslužitelju",
      items: [
        "[Automatska sigurnosna kopija](/docs/features/backup#automatic) čuva stanje poslužitelja od prije 2 dana (30 dana uz Premium). Pokreće se vašim prvim `/backup`.",
        "Uz [povratak na prethodno stanje](/docs/features/backup#undo) poništavate samo promjene koje odaberete.",
        "Preuzet račun? Odaberite člana, a [sve što je promijenio](/docs/features/backup#undo-member) već je označeno.",
        "Filtrirajte i [po razdoblju ili vrsti](/docs/features/backup#undo-filters), na primjer `14/12 18:00` ili samo uloge.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalacija sankcija",
      items: [
        "[Eskalacija sankcija](/docs/features/sanctions#escalation) umjesto vas primjenjuje sljedeću. Primjer: 3 upozorenja znače privremeno isključivanje na sat vremena, a 5 upozorenja na jedan dan.",
        "Postavite [svaki stupanj](/docs/features/sanctions#escalation-steps): sankciju koja se broji, broj koji treba dosegnuti i što se događa nakon toga. 3 stupnja, ili 10 uz Premium.",
        "Zapisnik navodi dosegnuti stupanj i sankcije koje su do njega dovele.",
        "Pravilo koje blokira poveznice [sada propušta GIF-ove](/docs/features/automod#links-gifs) s Tenora, Klipyja, Giphyja i Imgura.",
      ],
    },
  },
};

export default locale;
