---
title: Átverős képek
description: "A ScamLens, a RaidProtect átverés elleni védelme automatikusan felismeri és törli az átverős képeket a Discord-szervereden. Alapból aktív, beállítás nélkül."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

A RaidProtect automatikusan védi a szerveredet az **átverős képek** ellen (kriptoátverések, hamis nyereményjátékok, hamis kaszinóakciók). Ez a védelem a **ScamLens**: elemzi a posztolt képeket, törli az ismert átverésnek számítókat, és szankcionálja az üzenet mögött álló fiókot (gyakran egy [feltört fiókot](/hu/learn/token-grabber)).

<AntiScamMockup />

:::tip Nincs szükség beállításra
A ScamLens **alapból aktív, amint a RaidProtect megérkezik a szerveredre**. Azonnal védett vagy, bármit beállítanod nem kell.
:::

## ❓ Hogyan működik? {#working}

A ScamLens minden posztolt képet összevet az ismert átverésekkel, azokat a képeket is, amelyeket egy üzenet szerkesztésével adtak hozzá: ezeket úgy elemzi, mint egy új üzenet képeit. Az üzenetek szövege nem szolgál az átverések felismerésére. Csak a szerkesztett átverés-üzenet másolatainak megtalálására használjuk: ugyanaz a szöveg, amelyet ugyanaz a szerző más csatornákban posztolt, az üzenettel együtt törlődik.

A talált egyezéstől függően:

- **Biztos egyezés**: az üzenet azonnal **törlődik**, a szerzője pedig **szankciót kap**. A szankciónapló megnevezi az érintett csatornát.
- **Bizonytalan egyezés**: az üzenet **elővigyázatosságból** törlődik, szankció nélkül. Ugyanannak a tagnak az így törölt üzenetei egy **incidenst** alkotnak, amelyet egyetlen moderációs napló ír le: az első üzenet után egy perccel érkezik, kivéve ha a tagot közben megszankcionálták, majd minden új üzenettel kiegészül (érintett csatornák, spoilerrel elrejtett képek). A „**Szankció**” és a „**Mellőzés**” gomb a csapatodra bízza a döntést, a `Tagok időkorlátozása` jogosultsággal. Ha a ScamLens az utolsó üzenet utáni 15 percben megerősíti az átverést, a szankció magától érvényesül, és bekerül a naplóba.
- **Később megerősített átverés**: a RaidProtect törli az üzenetet, de magától nem szankcionál. A moderációs naplóidban egy kártya mutatja a tervezett szankciót, a „**Szankció**” és a „**Mellőzés**” gombbal. A döntéshez a `Tagok időkorlátozása` jogosultság kell. A küldés után 24 óra elteltével már nem érkezik kártya.

A szankció indoka: „Átverés (kriptoképek) észlelve”. [Prémium](/hu/premium) szerveren a szankcionált tag privát üzenetet is kap.

A ScamLens csak a **képekkel** foglalkozik. A többi spamtípust az [Anti-spam](./anti-spam.mdx) és a [HoneyPot](./honeypot.md) kezeli.

## 🔧 A ScamLens beállítása {#config}

A ScamLens az **Automod** modulban állítható be a „**Védelem**” lapon, a „**Képszűrő**” képernyőn.

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automod**” mellett.
4. Kattints a „**Beállítás**” gombra a „**Képek**” mellett.

<Settings start="imageFilter" />

### A ScamLens be- vagy kikapcsolása {#toggle}

A „**Képszűrő**” képernyőn kattints a jobb felső sarokban a „**Kikapcsolás**” (vagy „**Bekapcsolás**”) gombra. Minden változás bekerül a naplóidba.

### A szankció és időtartamának kiválasztása {#sanction}

