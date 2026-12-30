import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Adventní kalendář',
    day: '{n}. den',
    newBadge: 'Nové okénko',
    title: 'Adventní kalendář RaidProtect',
    subtitle: 'Jedna novinka denně, od 1. do 24. prosince.',
    close: 'Zavřít',
    pick: 'Otevřete dnešní okénko, nebo se vraťte k už otevřenému.',
    locked: 'Dostupné {n}. prosince',
    soon: 'Toto okénko zatím nejde otevřít. Vraťte se dnes večer nebo zítra.',
    christmas: 'Veselé Vánoce! Děkujeme, že jste s námi byli celý měsíc.',
    christmasLocked: '25. prosince na vás čeká překvapení.',
    changelog: 'Zobrazit celý seznam změn',
    notify: 'Upozornit mě',
    embedTitle: 'Otevřete okénka kalendáře',
    embedText: 'Projděte si novinky den po dni a otevřete tu dnešní.',
    embedCta: 'Otevřít kalendář',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Výjimky pro filtr Jiné servery',
      items: [
        'Filtr [Jiné servery](/docs/features/automod#servers) teď kromě kanálů ignoruje i **role** a **členy**.',
        'Vše se nastavuje na nové obrazovce [Výjimky](/docs/features/automod#servers-ignored).',
        'Obrazovka nastavení [sankcí](/docs/features/sanctions#config) je kompaktnější.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha je nově interaktivní',
      items: [
        'Captcha s kódem na všech serverech ustupuje [interaktivní captcha](/blog/3.7.0-interactive-captcha).',
        'Pokud se Activity neotevře, člen [se ověří ve svém prohlížeči](/docs/features/captcha#fallback).',
        'Vy určujete, od koho Activity [vyžaduje souhlas](/docs/features/captcha#consent).',
        'Vyhazování po [lhůtě před vyhozením](/docs/features/captcha#timeout) funguje i při restartu bota.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Vaše seznamy serverů, ve větším',
      items: [
        '[Seznamy serverů](/docs/features/automod#servers-lists) mají vlastní obrazovku a s **Premium** se rozšiřují z 25 na 50 míst.',
        'Nové [přepínače](/docs/features/automod#servers-switches): ověřené servery, velké servery, servery 18+ a malé servery.',
        'Každý seznam [ScamLens](/docs/features/scam-images#list-sanction) má vlastní sankci (**Premium**).',
        'Tlačítko **Vyzkoušet captchu** v horní části obrazovky Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Zbrusu nová uvítací zpráva',
      items: [
        'Okno [Vzhled](/docs/features/onboarding#welcome-look): embed nebo nové rozvržení a pozadí uvítací karty.',
        '[Více uvítacích textů](/docs/features/onboarding#welcome-text), z nichž se při každém příchodu náhodně vybere jeden.',
        'Akce Průvodce serverem se mění na [tlačítka na jedno kliknutí](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha bez Activity',
      items: [
        '[Captcha přímo v Discordu](/docs/features/captcha#keypad): člen na promíchané klávesnici zadá kód z obrázku.',
        'Nová úloha v [Activity](/docs/features/captcha#activity): spojit tečky ve správném pořadí.',
        'Zpráva s captchou se sama znovu odešle, pokud byla smazána.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Vše o roli, kanálu nebo emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) ukáže o roli vše, včetně nebezpečných oprávnění.',
        '[`/channel info`](/docs/features/utilities#channel-info) řekne, kdo kanál vidí, a upozorní na riziková oprávnění role @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) a [`/emojis roles`](/docs/features/utilities#emojis-roles) podrobně ukážou emoji a jeho role.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Vaše pozvánky pod kontrolou',
      items: [
        '[`/invites`](/docs/features/invites) ukáže, jak jste na tom s limitem 1 000 pozvánek na Discordu.',
        'Nejpoužívanější pozvánky, jejich tvůrci a [graf](/docs/features/invites#chart) za 15 dní.',
        '[Pokročilé pozvánky](/docs/features/invites#create): doba platnosti, počet použití, role při příchodu, seznam osob.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Úklid po sankci',
      items: [
        'Volba `delete-invites` [smaže pozvánky sankcionovaného člena](/docs/features/sanctions#delete-invites), s **Premium** automaticky.',
        '[Automatický limit pozvánek](/docs/features/invites#auto-limit) (**Premium**) uvolní místo ještě před dosažením stropu.',
        'Obrazovka [Hierarchie](/docs/setup#hierarchy) vypíše role, které RaidProtect nemůže spravovat.',
        '[Anti-spam](/docs/features/anti-spam#config) je nově menu s jednou položkou pro každý druh spamu.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderování v týmu',
      items: [
        'Odpovědi příkazů `/sanctions` a `/modview` se [dají sdílet v kanálu](/docs/features/sanctions#public) tlačítkem **Zveřejnit**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) vymaže záznam sankcí člena, nebo celého serveru, pokud ho spouští vlastník.',
        '[Zámek 🔒 před přezdívkou](/docs/features/sanctions#jail-nickname) členů v jailu.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sankce v číslech',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): sankce serveru za 7 dní až 12 měsíců v grafu.',
        'Tlačítko **Změnit na jail** [zruší ban](/docs/features/sanctions#ban-to-jail) a po návratu člena ho umístí do jailu.',
        '`/sanctions search` najde sankci podle důvodu a [`/sanctions clear`](/docs/features/sanctions#clear) přijímá filtry.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Zpátky k captche',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): pošlete člena znovu k captche, po ověření dostane zpět své role.',
        '**Premium**: [připomenutí neověřeným](/docs/features/captcha#reminder) upozorní ty, kdo captchu nevyřešili.',
        '[Uvítací zpráva](/docs/features/onboarding#welcome-mention) se smaže, pokud člen brzy odejde.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Všechny logy vašeho serveru",
      items: [
        'Nové [logy serveru](/docs/features/logs) přicházejí na všechny servery: pět skupin, každá ve vlastním kanálu.',
        'Každý log říká, [kdo akci provedl](/docs/features/logs#families), a ukazuje stav před změnou i po ní.',
        '**Premium**: hlasové logy, formát Compact a 24 hodin [zpráv v paměti](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Rychlejší ScamLens',
      items: [
        'Rozpoznaný podvodný obrázek je [smazán a potrestán](/docs/features/scam-images#sanction) okamžitě.',
        'Obrázek podobný známému podvodu, ale bez jistoty, je smazán bez sankce a zkopírován do logů.',
        'U podvodu rozpoznaného více než 15 minut po odeslání se dozvíte, kdo ho poslal, kde a proč se nic neuplatnilo, a to s tlačítky **Sankcionovat** a **Ignorovat**.',
        '[Logy](/docs/features/logs) z jednoho kanálu se spojují do jediné zprávy.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Úrovně pro Roli podle tagu',
      items: [
        '[Role podle tagu](/docs/features/tag-role#tiers) má **úrovně**: čím déle člen tag serveru drží, tím více rolí získá.',
        '1 úroveň zdarma navíc k roli tagu, 4 s **Premium** a ručně nastavitelná délka nošení pro každého člena.',
        'Odkladná lhůta zachová role, když je tag odebrán: 1 minuta, s **Premium** až 1 hodina.',
        '[ScamLens](/docs/features/scam-images): jediný log na incident s podvodem, aktualizovaný při každé smazané zprávě.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Anti-spam pro pozvánky',
      items: [
        '[Anti-spam](/docs/features/anti-spam) pro pozvánky: člen, který jich vytvoří příliš mnoho naráz, je sankcionován a jeho pozvánky se smažou.',
        'Boti (sledování pozvánek, partnerství) jsou ve výchozím nastavení ignorováni.',
        'Více změn nastavení se zapisuje do logů RaidProtectu, s hodnotou před a po.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'Jazyky, anti-spam vláken a logy',
      items: [
        'RaidProtect je dostupný ve všech [jazycích](/docs/language) Discordu: o 19 víc, celkem 30.',
        '[Anti-spam](/docs/features/anti-spam) pro vlákna: člen, který vytvoří příliš mnoho vláken nebo příspěvků ve fóru naráz, je sankcionován a jeho vlákna se smažou.',
        '[Logy](/docs/features/logs): několik typů logů z jedné rodiny se přesune do jiného kanálu najednou.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Filtry AutoModu Discordu v RaidProtectu",
      items: [
        "[Filtry Discordu](/docs/features/automod#discord) se nastavují v `/settings`: spam zmínek, spam a označená slova.",
        "U každého filtru: výjimky, zpráva autorovi, kanál upozornění a trest RaidProtectu.",
        "Filtr už nastavený v Discordu se převezme i s nastavením, nikdy se nenahradí.",
        "Výběr barvy Discordu pro [uvítací zprávu](/docs/features/onboarding#welcome-color) a nabídky „...“ v `/display` a v detailu trestu.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Zálohy serveru pomocí /backup",
      items: [
        "[`/backup`](/docs/features/backup) uloží kanály, role, oprávnění, nastavení, emoji, nálepky a zvuky serveru.",
        "1 záloha bez Premia, 5 s Premiem, uchovávané do smazání.",
        "[Obnova](/docs/features/backup#restore) znovu vytvoří, co chybí, nebo nahradí server, a to po náhledu.",
        "Vlastník určuje, [kdo může obnovovat](/docs/features/backup#access): jen on sám, nebo i administrátoři.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Vlastní pravidla AutoModu pro zprávy",
      items: [
        "Blokujte [slova, regexy nebo hotová pravidla](/docs/features/automod#rules): písma, zalgo, odkazy, emoji…",
        "Až 100 pravidel, která Discord uplatní před odesláním, každé s vlastními výjimkami, zprávou a sankcí.",
        "Každé pravidlo se [testuje před uložením](/docs/features/automod#rules-checks) na příkladech a běžných zprávách.",
        "[Log](/docs/features/logs#families) při přeřazení kanálů a členové zmínění v logech zobrazení svým jménem.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod hlídá i jména",
      items: [
        "[Profilová pravidla](/docs/features/automod#profile) dávají do karantény jména na začátku seznamu, stylizovaná nebo v jiném písmu.",
        "[Role pro přejmenování](/docs/features/automod#profile-common) nechá členy v karanténě opravit si přezdívku.",
        "[Nejčastěji blokovaná slova](/docs/features/automod#discord-words) ze seznamů Discordu, k povolení jedním kliknutím (Premium).",
        "Pravidlo pro zprávy spojí slova a regexy a pravidlo Odkazy zachytí i odkazy bez https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod je kompletní",
      items: [
        "[Role pro přejmenování](/docs/features/automod#profile-common) se vybírá na obrazovce profilů a RaidProtect ji může vytvořit za vás.",
        "[Slova povolená RaidProtectem](/docs/features/automod#discord-words) propustí to, co Discord blokuje neprávem.",
        "[Automatické přejmenování](/docs/features/automod#profile-rename) opraví přezdívku členům, kteří jsou kvůli jménu v karanténě (Premium).",
        "Když jsou místa v Discordu obsazená, RaidProtect [uplatňuje vaše pravidla sám](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect kontroluje odkazy",
      items: [
        "[Analýza odkazů](/docs/features/automod#links-scan) sleduje každý odkaz až do cíle a porovnává ho se seznamy škodlivých stránek.",
        "Odkazy nebezpečné, podezřelé, pro dospělé nebo šokující: [mažte je, upozorněte svůj tým, nebo sankcionujte](/docs/features/automod#links-action).",
        "Máte pochybnosti? Vložte odkaz do [Otestovat odkaz](/docs/features/automod#links-test) a zjistíte, co by s ním RaidProtect udělal.",
        "[Podvodné obrázky](/docs/features/scam-images) se kontrolují i ve WebP, dokonce animované.",
        "Panel [`/display`](/docs/features/display#plain) se může zobrazit bez kontejneru, aby splynul s vaším kanálem.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Vraťte změny na svém serveru",
      items: [
        "[Automatická záloha](/docs/features/backup#automatic) uchovává stav serveru před 2 dny (30 dní s Premiem). Začíná vaším prvním `/backup`.",
        "S [vrácením změn](/docs/features/backup#undo) vrátíte jen změny, které si vyberete.",
        "Napadený účet? Vyberte člena a [všechno, co změnil](/docs/features/backup#undo-member), je už zaškrtnuté.",
        "Filtrujte také [podle období nebo typu](/docs/features/backup#undo-filters), například `14/12 18:00` nebo jen role.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalace sankcí",
      items: [
        "[Eskalace sankcí](/docs/features/sanctions#escalation) uplatní tu další za vás. Příklad: 3 varování znamenají timeout na hodinu a 5 varování timeout na den.",
        "Nastavte [každý stupeň](/docs/features/sanctions#escalation-steps): sankci, která se počítá, počet a co se stane potom. 3 stupně, s Premiem 10.",
        "Log uvádí dosažený stupeň a sankce, které k němu vedly.",
        "Pravidlo, které blokuje odkazy, [teď propouští GIFy](/docs/features/automod#links-gifs) z Tenoru, Klipy, Giphy a Imguru.",
      ],
    },
  },
};

export default locale;
