---
title: Automod
description: "Automod RaidProtectu nastavuje AutoMod Discordu (spam zmínek, spam, označená slova, vaše vlastní slova, regexy, hotová pravidla, jména členů) a automaticky odstraňuje podvodné obrázky, soubory se zakázanými příponami a odkazy na jiné servery Discord: pozvánky, přeposlané zprávy, odkazy na kanály či události a tagy serverů."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** RaidProtectu seskupuje filtry, které nežádoucí obsah automaticky odstraní, jakmile je zveřejněn. Každý filtr má vlastní sankci pro autora zprávy.

Filtry se zobrazují v pořadí Obrázky, Zprávy, Profily členů, Jiné servery, Soubory a Filtry Discordu.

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

## ✉️ Zprávy {#rules}

Pravidla **Zprávy** blokují ve zprávách slova, regexy nebo [hotová pravidla](#rules-catalog) RaidProtectu. Stejně jako [Filtry Discordu](#discord) procházejí AutoModem Discordu: zpráva se zablokuje ještě před odesláním.

Discord přijímá jen 6 pravidel slov na server. RaidProtect do nich uloží všechna vaše pravidla, až **25 pravidel**: „**Místo v Discordu**“ ukazuje, kolik z 6 je obsazeno, včetně pravidel jiných administrátorů nebo jiných botů.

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
| **Nativní emoji** | Emoji Unicode (😀, 🎉…), včetně vlajek. Vlastní emoji serverů projdou. |
| **Povolená písma** | Zprávy psané jiným písmem než vybranými (latinka, cyrilice, řecké písmo, hebrejské, arabské, korejské, japonské, čínské, thajské, indické). Číslice, interpunkce a emoji projdou vždy. |
| **Zalgo** | Text přetížený navršenými diakritickými znaménky, který přetéká do sousedních zpráv. |
| **Neviditelné znaky** | Neviditelné mezery, kterými se obcházejí filtry nebo posílají prázdné zprávy. |
| **Odkazy** | Zprávy, které obsahují odkaz, včetně skrytých odkazů a odkazů bez `https://` na přípony domén, které podvodníci používají nejčastěji (`.top`, `.cfd`, `.sbs`, `.xin`…). Patří sem i GIFy z výběru a odkazy Discordu: přidejte `*tenor.com*` nebo `*discord.com/channels*` k povoleným slovům, aby prošly. |
| **Formátování** | Vybrané formátování: velké nadpisy, malý text, citace, seznamy, bloky kódu, spoilery, maskované odkazy. |

Když má pravidlo novou verzi, ukáže to jeho řádek „**Verze**“. Bez Premia klikněte na „**Aktualizovat**“. S [Premiem](/cs/premium) přejde na nejnovější verzi samo.

### Nastavení pravidla {#rules-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte:

| Nastavení | Účinek |
| --- | --- |
| „**Povolená slova a výjimky**“ | Povolená slova pravidlo nikdy nespustí, ani když obsahují blokované slovo: nejvýše 100, každé nejvýše 60 znaků, zástupné znaky `*` jsou povolené. Výjimky jsou role (nejvýše 20) a kanály nebo kategorie (nejvýše 25), jejichž zprávy projdou. Kategorie zahrnuje všechny své kanály. Discord neumí vyjmout jednotlivého člena: vyjmout lze jen role a kanály. |
| „**Název, zpráva a důvod**“ | Název pravidla, zpráva zobrazená autorovi blokované zprávy místo zprávy Discordu a důvod připojený k sankcím. Vlastní zpráva stojí pravidlo jedno ze 6 pravidel Discordu, které sdílí jen s pravidly se stejnou zprávou. |
| „**Sankce**“ | Sankce RaidProtectu udělená, když pravidlo zablokuje zprávu. Nové pravidlo začíná timeoutem na 10 minut. „**Žádná, jen blokace zprávy**“ nesankcionuje. Pokud stejnou zprávu blokuje více pravidel, uplatní se nejpřísnější sankce. |
| „**Příklady**“ | Zprávy, které pravidlo musí zablokovat, a jiné, podobné, které musí propustit. Nejvýše 10 v každém seznamu. |

Pod popisem pravidla říká „**Provádění**“, kde běží: „**Discord, pravidlo „Zprávy“**“, nebo „**Neuplatňuje se**“ s důvodem (6 pravidel Discordu je obsazeno, příliš mnoho výjimek, vzor, který Discord neumí přečíst).

Když je 6 pravidel Discordu obsazeno, místa připadnou nejstarším pravidlům. Seznam to ohlásí: vypněte pravidlo, které počká, a jeho místo se při uložení vrátí dalšímu. Pokud převzaté pravidlo nenajde místo, obrazovka upozorní, že originál bude z Discordu smazán bez náhrady: uvolněte mu místo, nebo ho odeberte, aby originál zůstal.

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

## 👤 Profily členů {#profile}

Pravidla **Profily členů** zachytí jména, která dělají potíže: symboly pro posun na začátek seznamu členů, stylizovaná písmena, jiná písma, nebo slova a regexy podle vašeho výběru. Člen je **Discordem dán do karantény**: dokud jeho jméno odpovídá, nemůže psát, reagovat ani vstoupit do hlasového kanálu. Karanténa skončí, jakmile si změní jméno.

Discord přijímá jen **jedno profilové pravidlo na server**, s nejvýše 10 regexy a 1 000 slovy. RaidProtect do něj uloží všechna vaše profilová pravidla, až **10 pravidel**: „**Profilové pravidlo v Discordu**“ ukazuje obsazené místo.

Otevřete je kliknutím na „**Nastavit**“ vedle položky „**Profily členů**“ v Automodu.

<Settings start="profileRules" />

### Přidání pravidla {#profile-add}

Vyberte typ pravidla v nabídce „**Přidat pravidlo…**“:

| Typ | Co pravidlo zachytí |
| --- | --- |
| **Seznam slov** | Jména, která obsahují některé ze slov. Stejné limity a stejné zástupné znaky jako u [zpráv](#rules-add). |
| **Regex** | Jména, ve kterých některý z regexů najde shodu. Nejvýše 10, v dialektu Discordu. |
| **Jména na začátku seznamu** | Jména, která začínají symbolem (`!`, `.`, `(`…), aby se posunula na začátek seznamu členů. |
| **Speciální znaky ve jménu** | Jména ve stylizovaných písmenech (𝓐, Ⓐ, Ａ, ᴀ), která unikají vyhledávání a filtrům. |
| **Povolená písma ve jménu** | Jména v jiném písmu než vybraných (latinka, cyrilice, řečtina, hebrejština, arabština, korejština, japonština, čínština, thajština, indická písma). Číslice, interpunkce a emoji projdou vždy. |

Poslední tři jsou hotová pravidla, která RaidProtect udržuje stejně jako ta pro [zprávy](#rules-catalog).

### Společná nastavení {#profile-common}

Protože Discord má jen jedno profilové pravidlo, dvě nastavení platí pro všechna vaše profilová pravidla:

| Nastavení | Účinek |
| --- | --- |
| „**Vyjmuté role**“ | Jejich členové nejsou kvůli jménu nikdy dáni do karantény. Nejvýše 20 rolí. |
| „**Role pro přejmenování**“ | Dává se členům v karanténě a odebere se, jakmile je jejich jméno opravené. Dejte jí oprávnění **Změnit přezdívku**, aby si jméno mohli opravit sami. |

Profilové pravidlo nemůže mít vlastní výjimky: nastavte je tady.

:::warning
K přidělení role pro přejmenování potřebuje RaidProtect oprávnění **Spravovat role** a jeho role musí být nad rolí pro přejmenování. Obrazovka upozorní, pokud něco chybí.
:::

### Nastavení pravidla {#profile-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte jeho název, důvod a příklady. Pravidlo slov nebo regexů může k karanténě udělit i „**Sankci navíc**“, s důvodem jako zdůvodněním. „**Žádná, jen karanténa**“ nesankcionuje. Hotová pravidla dávají do karantény, bez sankce.

Profilová pravidla procházejí stejnými [kontrolami](#rules-checks) a stejným [uložením](#rules-save) jako pravidla pro zprávy.

### Profilové pravidlo správce {#profile-adopt}

Pokud správce nebo jiný bot profilové pravidlo serveru už vytvořil, zabírá jediné místo: vaše pravidla se tam nevejdou, dokud existuje. Vyberte ho v „**Převzít pravidlo…**“: jeho slova a regexy se stanou vašimi pravidly, jeho vyjmuté role přejdou do společných nastavení a originál se při uložení smaže, těsně před vytvořením pravidla RaidProtectu.

## 🔗 Jiné servery {#servers}

Filtr **Jiné servery** řídí všechno, co odkazuje na jiné servery Discord: **pozvánky**, **přeposlané zprávy**, **odkazy na kanály** a **odkazy na události**, a také **tagy serverů** zobrazené vašimi členy. Blokuje divokou reklamu a konkurenční nebo škodlivé servery, aniž by se dotkl vašich partnerů.

### Jak to funguje? {#servers-working}

Tři chování se nastavují zvlášť, každé v jednom z těchto režimů:

- „**Vypnuto**“: nic se nefiltruje.
- „**Blacklist**“: servery ze seznamu jsou odmítnuty, ostatní projdou.
- „**Whitelist**“: projdou jen servery ze seznamu, všechny ostatní jsou odmítnuty.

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

### Mohou moji partneři dál sdílet svou pozvánku?

Ano. Přidejte je do whitelistu filtru Jiné servery nebo je nechte mimo blacklist. Můžete také [ignorovat kanál](#servers-ignored), kde zveřejňujete partnerství.

### Co se stane, když člen odebere zakázaný tag?

Jeho karanténa se zruší automaticky.

### Filtrují se moderátoři?

Ne. Členové, kteří mají oprávnění Spravovat server nebo Spravovat zprávy, se filtru Jiné servery nikdy netýkají.
