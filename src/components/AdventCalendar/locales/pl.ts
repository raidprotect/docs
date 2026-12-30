import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Kalendarz adwentowy',
    day: 'Dzień {n}',
    newBadge: 'Nowe okienko',
    title: 'Kalendarz adwentowy RaidProtect',
    subtitle: 'Jedna nowość dziennie, od 1 do 24 grudnia.',
    close: 'Zamknij',
    pick: 'Otwórz dzisiejsze okienko albo wróć do już otwartego.',
    locked: 'Dostępne {n} grudnia',
    soon: 'Tego okienka nie można jeszcze otworzyć. Wróć dziś wieczorem lub jutro.',
    christmas: 'Wesołych Świąt! Dziękujemy, że byłeś z nami przez cały miesiąc.',
    christmasLocked: '25 grudnia czeka na Ciebie niespodzianka.',
    changelog: 'Zobacz cały changelog',
    notify: 'Włącz powiadomienia',
    embedTitle: 'Otwieraj okienka kalendarza',
    embedText: 'Poznawaj każdą nowość dzień po dniu i otwórz tę z dzisiaj.',
    embedCta: 'Otwórz kalendarz',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Wyjątki dla filtra Inne serwery',
      items: [
        'Filtr [Inne serwery](/docs/features/automod#servers) ignoruje teraz także **role** i **członków**, nie tylko kanały.',
        'Wszystko ustawisz na nowym ekranie [Wyjątki](/docs/features/automod#servers-ignored).',
        'Ekran ustawień [kar](/docs/features/sanctions#config) jest teraz bardziej zwarty.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha staje się interaktywna',
      items: [
        'Captcha z kodem ustępuje miejsca [interaktywnej captcha](/blog/3.7.0-interactive-captcha) na wszystkich serwerach.',
        'Jeśli Activity się nie otwiera, członek może [zweryfikować się w przeglądarce](/docs/features/captcha#fallback).',
        'Sam wybierasz, kogo Activity [prosi o zgodę](/docs/features/captcha#consent).',
        'Wyrzucenia po upływie [czasu do wyrzucenia](/docs/features/captcha#timeout) działają nawet po restarcie bota.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Twoje listy serwerów, ale większe',
      items: [
        '[Listy serwerów](/docs/features/automod#servers-lists) mają własny ekran, a dzięki **Premium** mieszczą 50 pozycji zamiast 25.',
        'Nowe [przełączniki](/docs/features/automod#servers-switches): serwery zweryfikowane, duże serwery, serwery 18+ i małe serwery.',
        'Każda lista [ScamLens](/docs/features/scam-images#list-sanction) ma własną karę (**Premium**).',
        'Przycisk **Przetestuj captcha** na górze ekranu Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Zupełnie nowa wiadomość powitalna',
      items: [
        'Okno [Wygląd](/docs/features/onboarding#welcome-look): embed albo nowy układ oraz tło karty powitalnej.',
        '[Kilka tekstów powitalnych](/docs/features/onboarding#welcome-text), losowanych przy każdym dołączeniu.',
        'Działania z przewodnika serwera stają się [przyciskami jednym kliknięciem](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha bez Activity',
      items: [
        '[Captcha w Discordzie](/docs/features/captcha#keypad): członek wpisuje kod z obrazka na przemieszanej klawiaturze.',
        'Nowe zadanie w [Activity](/docs/features/captcha#activity): połącz kropki po kolei.',
        'Wiadomość captcha sama publikuje się ponownie, jeśli została usunięta.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Wszystko o roli, kanale i emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) pokazuje wszystko o roli, także niebezpieczne uprawnienia.',
        '[`/channel info`](/docs/features/utilities#channel-info) mówi, kto widzi kanał, i wskazuje ryzykowne uprawnienia @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) i [`/emojis roles`](/docs/features/utilities#emojis-roles) opisują emoji i jego role.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Twoje zaproszenia pod kontrolą',
      items: [
        '[`/invites`](/docs/features/invites) pokazuje, jak blisko jesteś limitu 1 000 zaproszeń Discorda.',
        'Najczęściej używane zaproszenia, ich twórcy i [wykres](/docs/features/invites#chart) z 15 dni.',
        '[Zaawansowane zaproszenia](/docs/features/invites#create): czas trwania, liczba użyć, role nadawane po dołączeniu, lista osób.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Porządki po karze',
      items: [
        'Opcja `delete-invites` [usuwa zaproszenia ukaranego członka](/docs/features/sanctions#delete-invites), automatycznie z **Premium**.',
        '[Automatyczny limit zaproszeń](/docs/features/invites#auto-limit) (**Premium**) robi miejsce przed osiągnięciem limitu.',
        'Ekran [Hierarchia](/docs/setup#hierarchy) wyświetla role, którymi RaidProtect nie może zarządzać.',
        '[Anti-spam](/docs/features/anti-spam#config) staje się menu, z osobną pozycją dla każdego typu spamu.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderacja zespołowa',
      items: [
        'Odpowiedzi `/sanctions` i `/modview` można [udostępnić na kanale](/docs/features/sanctions#public) przyciskiem **Upublicznij**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) czyści kartotekę członka, a właściciel może wyczyścić cały serwer.',
        '[Kłódka 🔒 przed pseudonimem](/docs/features/sanctions#jail-nickname) członków w jailu.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Kary w liczbach',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): kary na serwerze z okresu od 7 dni do 12 miesięcy, na wykresie.',
        'Przycisk **Zamień w jail** [zdejmuje bana](/docs/features/sanctions#ban-to-jail) i umieszcza członka w jailu po jego powrocie.',
        '`/sanctions search` znajduje karę po jej powodzie, a [`/sanctions clear`](/docs/features/sanctions#clear) przyjmuje filtry.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Powrót do captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): odeślij członka do captcha, a po weryfikacji odzyska swoje role.',
        '**Premium**: [przypomnienie dla niezweryfikowanych](/docs/features/captcha#reminder) powiadamia tych, którzy nie rozwiązali captcha.',
        '[Wiadomość powitalna](/docs/features/onboarding#welcome-mention) jest usuwana, jeśli członek szybko odejdzie.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Wszystkie logi Twojego serwera",
      items: [
        'Nowe [logi serwera](/docs/features/logs) trafiają na wszystkie serwery: pięć rodzin, każda na własnym kanale.',
        'Każdy log mówi, [kto to zrobił](/docs/features/logs#families), i pokazuje stan przed zmianą i po niej.',
        '**Premium**: logi głosowe, format Kompaktowy i 24 godziny [wiadomości w pamięci](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'Szybszy ScamLens',
      items: [
        'Rozpoznany obraz z oszustwem jest [usuwany, a autor ukarany](/docs/features/scam-images#sanction) od razu.',
        'Obraz podobny do znanego oszustwa, bez pewności, jest usuwany bez kary i kopiowany do logów.',
        'Oszustwo rozpoznane ponad 15 minut po wysłaniu pokazuje, kto je opublikował, gdzie i dlaczego nic nie zastosowano, wraz z przyciskami **Ukarz** i **Ignoruj**.',
        '[Logi](/docs/features/logs) z jednego kanału są grupowane w jednej wiadomości.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Progi dla Roli Tagu',
      items: [
        '[Rola Tagu](/docs/features/tag-role#tiers) ma **progi**: im dłużej członek zachowuje tag serwera, tym więcej ról otrzymuje.',
        '1 próg w wersji darmowej oprócz roli tagu, 4 z **Premium** i staż ustawiany ręcznie dla każdego członka.',
        'Czas na powrót zachowuje role po zdjęciu tagu: 1 minuta, a z **Premium** do 1 godziny.',
        '[ScamLens](/docs/features/scam-images): jeden log na incydent oszustwa, aktualizowany przy każdej usuniętej wiadomości.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Antyspam dla zaproszeń',
      items: [
        '[Antyspam](/docs/features/anti-spam) zaproszeń: członek, który naraz tworzy ich zbyt wiele, zostaje ukarany, a jego zaproszenia są usuwane.',
        'Boty (śledzenie zaproszeń, partnerstwa) są domyślnie ignorowane.',
        'Więcej zmian ustawień jest zapisywanych w logach RaidProtect, z wartością przed i po zmianie.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'RaidProtect mówi w 30 językach',
      items: [
        'RaidProtect jest dostępny we wszystkich [językach](/docs/language) Discorda: o 19 więcej, w sumie 30.',
        '[Antyspam](/docs/features/anti-spam) wątków: członek, który naraz tworzy zbyt wiele wątków lub postów na forum, otrzymuje karę, a jego wątki są usuwane.',
        '[Logi](/docs/features/logs): kilka typów logów z jednej rodziny zmienia kanał za jednym razem.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Filtry AutoModa Discorda w RaidProtect",
      items: [
        "[Filtry Discorda](/docs/features/automod#discord) ustawia się w `/settings`: spam wzmianek, spam i oznaczone słowa.",
        "Dla każdego filtra: wyjątki, wiadomość do autora, kanał alertów i kara RaidProtect.",
        "Filtr już ustawiony w Discordzie zostaje przejęty z jego ustawieniami, nigdy nie jest zastępowany.",
        "Selektor kolorów Discorda dla [wiadomości powitalnej](/docs/features/onboarding#welcome-color) oraz menu „...” w `/display` i w szczegółach kary.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Kopie zapasowe serwera z /backup",
      items: [
        "[`/backup`](/docs/features/backup) zapisuje kanały, role, uprawnienia, ustawienia, emoji, naklejki i dźwięki serwera.",
        "1 kopia zapasowa bez Premium, 5 z Premium, przechowywane do usunięcia.",
        "[Przywracanie](/docs/features/backup#restore) odtwarza to, czego brakuje, albo zastępuje serwer, po podglądzie.",
        "Właściciel wybiera, [kto może przywracać](/docs/features/backup#access): tylko on albo także administratorzy.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Twoje własne reguły AutoMod dla wiadomości",
      items: [
        "Blokuj [słowa, regexy lub gotowe reguły](/docs/features/automod#rules): alfabety, zalgo, linki, emoji…",
        "Do 100 reguł, stosowanych przez Discord przed wysłaniem, każda z własnymi wyjątkami, komunikatem i karą.",
        "Każda reguła jest [testowana przed zapisaniem](/docs/features/automod#rules-checks) na przykładach i zwykłych wiadomościach.",
        "[Log](/docs/features/logs#families), gdy zmienia się kolejność kanałów, a członkowie wspomniani w logach są wyświetlani z nazwą.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod pilnuje też nazw",
      items: [
        "[Reguły profili](/docs/features/automod#profile) izolują w kwarantannie nazwy na górze listy, stylizowane lub w innym alfabecie.",
        "[Rola do zmiany nazwy](/docs/features/automod#profile-common) pozwala członkom w kwarantannie poprawić pseudonim.",
        "[Najczęściej blokowane słowa](/docs/features/automod#discord-words) z list Discorda, do dozwolenia jednym kliknięciem (Premium).",
        "Reguła dla wiadomości łączy słowa i regexy, a reguła Linki wyłapuje też linki bez https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod jest kompletny",
      items: [
        "[Rolę do zmiany nazwy](/docs/features/automod#profile-common) wybiera się na ekranie profili, a RaidProtect może utworzyć ją za Ciebie.",
        "[Słowa dozwolone przez RaidProtect](/docs/features/automod#discord-words) przepuszczają to, co Discord blokuje błędnie.",
        "[Automatyczna zmiana pseudonimu](/docs/features/automod#profile-rename) poprawia pseudonim członków objętych kwarantanną z powodu nazwy (Premium).",
        "Gdy miejsca w Discordzie są zajęte, RaidProtect [sam stosuje Twoje reguły](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect sprawdza linki",
      items: [
        "[Analiza linków](/docs/features/automod#links-scan) podąża za każdym linkiem aż do celu i porównuje go z listami złośliwych stron.",
        "Linki niebezpieczne, podejrzane, dla dorosłych lub szokujące: [usuwaj, powiadamiaj swój zespół lub karz](/docs/features/automod#links-action).",
        "Masz wątpliwości? Wklej link w [Przetestuj link](/docs/features/automod#links-test), aby dowiedzieć się, co RaidProtect by z nim zrobił.",
        "[Obrazy z oszustwami](/docs/features/scam-images) są sprawdzane także w WebP, nawet animowanym.",
        "Panel [`/display`](/docs/features/display#plain) może wyświetlać się bez kontenera, aby wtopić się w Twój kanał.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Cofnij zmiany na swoim serwerze",
      items: [
        "[Automatyczna kopia zapasowa](/docs/features/backup#automatic) przechowuje stan serwera sprzed 2 dni (30 dni z Premium). Zaczyna działać od Twojego pierwszego `/backup`.",
        "Dzięki [cofaniu zmian](/docs/features/backup#undo) cofasz tylko te zmiany, które wybierzesz.",
        "Przejęte konto? Wybierz członka, a [wszystko, co zmienił](/docs/features/backup#undo-member), jest już zaznaczone.",
        "Filtruj też [według okresu lub typu](/docs/features/backup#undo-filters), na przykład `14/12 18:00` albo tylko role.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalacja kar",
      items: [
        "[Eskalacja kar](/docs/features/sanctions#escalation) nakłada kolejną za Ciebie. Przykład: 3 ostrzeżenia to timeout na godzinę, a 5 ostrzeżeń to timeout na dzień.",
        "Ustaw [każdy próg](/docs/features/sanctions#escalation-steps): karę do liczenia, liczbę do osiągnięcia i to, co dzieje się potem. 3 progi, a z Premium 10.",
        "Log pokazuje osiągnięty próg i kary, które do niego doprowadziły.",
        "Reguła blokująca linki [teraz przepuszcza GIF-y](/docs/features/automod#links-gifs) z Tenor, Klipy, Giphy i Imgur.",
      ],
    },
  },
};

export default locale;
