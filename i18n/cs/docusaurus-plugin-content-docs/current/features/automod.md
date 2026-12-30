---
title: "AutoMod Discord: blokování odkazů, slov a obrázků"
heading: "AutoMod: filtrování odkazů, slov a obrázků"
sidebar_label: Automod
description: "Blokujte na svém Discord serveru odkazy, zakázaná slova, pozvánky a podvodné obrázky pomocí AutoModu nastaveného z RaidProtectu."
keywords: ["nadávky", "sprostá slova", "zakázaná slova", "filtr", "blokovat slovo", "blokovat odkazy", "reklama", "pozvánky na Discord", "anti-link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Podvodný odkaz](/learn/discord-scams), urážka nebo pozvánka na jiný server se může objevit kdykoli, i když není u počítače žádný moderátor. **Automod** RaidProtectu takový obsah odstraňuje sám, svými filtry i filtry **AutoModu Discordu**, sloučenými na jedné obrazovce. Každý filtr má vlastní sankci pro autora zprávy.

<InBrief>

- <BotIcon name="Filter" />**K čemu to je:** blokovat odkazy, soubory, slova, pozvánky a přezdívky, které na serveru nechcete.
- <BotIcon name="ScamLens" />**Ve výchozím stavu:** filtr [Obrázky](#images) je zapnutý. Ostatní zapnete podle potřeby.
- <BotIcon name="Settings" />**Kde ho nastavit:** <SettingsPath to={['Ochrana', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Jak funguje Automod? {#working}

Dva nástroje mají skoro stejný název:

- **AutoMod Discordu** je součástí Discordu. Zprávu zablokuje **před odesláním**, takže ji nikdo neuvidí. RaidProtect jeho pravidla vytváří a nastavuje za vás.
- **Automod RaidProtectu** je obrazovka, která sdružuje všechny filtry. U těch, které Discord nenabízí, RaidProtect zprávu přečte a smaže ji **hned po odeslání**.

Filtry jsou tady v pořadí, v jakém je obrazovka zobrazuje:

| Filtr | Na co míří | Kdo ho uplatňuje |
| --- | --- | --- |
| [Obrázky](#images) | Známé podvodné obrázky | RaidProtect |
| [Soubory](#files) | Zakázané přípony, třeba `.exe` | RaidProtect |
| [Odkazy](#links) | Všechny odkazy, nebo jen nebezpečné | Discord blokuje, RaidProtect analyzuje |
| [Zprávy](#rules) | Slova, regexy a hotová pravidla | Discord, a RaidProtect s <PremiumTag /> |
| [Jiné servery](#servers) | Pozvánky, přeposlané zprávy a tagy serverů | RaidProtect, nebo Discord, pokud se odmítají všechny pozvánky |
| [Profily členů](#profile) | Problematické přezdívky | Discord, a RaidProtect s <PremiumTag /> |
| [Filtry Discordu](#discord) | Spam, spam zmínek a označená slova | Discord |

## <BotIcon name="Settings" />Nastavení Automodu {#config}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Automod**“.
4. Klikněte na „**Nastavit**“ vedle filtru, který chcete upravit.

<Settings start="automod" />

Dokud je filtr vypnutý, připomíná to spodní část jeho obrazovky: „**Filtr je vypnutý**: pravidla výše se neuplatňují“ a tlačítko „**Zapnout**“. Pokud obrazovku upraveného filtru opustíte, aniž byste ho zapnuli, RaidProtect vám zapnutí nabídne (předvybráno je „**Nechat vypnuté**“).

## <BotIcon name="ScamLens" />Podvodné obrázky {#images}

Filtr **Obrázky** je **ve výchozím stavu zapnutý**, bez jakéhokoli nastavování.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens maže známé podvodné obrázky (krypto podvody, falešné giveaway, falešné reklamy na kasina) a sankcionuje jejich autora. Zjistěte, jak funguje, jak vybrat sankci a co obsahuje katalog obrázků.

</FeatureCard>

## <BotIcon name="Rules" />Přípony souborů {#files}

Filtr **Přípony souborů** maže soubory se zakázanou příponou. Můžete zablokovat některé přípony (blacklist) nebo povolit jen některé (whitelist), na celém serveru nebo po jednotlivých kanálech.

- Váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) se nikdy netýká.
- Počítají se i soubory z přeposlané zprávy.
- Vlákno se řídí pravidly svého kanálu.

### Nastavení {#files-config}

<SettingsPath to={['Ochrana', 'Automod', 'Soubory']} />

1. Zapněte filtr přepínačem vpravo nahoře.
2. V části „**Celý server**“ vyberte režim: „**Vypnuto**“, „**Blacklist**“ nebo „**Whitelist**“.
3. Zaškrtněte **skupiny**: Spustitelné soubory, Obrázky, Videa, Zvuk, Archivy, Dokumenty.
4. Podle potřeby zadejte další přípony oddělené čárkami, například `exe, msi`. Tečka je nepovinná.

Jedno pravidlo přijme nejvýše 50 volných přípon, kromě skupin.

<Settings start="files" />

:::warning
Whitelist bez přípony nepřijme žádný soubor: každý odeslaný soubor se smaže.
:::

### Pravidla podle kanálu a kategorie {#files-channels}

Výběr „**Přidat, upravit nebo odebrat kanál**“ slouží ke všemu:

- **Přidat pravidlo:** zvolte „**Přidat kanál**“ a pak kanál, vlákno nebo kategorii. Pravidlo kategorie platí pro všechny její kanály.
- **Upravit pravidlo:** vyberte již nastavený kanál.
- **Odebrat pravidlo:** zvolte režim „**Smazat**“.

Pravidla se sčítají: přípona, kterou žádné pravidlo nejmenuje, projde všemi pravidly. Pokud stejnou příponu jmenuje více pravidel, rozhoduje **to nejpřesnější**: kanál, pak kategorie, pak server. Například `.exe` povolený v jednom kanálu projde i přes blacklist serveru.

| | Zdarma | <PremiumTag /> |
|---|---|---|
| **Pravidla podle kanálu** | 1 (první nastavený kanál) | 20 kanálů nebo kategorií |
| **Pravidlo kategorie** | Ne | Ano |

Bez Premium se nadbytečná pravidla uchovají, ale jsou neaktivní.

### Poškozené soubory {#files-disguised}

Soubor přejmenovaný tak, aby vypadal jako obrázek nebo video (`.exe` přejmenovaný na `.png`), se pozná: Discord ho neumí přečíst jako skutečný obrázek.

Whitelist ho odmítne vždy. Volba „**Vždy odmítat poškozené soubory**“ ho smaže i ve všech kanálech, i bez whitelistu.

### Sankce {#files-sanction}

Každý odmítnutý soubor se smaže spolu se svou zprávou. V položce „**Sankce za smazané zprávy**“ vyberte navíc sankci pro jeho autora, nebo „**Pouze smazání zprávy**“. Sankce se uplatní nejvýše jednou za minutu na člena.

Každá smazaná zpráva se zapíše do vašich [moderačních logů](./moderation.mdx#logs) se souborem, kanálem a příponou, které ji způsobily. Sankce se objeví v [historii sankcí](./sanctions.mdx) s důvodem „Soubor se zakázanou příponou“.

### Výjimky {#files-ignored}

V dolní části obrazovky klikněte na „**Upravit**“ vedle položky „**Výjimky**“ a vyberte role a členy, jejichž soubory projdou vždy, nejvýše 25 pro každý výběr. U kanálu mu raději dejte [jeho vlastní pravidlo](#files-channels).

## <BotIcon name="Search" />Odkazy {#links}

Obrazovka **Odkazy** sdružuje vše, co se týká odkazů ve zprávách. Jsou dva způsoby:

- **[Blokovat odkazy](#links-block)**: odmítnou se všechny odkazy kromě těch, které povolíte.
- **[Analyzovat odkazy](#links-scan)**: odkazy projdou a RaidProtect smaže jen ty problematické.

Můžete zapnout obojí: analýza pak zkontroluje, co blokování propustí (vyňaté role a kanály, povolené domény). Pro obojí platí jediný seznam [povolených domén](#links-domains).

<SettingsPath to={['Ochrana', 'Automod', 'Odkazy']} />

<Settings start="links" />

### Blokovat odkazy {#links-block}

Discord odmítne každou zprávu s odkazem ještě před odesláním, kromě odkazů na vaše [povolené domény](#links-domains) a [weby s GIFy](#links-gifs).

Je to [hotové pravidlo](#rules-catalog) „**Odkazy**“ ze Zpráv: má stejná nastavení (výjimky, zpráva pro autora, sankce) a odešle se do Discordu po kliknutí na „**Uložit**“.

#### GIFy {#links-gifs}

GIF vybraný v Discordu je ve skutečnosti odkaz. Pravidlo proto propouští **Tenor**, **Klipy**, **Giphy** a **Imgur**. Chcete-li některý z těchto webů zablokovat, odškrtněte ho v položce „**Povolené weby s GIFy a obrázky**“ a uložte.

### Analýza odkazů {#links-scan}

RaidProtect sleduje každý odeslaný odkaz až do cíle, i zkrácený nebo napsaný bez `https://`, a porovnává ho se seznamy škodlivých webů. Kontrolují se i upravené zprávy. Analýza je ve výchozím stavu vypnutá.

<SettingsPath to={['Ochrana', 'Automod', 'Odkazy', 'Analýza odkazů']} />

1. Zapněte analýzu přepínačem vpravo nahoře.
2. V části „**Mazané odkazy**“ zaškrtněte, co má RaidProtect mazat.
3. V části „**Akce**“ vyberte, co se stane dál.

<Settings start="linkScan" />

| Typ odkazu | Co zahrnuje | Na začátku |
| --- | --- | --- |
| **Nebezpečné odkazy** | Phishing, podvod, virus nebo IP logger, který zaznamenává IP adresu členů. | Mažou se |
| **Podezřelé odkazy** | Napodobují známý web nebo se podivně přesměrovávají. Bez důkazu: web může být poctivý. | Nahlásí se |
| **Stránky pro dospělé** | Pornografie a erotika. | Projdou |
| **Šokující stránky (gore)** | Skutečné násilí, zranění. | Projdou |
| **Hazard** <PremiumTag /> | Online kasina a sázení. | Projdou |
| **Seznamky** <PremiumTag /> | Tinder, Badoo, Meetic a další seznamky. | Projdou |
| **Pirátství** <PremiumTag /> | Nelegálně sdílené filmy, seriály, hry a software. | Projdou |
| **Zkrácené odkazy a přesměrování** <PremiumTag /> | bit.ly a další, nebo odkaz, který vede na jiný web. | Projdou |

- Nebezpečný nebo podezřelý odkaz, který **odškrtnete**, se vašemu týmu stále hlásí.
- Weby pro dospělé a šokující weby zůstávají povolené v **kanálech 18+**.
- **Zkrácený odkaz** se vždy sleduje: pokud vede na nebezpečný web, zachází se s ním jako s nebezpečným odkazem, i bez Premium.

### Akce {#links-action}

Akce platí pro všechny zaškrtnuté odkazy:

- „**Jen smazání zprávy**“: zpráva zmizí, bez sankce.
- „**Smazat a poslat upozornění**“: zpráva zmizí a váš tým zvolí sankci z [upozornění](#links-alerts).
- **Sankce**: zpráva zmizí a autor je automaticky sankcionován, na dobu, kterou zvolíte. Člen dostane nejvýše jednu sankci za minutu.

Autor smazané zprávy se to dozví v kanálu z krátké zprávy, která po 8 sekundách zmizí. Vypnout ji můžete v části „**Upozornění**“.

### Upozornění {#links-alerts}

Každé upozornění je [nahlášení](./reports.md): ukazuje odkaz, adresu, na kterou vede, a důvod. Váš tým ho převezme a pak může:

- zvolit sankci;
- smazat zprávu tlačítkem „**Smazat zprávu**“ (oprávnění **Spravovat zprávy**);
- příště tento web propustit tlačítkem „**Povolit tuto doménu**“ (oprávnění **Spravovat server**).

Upozornění chodí do vašeho [kanálu pro nahlášení](./reports.md#config-channel), nebo do moderačních logů, pokud žádný nemáte. Kliknutím na „**Upravit**“ vedle položky „**Upozornění**“ vyberete jiný kanál, roli ke zmínění, nebo že se nemá zmiňovat nikdo. Zmínka se odešle nejvýše jednou za 5 minut.

### Povolené domény {#links-domains}

Stejný seznam platí pro blokování i pro analýzu, včetně subdomén. Domény pište jako `priklad.cz`, jednu na řádek nebo oddělené čárkami. Každá změna se projeví hned.

Analýza povolenou doménu nikdy nesmaže, ale zůstává ostražitá:

- pokud je na seznamu škodlivých webů, dostanete upozornění;
- pokud přesměrovává na jiný web, kontroluje se cíl.

**Limity:** 25 domén, 100 s <PremiumTag />.

### Pozvánky {#links-invites}

Pozvánky Discordu se nastavují v části [Jiné servery](#servers) a obrazovka Odkazy připomíná, co se s nimi děje. Když je zapnuté „**Blokovat odkazy**“:

- pokud je Jiné servery třídí podle seznamu, blokování je propustí a rozhodují vaše seznamy;
- jinak se blokují jako ostatní odkazy.

Volba „**Blokovat také pozvánky**“ v pravidle Odkazy je odmítne všechny, i ty, které vaše seznamy přijímají.

### Otestovat odkaz {#links-test}

Dole na obrazovce analýzy klikněte na „**Otestovat odkaz**“ a vložte adresu: RaidProtect ji projde a řekne vám, co by s ní udělal, aniž by cokoli smazal.

### Výjimky {#links-ignored}

Ve výchozím stavu analýza nekontroluje váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) ani boty. V části „**Výjimky**“ můžete:

- zahrnout je, kromě vlastníka serveru;
- vybrat kanály, role a členy, jejichž odkazy projdou vždy.

Bot se nikdy nesankcionuje, maže se jen jeho zpráva.

### Rozšířená nastavení <span className="badge-premium">Premium</span> {#links-advanced}

S <PremiumTag /> má každý typ odkazu vlastní akci: nahlásit, smazat, smazat a upozornit, nebo smazat a sankcionovat. Zvolíte také témata povolená v kanálech 18+.

## <BotIcon name="Custom" />Zprávy {#rules}

Pravidla **Zpráv** blokují slova, regexy (textové vzory) nebo [hotová pravidla](#rules-catalog) RaidProtectu. Stejně jako [Filtry Discordu](#discord) procházejí AutoModem Discordu: zpráva se zablokuje ještě před odesláním.

Discord přijímá jen **6 pravidel pro slova na server**. RaidProtect do nich vloží všechna vaše pravidla, nejvýše **25 pravidel**. „**Místo v Discordu**“ ukazuje, kolik ze 6 se používá, včetně pravidel jiných správců nebo jiných botů. S <PremiumTag /> RaidProtect pravidla, která se tam nevejdou, [uplatňuje sám](#rules-raidprotect).

<SettingsPath to={['Ochrana', 'Automod', 'Zprávy']} />

<Settings start="contentRules" />

### Přidání pravidla {#rules-add}

Typ pravidla vyberte v nabídce „**Přidat pravidlo…**“:

| Typ | Co pravidlo blokuje |
| --- | --- |
| **Seznam slov** | Zprávy, které obsahují některé ze slov nebo výrazů, jedno na řádek. |
| **Regex** | Zprávy, ve kterých některý z regexů najde shodu, jeden regex na řádek. Jen pro zkušené: špatně napsaný regex blokuje běžné zprávy. |
| **Zmínky** | Zmínky členů a rolí napsané ve zprávě: všechny kromě vybraných, nebo jen vybrané. |
| **Hotové pravidlo** | Viz [Hotová pravidla](#rules-catalog). |

- **Zástupné znaky:** `slovo*` blokuje vše, co začíná na „slovo“, `*slovo*` vše, co ho obsahuje.
- **Slova a regexy dohromady:** pravidlo pro slova může dostat i regexy a naopak. Jeho obrazovka má řádek „**Blokovaná slova**“ a řádek „**Regex**“ a zprávu zablokuje, jakmile některý z nich něco najde.
- **Zmínky:** ping odpovědi projde vždy a `@everyone` a `@here` se netýkají.
- **Příklad:** doporučujeme zprávu k zablokování, kvůli [kontrolám](#rules-checks).

Nad 25 pravidel pro zprávy musíte jedno smazat, než přidáte další.

<details>
<summary>Limity pravidel a syntaxe regexů</summary>

| Položka | Limit |
| --- | --- |
| **Blokovaná slova** | 1 000 na pravidlo, každé nejvýše 60 znaků |
| **Regex** | 10 na pravidlo, každý nejvýše 260 znaků |
| **Členové a role pravidla Zmínky** | 25 členů a 25 rolí |
| **Povolená slova** | 100 na pravidlo, každé nejvýše 60 znaků |
| **Výjimky** | 25 rolí a 25 kanálů nebo kategorií |
| **Příklady** | 10 zpráv k zablokování a 10 k propuštění |

Regexy se píší v dialektu Discordu (Rust): bez předvídání a zpětného pohledu a bez zpětných odkazů. Nejdřív je vyzkoušejte na [regex101](https://regex101.com/?flavor=rust). Regex, který by Discord odmítl, se ohlásí před uložením i s problematickou částí.

</details>

### Hotová pravidla {#rules-catalog}

RaidProtect tato pravidla píše a udržuje za vás:

| Pravidlo | Co blokuje |
| --- | --- |
| **Nativní emoji** | Emoji Unicode (😀, 🎉…), včetně vlajek. Vlastní emoji serverů projdou, stejně jako ta, která přidáte do „**Povolená emoji**“. |
| **Povolená písma** | Zprávy psané jiným písmem než vybranými (latinka, cyrilice, řecké písmo, hebrejské, arabské, korejské, japonské, čínské, thajské, indické). Číslice, interpunkce a emoji projdou vždy. |
| **Zalgo** | Text přetížený navršenými diakritickými znaménky, který přetéká do sousedních zpráv. |
| **Neviditelné znaky** | Neviditelné mezery, kterými se obcházejí filtry nebo posílají prázdné zprávy. |
| **Odkazy** | Zprávy, které obsahují odkaz, včetně skrytých odkazů a odkazů napsaných bez `https://` na nejčastější koncovky domén podvodů (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Pozvánky** | Všechny pozvánky Discordu kromě vlastní adresy vašeho serveru. |
| **Formátování** | Vybrané formátování: velké nadpisy, malý text, citace, seznamy, bloky kódu, spoilery, skryté odkazy. |

Dvě z těchto pravidel se zapínají i jinde v Automodu:

- **Odkazy**, z obrazovky [Odkazy](#links-block). Řídí se vašimi [povolenými doménami](#links-domains) a propouští [GIFy](#links-gifs), pokud neodškrtnete jejich web.
- **Pozvánky**, s režimem „**Všechny odmítnuty**“ v části [Jiné servery](#servers-working).

Když má pravidlo novou verzi, řádek „**Verze**“ to oznámí. Bez Premium klikněte na „**Aktualizovat**“. S <PremiumTag /> se pravidlo samo přepne na poslední verzi.

### Nastavení pravidla {#rules-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte:

| Nastavení | Účinek |
| --- | --- |
| „**Povolená slova & Výjimky**“ | Slova, role a kanály, které pravidlo propouští. |
| „**Název, zpráva a důvod**“ | Název pravidla, zpráva zobrazená autorovi zablokované zprávy místo zprávy Discordu a důvod připojený k sankcím. |
| „**Sankce**“ | Sankce RaidProtectu udělená, když pravidlo zprávu zablokuje. Nové pravidlo začíná timeoutem na 10 minut. „**Žádná, jen blokace zprávy**“ nesankcionuje. |
| „**Příklady**“ | Zprávy, které má pravidlo blokovat, a podobné zprávy, které má propustit. Když se zablokuje zpráva k propuštění, obrazovka uvede slovo nebo regex, který ji způsobil. |

- **Povolená slova:** nikdy pravidlo nespustí, ani když obsahují blokované slovo. Zástupné znaky `*` jsou povolené. Pravidla Zalgo, Neviditelné znaky a Formátování je nemají.
- **Výjimky:** vyberte role a kanály nebo kategorie, od každého nejvýše 25. Kategorie zahrnuje všechny své kanály. Jednotlivého člena vyjmout nelze. Discord přijímá 20 rolí na pravidlo: nad tento počet musí pravidlo [uplatňovat RaidProtect](#rules-raidprotect).
- **Vlastní zpráva pravidla:** stojí ho jedno ze 6 pravidel Discordu, které sdílí jen s pravidly se stejnou zprávou.
- **Více pravidel na stejnou zprávu:** uplatní se nejtěžší sankce.

### Kde se pravidlo uplatňuje {#rules-placement}

Pod popisem pravidla to říká jeden řádek:

- „**Discord, pravidlo „Zprávy“**“: uplatňuje ho Discord.
- „**RaidProtect**“: uplatňuje ho RaidProtect, s <PremiumTag />.
- „**Neuplatňuje se**“ s důvodem: 6 pravidel Discordu je obsazeno, příliš mnoho výjimek, nebo vzor, který Discord neumí přečíst.

Když je všech 6 pravidel Discordu obsazeno, místa dostanou nejstarší pravidla. Bez Premium to seznam oznámí: vypněte pravidlo, které počká, a jeho místo se při uložení vrátí dalšímu.

### Pravidla uplatňovaná RaidProtectem <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Pravidlo, které se do Discordu nevejde, uplatňuje RaidProtect, se stejnými slovy, stejnými výjimkami a stejnou sankcí. Platí to, když:

- je všech 6 pravidel Discordu pro slova obsazeno;
- pravidlo vyjímá více než 20 rolí;
- Discord neumí přečíst jeho vzor;
- má [profilové pravidlo](#profile-raidprotect) vlastní výjimky nebo profilové pravidlo serveru patří správci či jinému botovi.

Discord zablokuje zprávu ještě před odesláním. RaidProtect ji smaže hned po odeslání a kontroluje i upravené zprávy. Členů s oprávněním **Administrátor** nebo **Spravovat server** se pravidla nikdy netýkají, stejně jako u Discordu.

„**Rozpočet provádění**“ nahoře v seznamu ukazuje, kolik už tato pravidla využívají. Pravidlo, které by ho překročilo, se odmítne: odlehčete ho nebo vypněte jiné. Pokud je pravidlo příliš náročné ke kontrole, RaidProtect ho vypne a jeho obrazovka to uvede: upravte jeho vzor, aby se znovu spustilo.

Pokud server o Premium přijde, tato pravidla zůstanou uložená, ale už se neuplatňují.

</PremiumCard>

### Kontroly před uložením {#rules-checks}

Před uložením RaidProtect každé pravidlo otestuje:

- **Na vašich příkladech**, při každé úpravě: musí blokovat zprávy k zablokování a propouštět ostatní.
- **Na běžných zprávách a přezdívkách** v několika jazycích. Pokud by blokovalo jejich znatelnou část, RaidProtect vás upozorní s příklady a nad určitou mez odmítne uložení.
- **Vůči ostatním pravidlům**: pravidlo, které by blokovalo všechny zprávy, nebo které už existuje dvakrát, se odmítne.

Pravidlo k opravě uložení znemožní: obrazovka řekne které a proč.

### Uložení {#rules-save}

Změny zůstávají čekající, dokud nekliknete na „**Uložit**“: pak se do Discordu odešlou najednou. „**Zahodit změny**“ se vrátí k poslední uložené verzi. Obrazovka Automodu připomíná neuložené změny a kdo je provedl.

:::warning
RaidProtect potřebuje oprávnění **Spravovat server**, aby mohl vytvářet svá pravidla AutoModu, a **Časově omezit členy**, aby mohl udělovat timeouty.
:::

### Pravidla jiných správců {#rules-adopt}

RaidProtect neupravuje pravidla slov vytvořená administrátorem nebo jiným botem. Jsou uvedena v „**Pravidla jiných správců**“.

Vyberte pravidlo v „**Převzít pravidlo…**“ a spravujte ho z RaidProtectu: stane se jedním pravidlem se svými slovy, regexy, výjimkami a zprávou a původní se smaže po vytvoření pravidel RaidProtectu.

Pokud pro převzaté pravidlo v Discordu není místo, obrazovka upozorní, že původní se smaže bez náhrady: uvolněte mu místo, nebo ho odeberte, aby původní zůstalo.

## <BotIcon name="Invite" />Jiné servery {#servers}

Filtr **Jiné servery** řídí všechno, co odkazuje na jiné servery Discord: **pozvánky**, **přeposlané zprávy**, **odkazy na kanály** a **odkazy na události**, a také **tagy serverů** zobrazené vašimi členy. Blokuje divokou reklamu a konkurenční nebo škodlivé servery, aniž by se dotkl vašich partnerů.

### Jak to funguje? {#servers-working}

Tři chování se nastavují zvlášť:

| Chování | Co se stane při odmítnutí |
|---|---|
| **Pozvánka** | Zpráva s pozvánkou se smaže. |
| **Přeposlaná zpráva nebo odkaz na kanál** | Zpráva přeposlaná z tohoto serveru nebo obsahující odkaz na jeden z jeho kanálů či událostí se smaže. |
| **Zobrazený tag serveru** | Člen je dán do **karantény** s [rolí Jail](./sanctions.mdx#jail). Zruší se, jakmile tag odebere. |

Každé se řídí jedním z těchto režimů:

| Režim | Účinek |
|---|---|
| „**Vypnuto**“ | Nic se nefiltruje. |
| „**Blacklist**“ | Servery ze seznamu se odmítnou, ostatní projdou. |
| „**Whitelist**“ | Projdou jen servery ze seznamu, všechny ostatní se odmítnou. |
| „**Všechny odmítnuty**“, jen pro pozvánky | Discord odmítne každou pozvánku před odesláním, bez ohledu na vaše seznamy. Je to [hotové pravidlo](#rules-catalog) „**Pozvánky**“. |

**Co se čte.** Počítají se i odkazy na pozvánky `ptb.` a `canary.`. Čtou se pozvánky ukryté v embedu, komponentě nebo přeposlané zprávě, stejně jako dodatečně upravené zprávy.

**Co projde vždy.** Váš vlastní server, jakoukoli jeho pozvánkou, a pozvánky a tagy serverů RaidProtectu. Váš tým (oprávnění **Spravovat server** nebo **Spravovat zprávy**) se nikdy netýká.

### Nastavení {#servers-config}

<SettingsPath to={['Ochrana', 'Automod', 'Jiné servery']} />

Zapněte filtr přepínačem vpravo nahoře a pak vyberte režim pro každé chování.

<Settings start="serverRefs" />

:::tip
Chcete-li povolit jen pozvánky svých partnerů, nastavte „**Pozvánka**“ na „**Whitelist**“ a přidejte své partnery do whitelistu. Prázdný whitelist odmítne všechny pozvánky na jiné servery.
:::

### Seznamy serverů {#servers-lists}

<SettingsPath to={['Ochrana', 'Automod', 'Jiné servery', 'Seznamy']} />

Tato obrazovka shrnuje shora dolů blacklist a její dva [přepínače](#servers-switches), whitelist a její dva přepínače a pak [pozvánky od přátel a do skupin](#servers-private). Každý seznam má svůj výběr, „**Blacklist**“ a „**Whitelist**“, s počtem serverů, které obsahuje.

1. Ve výběru seznamu zvolte „**Přidat servery**“.
2. Vložte jednu nebo více stále platných pozvánek (např. `discord.gg/priklad`), oddělených čárkami, mezerami nebo novými řádky.

RaidProtect z ní přečte název a identifikátor každého serveru. Samotný identifikátor se nepřijímá. Neplatná nebo prošlá pozvánka se ohlásí, aniž by blokovala ostatní. Server, který už je v druhém seznamu, se přesune.

Chcete-li servery odebrat, vyberte je ve výběru jejich seznamu.

**Limity:** 25 serverů na seznam, 50 s <PremiumTag />. Druhý výběr ukazuje pokračování seznamu nad 25 serverů. Bez Premium je zašedlý a oznamuje 25 míst navíc. Server, který se vrátí na bezplatný tarif, si své položky ponechá.

#### Přepínače seznamů {#servers-switches}

Čtyři přepínače doplňují seznamy, aniž by na nich zabíraly místo. Každý se čte jako položka svého seznamu: „**Zahrnout**“ ji přidá, „**Odebrat**“ ji odstraní.

| Přepínač | Seznam | Účinek na pozvánky |
|---|---|---|
| „**Servery 18+**“ | Blacklist | Odmítne pozvánky na server, který Discord označuje jako 18+. |
| „**Servery s méně než 1 000 členy**“ | Blacklist | Odmítne pozvánky na malé servery. |
| „**Ověřené servery**“ | Whitelist | Přijme pozvánky na server ověřený Discordem (značky, vydavatelé, tvůrci) a oficiální servery Discordu, například Discord Town Hall a Discord Developers. |
| „**Servery s více než 10 000 členy**“ | Whitelist | Přijme pozvánky na velké servery. |

Přepínače blacklistu fungují jen tehdy, když je „**Pozvánka**“ v režimu blacklist, a přepínače whitelistu jen v režimu whitelist. Přepínač bez účinku to uvádí pod svým názvem.

Přeposlané zprávy, odkazy na kanály a tagy nesou jen identifikátor serveru: prahy počtu členů a 18+ se jich netýkají. Ověřené servery naopak platí i pro ostatní chování nastavená na whitelist.

S <PremiumTag /> se oba prahy počtu členů dají upravit: tlačítko „**Nastavit**“ nahradí „**Zahrnout**“ a otevře okno, kde zaškrtnete přepínač a zadáte počet členů (až 1 000 000). Prázdné pole vrátí výchozí hodnotu, 1 000 pro malé servery a 10 000 pro velké.

#### Pozvánky od přátel a do skupin <span className="badge-premium">Premium</span> {#servers-private}

Pozvánka od přítele nebo do soukromé skupiny nevede na žádný server. Dole na obrazovce seznamů výběr „**Pozvánky od přátel a do skupin**“ určuje jejich osud zvlášť, jakmile režim „**Pozvánka**“ není „**Vypnuto**“:

- „**Řídit se seznamem**“ *(výchozí)*: při blacklistu projdou, při whitelistu se smažou.
- „**Vždy povoleny**“: přijmou se bez ohledu na seznam.
- „**Vždy smazány**“: smažou se bez ohledu na seznam.

Bez Premium se vždy řídí seznamem.

### Sankce {#servers-sanction}

Každá odmítnutá zpráva se smaže. V položce „**Sankce za smazané zprávy**“ vyberte navíc sankci pro jejího autora, nebo „**Pouze smazání zprávy**“. U timeoutu, jailu nebo banu zvolte také jeho délku.

Sankce se uplatní nejvýše jednou za minutu na člena: člen, který vloží několik pozvánek za sebou, je sankcionován jen jednou.

Pokud už zprávu zablokoval [AutoMod Discordu](./anti-spam.mdx#automod), není co mazat: naši sankci uplatníme, jen pokud je přísnější než ta od Discordu.

### Výjimky {#servers-ignored}

Obrazovka „**Výjimky**“ sdružuje, co filtr propouští vždy, nejvýše 25 pro každý výběr. Dotčené zprávy se nemažou ani nesankcionují:

- „**Ignorované kanály a kategorie**“: všechny zprávy z těchto kanálů, jejich vláken a kanálů těchto kategorií. Například kanál pro partnerství. Lze vybrat i kanály oznámení a fóra.
- „**Ignorované role**“: všechny zprávy člena, který má některou z těchto rolí.
- „**Ignorovaní členové**“: všechny zprávy těchto členů. Praktické pro člena týmu, který zveřejňuje pozvánky vašich partnerů a nemá oprávnění Spravovat zprávy.

Kontrola **zobrazeného tagu serveru** zůstává v ignorovaných kanálech aktivní: míří na člena, ne na kanál, do kterého píše.

### Logy {#servers-logs}

Každá sankce a každá karanténa se zapíše do vašich [moderačních logů](./moderation.mdx#logs) s dotčeným serverem a kanálem. Zpráva smazaná bez sankce („**Pouze smazání zprávy**“) se také zapíše.

Sankce se objeví v [historii sankcí](./sanctions.mdx) s jedním z těchto důvodů:

- „Pozvánka na server zamítnuta“;
- „Pozvánka od přítele nebo do skupiny zamítnuta“ <PremiumTag />;
- „Přeposlaná zpráva nebo odkaz na kanál serveru zamítnuty“;
- „Tag serveru zamítnut“.

## <BotIcon name="User" />Profily členů {#profile}

Pravidla **Profilů členů** zachytí problematická jména: symboly, které člena posunou na začátek seznamu členů, stylizovaná písmena, jiná písma, nebo slova a regexy podle vašeho výběru.

Člen je **dán do karantény Discordem**: dokud jeho jméno odpovídá, nemůže psát, reagovat ani se připojit do hlasového kanálu. Karanténa se zruší, jakmile si jméno změní.

Discord přijímá jen **jedno pravidlo profilu na server**, s nejvýše 10 regexy a 1 000 slovy. RaidProtect do něj vloží všechna vaše pravidla profilu, nejvýše **10 pravidel**: „**Pravidlo profilu v Discordu**“ ukazuje využité místo. S <PremiumTag /> RaidProtect ta, která se tam nevejdou, [uplatňuje sám](#profile-raidprotect).

<SettingsPath to={['Ochrana', 'Automod', 'Profily členů']} />

<Settings start="profileRules" />

### Přidání pravidla {#profile-add}

Typ pravidla vyberte v nabídce „**Přidat pravidlo…**“:

| Typ | Co pravidlo zachytí |
| --- | --- |
| **Seznam slov** | Jména, která obsahují některé ze slov. Stejné limity a stejné zástupné znaky jako u [zpráv](#rules-add). |
| **Regex** | Jména, ve kterých některý z regexů najde shodu. Nejvýše 10, v dialektu Discordu. |
| **Hoisting** | Jména, která začínají symbolem (`!`, `.`, `(`…), aby se posunula na začátek seznamu členů. |
| **Speciální znaky ve jménu** | Jména ve stylizovaných písmenech (𝓐, Ⓐ, Ａ, ᴀ), která unikají vyhledávání a filtrům. |
| **Povolená písma ve jménu** | Jména v jiném písmu než vybraných (latinka, cyrilice, řečtina, hebrejština, arabština, korejština, japonština, čínština, thajština, indická písma). Číslice, interpunkce a emoji projdou vždy. |

Poslední tři jsou hotová pravidla, která RaidProtect udržuje stejně jako ta pro [zprávy](#rules-catalog).

### Vyjmuté role a role pro přejmenování {#profile-common}

Dvě nastavení platí pro všechna vaše pravidla profilu. Vybírají se nahoře na obrazovce „**Profily členů**“:

| Nastavení | Účinek |
| --- | --- |
| „**Vyjmuté role**“ | Jejich členové nejsou kvůli jménu nikdy dáni do karantény. Nejvýše 20 rolí. |
| „**Role pro přejmenování**“ | Dává se členům v karanténě a odebere se, jakmile je jejich jméno opravené. S oprávněním **Změnit přezdívku** si jméno mohou opravit sami. „**Vytvořit jeden za mě**“ vytvoří roli, která má jen toto oprávnění. |

:::warning
K přidělení role pro přejmenování potřebuje RaidProtect oprávnění **Spravovat role** a jeho role musí být nad rolí pro přejmenování. Role s moderátorskými oprávněními nebo spravovaná integrací se nikdy nepřidělí. Obrazovka upozorní, pokud je nějaký problém.
:::

### Nastavení pravidla {#profile-settings}

Klikněte na pravidlo v „**Upravit pravidlo…**“ a nastavte jeho název, důvod, povolená slova a u pravidla pro slova nebo regexy i příklady.

Pravidlo pro slova nebo regexy může k karanténě přidat i „**Sankci navíc**“, s důvodem jako motivem. „**Žádná, jen karanténa**“ nesankcionuje. Hotová pravidla dávají jen do karantény, bez sankce.

Profilová pravidla procházejí stejnými [kontrolami](#rules-checks) a stejným [uložením](#rules-save) jako pravidla pro zprávy.

### Automatické přejmenování <span className="badge-premium">Premium</span> {#profile-rename}

S <PremiumTag /> může RaidProtect opravit přezdívku člena v karanténě sám, čímž karanténu zruší. Přepínač „**Automatické přejmenování**“ je na obrazovce každého ze tří hotových pravidel:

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

S <PremiumTag /> může mít pravidlo profilu vlastní vyjmuté role navíc k těm, které platí pro všechna pravidla: klikněte na „**Upravit**“ vedle „**Povolená slova & Výjimky**“ na obrazovce pravidla. Discord to neumí, takže RaidProtect toto pravidlo uplatňuje sám, stejně jako ta, která se nevejdou do pravidla profilu Discordu.

Jméno členů se kontroluje při příchodu a při každé změně. Odmítnuté jméno dá člena do karantény s [rolí Jail](./sanctions.mdx#jail) a ta se zruší, jakmile jméno přestane vadit. Bez nastavené role Jail tato pravidla nikoho do karantény nedají: obrazovka to uvádí.

### Profilové pravidlo správce {#profile-adopt}

Pokud pravidlo profilu serveru už vytvořil administrátor nebo jiný bot, zabírá jediné místo: vaše pravidla se tam nevejdou, dokud existuje. S <PremiumTag /> je [RaidProtect přesto uplatňuje](#profile-raidprotect).

Chcete-li ho převzít, vyberte ho v „**Převzít pravidlo…**“:

- jeho slova a regexy se stanou vašimi pravidly;
- jeho vyjmuté role se stanou vyjmutými rolemi všech vašich pravidel profilu;
- původní se smaže při uložení, těsně před vytvořením pravidla RaidProtectu.

## <BotIcon name="Discord" />Filtry Discordu {#discord}

**Filtry Discordu** jsou tři filtry AutoModu Discordu, nastavované z RaidProtectu. Discord je uplatňuje sám: zpráva se zablokuje ještě před odesláním a nikdo ji neuvidí.

- **Spam zmínek**: blokuje zprávu, která zmiňuje příliš mnoho členů a rolí najednou.
- **Spam**: blokuje zprávy, které Discord rozpozná jako spam. Co je spam, rozhoduje sám Discord.
- **Označená slova**: blokuje slova ze seznamů, které Discord udržuje.

<SettingsPath to={['Ochrana', 'Automod', 'Filtry Discordu']} />

Vyberte filtr a zapněte ho jeho přepínačem. Filtr, který jste nikdy nenastavili, začíná vypnutý. RaidProtect potřebuje oprávnění **Spravovat server**, aby mohl vytvářet a upravovat pravidla AutoModu Discordu.

### Spam zmínek {#discord-mentions}

- „**Zmínky na zprávu**“: vyberte nejvýše 5, 10, 15, 20, 30 nebo 50 zmínek na zprávu (výchozí je 20) nebo klikněte na „**Vlastní**“ pro libovolné číslo od 1 do 50. Každý člen a každá role se počítají jednou.
- „**Detekce nájezdů zmínek**“: Discord rozpozná i zmínky rozeslané v dávce přes více zpráv. Ve výchozím stavu je zapnutá.

### Označená slova {#discord-words}

- „**Seznamy Discordu**“: zaškrtněte seznamy, které se mají blokovat, „**Vulgarismy**“, „**Sexuální obsah**“ a „**Urážky a nadávky**“. Poslední dva jsou zaškrtnuté ve výchozím stavu.
- „**Povolená slova**“: slova, která se nikdy neblokují, ani když jsou v seznamu. Jedno slovo na řádek nebo oddělená čárkami, nejvýše 60 znaků na slovo a nejvýše 1 000 slov. Zástupné znaky `*` z Discordu jsou povolené.
- „**Nejčastěji blokovaná slova**“ <PremiumTag />: 20 slov ze seznamů Discordu, která za posledních 30 dní zablokovala nejvíc zpráv. Vyberte je v „**Povolit**“, aby se přidala k vašim povoleným slovům. RaidProtect si uchová jen slovo, nikdy zprávu.

#### Slova povolená RaidProtectem {#discord-allowed-words}

Seznamy Discordu chybně blokují některá slova v jazyce serveru. Volba „**Slova povolená RaidProtectem**“ je propustí: ve francouzštině jeden seznam povoluje „retard“ a všechny jeho tvary. Zaškrtněte ji v okně povolených slov.

RaidProtect tyto seznamy aktualizuje: s <PremiumTag /> se přepnou na poslední verzi, bez Premium po kliknutí na „**Aktualizovat pravidla**“.

### Společná nastavení {#discord-common}

Každý filtr má svá vlastní nastavení:

| Nastavení | Účinek |
|---|---|
| „**Výjimky**“ | Role (nejvýše 20) a kanály nebo kategorie (nejvýše 25), které filtr nechá projít. Kategorie zahrnuje všechny své kanály. Discord neumožňuje vyjmout jednotlivého člena. |
| „**Zpráva pro autora**“ | Zpráva, kterou Discord zobrazí autorovi blokované zprávy. Nechte prázdné, aby se nezobrazila žádná. |
| „**Kanál upozornění**“ | Kanál, kam Discord zveřejní upozornění s blokovanou zprávou. Bez kanálu se upozornění neposílá. |
| „**Sankce**“ | Sankce RaidProtectu udělená, když Discord zprávu zablokuje: varování, timeout (ve výchozím stavu 10 minut), jail, vyhození, softban nebo ban. „**Žádná, jen blokace zprávy**“ nesankcionuje. |

Změny se do Discordu odešlou při uložení.

### Pravidla již vytvořená v Discordu {#discord-existing}

Discord přijímá jen jeden filtr od každého typu na server. Pokud jste některý již nastavili v nastavení serveru, RaidProtect ho převezme s jeho nastavením a názvem: upraví ho, nikdy ho nenahradí.

## Časté dotazy {#faq}

### Jak zablokovat odkazy na svém serveru Discord?

V `/settings` > Ochrana > Automod > Odkazy zapněte „**Blokovat odkazy**“, přidejte své [povolené domény](#links-domains) a uložte. Chcete-li odkazy propouštět a mazat jen ty nebezpečné, zapněte místo toho [analýzu odkazů](#links-scan).

### Jak zakázat slova na Discordu?

V `/settings` > Ochrana > Automod > Zprávy přidejte pravidlo „**Seznam slov**“, napište jedno slovo na řádek a uložte. Discord pak zprávu zablokuje před odesláním. U urážek a sexuálního obsahu můžete zapnout i hotové seznamy Discordu v části [Označená slova](#discord-words).

### Jak zablokovat pozvánky na jiné servery Discordu?

Zapněte filtr [Jiné servery](#servers) a nastavte „**Pozvánka**“ na „**Všechny odmítnuty**“: Discord pak odmítne každou pozvánku před odesláním. Chcete-li některé servery propustit, zvolte „**Whitelist**“ a přidejte je do seznamu.

### Jaký je rozdíl mezi AutoModem Discordu a Automodem RaidProtectu?

AutoMod Discordu je součástí Discordu a zprávu zablokuje před odesláním. Automod RaidProtectu tyto filtry nastavuje za vás a přidává vlastní: podvodné obrázky, přípony souborů, analýzu odkazů a třídění pozvánek. RaidProtect pak zprávu smaže hned po odeslání.

### Proč AutoMod zprávu neblokuje?

Discord nikdy nemíří na členy s oprávněním Administrátor nebo Spravovat server: vyzkoušejte to s účtem bez těchto oprávnění. Pak ověřte, že jste klikli na „**Uložit**“, že role nebo kanál není ve výjimkách a že pravidlo není označené „[**Neuplatňuje se**](#rules-placement)“.

### Je Automod RaidProtectu zdarma?

Ano, všechny filtry se používají zdarma. [Premium](/premium) přidává hlavně vyšší limity (domény, servery, pravidla na kanál), další typy odkazů ke smazání, automatické přejmenování a pravidla, která se nevejdou do Discordu.

### Mohou moji partneři dál sdílet svou pozvánku?

Ano. Přidejte je do whitelistu filtru Jiné servery nebo je nechte mimo blacklist. Můžete také [ignorovat kanál](#servers-ignored), kde zveřejňujete partnerství.

### Co se stane, když člen odebere zakázaný tag?

Jeho karanténa se zruší automaticky.

### Filtrují se moderátoři?

Ne. Členové, kteří mají oprávnění Spravovat server nebo Spravovat zprávy, se filtru Jiné servery nikdy netýkají.
