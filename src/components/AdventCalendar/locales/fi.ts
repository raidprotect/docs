import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventtikalenteri',
    day: 'Päivä {n}',
    newBadge: 'Uusi luukku',
    title: 'RaidProtectin adventtikalenteri',
    subtitle: 'Yksi uutuus päivässä, 1. joulukuuta alkaen aina 24. päivään asti.',
    close: 'Sulje',
    pick: 'Avaa päivän luukku tai palaa jo avattuun luukkuun.',
    locked: 'Avautuu {n}. joulukuuta',
    soon: 'Tätä luukkua ei voi vielä avata. Palaa illalla tai huomenna.',
    christmas: 'Hyvää joulua! Kiitos, että seurasit meitä koko kuukauden.',
    christmasLocked: 'Yllätys odottaa sinua 25. joulukuuta.',
    changelog: 'Näytä koko muutosloki',
    notify: 'Ilmoita minulle',
    embedTitle: 'Avaa kalenterin luukut',
    embedText: 'Tutustu jokaiseen uutuuteen päivä kerrallaan ja avaa päivän luukku.',
    embedCta: 'Avaa kalenteri',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Poikkeuksia Muut palvelimet -suodattimeen',
      items: [
        '[Muut palvelimet](/docs/features/automod#servers) -suodatin ohittaa nyt kanavien lisäksi myös **roolit** ja **jäsenet**.',
        'Kaikki määritetään uudessa [Poikkeukset](/docs/features/automod#servers-ignored)-näkymässä.',
        '[Rangaistusten](/docs/features/sanctions#config) asetusnäkymä on nyt tiiviimpi.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha muuttuu interaktiiviseksi',
      items: [
        'Koodi-captcha väistyy kaikilla palvelimilla [interaktiivisen captchan](/blog/3.7.0-interactive-captcha) tieltä.',
        'Jos Activity ei aukea, jäsen [vahvistaa itsensä selaimessa](/docs/features/captcha#fallback).',
        'Voit valita, keneltä Activity [kysyy suostumuksen](/docs/features/captcha#consent).',
        '[Palvelimelta poistamisen määräajan](/docs/features/captcha#timeout) umpeutuessa tehtävät poistot toteutuvat, vaikka botti käynnistyisi uudelleen.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Palvelinlistasi, entistä isompina',
      items: [
        '[Palvelinlistoilla](/docs/features/automod#servers-lists) on nyt oma näkymänsä, ja niiden paikat nousevat 25:stä 50:een **Premiumilla**.',
        'Uudet [kytkimet](/docs/features/automod#servers-switches): vahvistetut palvelimet, suuret palvelimet, 18+-palvelimet ja pienet palvelimet.',
        'Jokaisella [ScamLens](/docs/features/scam-images#list-sanction)-listalla on oma rangaistuksensa (**Premium**).',
        '**Testaa captcha** -painike Captcha-näkymän yläreunassa.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Uudenkarhea tervetuloviesti',
      items: [
        '[Ulkoasu](/docs/features/onboarding#welcome-look)-ikkuna: embed tai uusi asettelu sekä tervetulokortin tausta.',
        '[Useita tervetulotekstejä](/docs/features/onboarding#welcome-text), joista yksi arvotaan jokaiselle tulijalle.',
        'Palvelinoppaan toiminnoista tulee [yhden napsautuksen painikkeita](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha ilman Activityä',
      items: [
        '[Captcha Discordissa](/docs/features/captcha#keypad): jäsen kirjoittaa kuvassa näkyvän koodin sekoitetulla näppäimistöllä.',
        'Uusi tehtävä [Activityssä](/docs/features/captcha#activity): yhdistä pisteet järjestyksessä.',
        'Captcha-viesti lähetetään itsestään uudelleen, jos se on poistettu.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Kaikki roolista, kanavasta tai emojista',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) näyttää kaiken roolista, vaaralliset oikeudet mukaan lukien.',
        '[`/channel info`](/docs/features/utilities#channel-info) kertoo, ketkä näkevät kanavan, ja ilmoittaa @everyonen riskialttiista oikeuksista.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) ja [`/emojis roles`](/docs/features/utilities#emojis-roles) erittelevät emojin ja sen roolit.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Kutsusi hallinnassa',
      items: [
        '[`/invites`](/docs/features/invites) näyttää, missä mennään Discordin 1 000 kutsun rajaan nähden.',
        'Käytetyimmät kutsut, niiden luojat ja 15 päivän [kaavio](/docs/features/invites#chart).',
        '[Edistyneet kutsut](/docs/features/invites#create): kesto, käyttökerrat, tulijoille annettavat roolit, henkilölista.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Siivous rangaistuksen jälkeen',
      items: [
        '`delete-invites`-valinta [poistaa rangaistun jäsenen kutsut](/docs/features/sanctions#delete-invites), automaattisesti **Premiumilla**.',
        '[Kutsujen automaattinen rajoitus](/docs/features/invites#auto-limit) (**Premium**) vapauttaa tilaa ennen enimmäismäärää.',
        '[Hierarkia](/docs/setup#hierarchy)-näkymä listaa roolit, joita RaidProtect ei voi hallita.',
        '[Anti-spam](/docs/features/anti-spam#config) muuttuu valikoksi, jossa on yksi kohta kutakin spämmityyppiä kohti.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderointi tiimityönä',
      items: [
        '`/sanctions`- ja `/modview`-vastaukset [jaetaan kanavalle](/docs/features/sanctions#public) **Tee julkiseksi** -painikkeella.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) tyhjentää jäsenen rangaistushistorian tai omistajalle koko palvelimen.',
        '[Lukko 🔒 lempinimen edessä](/docs/features/sanctions#jail-nickname) jailissa olevilla jäsenillä.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Rangaistukset numeroina',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): palvelimen rangaistukset 7 päivältä 12 kuukauteen kaaviona.',
        '**Muuta jailiksi** -painike [poistaa porttikiellon](/docs/features/sanctions#ban-to-jail) ja asettaa jäsenen jailiin tämän palatessa.',
        '`/sanctions search` löytää rangaistuksen sen syyn perusteella, ja [`/sanctions clear`](/docs/features/sanctions#clear) hyväksyy suodattimia.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Takaisin captchaan',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): lähetä jäsen takaisin captchaan, ja hän saa roolinsa takaisin vahvistuttuaan.',
        '**Premium**: [vahvistamattomien muistutus](/docs/features/captcha#reminder) ilmoittaa niille, jotka eivät ole ratkaisseet captchaa.',
        '[Tervetuloviesti](/docs/features/onboarding#welcome-mention) poistetaan, jos jäsen lähtee pian.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Kaikki palvelimesi lokit",
      items: [
        'Uudet [palvelinlokit](/docs/features/logs) tulevat kaikille palvelimille: viisi ryhmää, kukin omalla kanavallaan.',
        'Jokainen loki kertoo, [kuka toimi](/docs/features/logs#families), ja näyttää muutoksen ennen ja jälkeen.',
        '**Premium**: äänilokit, Compact-muoto ja 24 tunnin [viestit muistissa](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Nopeampi ScamLens',
      items: [
        'Tunnistettu huijauskuva [poistetaan ja siitä rangaistaan](/docs/features/scam-images#sanction) heti.',
        'Tunnettua huijausta muistuttava, mutta epävarma kuva poistetaan ilman rangaistusta ja kopioidaan lokeihin.',
        'Yli 15 minuuttia lähettämisen jälkeen tunnistettu huijaus kertoo, kuka sen julkaisi, missä ja miksi mitään ei toteutettu, ja mukana ovat **Rankaise**- ja **Ohita**-painikkeet.',
        'Saman kanavan [lokit](/docs/features/logs) ryhmitellään yhteen viestiin.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Portaat Tagiroolille',
      items: [
        '[Tagiroolilla](/docs/features/tag-role#tiers) on **portaat**: mitä pidempään jäsen pitää palvelimen tagia, sitä useamman roolin hän saa.',
        '1 porras ilmaisversiossa tagiroolin lisäksi, 4 **Premiumilla**, ja tagiajan voi asettaa käsin jokaiselle jäsenelle.',
        'Armoaika säilyttää roolit, kun tagi poistetaan: 1 minuutti, **Premiumilla** jopa 1 tunti.',
        '[ScamLens](/docs/features/scam-images): vain yksi loki huijaustapausta kohti, päivitetään jokaisen poistetun viestin jälkeen.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Anti-spam kutsuille',
      items: [
        'Kutsujen [anti-spam](/docs/features/anti-spam): jäsen, joka luo liian monta kutsua kerralla, saa rangaistuksen, ja hänen kutsunsa poistetaan.',
        'Botit (kutsujen seuranta, kumppanuudet) ohitetaan oletuksena.',
        'Useampi asetusmuutos kirjataan RaidProtectin lokeihin, arvo ennen ja jälkeen.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect puhuu 30 kieltä',
      items: [
        'RaidProtect on saatavilla kaikilla Discordin [kielillä](/docs/language): 19 uutta, yhteensä 30.',
        'Ketjujen [anti-spam](/docs/features/anti-spam): jäsen, joka luo liian monta ketjua tai foorumipostausta kerralla, saa rangaistuksen, ja hänen ketjunsa poistetaan.',
        '[Lokit](/docs/features/logs): saman perheen useita lokityyppejä voi siirtää toiselle kanavalle kerralla.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Discordin AutoMod-suodattimet RaidProtectissa",
      items: [
        "[Discordin suodattimet](/docs/features/automod#discord) säädetään `/settings`-komennolla: maininta-spam, spam ja merkityt sanat.",
        "Jokaiselle suodattimelle: poikkeukset, viesti kirjoittajalle, hälytyskanava ja RaidProtectin rangaistus.",
        "Discordissa jo säädetty suodatin otetaan käyttöön asetuksineen, sitä ei koskaan korvata.",
        "Discordin värinvalitsin [tervetuloviestiin](/docs/features/onboarding#welcome-color) ja ”...”-valikot `/display`-komennossa ja rangaistuksen tiedoissa.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Palvelimen varmuuskopiot komennolla /backup",
      items: [
        "[`/backup`](/docs/features/backup) tallentaa palvelimen kanavat, roolit, oikeudet, asetukset, emojit, tarrat ja äänet.",
        "1 varmuuskopio ilman Premiumia, 5 Premiumilla, ja ne säilyvät, kunnes ne poistetaan.",
        "[Palautus](/docs/features/backup#restore) luo puuttuvan uudelleen tai korvaa palvelimen esikatselun jälkeen.",
        "Omistaja valitsee, [kuka voi palauttaa](/docs/features/backup#access): vain hän itse tai myös ylläpitäjät.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Omat AutoMod-säännöt viesteille",
      items: [
        "Estä [sanoja, regex-lausekkeita tai valmiita sääntöjä](/docs/features/automod#rules): aakkoset, zalgo, linkit, emojit…",
        "Enintään 100 sääntöä, joita Discord soveltaa ennen lähettämistä, kullakin omat poikkeuksensa, viestinsä ja rangaistuksensa.",
        "Jokainen sääntö [testataan ennen tallennusta](/docs/features/automod#rules-checks) esimerkeillä ja tavallisilla viesteillä.",
        "[Loki](/docs/features/logs#families), kun kanavat järjestetään uudelleen, ja lokeissa mainitut jäsenet näytetään nimellään.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod valvoo myös nimiä",
      items: [
        "[Profiilisäännöt](/docs/features/automod#profile) asettavat karanteeniin luettelon kärkeen nousevat, tyylitellyt tai muilla aakkosilla kirjoitetut nimet.",
        "[Uudelleennimeämisrooli](/docs/features/automod#profile-common) antaa karanteenissa olevien jäsenten korjata lempinimensä.",
        "Discordin listojen [eniten estetyt sanat](/docs/features/automod#discord-words), sallittavissa yhdellä napsautuksella (Premium).",
        "Viestisääntö yhdistää sanat ja regex-lausekkeet, ja Linkit-sääntö tarttuu ilman https://-alkua oleviin linkkeihin.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod on valmis",
      items: [
        "[Uudelleennimeämisrooli](/docs/features/automod#profile-common) valitaan profiilien näytöllä, ja RaidProtect voi luoda sen puolestasi.",
        "[RaidProtectin sallimat sanat](/docs/features/automod#discord-words) päästävät läpi sen, minkä Discord estää virheellisesti.",
        "[Automaattinen uudelleennimeäminen](/docs/features/automod#profile-rename) korjaa nimensä vuoksi karanteeniin asetettujen jäsenten lempinimet (Premium).",
        "Kun Discordin paikat ovat täynnä, RaidProtect [soveltaa sääntöjäsi itse](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect tarkistaa linkit",
      items: [
        "[Linkkien analyysi](/docs/features/automod#links-scan) seuraa jokaisen linkin perille asti ja vertaa sitä haitallisten sivustojen listoihin.",
        "Vaaralliset, epäilyttävät ja järkyttävät linkit sekä aikuissivustot: [poista, hälytä tiimisi tai rankaise](/docs/features/automod#links-action).",
        "Epäilyttääkö? Liitä linkki kohtaan [Testaa linkkiä](/docs/features/automod#links-test), niin näet, mitä RaidProtect tekisi sille.",
        "[Huijauskuvat](/docs/features/scam-images) tarkistetaan myös WebP-muodossa, animoidutkin.",
        "[`/display`](/docs/features/display#plain)-paneelin voi näyttää ilman säiliötä, jolloin se sulautuu kanavaan.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Palaa ajassa taaksepäin palvelimellasi",
      items: [
        "[Automaattinen varmuuskopio](/docs/features/backup#automatic) säilyttää palvelimen tilan 2 päivän takaa (30 päivää Premiumilla). Se alkaa ensimmäisestä `/backup`-komennostasi.",
        "[Ajassa taaksepäin palaamalla](/docs/features/backup#undo) perut vain valitsemasi muutokset.",
        "Kaapattu tili? Valitse jäsen, niin [kaikki hänen tekemänsä muutokset](/docs/features/backup#undo-member) on jo valittu.",
        "Suodata myös [ajanjakson tai tyypin mukaan](/docs/features/backup#undo-filters), kuten ”eilen 18:00” tai vain roolit.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Rangaistusten eskalaatio",
      items: [
        "[Rangaistusten eskalaatio](/docs/features/sanctions#escalation) antaa seuraavan rangaistuksen puolestasi. Esimerkki: 3 varoitusta, tunnin aikakatkaisu, ja sitten 5 varoitusta, päivän aikakatkaisu.",
        "Määritä [jokainen porras](/docs/features/sanctions#escalation-steps): laskettava rangaistus, tarvittava määrä ja mitä sen jälkeen tapahtuu. 3 porrasta, tai 10 Premiumilla.",
        "Lokissa näkyvät saavutettu porras ja siihen johtaneet rangaistukset.",
        "Linkit estävä sääntö [päästää nyt läpi GIFit](/docs/features/automod#links-gifs) Tenorista, Klipystä, Giphystä ja Imgurista.",
      ],
    },
  },
};

export default locale;
