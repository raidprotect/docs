---
title: Automod
description: "Automod RaidProtectu nastavuje AutoMod Discordu (spam zmínek, spam, označená slova, vaše vlastní slova, regexy, hotová pravidla, jména členů), analyzuje odkazy a automaticky odstraňuje podvodné obrázky, soubory se zakázanými příponami a odkazy na jiné servery Discord: pozvánky, přeposlané zprávy, odkazy na kanály či události a tagy serverů."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** RaidProtectu seskupuje filtry, které nežádoucí obsah automaticky odstraní, jakmile je zveřejněn. Každý filtr má vlastní sankci pro autora zprávy.

Filtry se zobrazují v pořadí Obrázky, Soubory, Odkazy, Zprávy, Jiné servery, Profily členů a Filtry Discordu.

Otevřete ho takto:

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Automod**“.

<Settings start="automod" />

:::tip
Dokud je filtr vypnutý, připomíná to spodní část jeho obrazovky: „**Filtr je vypnutý**: pravidla výše se neuplatňují“, s tlačítkem „**Zapnout**“.
:::

## 🖼️ Podvodné obrázky {#images}

Filtr **Obrázky** maže známé podvodné obrázky (kryptopodvody, falešné giveaway, falešné reklamy na kasina) a sankcionuje jejich autora. Je **ve výchozím stavu zapnutý**, nic není třeba nastavovat.

Všechny podrobnosti, sankci a katalog obrázků najdete na stránce [Podvodné obrázky](./scam-images.md).

## 📎 Přípony souborů {#files}

Filtr **Přípony souborů** maže soubory se zakázanou příponou. Můžete zablokovat některé přípony (blacklist) nebo povolit jen některé (whitelist), na celém serveru nebo po jednotlivých kanálech. Váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) se nikdy nefiltruje.

Počítají se i soubory z přeposlané zprávy a vlákno se řídí pravidly svého kanálu.

### Nastavení {#files-config}

1. V Automodu klikněte na „**Nastavit**“ vedle položky „**Soubory**“ (filtr Přípony souborů).
2. Zapněte filtr přepínačem vpravo nahoře.
3. V části „**Celý server**“ vyberte režim: „**Vypnuto**“, „**Blacklist**“ nebo „**Whitelist**“.
4. Zaškrtněte **skupiny** (Spustitelné soubory, Obrázky, Videa, Audio, Archivy, Dokumenty) nebo zadejte další přípony oddělené čárkami, například `exe, msi`. Tečka je nepovinná. Jedno pravidlo přijme nejvýše 50 volných přípon navíc ke skupinám.

<Settings start="files" />

:::warning
Whitelist bez přípony nepřijme žádný soubor: každý odeslaný soubor se smaže.
:::

### Pravidla podle kanálu a kategorie {#files-channels}

Ve výběru „**Přidat, upravit nebo odebrat kanál**“ zvolte „**Přidat kanál**“, chcete-li dát pravidlo kanálu, vláknu nebo kategorii, nebo už nastavený kanál, chcete-li změnit jeho pravidlo. Chcete-li pravidlo odebrat, zvolte režim „**Smazat**“. Pravidlo kategorie platí pro všechny její kanály.

Pravidla se sčítají, kromě přípony pojmenované více pravidly: rozhoduje **nejpřesnější** pravidlo (kanál, poté kategorie, poté server). Například `.exe` povolený v kanálu projde navzdory blacklistu serveru. Přípona, kterou nepojmenuje žádné pravidlo, prochází všemi pravidly.

| | Zdarma | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Pravidla podle kanálu** | 1 (první nastavený kanál) | 20 kanálů nebo kategorií |
| **Pravidlo kategorie** | Ne | Ano |

Bez Premium se nadbytečná pravidla uchovají, ale jsou neaktivní.

### Poškozené soubory {#files-disguised}

Soubor přejmenovaný tak, aby se vydával za obrázek nebo video (`.exe` přejmenovaný na `.png`), se rozpozná: Discord ho nedokáže přečíst jako skutečný obrázek. Whitelist ho odmítne vždy. Volba „**Vždy odmítat poškozené soubory**“ ho smaže také ve všech kanálech, i bez whitelistu.

### Sankce {#files-sanction}

Každý odmítnutý soubor se smaže spolu se svou zprávou. V položce „**Sankce za smazané zprávy**“ vyberte navíc sankci pro jeho autora, nebo „**Pouze smazání zprávy**“. Sankce se uplatní nejvýše jednou za minutu na člena.

