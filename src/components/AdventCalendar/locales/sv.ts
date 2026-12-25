import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventskalender',
    day: 'Dag {n}',
    newBadge: 'Ny lucka',
    title: 'RaidProtects adventskalender',
    subtitle: 'En nyhet om dagen, från 1 till 24 december.',
    close: 'Stäng',
    pick: 'Öppna dagens lucka eller gå tillbaka till en lucka du redan öppnat.',
    locked: 'Tillgänglig den {n} december',
    soon: 'Den här luckan kan inte öppnas än. Kom tillbaka i kväll eller i morgon.',
    christmas: 'God jul! Tack för att du följt oss hela månaden.',
    christmasLocked: 'En överraskning väntar dig den 25 december.',
    changelog: 'Se hela ändringsloggen',
    notify: 'Få avisering',
    embedTitle: 'Öppna kalenderns luckor',
    embedText: 'Gå igenom varje nyhet dag för dag och öppna dagens lucka.',
    embedCta: 'Öppna kalendern',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Undantag för filtret Andra servrar',
      items: [
        'Filtret [Andra servrar](/docs/features/automod#servers) ignorerar nu **roller** och **medlemmar**, utöver kanaler.',
        'Allt ställs in på den nya skärmen [Undantag](/docs/features/automod#servers-ignored).',
        'Inställningsskärmen för [sanktioner](/docs/features/sanctions#config) blir mer kompakt.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captchan blir interaktiv',
      items: [
        'Captchan med kod ersätts av den [interaktiva captchan](/blog/3.7.0-interactive-captcha) på alla servrar.',
        'Om Activity inte öppnas [verifierar sig medlemmen i sin webbläsare](/docs/features/captcha#fallback).',
        'Du väljer vem som [måste ge sitt samtycke](/docs/features/captcha#consent) i Activity.',
        'Kickar från [tiden före kick](/docs/features/captcha#timeout) gäller även när boten startar om.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Dina serverlistor, större än förr',
      items: [
        '[Serverlistorna](/docs/features/automod#servers-lists) får en egen skärm och går från 25 till 50 platser med **Premium**.',
        'Nya [reglage](/docs/features/automod#servers-switches): verifierade servrar, stora servrar, 18+-servrar och små servrar.',
        'Varje [ScamLens](/docs/features/scam-images#list-sanction)-lista har sin egen sanktion (**Premium**).',
        'En knapp **Testa captcha** högst upp på skärmen Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Ett helt nytt välkomstmeddelande',
      items: [
        'Ett fönster för [Utseende](/docs/features/onboarding#welcome-look): embed eller ny layout, och bakgrund till välkomstkortet.',
        '[Flera välkomsttexter](/docs/features/onboarding#welcome-text) som slumpas fram vid varje ankomst.',
        'Serverguidens åtgärder blir [knappar med ett klick](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'En captcha utan Activity',
      items: [
        'En [captcha i Discord](/docs/features/captcha#keypad): medlemmen skriver in koden från en bild på en blandad knappsats.',
        'En ny uppgift i [Activity](/docs/features/captcha#activity): förbind punkterna i ordning.',
        'Captchans meddelande postas om automatiskt om det har tagits bort.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Allt om en roll, en kanal eller en emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) visar allt om en roll, inklusive farliga behörigheter.',
        '[`/channel info`](/docs/features/utilities#channel-info) visar vem som ser en kanal och flaggar riskfyllda behörigheter för @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) och [`/emojis roles`](/docs/features/utilities#emojis-roles) visar detaljer om en emoji och dess roller.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Dina inbjudningar under kontroll',
      items: [
        '[`/invites`](/docs/features/invites) visar var du står i förhållande till Discords gräns på 1 000 inbjudningar.',
        'De mest använda inbjudningarna, deras skapare och ett [diagram](/docs/features/invites#chart) över 15 dagar.',
        '[Avancerade inbjudningar](/docs/features/invites#create): giltighetstid, antal användningar, roller vid ankomst, lista över personer.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Städning efter en sanktion',
      items: [
        'Alternativet `delete-invites` [tar bort den sanktionerade medlemmens inbjudningar](/docs/features/sanctions#delete-invites), automatiskt med **Premium**.',
        'Den [automatiska inbjudningsgränsen](/docs/features/invites#auto-limit) (**Premium**) skapar utrymme innan taket nås.',
        'En skärm för [Hierarki](/docs/setup#hierarchy) listar de roller som RaidProtect inte kan hantera.',
        '[Antispam](/docs/features/anti-spam#config) blir en meny, med en post per spamtyp.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderering i team',
      items: [
        'Svaren från `/sanctions` och `/modview` kan [delas i kanalen](/docs/features/sanctions#public) med knappen **Gör offentlig**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) tömmer en medlems sanktionshistorik, eller hela serverns för ägaren.',
        'Ett [hänglås 🔒 framför smeknamnet](/docs/features/sanctions#jail-nickname) på medlemmar i jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sanktioner i siffror',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): serverns sanktioner över 7 dagar till 12 månader, som diagram.',
        'Knappen **Gör om till jail** [häver en ban](/docs/features/sanctions#ban-to-jail) och sätter medlemmen i jail när hen kommer tillbaka.',
        '`/sanctions search` hittar en sanktion via dess orsak, och [`/sanctions clear`](/docs/features/sanctions#clear) godtar filter.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Tillbaka till captchan',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): skicka tillbaka en medlem till captchan, så får hen tillbaka sina roller när hen är verifierad.',
        '**Premium**: [påminnelsen till overifierade](/docs/features/captcha#reminder) aviserar dem som inte har klarat captchan.',
        '[Välkomstmeddelandet](/docs/features/onboarding#welcome-mention) tas bort om medlemmen lämnar snabbt.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Alla loggar på din server",
      items: [
        'De nya [serverloggarna](/docs/features/logs) kommer till alla servrar: fem familjer, var och en i sin kanal.',
        'Varje logg anger [vem som agerade](/docs/features/logs#families) och visar före och efter en ändring.',
        '**Premium**: röstloggar, formatet Kompakt och 24 timmar av [meddelanden i minnet](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Snabbare ScamLens',
      items: [
        'En igenkänd bedrägeribild [tas bort och sanktioneras](/docs/features/scam-images#sanction) på direkten.',
        'En bild som liknar ett känt bedrägeri, utan full säkerhet, tas bort utan sanktion och kopieras till loggarna.',
        'Ett bedrägeri som känns igen mer än 15 minuter efter att det skickades anger vem som postade det, var och varför ingenting tillämpades, med knapparna **Sanktionera** och **Ignorera**.',
        '[Loggarna](/docs/features/logs) för samma kanal samlas i ett enda meddelande.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Nivåer för Taggrollen',
      items: [
        '[Taggrollen](/docs/features/tag-role#tiers) har **nivåer**: ju längre en medlem behåller serverns tagg, desto fler roller får hen.',
        '1 nivå i gratisversionen utöver taggens roll, 4 med **Premium**, och en tid med taggen som kan ställas in för hand för varje medlem.',
        'En respit låter rollerna ligga kvar när taggen tas bort: 1 minut, upp till 1 timme med **Premium**.',
        '[ScamLens](/docs/features/scam-images): en enda logg per bedrägeriincident, uppdaterad för varje raderat meddelande.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'En antispam för inbjudningar',
      items: [
        '[Antispam](/docs/features/anti-spam) för inbjudningar: en medlem som skapar för många på en gång sanktioneras, och hens inbjudningar raderas.',
        'Bottar (inbjudningsspårning, partnerskap) ignoreras som standard.',
        'Fler ändringar av inställningar skrivs i RaidProtects loggar, med före och efter.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect talar 30 språk',
      items: [
        'RaidProtect finns på alla Discords [språk](/docs/language): 19 till, 30 totalt.',
        '[Antispam](/docs/features/anti-spam) för trådar: en medlem som skapar för många trådar eller foruminlägg på en gång sanktioneras, och hens trådar raderas.',
        '[Loggar](/docs/features/logs): flera typer av loggar i en familj kan byta kanal på en gång.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discords AutoMod-filter i RaidProtect",
      items: [
        "[Discords filter](/docs/features/automod#discord) ställs in från `/settings`: omnämnandespam, spam och flaggade ord.",
        "För varje filter: undantag, meddelande till författaren, varningskanal och en RaidProtect-sanktion.",
        "Ett filter som redan är inställt i Discord tas över med sina inställningar och ersätts aldrig.",
        "Discords färgväljare för [välkomstmeddelandet](/docs/features/onboarding#welcome-color), och ”...”-menyer i `/display` och i en sanktions detaljer.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Serverns säkerhetskopior med /backup",
      items: [
        "[`/backup`](/docs/features/backup) sparar serverns kanaler, roller, behörigheter, inställningar, emojis, stickers och ljud.",
        "1 säkerhetskopia utan Premium, 5 med Premium, sparade tills de raderas.",
        "[Återställningen](/docs/features/backup#restore) skapar om det som saknas eller ersätter servern, efter en förhandsvisning.",
        "Ägaren väljer [vem som kan återställa](/docs/features/backup#access): bara ägaren, eller även administratörerna.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Dina egna AutoMod-regler för meddelanden",
      items: [
        "Blockera [ord, regex eller färdiga regler](/docs/features/automod#rules): alfabet, zalgo, länkar, emojis…",
        "Upp till 100 regler, som Discord tillämpar innan meddelandet skickas, var och en med egna undantag, eget meddelande och egen sanktion.",
        "Varje regel [testas innan den sparas](/docs/features/automod#rules-checks) på exempel och vanliga meddelanden.",
        "En [logg](/docs/features/logs#families) när kanalernas ordning ändras, och medlemmar som nämns i loggarna visas med sitt namn.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod övervakar också namnen",
      items: [
        "[Profilreglerna](/docs/features/automod#profile) sätter namn som hamnar överst i listan, är stiliserade eller skrivs med ett annat alfabet i karantän.",
        "En [namnbytesroll](/docs/features/automod#profile-common) låter medlemmar i karantän rätta sitt smeknamn.",
        "De [mest blockerade orden](/docs/features/automod#discord-words) i Discords listor, att tillåta med ett klick (Premium).",
        "En regel för meddelanden samlar ord och regex, och regeln Länkar fångar länkar utan https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod är komplett",
      items: [
        "[Namnbytesrollen](/docs/features/automod#profile-common) väljs på skärmen för profiler, och RaidProtect kan skapa den åt dig.",
        "[Ord som RaidProtect tillåter](/docs/features/automod#discord-words) släpper igenom det som Discord felaktigt blockerar.",
        "[Automatiskt namnbyte](/docs/features/automod#profile-rename) rättar smeknamnet på medlemmar som satts i karantän för sitt namn (Premium).",
        "När platserna hos Discord är fulla [tillämpar RaidProtect dina regler själv](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect kontrollerar länkar",
      items: [
        "[Länkanalysen](/docs/features/automod#links-scan) följer varje länk till dess mål och jämför den med listor över skadliga webbplatser.",
        "Farliga, misstänkta eller chockerande länkar och vuxenlänkar: [radera, avisera ditt team eller sanktionera](/docs/features/automod#links-action).",
        "Osäker? Klistra in en länk i [Testa en länk](/docs/features/automod#links-test) för att se vad RaidProtect skulle göra med den.",
        "[Bluffbilder](/docs/features/scam-images) kontrolleras också i WebP, även animerade.",
        "En [`/display`](/docs/features/display#plain)-panel kan visas utan behållare, för att smälta in i kanalen.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Gå tillbaka i tiden på din server",
      items: [
        "En [automatisk säkerhetskopia](/docs/features/backup#automatic) sparar serverns tillstånd för 2 dagar sedan (30 dagar med Premium). Den startar med din första `/backup`.",
        "Med [att gå tillbaka](/docs/features/backup#undo) ångrar du bara de ändringar du väljer.",
        "Ett kapat konto? Välj medlemmen, så är [allt hen har ändrat](/docs/features/backup#undo-member) redan markerat.",
        "Filtrera också [efter period eller typ](/docs/features/backup#undo-filters), som ”14/12 18:00” eller bara rollerna.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalering av sanktioner",
      items: [
        "[Eskalering av sanktioner](/docs/features/sanctions#escalation) tillämpar nästa sanktion åt dig. Exempel: 3 varningar, timeout på en timme, och sedan 5 varningar, timeout på en dag.",
        "Ställ in [varje nivå](/docs/features/sanctions#escalation-steps): sanktionen som räknas, antalet som ska nås och vad som händer sedan. 3 nivåer, eller 10 med Premium.",
        "Loggen visar vilken nivå som nåtts och vilka sanktioner som ledde dit.",
        "Regeln som blockerar länkar [släpper nu igenom GIF:ar](/docs/features/automod#links-gifs) från Tenor, Klipy, Giphy och Imgur.",
      ],
    },
  },
};

export default locale;
