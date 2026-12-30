import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Calendarul Adventului',
    day: 'Ziua {n}',
    newBadge: 'Căsuță nouă',
    title: 'Calendarul Adventului RaidProtect',
    subtitle: 'O noutate pe zi, de la 1 la 24 decembrie.',
    close: 'Închide',
    pick: 'Deschide căsuța zilei sau revino la o căsuță deja deschisă.',
    locked: 'Disponibilă pe {n} decembrie',
    soon: 'Această căsuță nu poate fi deschisă încă. Revino diseară sau mâine.',
    christmas: 'Crăciun fericit! Mulțumim că ne-ai urmărit toată luna.',
    christmasLocked: 'O surpriză te așteaptă pe 25 decembrie.',
    changelog: 'Vezi tot changelogul',
    notify: 'Primește notificări',
    embedTitle: 'Deschide căsuțele calendarului',
    embedText: 'Regăsește fiecare noutate zi de zi și deschide-o pe cea de azi.',
    embedCta: 'Deschide calendarul',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Excepții pentru filtrul Alte servere',
      items: [
        'Filtrul [Alte servere](/docs/features/automod#servers) ignoră acum **roluri** și **membri**, pe lângă canale.',
        'Totul se setează pe noul ecran [Excepții](/docs/features/automod#servers-ignored).',
        'Ecranul de setare a [sancțiunilor](/docs/features/sanctions#config) devine mai compact.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha devine interactiv',
      items: [
        'Captcha prin cod face loc [captcha-ului interactiv](/blog/3.7.0-interactive-captcha) pe toate serverele.',
        'Dacă Activity nu se deschide, membrul [se verifică în browser](/docs/features/captcha#fallback).',
        'Alegi cui îi [cere Activity acordul](/docs/features/captcha#consent).',
        'Excluderile din [termenul până la excludere](/docs/features/captcha#timeout) se aplică chiar și când botul repornește.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Listele tale de servere, mai mari',
      items: [
        '[Listele de servere](/docs/features/automod#servers-lists) au ecranul lor și trec de la 25 la 50 de locuri cu **Premium**.',
        'Noi [comutatoare](/docs/features/automod#servers-switches): servere verificate, servere mari, servere 18+ și servere mici.',
        'Fiecare listă [ScamLens](/docs/features/scam-images#list-sanction) are propria sancțiune (**Premium**).',
        'Un buton **Testează captcha** în partea de sus a ecranului Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Un mesaj de bun venit complet nou',
      items: [
        'O fereastră [Aspect](/docs/features/onboarding#welcome-look): embed sau aranjare nouă, plus fundalul cardului de bun venit.',
        '[Mai multe texte de bun venit](/docs/features/onboarding#welcome-text), alese la întâmplare la fiecare sosire.',
        'Acțiunile din Ghidul serverului devin [butoane cu un singur clic](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Un captcha fără Activity',
      items: [
        'Un [captcha în Discord](/docs/features/captcha#keypad): membrul tastează codul dintr-o imagine pe o tastatură amestecată.',
        'O probă nouă în [Activity](/docs/features/captcha#activity): unește punctele în ordine.',
        'Mesajul captcha se repostează singur dacă a fost șters.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Află tot despre un rol, un canal sau un emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) arată tot despre un rol, inclusiv permisiunile periculoase.',
        '[`/channel info`](/docs/features/utilities#channel-info) spune cine vede un canal și semnalează permisiunile riscante ale lui @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) și [`/emojis roles`](/docs/features/utilities#emojis-roles) detaliază un emoji și rolurile lui.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Invitațiile tale sub control',
      items: [
        '[`/invites`](/docs/features/invites) arată unde te afli față de limita Discord de 1.000 de invitații.',
        'Cele mai folosite invitații, creatorii lor și un [grafic](/docs/features/invites#chart) pe 15 zile.',
        '[Invitații avansate](/docs/features/invites#create): durată, utilizări, roluri la sosire, listă de persoane.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Curățenia după o sancțiune',
      items: [
        'Opțiunea `delete-invites` [șterge invitațiile membrului sancționat](/docs/features/sanctions#delete-invites), automat cu **Premium**.',
        '[Limita automată a invitațiilor](/docs/features/invites#auto-limit) (**Premium**) face loc înainte de plafon.',
        'Un ecran [Ierarhie](/docs/setup#hierarchy) listează rolurile pe care RaidProtect nu le poate gestiona.',
        '[Anti-spam](/docs/features/anti-spam#config) devine un meniu, cu câte o intrare pentru fiecare tip de spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderarea în echipă',
      items: [
        'Răspunsurile `/sanctions` și `/modview` se [partajează în canal](/docs/features/sanctions#public) cu butonul **Fă public**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) golește cazierul unui membru sau pe al întregului server, pentru proprietar.',
        'Un [lacăt 🔒 în fața poreclei](/docs/features/sanctions#jail-nickname) membrilor aflați în jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sancțiuni în cifre',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): sancțiunile serverului pe 7 zile până la 12 luni, în grafic.',
        'Butonul **Transformă în jail** [ridică un ban](/docs/features/sanctions#ban-to-jail) și pune membrul în jail la întoarcere.',
        '`/sanctions search` regăsește o sancțiune după motiv, iar [`/sanctions clear`](/docs/features/sanctions#clear) acceptă filtre.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Înapoi la captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): trimite un membru înapoi la captcha, iar el își recapătă rolurile după verificare.',
        '**Premium**: [reamintirea pentru neverificați](/docs/features/captcha#reminder) îi notifică pe cei care nu au rezolvat captcha.',
        '[Mesajul de bun venit](/docs/features/onboarding#welcome-mention) se șterge dacă membrul pleacă repede.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Toate logurile serverului tău",
      items: [
        'Noile [loguri ale serverului](/docs/features/logs) ajung pe toate serverele: cinci familii, fiecare în canalul ei.',
        'Fiecare log spune [cine a acționat](/docs/features/logs#families) și arată starea dinainte și de după a unei modificări.',
        '**Premium**: loguri vocale, format Compact și 24 de ore de [mesaje păstrate în memorie](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens, mai reactiv',
      items: [
        'O imagine de înșelătorie recunoscută este [ștearsă și sancționată](/docs/features/scam-images#sanction) pe loc.',
        'O imagine care seamănă cu o înșelătorie cunoscută, fără certitudine, este ștearsă fără sancțiune și copiată în loguri.',
        'O înșelătorie recunoscută la mai mult de 15 minute după trimitere spune cine a postat-o, unde și de ce nu s-a aplicat nimic, cu butoanele **Sancționează** și **Ignoră**.',
        '[Logurile](/docs/features/logs) aceluiași canal sunt grupate într-un singur mesaj.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Trepte pentru Rolul de Tag',
      items: [
        '[Rolul de Tag](/docs/features/tag-role#tiers) are **trepte**: cu cât un membru păstrează mai mult eticheta serverului, cu atât primește mai multe roluri.',
        '1 treaptă în versiunea gratuită, pe lângă rolul etichetei, 4 cu **Premium**, și o vechime ce se poate seta manual pentru fiecare membru.',
        'Un termen de grație păstrează rolurile când eticheta este retrasă: 1 minut, până la 1 oră cu **Premium**.',
        '[ScamLens](/docs/features/scam-images): un singur log per incident de înșelătorie, actualizat la fiecare mesaj șters.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Un anti-spam pentru invitații',
      items: [
        '[Anti-spam](/docs/features/anti-spam) pentru invitații: un membru care creează prea multe dintr-odată este sancționat, iar invitațiile lui sunt șterse.',
        'Boții (urmărirea invitațiilor, parteneriate) sunt ignorați implicit.',
        'Mai multe modificări ale setărilor sunt scrise în logurile RaidProtect, cu valoarea dinainte și de după.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect vorbește 30 de limbi',
      items: [
        'RaidProtect este disponibil în toate [limbile](/docs/language) Discord: 19 în plus, 30 în total.',
        '[Anti-spam](/docs/features/anti-spam) pentru fire: un membru care creează prea multe fire sau postări de forum dintr-odată este sancționat, iar firele lui sunt șterse.',
        '[Loguri](/docs/features/logs): mai multe tipuri de loguri dintr-o familie își schimbă canalul dintr-o dată.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Filtrele AutoMod ale Discord în RaidProtect",
      items: [
        "[Filtrele Discord](/docs/features/automod#discord) se configurează din `/settings`: spam de mențiuni, spam și cuvinte semnalate.",
        "Pentru fiecare filtru: excepții, mesaj către autor, canal de alertă și o sancțiune RaidProtect.",
        "Un filtru deja configurat în Discord este preluat cu setările sale, niciodată înlocuit.",
        "Selectorul de culori Discord pentru [mesajul de bun venit](/docs/features/onboarding#welcome-color) și meniuri „...” în `/display` și în detaliile unei sancțiuni.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Copiile de rezervă ale serverului cu /backup",
      items: [
        "[`/backup`](/docs/features/backup) salvează canalele, rolurile, permisiunile, setările, emoji-urile, stickerele și sunetele serverului.",
        "1 copie de rezervă fără Premium, 5 cu Premium, păstrate până la ștergere.",
        "[Restaurarea](/docs/features/backup#restore) recreează ce lipsește sau înlocuiește serverul, după o previzualizare.",
        "Proprietarul alege [cine poate restaura](/docs/features/backup#access): doar el sau și administratorii.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Propriile tale reguli AutoMod pentru mesaje",
      items: [
        "Blochează [cuvinte, regex-uri sau reguli gata făcute](/docs/features/automod#rules): alfabete, zalgo, linkuri, emoji…",
        "Până la 100 de reguli, aplicate de Discord înainte de trimitere, fiecare cu excepțiile, mesajul și sancțiunea ei.",
        "Fiecare regulă este [testată înainte de salvare](/docs/features/automod#rules-checks) pe exemple și pe mesaje obișnuite.",
        "Un [log](/docs/features/logs#families) când canalele sunt reordonate, iar membrii menționați în loguri apar cu numele lor.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod urmărește și numele",
      items: [
        "[Regulile de profil](/docs/features/automod#profile) pun în carantină numele din capul listei, stilizate sau într-un alt alfabet.",
        "Un [rol de redenumire](/docs/features/automod#profile-common) lasă membrii în carantină să-și corecteze porecla.",
        "[Cele mai blocate cuvinte](/docs/features/automod#discord-words) din listele Discord, de permis cu un singur clic (Premium).",
        "O regulă pentru mesaje reunește cuvinte și regex-uri, iar regula Linkuri prinde și linkurile fără https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod este complet",
      items: [
        "[Rolul de redenumire](/docs/features/automod#profile-common) se alege pe ecranul profilurilor, iar RaidProtect îl poate crea pentru tine.",
        "[Cuvintele permise de RaidProtect](/docs/features/automod#discord-words) le lasă să treacă pe cele pe care Discord le blochează pe nedrept.",
        "[Redenumirea automată](/docs/features/automod#profile-rename) corectează porecla membrilor puși în carantină din cauza numelui (Premium).",
        "Când locurile de la Discord sunt pline, RaidProtect [îți aplică singur regulile](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect verifică linkurile",
      items: [
        "[Analiza linkurilor](/docs/features/automod#links-scan) urmărește fiecare link până la destinație și îl compară cu liste de site-uri rău intenționate.",
        "Linkuri periculoase, suspecte, pentru adulți sau șocante: [șterge, alertează-ți echipa sau sancționează](/docs/features/automod#links-action).",
        "Ai o îndoială? Lipește un link în [Testează un link](/docs/features/automod#links-test) ca să afli ce ar face RaidProtect cu el.",
        "[Imaginile de înșelătorie](/docs/features/scam-images) sunt verificate și în WebP, chiar și animate.",
        "Un panou [`/display`](/docs/features/display#plain) poate fi afișat fără container, ca să se integreze în canalul tău.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Revino în timp pe serverul tău",
      items: [
        "O [copie de rezervă automată](/docs/features/backup#automatic) păstrează starea serverului de acum 2 zile (30 de zile cu Premium). Pornește de la primul tău `/backup`.",
        "Cu [revenirea la starea anterioară](/docs/features/backup#undo), anulezi doar modificările pe care le alegi.",
        "Un cont compromis? Alege membrul, iar [tot ce a modificat](/docs/features/backup#undo-member) este deja bifat.",
        "Filtrează și [după perioadă sau după tip](/docs/features/backup#undo-filters), de exemplu „14/12 18:00” sau doar rolurile.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Escaladarea sancțiunilor",
      items: [
        "[Escaladarea sancțiunilor](/docs/features/sanctions#escalation) o aplică pe următoarea în locul tău. Exemplu: 3 avertismente, timeout de o oră, apoi 5 avertismente, timeout de o zi.",
        "Configurează [fiecare treaptă](/docs/features/sanctions#escalation-steps): sancțiunea de numărat, numărul de atins și ce se întâmplă apoi. 3 trepte sau 10 cu Premium.",
        "Logul indică treapta atinsă și sancțiunile care au dus la ea.",
        "Regula care blochează linkurile [lasă acum să treacă GIF-urile](/docs/features/automod#links-gifs) de pe Tenor, Klipy, Giphy și Imgur.",
      ],
    },
  },
};

export default locale;