Každá smazaná zpráva se zapíše do vašich [moderátorských logů](./moderation.mdx#logs) spolu se souborem, kanálem a dotčenou příponou. Sankce se objeví v [historii sankcí](./sanctions.mdx) s důvodem „Soubor se zakázanou příponou“.

### Výjimky {#files-ignored}

V dolní části obrazovky klikněte na „**Upravit**“ vedle položky „**Výjimky**“ a vyberte role a členy, jejichž soubory projdou vždy, nejvýše 25 pro každý výběr. U kanálu mu raději dejte [jeho vlastní pravidlo](#files-channels).

## 🌐 Odkazy {#links}

Obrazovka **Odkazy** spojuje vše, co se týká odkazů odeslaných ve zprávách: jejich blokování, analýzu, třídění pozvánek a jediný seznam povolených domén.

Máte dvě možnosti:

- **[Blokovat odkazy](#links-block)**: všechny odkazy se odmítnou, kromě těch, které povolíte.
- **[Analyzovat odkazy](#links-scan)**: odkazy projdou a RaidProtect smaže jen ty problémové.

Můžete zapnout obojí: analýza pak kontroluje to, co blokování propustí (vyjmuté role a kanály, povolené domény).

Otevřete ji kliknutím na „**Nastavit**“ vedle položky „**Odkazy**“ v Automodu.

<Settings start="links" />

### Blokovat odkazy {#links-block}

Discord odmítne ještě před odesláním každou zprávu, která obsahuje odkaz, kromě odkazů na vaše [povolené domény](#links-domains). Je to [hotové pravidlo](#rules-catalog) „**Odkazy**“ z části Zprávy: má stejná nastavení (výjimky, zpráva autorovi, sankce) a do Discordu se odešle, když kliknete na „**Uložit**“.

GIF z výběru Discordu se počítá jako odkaz. Aby GIFy prošly, přidejte `tenor.com` k povoleným doménám.

### Analýza odkazů {#links-scan}

RaidProtect sleduje každý odeslaný odkaz až do cíle, i když je zkrácený nebo napsaný bez `https://`, a porovnává ho se seznamy škodlivých stránek. Kontrolují se i upravené zprávy. Analýza je ve výchozím stavu vypnutá:

1. Na obrazovce Odkazy klikněte na „**Nastavit**“ vedle položky „**Analýza odkazů**“.
2. Zapněte ji přepínačem vpravo nahoře.
3. V části „**Mazané odkazy**“ zaškrtněte, co má RaidProtect mazat.
4. V části „**Akce**“ vyberte, co se stane potom.

<Settings start="linkScan" />

| Typ odkazu | Co zahrnuje | Na začátku |
| --- | --- | --- |
| **Nebezpečné odkazy** | Phishing, podvod, virus nebo IP logger, který zaznamenává IP adresu členů. | Mažou se |
| **Podezřelé odkazy** | Napodobují známou stránku nebo přesměrovávají neobvyklým způsobem. Bez důkazu: stránka může být poctivá. | Nahlásí se |
| **Stránky pro dospělé** | Pornografie a erotika. | Projdou |
| **Šokující stránky (gore)** | Skutečné násilí, zranění. | Projdou |
| **Hazardní hry** <span className="badge-premium">Premium</span> | Online kasina a sázky. | Projdou |
| **Seznamky** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic a další seznamky. | Projdou |
| **Pirátství** <span className="badge-premium">Premium</span> | Filmy, seriály, hry a software sdílené nelegálně. | Projdou |
| **Zkrácené odkazy a přesměrování** <span className="badge-premium">Premium</span> | bit.ly a podobné, nebo odkaz, který vede na jinou stránku. | Projdou |

Nebezpečný nebo podezřelý odkaz, který odškrtnete, se vašemu týmu nadále hlásí. Stránky pro dospělé a šokující stránky zůstávají povolené v kanálech 18+. Zkrácený odkaz se vždy sleduje až do cíle: pokud vede na nebezpečnou stránku, zachází se s ním jako s nebezpečným odkazem, a to i bez Premia.

### Akce {#links-action}

Akce platí pro všechny zaškrtnuté odkazy:

- „**Jen smazání zprávy**“: zpráva zmizí, bez sankce.
- „**Smazat a poslat upozornění**“: zpráva zmizí a váš tým vybere sankci z [upozornění](#links-alerts).
- **Sankce**: zpráva zmizí a její autor je automaticky sankcionován na dobu, kterou zvolíte. Člen dostane nejvýše jednu sankci za minutu.

Autor smazané zprávy se to dozví v kanálu z krátké zprávy, která po 8 sekundách zmizí. Vypnout ji můžete v části „**Upozornění**“.

### Upozornění {#links-alerts}

Každé upozornění je [nahlášení](./reports.md): ukazuje odkaz, adresu, na kterou vede, a důvod. Váš tým ho převezme, vybere sankci, smaže zprávu tlačítkem „**Smazat zprávu**“, nebo stránku do budoucna propustí tlačítkem „**Povolit tuto doménu**“.

Smazání zprávy vyžaduje oprávnění **Spravovat zprávy**, povolení domény vyžaduje **Spravovat server**.

Upozornění chodí do vašeho [kanálu pro nahlášení](./reports.md#config-channel), nebo do moderačních logů, pokud žádný nemáte. Kliknutím na „**Upravit**“ vedle položky „**Upozornění**“ vyberete jiný kanál, roli ke zmínění, nebo že se nemá zmiňovat nikdo. Zmínka se odešle nejvýše jednou za 5 minut.

### Povolené domény {#links-domains}

Jediný seznam platí pro blokování i pro analýzu, včetně subdomén. Domény pište ve tvaru `priklad.cz`, jednu na řádek nebo oddělené čárkami. Každá změna se projeví hned.

Povolenou doménu analýza nikdy nesmaže. Pokud je na seznamu škodlivých stránek, dostanete upozornění. Pokud přesměrovává na jinou stránku, kontroluje se cíl.

**Limity:** 25 domén, 100 s [Premiem](/cs/premium).

### Pozvánky {#links-invites}

Pozvánky Discordu se nastavují v části [Jiné servery](#servers) a obrazovka Odkazy připomíná, co se s nimi děje. Když je zapnuté „**Blokovat odkazy**“:

- pokud je Jiné servery třídí podle seznamu, blokování je propustí a rozhodnou vaše seznamy;
- jinak se blokují jako ostatní odkazy.

Volba „**Blokovat také pozvánky**“ v pravidle Odkazy je odmítne všechny, i ty, které vaše seznamy přijímají.

### Otestovat odkaz {#links-test}

Dole na obrazovce analýzy klikněte na „**Otestovat odkaz**“ a vložte adresu: RaidProtect zjistí, kam vede, a řekne vám, co by s ní udělal, aniž by cokoli smazal.

### Výjimky {#links-ignored}

Ve výchozím stavu analýza nekontroluje váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) ani boty. V části „**Výjimky**“ je můžete zahrnout, kromě vlastníka serveru, a vybrat kanály, role a členy, jejichž odkazy vždy projdou. Bot nikdy nedostane sankci, smaže se jen jeho zpráva.

### Rozšířená nastavení <span className="badge-premium">Premium</span> {#links-advanced}

S [Premiem](/cs/premium) má každý typ odkazu vlastní akci: nahlásit, smazat, smazat a upozornit, nebo smazat a sankcionovat. Vyberete si také témata povolená v kanálech 18+.

## ✉️ Zprávy {#rules}

Pravidla **Zprávy** blokují ve zprávách slova, regexy nebo [hotová pravidla](#rules-catalog) RaidProtectu. Stejně jako [Filtry Discordu](#discord) procházejí AutoModem Discordu: zpráva se zablokuje ještě před odesláním.

Discord přijímá jen 6 pravidel slov na server. RaidProtect do nich uloží všechna vaše pravidla, až **25 pravidel**: „**Místo v Discordu**“ ukazuje, kolik z 6 je obsazeno, včetně pravidel jiných administrátorů nebo jiných botů. S [Premium](/cs/premium) RaidProtect [sám uplatňuje](#rules-raidprotect) pravidla, která se tam nevejdou.

Otevřete je kliknutím na „**Nastavit**“ vedle položky „**Zprávy**“ v Automodu.

<Settings start="contentRules" />

### Přidání pravidla {#rules-add}

Vyberte typ pravidla v nabídce „**Přidat pravidlo…**“:

| Typ | Co pravidlo blokuje |
| --- | --- |
| **Seznam slov** | Zprávy, které obsahují některé ze slov. Jedno slovo nebo výraz na řádek, každé nejvýše 60 znaků a nejvýše 1 000 slov. Zástupné znaky Discordu jsou povolené: `slovo*` blokuje vše, co začíná na „slovo“, `*slovo*` vše, co ho obsahuje. |
| **Regex** | Zprávy, ve kterých některý z regexů najde shodu. Jeden regex na řádek, nejvýše 10, každý nejvýše 260 znaků, v dialektu Discordu (Rust): bez dopředných a zpětných asercí (lookahead, lookbehind) a bez zpětných odkazů. Regex, který by Discord odmítl, se ohlásí před uložením i s problematickým úsekem. Jen pro zkušené: špatně napsaný regex blokuje běžné zprávy. Nejdřív ho vyzkoušejte na [regex101](https://regex101.com/?flavor=rust). |
| **Zmínky** | Zmínky členů a rolí napsané ve zprávě: všechny kromě vybraných, nebo jen vybrané (nejvýše 25 členů a 25 rolí). Ping odpovědi projde vždy a `@everyone` a `@here` se to netýká. |
| **Hotové pravidlo** | Viz [Hotová pravidla](#rules-catalog). |

Pravidlo slov může dostat i regexy a naopak: jeho obrazovka má řádek „**Blokovaná slova**“ a řádek „**Regex**“ a pravidlo zprávu zablokuje, jakmile cokoli najde jedno z nich. Doporučuje se **příklad** zprávy k zablokování: viz [Kontroly](#rules-checks).

Server má nejvýše 25 pravidel pro zprávy. Chcete-li přidat další, jiné smažte.

### Hotová pravidla {#rules-catalog}

RaidProtect tato pravidla píše a udržuje za vás:

| Pravidlo | Co blokuje |
| --- | --- |
| **Nativní emoji** | Emoji Unicode (😀, 🎉…), včetně vlajek. Vlastní emoji serverů projdou, stejně jako ta, která přidáte do „**Povolená emoji**“. |
| **Povolená písma** | Zprávy psané jiným písmem než vybranými (latinka, cyrilice, řecké písmo, hebrejské, arabské, korejské, japonské, čínské, thajské, indické). Číslice, interpunkce a emoji projdou vždy. |
| **Zalgo** | Text přetížený navršenými diakritickými znaménky, který přetéká do sousedních zpráv. |
| **Neviditelné znaky** | Neviditelné mezery, kterými se obcházejí filtry nebo posílají prázdné zprávy. |
| **Odkazy** | Zprávy, které obsahují odkaz, včetně skrytých odkazů a odkazů bez `https://` na přípony domén, které podvodníci používají nejčastěji (`.top`, `.cfd`, `.sbs`, `.xin`…). Zapíná se i z obrazovky [Odkazy](#links-block) a řídí se vašimi [povolenými doménami](#links-domains). |
| **Pozvánky** | Všechny pozvánky Discordu, kromě vlastní adresy vašeho serveru. Zapíná se i režimem „**Všechny odmítnuty**“ v části [Jiné servery](#servers-working). |
| **Formátování** | Vybrané formátování: velké nadpisy, malý text, citace, seznamy, bloky kódu, spoilery, maskované odkazy. |

Když má pravidlo novou verzi, ukáže to jeho řádek „**Verze**“. Bez Premia klikněte na „**Aktualizovat**“. S [Premiem](/cs/premium) přejde na nejnovější verzi samo.

### Nastavení pravidla {#rules-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte:

| Nastavení | Účinek |
| --- | --- |
| „**Povolená slova a výjimky**“ | Povolená slova pravidlo nikdy nespustí, ani když obsahují blokované slovo: nejvýše 100, každé nejvýše 60 znaků, zástupné znaky `*` jsou povolené. Pravidla Zalgo, Neviditelné znaky a Formátování je nemají. Výjimky jsou role a kanály nebo kategorie (od každého nejvýše 25), jejichž zprávy projdou. Kategorie zahrnuje všechny své kanály. Discord přijímá 20 rolí na pravidlo: nad tento počet musí pravidlo [uplatňovat RaidProtect](#rules-raidprotect). Jednotlivého člena vyjmout nelze. |
| „**Název, zpráva a důvod**“ | Název pravidla, zpráva zobrazená autorovi blokované zprávy místo zprávy Discordu a důvod připojený k sankcím. Vlastní zpráva stojí pravidlo jedno ze 6 pravidel Discordu, které sdílí jen s pravidly se stejnou zprávou. |
| „**Sankce**“ | Sankce RaidProtectu udělená, když pravidlo zablokuje zprávu. Nové pravidlo začíná timeoutem na 10 minut. „**Žádná, jen blokace zprávy**“ nesankcionuje. Pokud stejnou zprávu blokuje více pravidel, uplatní se nejpřísnější sankce. |
| „**Příklady**“ | Zprávy, které pravidlo musí zablokovat, a jiné, podobné, které musí propustit. Nejvýše 10 v každém seznamu. Když se zablokuje zpráva, která má projít, obrazovka uvede slovo nebo regex, které to způsobily. |

Pod popisem pravidla řádek říká, kde běží: „**Discord, pravidlo „Zprávy“**“, „**RaidProtect**“ s Premium, nebo „**Neuplatňuje se**“ s důvodem (6 pravidel Discordu je obsazeno, příliš mnoho výjimek, vzor, který Discord neumí přečíst).

Když je 6 pravidel Discordu obsazeno, místa připadnou nejstarším pravidlům. Bez Premium to seznam ohlásí: vypněte pravidlo, které počká, a jeho místo se při uložení vrátí dalšímu. Pokud převzaté pravidlo nenajde místo, obrazovka upozorní, že originál bude z Discordu smazán bez náhrady: uvolněte mu místo, nebo ho odeberte, aby originál zůstal.

### Pravidla uplatňovaná RaidProtectem <span className="badge-premium">Premium</span> {#rules-raidprotect}

S [Premium](/cs/premium) uplatňuje pravidlo, které se do Discordu nevejde, RaidProtect, se stejnými slovy, stejnými výjimkami a stejnou sankcí. Děje se to, když:

- je 6 pravidel slov Discordu obsazeno;
- pravidlo vyjímá více než 20 rolí;
- Discord neumí přečíst jeho vzor;
- má [profilové pravidlo](#profile-raidprotect) vlastní výjimky nebo profilové pravidlo serveru patří správci či jinému botovi.

Discord zablokuje zprávu ještě před odesláním. RaidProtect ji smaže hned po odeslání a kontroluje i upravené zprávy. Členů s oprávněním **Administrátor** nebo **Spravovat server** se pravidla nikdy netýkají, stejně jako u Discordu.

„**Rozpočet provádění**“ nahoře v seznamu ukazuje, jakou část už tato pravidla využívají. Pravidlo, které by ho překročilo, se odmítne: zjednodušte ho, nebo vypněte jiné. Pokud se kontrola pravidla stane příliš náročnou, RaidProtect ho vypne a jeho obrazovka to uvede: upravte jeho vzor, aby se znovu spustilo.

Pokud server o Premium přijde, tato pravidla zůstanou uložená, ale už se neuplatňují.

### Kontroly před uložením {#rules-checks}

Před uložením RaidProtect každé pravidlo otestuje:

- jeho příklady se přehrají při každé úpravě: musí blokovat zprávy k zablokování a propustit ostatní;
- vyzkouší se na běžných zprávách a přezdívkách v několika jazycích. Pokud by jich zablokovalo znatelnou část, RaidProtect vás upozorní s příklady a nad určitou hranicí ho odmítne uložit;
- pravidlo, které by blokovalo všechny zprávy nebo už existuje jako duplikát, se odmítne.

Pravidlo, které je třeba opravit, brání uložení: obrazovka řekne které a proč.

### Uložení {#rules-save}

Vaše změny čekají, dokud nekliknete na „**Uložit**“: pak se do Discordu odešlou najednou. „**Zahodit změny**“ se vrátí k poslední uložené verzi. Obrazovka Automodu připomíná neuložené změny a kdo je provedl.

:::warning
RaidProtect potřebuje oprávnění **Spravovat server**, aby mohl vytvářet svá pravidla AutoModu, a **Časově omezit členy**, aby mohl udělovat timeouty.
:::

### Pravidla jiných správců {#rules-adopt}

RaidProtect neupravuje pravidla slov vytvořená administrátorem nebo jiným botem. Jsou uvedena v „**Pravidla jiných správců**“.

Vyberte jedno v „**Převzít pravidlo…**“, abyste ho spravovali z RaidProtectu: stane se jedním pravidlem, s jeho slovy, regexy, výjimkami a zprávou, a originál se smaže, jakmile budou pravidla RaidProtectu vytvořena.

## 🔗 Jiné servery {#servers}

Filtr **Jiné servery** řídí všechno, co odkazuje na jiné servery Discord: **pozvánky**, **přeposlané zprávy**, **odkazy na kanály** a **odkazy na události**, a také **tagy serverů** zobrazené vašimi členy. Blokuje divokou reklamu a konkurenční nebo škodlivé servery, aniž by se dotkl vašich partnerů.

### Jak to funguje? {#servers-working}

Tři chování se nastavují zvlášť, každé v jednom z těchto režimů:

- „**Vypnuto**“: nic se nefiltruje.
- „**Blacklist**“: servery ze seznamu jsou odmítnuty, ostatní projdou.
- „**Whitelist**“: projdou jen servery ze seznamu, všechny ostatní jsou odmítnuty.
- „**Všechny odmítnuty**“, jen pro pozvánky: Discord odmítne každou pozvánku ještě před odesláním, bez ohledu na vaše seznamy. Je to [hotové pravidlo](#rules-catalog) „**Pozvánky**“.

| Chování | Co se stane při odmítnutí |
|---|---|
| **Pozvánka** | Zpráva obsahující pozvánku se smaže. Počítají se i odkazy `ptb.` a `canary.`, čtou se pozvánky ukryté v embedu, komponentě nebo přeposlané zprávě a stejně tak zprávy dodatečně upravené. |
| **Přeposlaná zpráva nebo odkaz na kanál** | Zpráva přeposlaná z tohoto serveru nebo obsahující odkaz na jeden z jeho kanálů či událostí se smaže. |
| **Zobrazený tag serveru** | Člen je dán do **karantény** s [rolí Jail](./sanctions.mdx#jail). Zruší se, jakmile tag odebere. |

Váš vlastní server projde vždy, libovolnou ze svých pozvánek, a váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) se nikdy nefiltruje. Pozvánky a tagy serverů RaidProtectu také projdou vždy.

### Nastavení {#servers-config}

1. V Automodu klikněte na „**Nastavit**“ vedle položky „**Jiné servery**“.
2. Zapněte filtr přepínačem vpravo nahoře a poté vyberte režim pro každé chování.

<Settings start="serverRefs" />

#### Pozvánky od přátel a do skupin <span className="badge-premium">Premium</span> {#servers-private}

Pozvánka od přítele nebo do soukromé skupiny nevede na žádný server. Ve spodní části obrazovky [seznamů](#servers-lists) nastavuje jejich osud zvlášť výběr „**Pozvánky od přátel a do skupin**“, jakmile režim „**Pozvánka**“ není na „**Vypnuto**“:

- „**Řídit se seznamem**“ *(výchozí)*: při blacklistu projdou, při whitelistu se smažou.
- „**Vždy povoleny**“: přijmou se bez ohledu na seznam.
- „**Vždy smazány**“: smažou se bez ohledu na seznam.

Bez Premium se vždy řídí seznamem.

:::tip
Pokud opustíte obrazovku filtru, který jste upravili, ale nezapnuli, RaidProtect vám před odchodem nabídne jeho zapnutí („**Nechat vypnuté**“ je předvybráno).
:::

### Sankce {#servers-sanction}

Každá odmítnutá zpráva se smaže. V položce „**Sankce za smazané zprávy**“ vyberte navíc sankci pro jejího autora, nebo „**Pouze smazání zprávy**“. U timeoutu, mute, jailu nebo banu zvolte také jeho délku.

Sankce se uplatní nejvýše jednou za minutu na člena: člen, který vloží několik pozvánek za sebou, je sankcionován jen jednou.

Pokud už zprávu zablokoval [AutoMod Discordu](./anti-spam.mdx#automod), není co mazat: naši sankci uplatníme, jen pokud je přísnější než ta od Discordu.

### Výjimky {#servers-ignored}

Obrazovka „**Výjimky**“ shromažďuje to, co filtr vždy propustí, nejvýše 25 pro každý výběr:

- „**Ignorované kanály a kategorie**“: například váš kanál pro partnerství. Žádná zpráva z těchto kanálů, jejich vláken ani z kanálů těchto kategorií se nemaže ani nesankcionuje. Vybrat lze také kanály oznámení a fóra.
- „**Ignorované role**“: žádná zpráva člena, který má některou z těchto rolí, se nemaže ani nesankcionuje.
- „**Ignorovaní členové**“: žádná zpráva těchto členů se nemaže ani nesankcionuje. Hodí se pro člena týmu, který zveřejňuje pozvánky vašich partnerů, aniž by měl oprávnění Spravovat zprávy.

Kontrola **zobrazeného tagu serveru** zůstává v ignorovaných kanálech aktivní: míří na člena, ne na kanál, do kterého píše.

### Seznamy serverů {#servers-lists}

Seznamy mají vlastní obrazovku: na obrazovce filtru klikněte na „**Nastavit**“ vedle položky „**Seznamy**“. Shromažďuje shora dolů blacklist a jeho dva přepínače, whitelist a jeho dva přepínače a poté [pozvánky od přátel a do skupin](#servers-private).

Každý seznam má svůj výběr, „**Blacklist**“ a „**Whitelist**“, s počtem serverů, které obsahuje. Druhý výběr ukazuje pokračování seznamu za 25 servery.

1. Ve výběru seznamu zvolte „**Přidat servery**“.
2. Vložte jednu nebo více stále platných pozvánek (např. `discord.gg/priklad`), oddělených čárkami, mezerami nebo novými řádky: z každé se načte název a identifikátor serveru. Samotný identifikátor se nepřijímá. Neplatná nebo vypršelá pozvánka se ohlásí, aniž by blokovala ostatní.

Server, který už v seznamu je, jednoduše přejde do jiného seznamu. Chcete-li servery odebrat, vyberte je ve výběru jejich seznamu.

**Limity:** 25 serverů na seznam, 50 na seznam s [Premium](/cs/premium). Bez Premium je druhý výběr zašedlý a hlásí 25 míst navíc; server, který se vrátí na bezplatný tarif, si své položky ponechá.

#### Přepínače seznamů {#servers-switches}

Čtyři přepínače doplňují seznamy, aniž by v nich zabíraly místo. Každý se čte jako položka svého seznamu: „**Zahrnout**“ ji přidá, „**Odebrat**“ ji odebere. Pod blacklistem:

- „**Servery 18+**“: odmítá pozvánky na server, který Discord označil jako 18+.
- „**Servery s méně než 1 000 členy**“: odmítá pozvánky na malé servery.

Pod whitelistem:

- „**Ověřené servery**“: přijímá pozvánky na server ověřený Discordem (značky, vydavatelé, tvůrci) a oficiální servery Discordu, například Discord Town Hall a Discord Developers.
- „**Servery s více než 10 000 členy**“: přijímá pozvánky na velké servery.

Přepínače blacklistu fungují, jen když je „**Pozvánka**“ v blacklistu, a přepínače whitelistu jen když je ve whitelistu (ověřené servery platí i pro ostatní chování nastavená na whitelist). Přepínač bez účinku to oznamuje pod svým názvem. Přeposlané zprávy, odkazy na kanály a tagy nesou jen identifikátor serveru: prahy počtu členů a 18+ se jich netýkají. Váš server a servery RaidProtectu projdou vždy.

S [Premium](/cs/premium) lze oba prahy počtu členů upravit: tlačítko „**Nastavit**“ nahradí „**Zahrnout**“ a otevře okno, kde přepínač zaškrtnete a zadáte počet členů (až 1 000 000). Necháte-li pole prázdné, práh se vrátí na výchozí hodnotu, 1 000 pro malé servery a 10 000 pro velké.

:::tip
Chcete-li povolit jen pozvánky svých partnerů, nastavte „**Pozvánka**“ na „**Whitelist**“ a přidejte své partnery do whitelistu. Prázdný whitelist odmítne všechny pozvánky na jiné servery.
:::

### Logy {#servers-logs}

Každá sankce a každá karanténa se zapíše do vašich [moderátorských logů](./moderation.mdx#logs) spolu s dotčeným serverem a kanálem. Zapíše se i zpráva smazaná bez sankce („**Pouze smazání zprávy**“). Sankce se objeví v [historii sankcí](./sanctions.mdx) s důvody „Pozvánka na server zamítnuta“, „Pozvánka od přítele nebo do skupiny zamítnuta“ (Premium), „Přeposlaná zpráva, odkaz na kanál nebo událost serveru zamítnuty“ nebo „Tag serveru zamítnut“.

## 👤 Profily členů {#profile}

Pravidla **Profily členů** zachytí jména, která dělají potíže: symboly pro posun na začátek seznamu členů, stylizovaná písmena, jiná písma, nebo slova a regexy podle vašeho výběru. Člen je **Discordem dán do karantény**: dokud jeho jméno odpovídá, nemůže psát, reagovat ani vstoupit do hlasového kanálu. Karanténa skončí, jakmile si změní jméno.

Discord přijímá jen **jedno profilové pravidlo na server**, s nejvýše 10 regexy a 1 000 slovy. RaidProtect do něj uloží všechna vaše profilová pravidla, až **10 pravidel**: „**Profilové pravidlo v Discordu**“ ukazuje obsazené místo. S [Premium](/cs/premium) RaidProtect [sám uplatňuje](#profile-raidprotect) ta, která se tam nevejdou.

Otevřete je kliknutím na „**Nastavit**“ vedle položky „**Profily členů**“ v Automodu.

<Settings start="profileRules" />

### Přidání pravidla {#profile-add}

Vyberte typ pravidla v nabídce „**Přidat pravidlo…**“:

| Typ | Co pravidlo zachytí |
| --- | --- |
| **Seznam slov** | Jména, která obsahují některé ze slov. Stejné limity a stejné zástupné znaky jako u [zpráv](#rules-add). |
| **Regex** | Jména, ve kterých některý z regexů najde shodu. Nejvýše 10, v dialektu Discordu. |
| **Hoisting** | Jména, která začínají symbolem (`!`, `.`, `(`…), aby se posunula na začátek seznamu členů. |
| **Speciální znaky ve jménu** | Jména ve stylizovaných písmenech (𝓐, Ⓐ, Ａ, ᴀ), která unikají vyhledávání a filtrům. |
| **Povolená písma ve jménu** | Jména v jiném písmu než vybraných (latinka, cyrilice, řečtina, hebrejština, arabština, korejština, japonština, čínština, thajština, indická písma). Číslice, interpunkce a emoji projdou vždy. |

Poslední tři jsou hotová pravidla, která RaidProtect udržuje stejně jako ta pro [zprávy](#rules-catalog).

### Vyjmuté role a role pro přejmenování {#profile-common}

Dvě nastavení platí pro všechna vaše profilová pravidla. Vybírají se nahoře na obrazovce „**Profily členů**“:

| Nastavení | Účinek |
| --- | --- |
| „**Vyjmuté role**“ | Jejich členové nejsou kvůli jménu nikdy dáni do karantény. Nejvýše 20 rolí. |
| „**Role pro přejmenování**“ | Dává se členům v karanténě a odebere se, jakmile je jejich jméno opravené. S oprávněním **Změnit přezdívku** si jméno mohou opravit sami. „**Vytvořit jeden za mě**“ vytvoří roli, která má jen toto oprávnění. |

:::warning
K přidělení role pro přejmenování potřebuje RaidProtect oprávnění **Spravovat role** a jeho role musí být nad rolí pro přejmenování. Role s moderátorskými oprávněními nebo spravovaná integrací se nikdy nepřidělí. Obrazovka upozorní, pokud je nějaký problém.
:::

### Nastavení pravidla {#profile-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte jeho název, důvod, povolená slova a u pravidla slov nebo regexů také příklady. Pravidlo slov nebo regexů může k karanténě udělit i „**Sankci navíc**“, s důvodem jako zdůvodněním. „**Žádná, jen karanténa**“ nesankcionuje. Hotová pravidla dávají do karantény, bez sankce.

Profilová pravidla procházejí stejnými [kontrolami](#rules-checks) a stejným [uložením](#rules-save) jako pravidla pro zprávy.

### Automatické přejmenování <span className="badge-premium">Premium</span> {#profile-rename}

S [Premium](/cs/premium) může RaidProtect sám opravit přezdívku člena v karanténě, čímž karanténa skončí. Přepínač „**Automatické přejmenování**“ je na obrazovce každého ze tří hotových pravidel:

| Pravidlo | Co RaidProtect udělá |
| --- | --- |
| **Hoisting** | Odstraní symboly na začátku přezdívky. |
| **Speciální znaky ve jménu** | Nahradí stylizovaná písmena běžnými. |
| **Povolená písma ve jménu** | Odstraní písmena jiných písem, nebo převezme jiné jméno člena (zobrazované jméno nebo uživatelské jméno). |

Člen se přejmenuje, až když ho pravidlo dá do karantény. Pokud se nepodaří najít vhodné jméno, dostane místo toho [roli pro přejmenování](#profile-common).

:::warning
K přejmenování člena potřebuje RaidProtect oprávnění **Spravovat přezdívky**. Bez něj je přejmenování pozastavené a obrazovka to uvede.
:::

### Profilová pravidla uplatňovaná RaidProtectem <span className="badge-premium">Premium</span> {#profile-raidprotect}

S [Premium](/cs/premium) může mít profilové pravidlo vlastní vyjmuté role, navíc k těm společným pro všechna pravidla: klikněte na „**Upravit**“ vedle položky „**Povolená slova a výjimky**“ na obrazovce pravidla. Discord to neumí, takže toto pravidlo uplatňuje sám RaidProtect, stejně jako ta, která se do profilového pravidla Discordu nevejdou.

Jména členů se kontrolují při jejich příchodu a při každé změně. Nepovolené jméno dá člena do karantény pomocí [role jailu](./sanctions.mdx#jail) a ta skončí, jakmile jméno přestane dělat potíže. Bez nastavené role jailu tato pravidla nikoho do karantény nedají: obrazovka na to upozorní.

### Profilové pravidlo správce {#profile-adopt}

Pokud správce nebo jiný bot profilové pravidlo serveru už vytvořil, zabírá jediné místo: vaše pravidla se tam nevejdou, dokud existuje (s Premium [je uplatňuje RaidProtect](#profile-raidprotect)). Vyberte ho v „**Převzít pravidlo…**“: jeho slova a regexy se stanou vašimi pravidly, jeho vyjmuté role budou vyjmuté ze všech vašich profilových pravidel a originál se při uložení smaže, těsně před vytvořením pravidla RaidProtectu.

## 🛡️ Filtry Discordu {#discord}

**Filtry Discordu** jsou tři filtry AutoModu Discordu, nastavované z RaidProtectu. Discord je uplatňuje sám: zpráva se zablokuje ještě před odesláním a nikdo ji neuvidí.

- **Spam zmínek**: blokuje zprávu, která zmiňuje příliš mnoho členů a rolí najednou.
- **Spam**: blokuje zprávy, které Discord rozpozná jako spam. Co je spam, rozhoduje sám Discord.
- **Označená slova**: blokuje slova ze seznamů, které Discord udržuje.

Otevřete je kliknutím na „**Nastavit**“ vedle položky „**Filtry Discordu**“ v Automodu a poté vyberte filtr. Každý filtr se zapíná svým přepínačem. Filtr, který jste nikdy nenastavili, začíná vypnutý.

:::warning
RaidProtect potřebuje oprávnění **Spravovat server**, aby mohl vytvářet a upravovat pravidla AutoModu Discordu.
:::

### Spam zmínek {#discord-mentions}

- „**Zmínky na zprávu**“: vyberte nejvýše 5, 10, 15, 20, 30 nebo 50 zmínek na zprávu (výchozí je 20) nebo klikněte na „**Vlastní**“ pro libovolné číslo od 1 do 50. Každý člen a každá role se počítají jednou.
- „**Detekce nájezdů zmínek**“: Discord rozpozná i zmínky rozeslané v dávce přes více zpráv. Ve výchozím stavu je zapnutá.

### Označená slova {#discord-words}

- „**Seznamy Discordu**“: zaškrtněte seznamy, které se mají blokovat, „**Vulgarismy**“, „**Sexuální obsah**“ a „**Urážky a nadávky**“. Poslední dva jsou zaškrtnuté ve výchozím stavu.
- „**Povolená slova**“: slova, která se nikdy neblokují, ani když jsou v seznamu. Jedno slovo na řádek nebo oddělená čárkami, nejvýše 60 znaků na slovo a nejvýše 1 000 slov. Zástupné znaky `*` z Discordu jsou povolené.
- „**Slova povolená RaidProtectem**“: slova, která seznamy Discordu v jazyce serveru blokují neprávem. Pro francouzštinu jeden seznam povoluje slovo „retard“ („zpoždění“) a všechny jeho tvary: Discord ho považuje za urážku. Zaškrtněte ho v okně povolených slov. RaidProtect tyto seznamy udržuje aktuální: na nejnovější verzi přejdou s [Premium](/cs/premium), nebo když bez Premium kliknete na „**Aktualizovat pravidla**“.
- „**Nejčastěji blokovaná slova**“ <span className="badge-premium">Premium</span>: 20 slov ze seznamů Discordu, která za posledních 30 dní zablokovala nejvíc zpráv. Vyberte je v „**Povolit**“, aby se přidala k vašim povoleným slovům. RaidProtect si ponechá jen slovo, nikdy zprávu.

### Společná nastavení {#discord-common}

Každý filtr má svá vlastní nastavení:

| Nastavení | Účinek |
|---|---|
| „**Výjimky**“ | Role (nejvýše 20) a kanály nebo kategorie (nejvýše 25), které filtr nechá projít. Kategorie zahrnuje všechny své kanály. Discord neumožňuje vyjmout jednotlivého člena. |
| „**Zpráva pro autora**“ | Zpráva, kterou Discord zobrazí autorovi blokované zprávy. Nechte prázdné, aby se nezobrazila žádná. |
| „**Kanál upozornění**“ | Kanál, kam Discord zveřejní upozornění s blokovanou zprávou. Bez kanálu se upozornění neposílá. |
| „**Sankce**“ | Sankce RaidProtectu udělená, když Discord zprávu zablokuje: varování, timeout (ve výchozím stavu 10 minut), mute, jail, vyhození, softban nebo ban. „**Žádná, jen blokace zprávy**“ nesankcionuje. |

Změny se do Discordu odešlou při uložení.

### Pravidla již vytvořená v Discordu {#discord-existing}

Discord přijímá jen jeden filtr od každého typu na server. Pokud jste některý již nastavili v nastavení serveru, RaidProtect ho převezme s jeho nastavením a názvem: upraví ho, nikdy ho nenahradí.

## Časté dotazy {#faq}

### Jak na svém serveru Discord zablokovat odkazy?

V `/settings` > Ochrana > Automod > Odkazy zapněte „**Blokovat odkazy**“, přidejte své [povolené domény](#links-domains) a uložte. Chcete-li odkazy propouštět a mazat jen ty nebezpečné, zapněte místo toho [analýzu odkazů](#links-scan).

### Mohou moji partneři dál sdílet svou pozvánku?

Ano. Přidejte je do whitelistu filtru Jiné servery nebo je nechte mimo blacklist. Můžete také [ignorovat kanál](#servers-ignored), kde zveřejňujete partnerství.

### Co se stane, když člen odebere zakázaný tag?

Jeho karanténa se zruší automaticky.

### Filtrují se moderátoři?

Ne. Členové, kteří mají oprávnění Spravovat server nebo Spravovat zprávy, se filtru Jiné servery nikdy netýkají.
