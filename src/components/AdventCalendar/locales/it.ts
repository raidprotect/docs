import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: "Calendario dell'Avvento",
    day: 'Giorno {n}',
    newBadge: 'Nuova casella',
    title: "Il calendario dell'Avvento di RaidProtect",
    subtitle: 'Una novità al giorno, dal 1° al 24 dicembre.',
    close: 'Chiudi',
    pick: 'Apri la casella di oggi, o torna su una casella già aperta.',
    locked: 'Disponibile il {n} dicembre',
    soon: 'Questa casella non si può ancora aprire. Torna stasera o domani.',
    christmas: 'Buon Natale! Grazie per averci seguito per tutto il mese.',
    christmasLocked: 'Una sorpresa ti aspetta il 25 dicembre.',
    changelog: 'Vedi tutto il changelog',
    notify: 'Ricevi notifiche',
    embedTitle: 'Apri le caselle del calendario',
    embedText: 'Ritrova ogni novità giorno per giorno, e apri quella di oggi.',
    embedCta: 'Apri il calendario',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Eccezioni per il filtro Altri server',
      items: [
        'Il filtro [Altri server](/docs/features/automod#servers) ora ignora anche **ruoli** e **membri**, oltre ai canali.',
        'Si imposta tutto nella nuova schermata [Eccezioni](/docs/features/automod#servers-ignored).',
        'La schermata di configurazione delle [sanzioni](/docs/features/sanctions#config) diventa più compatta.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Il captcha diventa interattivo',
      items: [
        'Il captcha con codice lascia il posto al [captcha interattivo](/blog/3.7.0-interactive-captcha) su tutti i server.',
        "Se l'Activity non si apre, il membro [si verifica nel suo browser](/docs/features/captcha#fallback).",
        "Scegli tu a chi l'Activity [chiede il consenso](/docs/features/captcha#consent).",
        'Le espulsioni del [tempo prima dell’espulsione](/docs/features/captcha#timeout) reggono anche quando il bot si riavvia.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Elenchi di server più grandi',
      items: [
        'Gli [elenchi di server](/docs/features/automod#servers-lists) hanno la loro schermata e passano da 25 a 50 posti con il **Premium**.',
        'Nuovi [interruttori](/docs/features/automod#servers-switches): server verificati, grandi server, server 18+ e piccoli server.',
        'Ogni lista [ScamLens](/docs/features/scam-images#list-sanction) ha la sua sanzione (**Premium**).',
        'Un pulsante **Testa il captcha** in cima alla schermata Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Un messaggio di benvenuto tutto nuovo',
      items: [
        'Una finestra [Aspetto](/docs/features/onboarding#welcome-look): embed o nuovo layout, e sfondo della scheda di benvenuto.',
        '[Più testi di benvenuto](/docs/features/onboarding#welcome-text), estratti a caso a ogni arrivo.',
        'Le azioni della guida del server diventano [pulsanti da un clic](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: "Un captcha senza l'Activity",
      items: [
        "Un [captcha in Discord](/docs/features/captcha#keypad): il membro digita il codice di un'immagine su un tastierino mescolato.",
        "Una nuova prova nell'[Activity](/docs/features/captcha#activity): collegare i punti in ordine.",
        'Il messaggio del captcha si ripubblica da solo se è stato eliminato.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: "Tutto su un ruolo, un canale o un'emoji",
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) mostra tutto di un ruolo, permessi pericolosi compresi.',
        '[`/channel info`](/docs/features/utilities#channel-info) dice chi vede un canale e segnala i permessi rischiosi di @everyone.',
        "[`/emojis info`](/docs/features/utilities#emojis-info) e [`/emojis roles`](/docs/features/utilities#emojis-roles) descrivono un'emoji e i suoi ruoli.",
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'I tuoi inviti sotto controllo',
      items: [
        '[`/invites`](/docs/features/invites) mostra a che punto sei rispetto al limite di 1.000 inviti di Discord.',
        'Gli inviti più usati, i loro creatori e un [grafico](/docs/features/invites#chart) su 15 giorni.',
        '[Inviti avanzati](/docs/features/invites#create): durata, utilizzi, ruoli all’arrivo, elenco di persone.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Le pulizie dopo una sanzione',
      items: [
        "L'opzione `delete-invites` [elimina gli inviti del membro sanzionato](/docs/features/sanctions#delete-invites), in automatico con il **Premium**.",
        'Il [limite automatico degli inviti](/docs/features/invites#auto-limit) (**Premium**) fa spazio prima del tetto.',
        'Una schermata [Gerarchia](/docs/setup#hierarchy) elenca i ruoli che RaidProtect non può gestire.',
        "L'[anti-spam](/docs/features/anti-spam#config) diventa un menu, una voce per tipo di spam.",
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'La moderazione in team',
      items: [
        'Le risposte di `/sanctions` e `/modview` si [condividono nel canale](/docs/features/sanctions#public) con il pulsante **Rendi pubblico**.',
        "[`/sanctions clear`](/docs/features/sanctions#clear) svuota la fedina di un membro, o dell'intero server per il proprietario.",
        'Un [lucchetto 🔒 davanti al nickname](/docs/features/sanctions#jail-nickname) dei membri in jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: "Le sanzioni in cifre",
      items: [
        "[`/sanctions stats`](/docs/features/sanctions#stats): le sanzioni del tuo server da 7 giorni a 12 mesi, con un grafico.",
        "Il pulsante **Trasforma in jail** [revoca un ban](/docs/features/sanctions#ban-to-jail) e mette il membro in jail al suo ritorno.",
        "`/sanctions search` ritrova una sanzione dal suo motivo, e [`/sanctions clear`](/docs/features/sanctions#clear) accetta dei filtri.",
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: "Ritorno al captcha",
      items: [
        "[`/reverify`](/docs/features/captcha#reverify): rimanda un membro al captcha, riavrà i suoi ruoli una volta verificato.",
        "**Premium**: il [promemoria ai non verificati](/docs/features/captcha#reminder) avvisa chi non ha risolto il captcha.",
        "Il [messaggio di benvenuto](/docs/features/onboarding#welcome-mention) viene eliminato se il membro se ne va presto.",
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Tutti i log del tuo server",
      items: [
        "I nuovi [log del server](/docs/features/logs) arrivano su tutti i server: cinque famiglie, ognuna nel suo canale.",
        "Ogni log dice [chi ha agito](/docs/features/logs#families) e mostra il prima e il dopo di una modifica.",
        "**Premium**: log vocali, il formato Compatto e 24 ore di [messaggi in memoria](/docs/features/logs#cache).",
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: "Uno ScamLens più rapido",
      items: [
        "Un'immagine di truffa riconosciuta viene [eliminata e sanzionata](/docs/features/scam-images#sanction) all'istante.",
        "Un'immagine che somiglia a una truffa nota, senza certezza, viene eliminata senza sanzione e copiata nei log.",
        "Una truffa riconosciuta più di 15 minuti dopo l'invio dice chi l'ha pubblicata, dove e perché non è stato applicato nulla, con i pulsanti **Sanziona** e **Ignora**.",
        "I [log](/docs/features/logs) di uno stesso canale vengono raggruppati in un solo messaggio.",
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: "Livelli per il Ruolo del Tag",
      items: [
        "Il [Ruolo del Tag](/docs/features/tag-role#tiers) ha dei **livelli**: più un membro mantiene il tag del server, più ruoli riceve.",
        "1 livello nella versione gratuita oltre al ruolo del tag, 4 con il **Premium**, e un'anzianità regolabile a mano per ogni membro.",
        "Un tempo di tolleranza mantiene i ruoli quando il tag viene rimosso: 1 minuto, fino a 1 ora con il **Premium**.",
        "[ScamLens](/docs/features/scam-images): un solo log per incidente di truffa, aggiornato a ogni messaggio eliminato.",
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: "Un anti-spam per gli inviti",
      items: [
        "[Anti-spam](/docs/features/anti-spam) degli inviti: un membro che ne crea troppi in una volta sola viene sanzionato, e i suoi inviti vengono eliminati.",
        "I bot (tracciamento degli inviti, partnership) vengono ignorati per impostazione predefinita.",
        "Più modifiche delle impostazioni vengono scritte nei log di RaidProtect, con il prima e il dopo.",
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: "RaidProtect parla 30 lingue",
      items: [
        "RaidProtect è disponibile in tutte le [lingue](/docs/language) di Discord: 19 in più, 30 in totale.",
        "[Anti-spam](/docs/features/anti-spam) dei thread: un membro che crea troppi thread o post del forum in una volta sola viene sanzionato, e i suoi thread vengono eliminati.",
        "[Log](/docs/features/logs): più tipi di log di una famiglia cambiano canale in una volta sola.",
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "I filtri AutoMod di Discord in RaidProtect",
      items: [
        "I [filtri di Discord](/docs/features/automod#discord) si configurano da `/settings`: spam di menzioni, spam e parole segnalate.",
        "Per ogni filtro: eccezioni, messaggio all'autore, canale di avviso e sanzione di RaidProtect.",
        "Un filtro già configurato in Discord viene ripreso con le sue impostazioni, mai sostituito.",
        "Il selettore di colori di Discord per il [messaggio di benvenuto](/docs/features/onboarding#welcome-color), e menu « ... » in `/display` e nel dettaglio di una sanzione.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "I backup del server con /backup",
      items: [
        "[`/backup`](/docs/features/backup) salva i canali, ruoli, permessi, impostazioni, emoji, sticker e suoni del server.",
        "1 backup senza Premium, 5 con il Premium, conservati finché non vengono eliminati.",
        "Il [ripristino](/docs/features/backup#restore) ricrea ciò che manca o sostituisce il server, dopo un'anteprima.",
        "Il proprietario sceglie [chi può ripristinare](/docs/features/backup#access): solo lui, oppure anche gli amministratori.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Le tue regole AutoMod sui messaggi",
      items: [
        "Blocca [parole, regex o regole già pronte](/docs/features/automod#rules): alfabeti, zalgo, link, emoji...",
        "Fino a 100 regole, applicate da Discord prima dell'invio, ciascuna con le sue eccezioni, il suo messaggio e la sua sanzione.",
        "Ogni regola viene [provata prima del salvataggio](/docs/features/automod#rules-checks) su degli esempi e su messaggi comuni.",
        "Un [log](/docs/features/logs#families) quando i canali vengono riordinati, e i membri menzionati nei log mostrati con il loro nome.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "L'AutoMod sorveglia anche i nomi",
      items: [
        "Le [regole di profilo](/docs/features/automod#profile) mettono in quarantena i nomi in cima all'elenco, stilizzati o in un altro alfabeto.",
        "Un [ruolo di rinomina](/docs/features/automod#profile-common) lascia ai membri in quarantena la possibilità di correggere il nickname.",
        "Le [parole più bloccate](/docs/features/automod#discord-words) dagli elenchi di Discord, da consentire con un clic (Premium).",
        "Una regola sui messaggi riunisce parole e regex, e la regola Link intercetta i link senza https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "L'AutoMod è completo",
      items: [
        "Il [ruolo di rinomina](/docs/features/automod#profile-common) si sceglie nella schermata dei profili, e RaidProtect può crearlo per te.",
        "Le [parole consentite da RaidProtect](/docs/features/automod#discord-words) lasciano passare quelle che Discord blocca a torto.",
        "La [rinomina automatica](/docs/features/automod#profile-rename) corregge il nickname dei membri messi in quarantena per il nome (Premium).",
        "Quando i posti su Discord sono pieni, RaidProtect [applica direttamente le tue regole](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect controlla i link",
      items: [
        "L'[analisi dei link](/docs/features/automod#links-scan) segue ogni link fino alla sua destinazione e lo confronta con elenchi di siti malevoli.",
        "Link pericolosi, sospetti, per adulti o scioccanti: [elimina, avvisa il tuo team o sanziona](/docs/features/automod#links-action).",
        "Un dubbio? Incolla un link in [Prova un link](/docs/features/automod#links-test) per sapere cosa ne farebbe RaidProtect.",
        "Le [immagini truffa](/docs/features/scam-images) vengono controllate anche in WebP, pure animate.",
        "Un pannello [`/display`](/docs/features/display#plain) può essere mostrato senza contenitore, per integrarsi nel tuo canale.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Torna indietro sul tuo server",
      items: [
        "Un [backup automatico](/docs/features/backup#automatic) conserva lo stato del server di 2 giorni fa (30 giorni con il Premium). Parte dal tuo primo `/backup`.",
        "Con il [ritorno indietro](/docs/features/backup#undo), annulli solo le modifiche che scegli.",
        "Un account hackerato? Scegli il membro e [tutto ciò che ha modificato](/docs/features/backup#undo-member) è già selezionato.",
        "Filtra anche [per periodo o per tipo](/docs/features/backup#undo-filters), come “14/12 18:00” o solo i ruoli.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "L'escalation delle sanzioni",
      items: [
        "L'[escalation delle sanzioni](/docs/features/sanctions#escalation) applica la successiva al posto tuo. Esempio: 3 avvertimenti, timeout di un'ora, poi 5 avvertimenti, timeout di un giorno.",
        "Imposta [ogni soglia](/docs/features/sanctions#escalation-steps): la sanzione da contare, il numero da raggiungere e cosa succede dopo. 3 soglie, o 10 con il Premium.",
        "Il log indica la soglia raggiunta e le sanzioni che vi hanno portato.",
        "La regola che blocca i link [ora lascia passare le GIF](/docs/features/automod#links-gifs) di Tenor, Klipy, Giphy e Imgur.",
      ],
    },
  },
};

export default locale;
