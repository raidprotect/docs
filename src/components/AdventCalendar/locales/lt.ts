import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Advento kalendorius',
    day: '{n} diena',
    newBadge: 'Naujas langelis',
    title: 'RaidProtect Advento kalendorius',
    subtitle: 'Viena naujovė per dieną, nuo gruodžio 1 iki 24 d.',
    close: 'Uždaryti',
    pick: 'Atidarykite šiandienos langelį arba grįžkite prie jau atidaryto.',
    locked: 'Bus prieinama gruodžio {n} d.',
    soon: 'Šio langelio dar negalima atidaryti. Grįžkite šį vakarą arba rytoj.',
    christmas: 'Linksmų Kalėdų! Ačiū, kad sekėte mus visą mėnesį.',
    christmasLocked: 'Gruodžio 25 d. Jūsų laukia siurprizas.',
    changelog: 'Peržiūrėti visą pakeitimų žurnalą',
    notify: 'Gauti pranešimą',
    embedTitle: 'Atidarykite kalendoriaus langelius',
    embedText: 'Peržiūrėkite kiekvieną naujovę diena po dienos ir atidarykite šiandienos.',
    embedCta: 'Atidaryti kalendorių',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Išimtys filtrui „Kiti serveriai“',
      items: [
        'Filtras [Kiti serveriai](/docs/features/automod#servers) dabar ignoruoja ne tik kanalus, bet ir **roles** bei **narius**.',
        'Viskas nustatoma naujame ekrane [Išimtys](/docs/features/automod#servers-ignored).',
        '[Sankcijų](/docs/features/sanctions#config) nustatymų ekranas tapo kompaktiškesnis.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha tampa interaktyvi',
      items: [
        'Captcha su kodu visuose serveriuose užleidžia vietą [interaktyviai captcha](/blog/3.7.0-interactive-captcha).',
        'Jei Activity neatsidaro, narys [patikrinamas savo naršyklėje](/docs/features/captcha#fallback).',
        'Jūs pasirenkate, kam Activity [prašo sutikimo](/docs/features/captcha#consent).',
        'Pašalinimai pagal [laiką iki pašalinimo](/docs/features/captcha#timeout) įvyksta net iš naujo paleidus botą.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Didesni Jūsų serverių sąrašai',
      items: [
        '[Serverių sąrašai](/docs/features/automod#servers-lists) turi savo ekraną, o su **Premium** vietų daugėja nuo 25 iki 50.',
        'Nauji [jungikliai](/docs/features/automod#servers-switches): patvirtinti serveriai, dideli serveriai, 18+ serveriai ir maži serveriai.',
        'Kiekvienas [ScamLens](/docs/features/scam-images#list-sanction) sąrašas turi savo sankciją (**Premium**).',
        'Mygtukas **Išbandyti captcha** Captcha ekrano viršuje.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Visiškai nauja sveikinimo žinutė',
      items: [
        'Langas [Išvaizda](/docs/features/onboarding#welcome-look): embed arba naujas išdėstymas ir sveikinimo kortelės fonas.',
        '[Keli sveikinimo tekstai](/docs/features/onboarding#welcome-text), atsitiktinai parenkami kiekvienam naujokui.',
        'Serverio gido veiksmai tampa [mygtukais vienu paspaudimu](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha be Activity',
      items: [
        '[Captcha Discord viduje](/docs/features/captcha#keypad): narys paveikslėlyje parodytą kodą įveda ant sumaišytos klaviatūros.',
        'Naujas uždavinys [Activity](/docs/features/captcha#activity): sujunkite taškus iš eilės.',
        'Captcha žinutė pati paskelbiama iš naujo, jei buvo ištrinta.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Viskas apie rolę, kanalą ar emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) parodo viską apie rolę, įskaitant pavojingus leidimus.',
        '[`/channel info`](/docs/features/utilities#channel-info) parodo, kas mato kanalą, ir įspėja apie rizikingus @everyone leidimus.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) ir [`/emojis roles`](/docs/features/utilities#emojis-roles) išsamiai parodo emoji ir jo roles.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Jūsų kvietimai po kontrole',
      items: [
        '[`/invites`](/docs/features/invites) parodo, kiek esate priartėję prie Discord 1 000 kvietimų ribos.',
        'Dažniausiai naudojami kvietimai, jų kūrėjai ir 15 dienų [grafikas](/docs/features/invites#chart).',
        '[Išplėstiniai kvietimai](/docs/features/invites#create): trukmė, panaudojimų skaičius, rolės prisijungus, asmenų sąrašas.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Tvarka po sankcijos',
      items: [
        'Parinktis `delete-invites` [ištrina sankciją gavusio nario kvietimus](/docs/features/sanctions#delete-invites), su **Premium** automatiškai.',
        '[Automatinė kvietimų riba](/docs/features/invites#auto-limit) (**Premium**) atlaisvina vietos prieš pasiekiant ribą.',
        'Ekranas [Hierarchija](/docs/setup#hierarchy) išvardija roles, kurių RaidProtect negali valdyti.',
        '[Anti-spam](/docs/features/anti-spam#config) tampa meniu, kiekvienas šlamšto tipas turi savo įrašą.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderavimas komandoje',
      items: [
        '`/sanctions` ir `/modview` atsakymus galima [bendrinti kanale](/docs/features/sanctions#public) mygtuku **Paskelbti viešai**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) išvalo nario sankcijų istoriją, o savininkui ir viso serverio.',
        '[Spynelė 🔒 prieš slapyvardį](/docs/features/sanctions#jail-nickname) nariams, esantiems jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sankcijos skaičiais',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): serverio sankcijos nuo 7 dienų iki 12 mėnesių, grafike.',
        'Mygtukas **Paversti į jail** [panaikina užblokavimą](/docs/features/sanctions#ban-to-jail) ir nariui sugrįžus jį paskiria į jail.',
        '`/sanctions search` suranda sankciją pagal priežastį, o [`/sanctions clear`](/docs/features/sanctions#clear) priima filtrus.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Grįžtame prie captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): vėl nusiųskite narį į captcha, ją išsprendęs jis atgauna savo roles.',
        '**Premium**: [nepatikrintų priminimas](/docs/features/captcha#reminder) praneša tiems, kurie captcha neišsprendė.',
        '[Sveikinimo žinutė](/docs/features/onboarding#welcome-mention) ištrinama, jei narys greitai išeina.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Visi jūsų serverio žurnalai",
      items: [
        'Visuose serveriuose atkeliauja nauji [serverio žurnalai](/docs/features/logs): penkios šeimos, kiekviena savo kanale.',
        'Kiekvienas žurnalas nurodo, [kas veikė](/docs/features/logs#families), ir parodo pakeitimo būseną prieš ir po.',
        '**Premium**: balso žurnalai, formatas Kompaktiškas ir 24 valandų [atmintyje saugomos žinutės](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Greičiau reaguojantis ScamLens',
      items: [
        'Atpažintas sukčiavimo paveikslėlis [ištrinamas ir už jį skiriama sankcija](/docs/features/scam-images#sanction) nedelsiant.',
        'Paveikslėlis, panašus į žinomą sukčiavimą, bet be tikrumo, ištrinamas be sankcijos ir nukopijuojamas į žurnalus.',
        'Sukčiavimas, atpažintas praėjus daugiau nei 15 minučių nuo išsiuntimo, nurodo, kas jį paskelbė, kur ir kodėl nieko nebuvo pritaikyta, su mygtukais **Skirti sankciją** ir **Praleisti**.',
        'To paties kanalo [žurnalai](/docs/features/logs) sujungiami į vieną žinutę.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Tag rolės pakopos',
      items: [
        '[Tag rolė](/docs/features/tag-role#tiers) turi **pakopas**: kuo ilgiau narys išlaiko serverio žymą, tuo daugiau rolių gauna.',
        '1 pakopa nemokamoje versijoje be žymos rolės, 4 su **Premium**, o kiekvieno nario stažą galima nustatyti rankiniu būdu.',
        'Atidėjimo laikas išlaiko roles, kai žyma pašalinama: 1 minutė, su **Premium** iki 1 valandos.',
        '[ScamLens](/docs/features/scam-images): vienas žurnalo įrašas per sukčiavimo incidentą, atnaujinamas po kiekvienos ištrintos žinutės.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Kvietimų anti-spam',
      items: [
        'Kvietimų [anti-spam](/docs/features/anti-spam): narys, kuris vienu metu sukuria per daug kvietimų, sankcionuojamas, o jo kvietimai ištrinami.',
        'Botai (kvietimų sekimas, partnerystės) pagal numatytuosius nustatymus ignoruojami.',
        'Daugiau nustatymų pakeitimų įrašoma į RaidProtect žurnalus, nurodant reikšmę prieš ir po.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'Kalbos, gijų anti-spam ir žurnalai',
      items: [
        'RaidProtect pasiekiamas visomis Discord [kalbomis](/docs/language): 19 daugiau, iš viso 30.',
        'Gijų [anti-spam](/docs/features/anti-spam): narys, kuris vienu metu sukuria per daug gijų ar forumo įrašų, sankcionuojamas, o jo gijos ištrinamos.',
        '[Žurnalai](/docs/features/logs): keli vienos grupės žurnalų tipai kanalą pakeičia vienu metu.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discord AutoMod filtrai RaidProtect",
      items: [
        "[Discord filtrai](/docs/features/automod#discord) nustatomi per `/settings`: paminėjimų šlamštas, šlamštas ir pažymėti žodžiai.",
        "Kiekvienam filtrui: išimtys, žinutė autoriui, įspėjimų kanalas ir RaidProtect bausmė.",
        "Discord jau nustatytas filtras perimamas su savo nustatymais ir niekada nepakeičiamas.",
        "Discord spalvų parinkiklis [pasveikinimo žinutei](/docs/features/onboarding#welcome-color) ir „...“ meniu `/display` bei bausmės informacijoje.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Serverio atsarginės kopijos su /backup",
      items: [
        "[`/backup`](/docs/features/backup) išsaugo serverio kanalus, roles, leidimus, nustatymus, emoji, lipdukus ir garsus.",
        "1 atsarginė kopija be Premium, 5 su Premium, laikomos, kol jos neištrinamos.",
        "[Atkūrimas](/docs/features/backup#restore) iš naujo sukuria trūkstamus elementus arba pakeičia serverį, po peržiūros.",
        "Savininkas pasirenka, [kas gali atkurti](/docs/features/backup#access): tik jis arba ir administratoriai.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Jūsų pačių AutoMod taisyklės žinutėms",
      items: [
        "Blokuokite [žodžius, regex arba paruoštas taisykles](/docs/features/automod#rules): abėcėles, zalgo, nuorodas, emoji…",
        "Iki 100 taisyklių, kurias Discord taiko prieš išsiunčiant, kiekviena su savo išimtimis, žinute ir sankcija.",
        "Kiekviena taisyklė [išbandoma prieš išsaugant](/docs/features/automod#rules-checks) su pavyzdžiais ir įprastomis žinutėmis.",
        "[Žurnalas](/docs/features/logs#families), kai kanalai pertvarkomi, o žurnaluose paminėti nariai rodomi savo vardu.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod stebi ir vardus",
      items: [
        "[Profilio taisyklės](/docs/features/automod#profile) patalpina į karantiną vardus sąrašo viršuje, stilizuotus vardus ar vardus kita abėcėle.",
        "[Pervadinimo rolė](/docs/features/automod#profile-common) leidžia nariams karantine pataisyti slapyvardį.",
        "[Dažniausiai blokuojami žodžiai](/docs/features/automod#discord-words) Discord sąrašuose, leidžiami vienu paspaudimu (Premium).",
        "Žinučių taisyklė sujungia žodžius ir regex, o taisyklė Nuorodos sugauna nuorodas be https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod užbaigtas",
      items: [
        "[Pervadinimo rolė](/docs/features/automod#profile-common) pasirenkama profilių ekrane, o RaidProtect gali ją sukurti už jus.",
        "[RaidProtect leidžiami žodžiai](/docs/features/automod#discord-words) praleidžia tai, ką Discord blokuoja klaidingai.",
        "[Automatinis pervadinimas](/docs/features/automod#profile-rename) pataiso narių, dėl vardo patalpintų į karantiną, slapyvardžius (Premium).",
        "Kai Discord vietos užpildytos, RaidProtect [pats taiko jūsų taisykles](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect tikrina nuorodas",
      items: [
        "[Nuorodų analizė](/docs/features/automod#links-scan) seka kiekvieną nuorodą iki galutinio adreso ir palygina ją su kenkėjiškų svetainių sąrašais.",
        "Pavojingos, įtartinos, suaugusiųjų ar šokiruojančios nuorodos: [ištrinkite, perspėkite savo komandą arba nubauskite](/docs/features/automod#links-action).",
        "Abejojate? Įklijuokite nuorodą į [Išbandyti nuorodą](/docs/features/automod#links-test) ir sužinokite, ką RaidProtect su ja darytų.",
        "[Sukčiavimo vaizdai](/docs/features/scam-images) tikrinami ir WebP formatu, net animuoti.",
        "[`/display`](/docs/features/display#plain) skydelis gali būti rodomas be konteinerio, kad įsilietų į jūsų kanalą.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Grįžkite atgal savo serveryje",
      items: [
        "[Automatinė atsarginė kopija](/docs/features/backup#automatic) saugo serverio būseną prieš 2 dienas (su Premium 30 dienų). Ji pradedama nuo pirmosios jūsų `/backup` komandos.",
        "Su [grįžimu atgal](/docs/features/backup#undo) atšaukite tik jūsų pasirinktus pakeitimus.",
        "Nulaužta paskyra? Pasirinkite narį, ir [viskas, ką jis pakeitė](/docs/features/backup#undo-member), jau pažymėta.",
        "Filtruokite ir [pagal laikotarpį ar tipą](/docs/features/backup#undo-filters), pavyzdžiui „14/12 18:00“ arba tik roles.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Sankcijų eskalacija",
      items: [
        "[Sankcijų eskalacija](/docs/features/sanctions#escalation) už jus pritaiko kitą. Pavyzdys: 3 įspėjimai reiškia valandos timeout, o 5 įspėjimai paros timeout.",
        "Nustatykite [kiekvieną pakopą](/docs/features/sanctions#escalation-steps): skaičiuojamą sankciją, kiekį, kurį reikia pasiekti, ir kas vyksta toliau. 3 pakopos, o su Premium 10.",
        "Žurnale nurodoma pasiekta pakopa ir sankcijos, kurios iki jos atvedė.",
        "Nuorodas blokuojanti taisyklė [dabar praleidžia GIF](/docs/features/automod#links-gifs) iš Tenor, Klipy, Giphy ir Imgur.",
      ],
    },
  },
};

export default locale;