Az „**Alkalmazott szankció**” választóban válassz:
- „**Alapértelmezett**”: a [HoneyPotod](./honeypot.md#sanction) szankciója, ha az aktív, különben időkorlát (Timeout);
- vagy egy konkrét szankciót: kitiltás, softban, jail, kirúgás, némítás, időkorlát vagy figyelmeztetés.

A „**A szankció időtartama**” választóban válassz 5 percet, 1 órát, 1 napot vagy „**Egyéni értéket**” (például `30m`, `2h`, `7d`). Az „**Alapértelmezett**” a HoneyPot időtartamát követi, ha az aktív, különben **1 nap**. Az itt választott időtartam a ScamLens sajátja, független az Anti-spamtől és a HoneyPottól. A később érkezett szankciókra is vonatkozik.

:::info
- A szerepkör nélküli **Jail** vagy **némítás** **időkorláttá** válik.
- A szankciót bejelentő nyilvános üzenet az [Anti-spam](./anti-spam.mdx#public-message) „**Nyilvános szankcióüzenet**” beállítását követi, amely Prémiummal kikapcsolható.
:::

## 🗂️ Képkatalógus <span className="badge-premium">Prémium</span> {#catalog}

A mi gondozásunkban lévő, minden szerveren érvényes globális „Crypto Scam” katalógus mellett a [Prémium](/hu/premium) szerverek **saját képeiket** is blokkolhatják, bármi legyen is a tartalmuk: hamis Nitro képernyőképei, a közösségedet célzó átverés látványai, a szervereden tiltott képek…

**Korlátok:** szerverenként 2 lista, feltöltésenként 10 kép.

### Lista létrehozása {#lists}

1. Futtasd a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg a „**Védelem**” lapot.
3. Kattints a „**Beállítás**” gombra az „**Automod**” mellett.
4. Kattints a „**Beállítás**” gombra a „**Képek**” mellett.
5. A „**Képkatalógus**” alatt kattints a „**Lista létrehozása**” gombra, és adj neki nevet.
6. Válaszd ki a lista „**Ellenőrző csatornáját**”.
7. Kattints a „**Képek hozzáadása**” gombra, és küldj legfeljebb 10 képet. Az eredmény jelzi a hozzáadott képeket, a kapcsolt változatokat, a figyelmen kívül hagyott duplikátumokat és az elutasított képeket.

A lista képei törlődnek, amint újra megjelennek a szervereden, szerzőjük pedig a fent választott szankciót kapja, vagy a lista saját szankcióját, ha adtál neki egyet (lásd lent). A szankció indoka megnevezi a listát („A(z) „_név_” lista képe”). Szankció nélkül a törlés bekerül a moderációs naplóidba, a csatornával és a listával együtt.

### A lista szankciója {#list-sanction}

Minden listának saját képernyője van. Kattints a lista melletti „**Módosítás**” gombra, majd válaszd a „**A lista szankciója**” lehetőséget, és ha kell, az időtartamát. A „**Mint a szűrő**” (alapértelmezett) megtartja a Képek szűrő szankcióját.

### Lista törlése {#delete-list}

A lista képernyőjén a „**Lista törlése**” megerősítés után törli: a referenciaképei már nem lesznek felismerve, és a saját szankciója megszűnik. A már kiszabott szankciók megmaradnak. Ez végleges. A Prémiummal létrehozott lista az előfizetés lejárta után is törölhető.

### Ellenőrző csatorna {#review}

Ha egy kép hasonlít a listád egy képéhez, de nincs biztos egyezés, a lista **ellenőrző csatornájában** jelezzük („Ellenőrzés szükséges: … lista”), két gombbal:
- „**Megerősítés, tiltott**”: a kép bekerül a katalógusba, az üzenet törlődik, szerzője pedig szankciót kap;
- „**Elvetés, ártalmatlan**”: ez a kép többé nem vált ki ellenőrzést.

A döntéshez a `Szerver kezelése` jogosultság kell. Ellenőrző csatorna nélkül a bizonytalan egyezések némák maradnak.

## 📊 Átláthatóság {#reports}

A ScamLens által blokkolt minden átverés:

- megjelenik a szervered [Átláthatósági összefoglalóiban](./transparency.md#recaps) („X átverést blokkolt a ScamLens”);
- beleszámít a [HoneyPot](./honeypot.md) megjelölt fiókokat számláló gombjába;
- erősíti a RaidProtectet használó **összes szerver** védelmét.

### Havi jelentéseink {#recaps}

Minden hónapban közzétesszük a **[Fenyegetésidőjárást](/blog/tags/threats)**, a ScamLens tevékenységének nyilvános mérlegét. A számok a [2026. február 14-i indulás](/blog/scamlens-early-activation) óta halmozottak, a RaidProtect által védett összes szerveren:

| Jelentés | Törölt átverős képek | Azonosított feltört fiókok |
|---|---|---|
| [1 hónapos mérleg](/blog/scamlens-1-month-recap) *(2026. március)* | 260 000 | 15 000 |
| [2026. április](/blog/threat-weather-april-2026) | 1 400 000 | 40 000 |
| [2026. május](/blog/threat-weather-may-2026) | 2 300 000 | 80 000 |
| [2026. június](/blog/threat-weather-june-2026) | 4 000 000 | 160 000 |

## Gyakori kérdések {#faq}

### Be kell állítani a ScamLenst?

Nem. A ScamLens alapból aktív, amint a RaidProtect megérkezik a szerveredre. Azonnal védett vagy, bármit beállítanod nem kell.

### Blokkol a ScamLens mást is, mint a képeket?

Nem, a ScamLens csak a képekkel foglalkozik. Alapból az ismert átverős képeket blokkolja. A Prémium szerverek a képkatalógussal saját képeket is hozzáadhatnak. A többi spamtípust az [Anti-spam](./anti-spam.mdx) és a [HoneyPot](./honeypot.md) kezeli.

### Milyen szankciót kap egy átverős kép?

Alapból a ScamLens a [HoneyPotod](./honeypot.md#sanction) szankcióját és időtartamát alkalmazza, vagy egynapos időkorlátot, ha a HoneyPot nincs bekapcsolva. Más szankciót és időtartamot is választhatsz a /settings parancsban, a Védelem lapon, az Automod modulban, a Képszűrő képernyőn.

### Hogyan kapcsolhatom ki a ScamLenst?

A /settings parancsban, a Védelem lapon kattints a „Beállítás” gombra az Automod mellett, majd a Képek mellett, és használd a Képszűrő képernyő jobb felső sarkában lévő kapcsolót.
