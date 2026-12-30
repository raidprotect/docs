---
title: "Discord átverés elleni védelem: átverős képek blokkolása"
heading: "Átverős képek blokkolása a ScamLensszel"
sidebar_label: Átverős képek
description: "A ScamLens, a RaidProtect átverés elleni védelme törli az átverős képeket a Discord szerveredről, és szankcionálja a feltört fiókokat. Alapból aktív."
keywords: ["átverés", "scam", "kamu kép", "kamu giveaway", "MrBeast", "kripto", "kaszinó", "adathalászat", "fotó"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A Discord szervered egyik tagja hirtelen hamis nyereményjátékot vagy kaszinóreklámot posztol: gyakran egy [feltört fiók](/learn/token-grabber) terjeszti az átverést. A **ScamLens**, a RaidProtect átverés elleni védelme elemzi a posztolt képeket, törli az ismert **átverős képeket**, és szankcionálja a fiókot, amely elküldte őket.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Mire jó:** eltávolítja az [átverős](/learn/discord-scams) képeket (kripto, hamis nyereményjátékok, hamis kaszinóakciók), mielőtt egy tag bedőlne nekik.
- <BotIcon name="Time" />**Alapértelmezés:** aktív, amint a RaidProtect megérkezik a szerveredre, beállítás nélkül.
- <BotIcon name="Settings" />**Hol állítható be:** <SettingsPath to={['Védelem', 'Automod', 'Képek']} />

</InBrief>

## <BotIcon name="ScamLens" />Hogyan működik? {#working}

A ScamLens minden posztolt képet összevet az ismert átverésekkel. Az üzenet szerkesztésekor hozzáadott képeket úgy elemzi, mint egy új üzenet képeit.

A folytatás az eredménytől függ:

| Eredmény | Üzenet | Szerző |
|---|---|---|
| **Biztos egyezés** | Azonnal törölve | Szankcionálva. A szankció naplója megnevezi az érintett csatornát. |
| **Bizonytalan egyezés** | Óvatosságból törölve | Nincs azonnali szankció: [a csapatod dönt](#incident). |
| **Később megerősített átverés** | Ekkor törölve | Nincs automatikus szankció: [a csapatod dönt](#confirmed-later). |

A szankció indoka: „Átverés (kriptoképek) észlelve”. <PremiumTag /> szerveren a szankcionált tag privát üzenetet is kap.

Az üzenetek szövege nem szolgál az átverés felismerésére. Csak a módosított átverős üzenet másolatainak megtalálására jó: ugyanaz a szöveg, amelyet ugyanaz a szerző más csatornákban posztolt, az eredetivel együtt törlődik.

A ScamLens csak a **képekkel** foglalkozik. A többi spamtípust az [Anti-spam](./anti-spam.mdx) és a [HoneyPot](./honeypot.md) kezeli.

### Bizonytalan egyezés {#incident}

Ugyanazon tag óvatosságból törölt üzenetei egy **incidenst** alkotnak, amelyet egyetlen moderációs napló ír le. Az első üzenet után egy perccel megy ki, kivéve ha a tagot közben szankcionálták. Utána minden új üzenettel kiegészül: érintett csatornák, spoilerrel elrejtett képek.

A napló „**Szankcionálás**” és „**Figyelmen kívül hagyás**” gombjaival a csapatod dönthet, a `Tagok időkorlátozása` jogosultsággal. Ha a ScamLens az utolsó üzenet utáni 15 percen belül megerősíti az átverést, a szankció magától érvénybe lép, és bekerül a naplóba.

### Később megerősített átverés {#confirmed-later}

A RaidProtect törli az üzenetet, de magától nem szankcionál. A moderációs naplóidban egy kártya jelzi a tervezett szankciót, a „**Szankcionálás**” és „**Figyelmen kívül hagyás**” gombokkal. A döntéshez a `Tagok időkorlátozása` jogosultság kell. A küldés után 24 órával már nem érkezik kártya.

## <BotIcon name="Settings" />A ScamLens beállítása {#config}

A ScamLens az [Automod](./automod.md) egyik szűrője. A „**Képszűrő**” képernyőn állítható be.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automod**” mellett.
4. Kattints a „**Beállítás**” gombra a „**Képek**” mellett.

<Settings start="imageFilter" />

### A ScamLens be- vagy kikapcsolása {#toggle}

A „**Képszűrő**” képernyőn kattints a jobb felső sarokban a „**Kikapcsolás**” (vagy „**Bekapcsolás**”) gombra. Minden változás bekerül a naplóidba.

### A szankció és időtartamának kiválasztása {#sanction}

| Választó | Lehetséges értékek | „**Alapértelmezett**” |
|---|---|---|
| „**Alkalmazott szankció**” | Kitiltás, Softban, Jail, Kirúgás, Időkorlát vagy Figyelmeztetés | A [HoneyPot](./honeypot.md#sanction) szankciója, ha aktív, különben időkorlát (Timeout) |
| „**A szankció időtartama**” | 5 perc, 1 óra, 1 nap vagy „**Egyéni érték**” (például `30m`, `2h`, `7d`) | A HoneyPot időtartama, ha aktív, különben **1 nap** |

Az itt választott időtartam csak a ScamLensre vonatkozik, független az Anti-spamtől és a HoneyPottól. A később megérkezett szankciókra is érvényes.

- A szerepkör nélküli **Jail** **időkorláttá** válik.
- Ha a szervereden van [Mute szerepkör](./sanctions.mdx#mute), a [mute küszöbnél](./sanctions.mdx#mute-threshold) hosszabb időkorlát ezen a szerepkörön át megy.
- A szankciót bejelentő nyilvános üzenet az [Anti-spam](./anti-spam.mdx#public-message) „**Nyilvános szankcióüzenet**” beállítását követi, amely <PremiumTag /> használatával kikapcsolható.

## <BotIcon name="Custom" />Képkatalógus <span className="badge-premium">Premium</span> {#catalog}

A mi gondozásunkban lévő globális „Crypto Scam” katalógust minden szerveren alkalmazzuk.

<PremiumCard only compact>

Ezen a katalógus mellett **a saját képeidet** is blokkolhatod, bármi legyen a tartalmuk: hamis Nitro képernyőképei, a közösségedet célzó átverés képei, a szervereden tiltott képek…

**Korlátok:** 2 lista szerverenként, 10 kép feltöltésenként.

</PremiumCard>

### Lista létrehozása {#lists}

<SettingsPath to={['Védelem', 'Automod', 'Képek', 'Képkatalógus']} />

1. Kattints a „**Lista létrehozása**” gombra, és adj neki nevet.
2. Válaszd ki a lista „**Ellenőrző csatornáját**”.
3. Kattints a „**Képek hozzáadása**” gombra, és küldj legfeljebb 10 képet. Az eredmény megmutatja a hozzáadott képeket, a hozzákapcsolt változatokat, a figyelmen kívül hagyott duplikátumokat és az elutasított képeket.

A lista képei törlődnek, amint újra megjelennek a szerveren, szerzőjük pedig a [szűrő szankcióját](#sanction) kapja, vagy [a listáét](#list-sanction), ha adtál neki sajátot. A szankció indoka megnevezi a listát („Kép a(z) _név_ listából”). Szankció nélkül a törlés bekerül a moderációs naplóidba, a csatornával és a listával.

### A lista szankciója {#list-sanction}

Minden listának saját képernyője van. Kattints a lista melletti „**Módosítás**” gombra, majd válaszd a „**A lista szankciója**” lehetőséget, és ha kell, az időtartamát. A „**Mint a szűrő**” (alapértelmezett) megtartja a Képek szűrő szankcióját.

### Lista törlése {#delete-list}

A lista képernyőjén a „**Lista törlése**” megerősítés után törli. Ez végleges: a referenciaképei már nem észlelhetők, és a saját szankciója megszűnik. A már kiszabott szankciók megmaradnak. A Premiummal létrehozott lista az előfizetés lejárta után is törölhető.

### Ellenőrző csatorna {#review}

Ha egy kép hasonlít a listád egy képéhez, de nincs biztos egyezés, a lista **ellenőrző csatornájában** jelezzük („Ellenőrzés szükséges: … lista”), két gombbal:

- „**Megerősítés, tiltott**”: a kép bekerül a katalógusba, az üzenet törlődik, szerzője pedig szankciót kap.
- „**Elvetés, ártalmatlan**”: ez a kép többé nem vált ki ellenőrzést.

A döntéshez a `Szerver kezelése` jogosultság kell. Ellenőrző csatorna nélkül nem értesülsz a bizonytalan egyezésekről.

## <BotIcon name="Activity" />Átláthatóság {#reports}

A ScamLens által blokkolt minden átverés:

- megjelenik a szervered [Átláthatósági összefoglalóiban](./transparency.md#recaps) („X átverést blokkolt a ScamLens”);
- beleszámít a [HoneyPot](./honeypot.md) jelentett fiókjainak számlálójába;
- erősíti **minden szerver** védelmét, amely a RaidProtectet használja.

### Havi jelentéseink {#recaps}

Minden hónapban közzétesszük a **[Fenyegetésidőjárást](/blog/tags/threats)**, a ScamLens tevékenységének nyilvános összegzését. A számok a [2026. február 14-i indulás](/blog/scamlens-early-activation) óta összesítettek, a RaidProtect által védett összes szerveren:

| Jelentés | Törölt átverős képek | Azonosított feltört fiókok |
|---|---|---|
| [1 hónapos összegzés](/blog/scamlens-1-month-recap) *(2026. március)* | 260 000 | 15 000 |
| [2026. április](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [2026. május](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [2026. június](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Gyakori kérdések {#faq}

### Hogyan blokkolhatom az átverős képeket a Discordon?

Add hozzá a RaidProtectet a szerveredhez: a ScamLens az érkezésekor bekapcsol. Törli az ismert átverős képeket, és szankcionálja a fiókot, amely posztolja őket, beállítás nélkül.

### Miért posztol a szerverem egyik tagja kaszinós vagy kriptós képeket?

A fiókja gyakran [feltört](/learn/token-grabber): valaki más használja az átverés terjesztésére. A ScamLens törli ezeket a képeket, és [szankcionálja a fiókot](#sanction).

### Ingyenes a ScamLens?

Igen. Az ismert átverős képek észlelése, törlése és a szankció ingyenes és alapból aktív. Csak a [képkatalógus](#catalog), amellyel a saját képeidet blokkolhatod, van fenntartva a [Premium](/premium) szervereknek.

### Hogyan blokkolhatok egy konkrét képet a Discord szerveremen?

A [Premiummal](/premium) hozz létre egy [képlistát](#lists), és add hozzá a képet. Törlődik, amint újra megjelenik a szerveren, szerzője pedig a választott szankciót kapja.

### Be kell állítani a ScamLenst?

Nem. A ScamLens alapból aktív, amint a RaidProtect megérkezik a szerveredre. Azonnal védett vagy, bármit beállítanod nem kell.

### Blokkol a ScamLens mást is, mint a képeket?

Nem, a ScamLens csak a képekkel foglalkozik. Alapból az ismert átverős képeket blokkolja. A Premium szerverek a képkatalógussal saját képeket is hozzáadhatnak. A többi spamtípust az [Anti-spam](./anti-spam.mdx) és a [HoneyPot](./honeypot.md) kezeli.

### Milyen szankciót kap egy átverős kép?

Alapértelmezés szerint a ScamLens a [HoneyPot](./honeypot.md#sanction) szankcióját és időtartamát alkalmazza, vagy egynapos időkorlátot, ha a HoneyPot nincs bekapcsolva. Más szankciót és időtartamot a `/settings` parancsban választhatsz: Védelem lap, Automod modul, Képszűrő képernyő.

### Hogyan kapcsolhatom ki a ScamLenst?

A `/settings` parancsban a Védelem lapon kattints a „**Beállítás**” gombra az Automod mellett, majd a Képek mellett, és használd a Képszűrő képernyő jobb felső sarkában lévő kapcsolót.
