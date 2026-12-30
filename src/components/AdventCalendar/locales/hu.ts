import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventi naptár',
    day: '{n}. nap',
    newBadge: 'Új ablak',
    title: 'A RaidProtect adventi naptára',
    subtitle: 'Naponta egy újdonság, december 1-jétől 24-éig.',
    close: 'Bezárás',
    pick: 'Nyisd ki a mai ablakot, vagy térj vissza egy már kinyitotthoz.',
    locked: 'Elérhető: december {n}.',
    soon: 'Ez az ablak még nem nyitható ki. Nézz vissza ma este vagy holnap.',
    christmas: 'Boldog karácsonyt! Köszönjük, hogy végigkísértél minket az egész hónapban.',
    christmasLocked: 'December 25-én meglepetés vár rád.',
    changelog: 'A teljes változásnapló megtekintése',
    notify: 'Értesítést kérek',
    embedTitle: 'Nyisd ki a naptár ablakait',
    embedText: 'Nézd végig az újdonságokat napról napra, és nyisd ki a mait.',
    embedCta: 'Naptár megnyitása',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Kivételek a Más szerverek szűrőhöz',
      items: [
        'A [Más szerverek](/docs/features/automod#servers) szűrő mostantól a csatornák mellett **szerepköröket** és **tagokat** is figyelmen kívül hagy.',
        'Minden az új [Kivételek](/docs/features/automod#servers-ignored) képernyőn állítható be.',
        'A [szankciók](/docs/features/sanctions#config) beállítóképernyője kompaktabb lett.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'A captcha interaktívvá válik',
      items: [
        'A kódos captcha helyét minden szerveren az [interaktív captcha](/blog/3.7.0-interactive-captcha) veszi át.',
        'Ha az Activity nem nyílik meg, a tag [a böngészőjében hitelesíti magát](/docs/features/captcha#fallback).',
        'Te döntöd el, kitől [kérje az Activity a beleegyezést](/docs/features/captcha#consent).',
        'A [kirúgás előtti határidő](/docs/features/captcha#timeout) lejártakor történő kirúgások akkor is megtörténnek, ha a bot újraindul.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'A szerverlistáid, nagyobban',
      items: [
        'A [szerverlistáknak](/docs/features/automod#servers-lists) saját képernyőjük van, és a **Prémiummal** 25 helyről 50-re bővülnek.',
        'Új [kapcsolók](/docs/features/automod#servers-switches): hitelesített szerverek, nagy szerverek, 18+ szerverek és kis szerverek.',
        'Minden [ScamLens](/docs/features/scam-images#list-sanction) listának saját szankciója van (**Prémium**).',
        'Egy **A captcha tesztelése** gomb a Captcha képernyő tetején.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Vadonatúj üdvözlőüzenet',
      items: [
        'Egy [Megjelenés](/docs/features/onboarding#welcome-look) ablak: embed vagy új elrendezés, és az üdvözlőkártya háttere.',
        '[Több üdvözlőszöveg](/docs/features/onboarding#welcome-text), amelyek közül minden érkezéskor véletlenszerűen húz a bot.',
        'A Server Guide műveletei [egykattintásos gombokká](/docs/features/onboarding#welcome-buttons) válnak.',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha az Activity nélkül',
      items: [
        'Egy [captcha a Discordon belül](/docs/features/captcha#keypad): a tag egy összekevert billentyűzeten gépeli be a képen látható kódot.',
        'Új feladat az [Activityben](/docs/features/captcha#activity): a pontok összekötése sorrendben.',
        'A captcha üzenete magától újra kikerül, ha törölték.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Minden egy szerepkörről, csatornáról vagy emojiról',
      items: [
        'A [`/roleinfo`](/docs/features/utilities#roleinfo) mindent megmutat egy szerepkörről, a veszélyes jogosultságokat is beleértve.',
        'A [`/channel info`](/docs/features/utilities#channel-info) megmondja, ki látja a csatornát, és jelzi az @everyone kockázatos jogosultságait.',
        'Az [`/emojis info`](/docs/features/utilities#emojis-info) és az [`/emojis roles`](/docs/features/utilities#emojis-roles) részletezi az emojit és a szerepköreit.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'A meghívóid ellenőrzés alatt',
      items: [
        'Az [`/invites`](/docs/features/invites) megmutatja, hol tartasz a Discord 1000 meghívós korlátjához képest.',
        'A leggyakrabban használt meghívók, készítőik és egy 15 napos [grafikon](/docs/features/invites#chart).',
        '[Fejlett meghívók](/docs/features/invites#create): időtartam, felhasználások száma, érkezéskor kapott szerepkörök, személyek listája.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Takarítás egy szankció után',
      items: [
        'A `delete-invites` opció [törli a megszankcionált tag meghívóit](/docs/features/sanctions#delete-invites), a **Prémiummal** automatikusan.',
        'Az [automatikus meghívókorlát](/docs/features/invites#auto-limit) (**Prémium**) helyet csinál a plafon elérése előtt.',
        'Egy [Hierarchia](/docs/setup#hierarchy) képernyő felsorolja azokat a szerepköröket, amelyeket a RaidProtect nem tud kezelni.',
        'Az [anti-spam](/docs/features/anti-spam#config) menüvé válik, spamtípusonként egy bejegyzéssel.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderálás csapatban',
      items: [
        'A `/sanctions` és a `/modview` válaszai a **Nyilvánossá tétel** gombbal [megoszthatók a csatornában](/docs/features/sanctions#public).',
        'A [`/sanctions clear`](/docs/features/sanctions#clear) kiüríti egy tag szankcióit, a tulajdonos számára pedig az egész szerverét.',
        'Egy [🔒 lakat a becenév előtt](/docs/features/sanctions#jail-nickname) a jailben lévő tagoknál.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Szankciók számokban',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): a szerver szankciói 7 naptól 12 hónapig, grafikonon.',
        'Az **Átalakítás jaillé** gomb [feloldja a kitiltást](/docs/features/sanctions#ban-to-jail), és a tagot jailbe zárja, amikor visszatér.',
        'A `/sanctions search` indok alapján talál meg egy szankciót, a [`/sanctions clear`](/docs/features/sanctions#clear) pedig szűrőket fogad el.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Vissza a captchához',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): küldj vissza egy tagot a captchához, a hitelesítés után visszakapja a szerepköreit.',
        '**Prémium**: az [ellenőrizetlenek emlékeztetője](/docs/features/captcha#reminder) értesíti azokat, akik nem oldották meg a captchát.',
        'Az [üdvözlőüzenet](/docs/features/onboarding#welcome-mention) törlődik, ha a tag gyorsan távozik.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "A szervered összes naplója",
      items: [
        'Az új [szervernaplók](/docs/features/logs) minden szerveren megérkeznek: öt család, mindegyik a saját csatornájában.',
        'Minden napló megmondja, [ki hajtotta végre a műveletet](/docs/features/logs#families), és megmutatja a módosítás előtti és utáni állapotot.',
        '**Prémium**: hangnaplók, Kompakt formátum és 24 órányi [memóriában tartott üzenet](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Reaktívabb ScamLens',
      items: [
        'A felismert átverős képet azonnal [törli és megszankcionálja](/docs/features/scam-images#sanction) a bot.',
        'Az ismert átveréshez hasonlító, de bizonytalan képet szankció nélkül törli, és másolatot készít róla a naplókban.',
        'A küldés után több mint 15 perccel felismert átverés megmondja, ki, hol és miért nem kapott szankciót, a **Szankcionálás** és a **Kihagyás** gombokkal.',
        'Ugyanabból a csatornából származó [naplók](/docs/features/logs) egyetlen üzenetben jelennek meg.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Szintek a Szervercímke szerepkörhöz',
      items: [
        'A [Szervercímke szerepkörnek](/docs/features/tag-role#tiers) **szintjei** vannak: minél tovább tartja meg egy tag a szerver címkéjét, annál több szerepkört kap.',
        'Ingyenesen 1 szint jár a címke szerepköre mellett, a **Prémiummal** 4, és minden tagnál kézzel is beállítható a régiség.',
        'A türelmi idő megtartja a szerepköröket, amikor a címkét leveszik: 1 perc, a **Prémiummal** akár 1 óra.',
        '[ScamLens](/docs/features/scam-images): incidensenként egyetlen napló egy átverésnél, minden törölt üzenetnél frissítve.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Antispam a meghívókhoz',
      items: [
        'A meghívók [antispamja](/docs/features/anti-spam): az a tag, aki egyszerre túl sok meghívót hoz létre, szankciót kap, és a meghívói törlődnek.',
        'A botokat (meghívókövetés, partnerségek) alapértelmezés szerint figyelmen kívül hagyja.',
        'Több beállításmódosítás kerül a RaidProtect naplóiba, az előtte és utána értékkel.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect 30 nyelven beszél',
      items: [
        'A RaidProtect a Discord összes [nyelvén](/docs/language) elérhető: 19-cel több, összesen 30.',
        'A szálak [antispamja](/docs/features/anti-spam): az a tag, aki egyszerre túl sok szálat vagy fórumbejegyzést hoz létre, szankciót kap, és a szálai törlődnek.',
        '[Naplók](/docs/features/logs): egy család több naplótípusa egyszerre költözik másik csatornába.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "A Discord AutoMod-szűrői a RaidProtectben",
      items: [
        "A [Discord szűrői](/docs/features/automod#discord) a `/settings` alatt állíthatók be: említésspam, spam és megjelölt szavak.",
        "Minden szűrőhöz: kivételek, üzenet a szerzőnek, riasztási csatorna és RaidProtect-büntetés.",
        "A Discordban már beállított szűrőt a RaidProtect a beállításaival együtt átveszi, sosem cseréli le.",
        "A Discord színválasztója az [üdvözlő üzenethez](/docs/features/onboarding#welcome-color), és „...” menük a `/display` parancsban és egy büntetés részleteiben.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "A szerver mentései a /backup paranccsal",
      items: [
        "A [`/backup`](/docs/features/backup) rögzíti a szerver csatornáit, szerepköreit, jogosultságait, beállításait, emojijait, matricáit és hangjait.",
        "1 mentés Prémium nélkül, 5 a Prémiummal, a törlésükig megőrizve.",
        "A [visszaállítás](/docs/features/backup#restore) egy előnézet után újra létrehozza, ami hiányzik, vagy lecseréli a szervert.",
        "A tulajdonos választja ki, [ki állíthat vissza](/docs/features/backup#access): csak ő, vagy az adminisztrátorok is.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Saját AutoMod-szabályok az üzenetekre",
      items: [
        "Blokkolj [szavakat, regexeket vagy kész szabályokat](/docs/features/automod#rules): ábécék, zalgo, hivatkozások, emojik…",
        "Legfeljebb 100 szabály, amelyeket a Discord küldés előtt alkalmaz, mindegyik saját kivételekkel, üzenettel és szankcióval.",
        "A RaidProtect minden szabályt [mentés előtt tesztel](/docs/features/automod#rules-checks) példákon és hétköznapi üzeneteken.",
        "[Napló](/docs/features/logs#families) a csatornák átrendezésekor, és a naplókban említett tagok a nevükkel jelennek meg.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "Az AutoMod a nevekre is figyel",
      items: [
        "A [profilszabályok](/docs/features/automod#profile) karanténba teszik a lista elejére törekvő, a stilizált vagy más ábécével írt neveket.",
        "Egy [átnevezési szerepkör](/docs/features/automod#profile-common) lehetővé teszi a karanténba tett tagoknak, hogy kijavítsák a becenevüket.",
        "A Discord listáinak [legtöbbet blokkolt szavai](/docs/features/automod#discord-words), egy kattintással engedélyezhetően (Prémium).",
        "Egy üzenetszabály szavakat és regexeket is egyesít, a Hivatkozások szabály pedig a https:// nélküli hivatkozásokat is elkapja.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "Teljes az AutoMod",
      items: [
        "Az [átnevezési szerepkör](/docs/features/automod#profile-common) a profilok képernyőjén választható ki, és a RaidProtect létre is hozhatja helyetted.",
        "[A RaidProtect által engedélyezett szavak](/docs/features/automod#discord-words) átengedik azt, amit a Discord tévesen blokkol.",
        "Az [automatikus átnevezés](/docs/features/automod#profile-rename) kijavítja a nevük miatt karanténba tett tagok becenevét (Prémium).",
        "Ha a Discordnál betelnek a helyek, a RaidProtect [maga alkalmazza a szabályaidat](/docs/features/automod#rules-raidprotect) (Prémium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "A RaidProtect ellenőrzi a hivatkozásokat",
      items: [
        "A [hivatkozások elemzése](/docs/features/automod#links-scan) minden hivatkozást követ a céljáig, és összeveti a rosszindulatú oldalak listáival.",
        "Veszélyes, gyanús, felnőtteknek szóló vagy sokkoló hivatkozások: [töröld, riaszd a csapatodat, vagy szankcionálj](/docs/features/automod#links-action).",
        "Bizonytalan vagy? Illessz be egy hivatkozást a [Hivatkozás tesztelése](/docs/features/automod#links-test) ablakba, és megtudod, mit tenne vele a RaidProtect.",
        "A [csalós képeket](/docs/features/scam-images) WebP formátumban is ellenőrizzük, még animáltan is.",
        "Egy [`/display`](/docs/features/display#plain) panel tároló nélkül is megjeleníthető, hogy beleolvadjon a csatornádba.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Vond vissza a szervered változásait",
      items: [
        "Egy [automatikus mentés](/docs/features/backup#automatic) a szerver 2 nappal ezelőtti állapotát őrzi (Prémiummal 30 nap). Az első `/backup` parancsoddal indul.",
        "A [visszavonással](/docs/features/backup#undo) csak az általad kiválasztott módosításokat csinálod vissza.",
        "Meghackelt fiók? Válaszd ki a tagot, és [minden, amit módosított](/docs/features/backup#undo-member), már be van jelölve.",
        "Szűrhetsz [időszak vagy típus szerint](/docs/features/backup#undo-filters) is, például „2026-12-14 18:00” vagy csak a szerepkörök.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Szankciók eszkalációja",
      items: [
        "A [szankciók eszkalációja](/docs/features/sanctions#escalation) helyetted alkalmazza a következőt. Példa: 3 figyelmeztetés, egyórás időkorlát, majd 5 figyelmeztetés, egynapos időkorlát.",
        "Állítsd be [mindegyik fokozatot](/docs/features/sanctions#escalation-steps): a számolt szankciót, az elérendő darabszámot és azt, ami utána történik. 3 fokozat, Prémiummal 10.",
        "A napló jelzi az elért fokozatot és az odáig vezető szankciókat.",
        "A hivatkozásokat blokkoló szabály [mostantól átengedi a GIF-eket](/docs/features/automod#links-gifs) a Tenor, Klipy, Giphy és Imgur oldalról.",
      ],
    },
  },
};

export default locale;
