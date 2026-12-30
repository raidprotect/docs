---
title: "Uvítací zpráva na Discordu a automatické role"
heading: "Příchody: uvítejte a filtrujte nové členy"
sidebar_label: Příchody a uvítání
description: "Přivítejte nové členy svého Discord serveru zprávou a kartou, dejte jim automatickou roli a odfiltrujte čerstvě vytvořené účty."
keywords: ["uvítání", "uvítací zpráva", "rozloučení", "autorole", "automatická role", "stáří účtu", "nové účty", "profilový obrázek"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Nový člen, který přijde na váš Discord server, by měl mít pocit, že ho tu čekali, a dostat správnou roli, aniž by se o to musel někdo z týmu starat. RaidProtect mu pošle **uvítací zprávu** s kartou na jeho jméno a přidělí mu **automatické role**. Kontroluje také přidané **boty** a drží stranou **účty vytvořené jen pro tuto příležitost**, které se často používají při [raidech](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**K čemu to je:** přivítat každého nového člena, přidělit mu role a odmítnout příliš nové účty.
- <BotIcon name="Time" />**Ve výchozím stavu:** žádná uvítací zpráva, dokud nevyberete kanál.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Příchody']} />, vedle [captchy](./captcha.md) a [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Co se stane, když přijde nový člen? {#working}

RaidProtect nejdřív zkontroluje účet a pak ho přivítá. Odmítnutý účet tedy nedostane ani automatickou roli, ani uvítací zprávu.

1. **Zkontroluje příchod.** Uplatní se [režim raidu](./raid-mode.md#action), [minimální stáří účtu](#minage) a pak [captcha](./captcha.md), pokud jsou zapnuté.
2. **Přivítá člena.** Po přijetí člen dostane své [automatické role](#autorole) a [uvítací zprávu](#welcome-message).

## <BotIcon name="ChannelText" />Uvítací zpráva {#welcome-message}

Uvítací zpráva se odešle do vámi zvoleného kanálu, když je člen na serveru přijat. Obsahuje váš text, pokud jste nějaký napsali, a **uvítací kartu** vytvořenou pro každého člena: jeho avatar, „Vítejte na“ a název serveru a jeho pořadové číslo člena, bez započtení botů.

<Settings start="welcome" />

### Zapnutí uvítací zprávy {#welcome-config}

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Uvítací zpráva**“.
4. V „**Uvítací kanál**“ vyberte textový kanál, do kterého se zpráva odešle. Výběrem kanálu se zpráva zapne.

Uvítacím kanálem nemůže být kanál captchy, jailu, HoneyPotu ani DISCONu. Pokud se kanál smaže, nastavení se vyprázdní.

Vypínač vpravo nahoře na obrazovce uvítací zprávu zapíná nebo vypíná. Náhled zprávy se zobrazuje pod obrazovkou a při každé změně se aktualizuje.

Tlačítko „**Odebrat kanál**“, které se pod výběrem zobrazí, když je kanál vybrán, kanál odebere: zpráva se pak už veřejně neodesílá a zůstává aktivní jen uvítací karta z [Activity captchy](./captcha.md#activity).

:::info
Aby RaidProtect poznal boty, potřebuje oprávnění **Spravovat server**. Bez něj vás obrazovka uvítací zprávy upozorní a číslo na kartě i `{server.human_count}` počítají i boty.
:::

### Text a proměnné {#welcome-text}

<SettingsPath to={['Příchody', 'Uvítací zpráva', 'Obsah zprávy', 'Text']} />

Napište zprávu do pole „**Zpráva 1**“ (nejvýše 400 znaků na zprávu) a potvrďte. Nechte všechna pole prázdná, pokud chcete poslat jen kartu: zpráva pak odejde bez textu a karta a [tlačítka](#welcome-buttons) se zobrazí samy, bez barevného pruhu.

<SettingsModal name="welcomeText" />

**Více náhodně vybíraných zpráv:** vyplňte také „**Zpráva 2**“ a uvítání bude pestřejší. Každý příchozí dostane jednu z vyplněných zpráv, vybranou náhodně, a náhled na obrazovce ukazuje první z nich. Ve verzi zdarma máte 2 zprávy, s [Premium](/premium) 4 („**Zpráva 3 (Premium)**“ a „**Zpráva 4 (Premium)**“).

Dokud jste nikdy žádný text nenastavili, zpráva používá výchozí, „Vítejte `{user.mention}` na **`{server.name}`**! 🎉“, v jazyce serveru. Můžete použít tyto proměnné:

| Proměnná | Nahrazuje se |
|---|---|
| `{user.mention}` | Zmínka člena |
| `{user.name}` | Jeho uživatelské jméno |
| `{user.displayname}` | Jeho zobrazované jméno |
| `{user.id}` | Jeho [ID](../guides/id.mdx) |
| `{user.created}` | Datum vytvoření jeho účtu v relativním tvaru (například „před 3 lety“) |
| `{server.name}` | Název serveru |
| `{server.member_count}` | Počet členů serveru |
| `{server.human_count}` | Počet členů serveru bez botů |
| `{server.id}` | ID serveru |

:::tip
`{user.created}` pomáhá vašemu týmu na první pohled poznat účet vytvořený ten samý den, například: „Vítejte `{user.mention}`, účet vytvořen `{user.created}`.“
:::

### Vzhled {#welcome-look}

<SettingsPath to={['Příchody', 'Uvítací zpráva', 'Obsah zprávy', 'Vzhled']} />

Tlačítko „**Vzhled**“ otevře okno se dvěma nastaveními:

<SettingsModal name="welcomeLook" />

| Nastavení | Možnosti |
|---|---|
| „**Formát zprávy**“ | „**Embed**“ *(výchozí)*: klasický formát, text a karta v embedu. „**Komponenty V2**“: text, karta a tlačítka v jednom bloku, s novým rozložením Discordu. |
| „**Pozadí karty**“ | „**RaidProtect**“ *(výchozí)*: přechod RaidProtectu. „**Jednobarevné světlé**“ nebo „**Jednobarevné tmavé**“: jednobarevné pozadí bez přechodu. „**Vlastní barva**“ (<PremiumTag />): barva podle vašeho výběru, s výběrem barvy „**Barva pozadí (premium)**“. |

Bez Premium se vlastní barva neuloží, ostatní vaše volby ano.

### Volby {#welcome-mention}

<SettingsPath to={['Příchody', 'Uvítací zpráva', 'Možnosti']} />

Řádek „**Volby**“ shrnuje volby zprávy. Kliknutím na „**Nastavit**“ je změníte v okně:

<SettingsModal name="welcomeOptions" />

- „**Zmínit člena**“, ve výchozím stavu zaškrtnuto: zmínka člena upozorní, když se jeho uvítací zpráva odešle. Zmiňuje jen příchozí, nikdy `@everyone` ani role.
- „**Smazat uvítání, když člen brzy odejde**“, ve výchozím stavu nezaškrtnuto: pokud člen opustí server do 30 minut (do 24 hodin s [Premium](/premium)), jeho uvítací zpráva se smaže. Hromadné odchody, například po raidu, se zpracují společně.

### Tlačítka {#welcome-buttons}

<SettingsPath to={['Příchody', 'Uvítací zpráva', 'Spravovat tlačítka']} />

Pod zprávu můžete přidat tlačítka, která vedou do některého kanálu serveru, například „Přečíst pravidla“. Zvolte „**Přidat tlačítko**“, pojmenujte ho a vyberte kanál, na který má odkazovat.

Tlačítku můžete dát i **emoji**: standardní emoji, nebo emoji tohoto serveru (`<:nazev:id>`, `:nazev:` nebo jeho identifikátor). Neplatné emoji uložení nebrání: tlačítko se vytvoří bez emoji.

Chcete-li tlačítko upravit nebo smazat, vyberte ho ve stejném seznamu.

Pokud má váš server průvodce serverem (Server Guide) s akcemi, nabízí „**Spravovat tlačítka**“ také „**Přidat z průvodce serveru**“ („Převezme akce z vašeho průvodce serverem“). Okno „**Tlačítka z průvodce serveru**“ vypíše akce průvodce: každá zaškrtnutá akce se stane tlačítkem do svého kanálu, s jejím popiskem a emoji. Tlačítko, které pro stejný kanál už existuje, se nahradí. Celkový počet zůstává v níže uvedeném limitu: při jeho překročení se nic neuloží a zpráva uvede maximum.

**Limity:** 2 tlačítka ve verzi zdarma, 4 tlačítka ve verzi [Premium](/premium). Pokud Premium vyprší, zůstanou zobrazena jen první 2 tlačítka.

### Barva <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Dejte uvítací zprávě svou barvu: pruh vlevo i karta dostanou stejný odstín.

V části „**Obsah zprávy**“ klikněte na „**Barva**“ a vezměte barvu ze seznamu, nebo si zvolte vlastní přes „**Vlastní barva**“.

Bez výběru zpráva převezme barvu vašeho [přizpůsobeného bota](/premium), jinak výchozí barvu.

</PremiumCard>

### Nával a raidy {#welcome-raid}

- **Seskupování:** když přichází mnoho členů najednou, příchody se seskupí, aby nezaplavily kanál.
- **Pauza během raidu:** dokud je aktivní [režim raidu](./raid-mode.md) RaidProtectu nebo [Join Lock](./join-lock.mdx), neodesílá se žádná uvítací zpráva.

## <BotIcon name="Role" />Automatické role {#autorole}

Automatické role se přidělují každému novému členu hned po příchodu, nebo po úspěšném zvládnutí [captchy](./captcha.md), pokud je aktivní. Nahrazují dřívější automatickou roli captchy, jejíž nastavení se převzalo automaticky.

<SettingsPath to={['Příchody', 'Automatické role']} />

Vyberte jednu nebo více rolí. Chcete-li odebrat všechny automatické role, klikněte na „**Resetovat**“.

<Settings start="autorole" />

**Limity:** 3 role ve verzi zdarma, 10 rolí ve verzi [Premium](/premium).

**Vybírejte role bez oprávnění:** role přidělená při příchodu by neměla dávat žádnou moc. RaidProtect odmítne:

- role spravované integrací;
- role umístěné nad jeho rolí nebo nad vaší;
- role, které dávají moderátorské oprávnění;
- neověřenou roli captchy.

RaidProtect vás upozorní, pokud vybraná role později získá oprávnění. Když vybraná role nese odmítnutá oprávnění, chybové okno nabídne tlačítko „**Odebrat tato oprávnění**“ („**Opravit @role**“, pokud je rolí více), které je odebere za vás. Podmínky jsou stejné jako u [Role tagu](./tag-role.md): oprávnění **Spravovat role**, role umístěná výš a žádné oprávnění, které sami nemáte.

:::warning
Pokud váš server používá pro automatickou roli jiného bota, může roli přidělit dřív než captcha. Nahraďte ho automatickými rolemi RaidProtectu.
:::

## <BotIcon name="Bots" />Příchod botů {#bots}

**Antibot** RaidProtectu kontroluje boty, kteří se připojují k vašemu serveru.

<SettingsPath to={['Příchody', 'Boti']} />

- **Role botů:** přidělují se každému botovi hned po příchodu, **místo** [automatických rolí](#autorole). Pokud není vybrána žádná role, dostanou boti automatické role. **Limity:** 1 role ve verzi zdarma, 15 s [Premium](/premium).
- **Vyhazovat nepovolené boty:** každý přidaný bot se vyhodí, pokud nebyl předtím [povolen](#bypass-bot). Ve výchozím stavu vypnuto.
- **Správa příchodu botů:** kdo může zapnout nebo vypnout vyhazování a povolit bota příkazem `/bypass bot`.

| Správa příchodu botů | Kdo to může udělat |
|---|---|
| „**Jen vlastník**“ | Vlastník serveru. |
| „**Ověření administrátoři**“ | Členové s oprávněním Administrátor a otevřenou relací [Authentication Manageru](./authentication-manager.mdx) na serveru. |
| „**Administrátoři**“ | Členové s oprávněním Administrátor, bez relace. |

Ve výchozím stavu je to jen vlastník na serverech, které už RaidProtect měly, a ověření administrátoři na nových. Vlastník serveru to může vždy a jen on toto nastavení mění.

U rolí botů RaidProtect odmítne role spravované integrací, role umístěné nad jeho rolí nebo nad vaší a role s oprávněním **Administrátor**. Role s moderátorským oprávněním se přijme, s upozorněním: vyhraďte ji důvěryhodným botům.

### Povolení bota {#bypass-bot}

<Command name="/bypass bot [bot]" />

Tento příkaz se řídí [správou příchodu botů](#bots): ve výchozím stavu musíte být vlastníkem serveru nebo ověřeným administrátorem. Nahraďte `[bot]` botem, kterého chcete povolit: může se připojit k serveru **jednou**, během následujících 10 minut, aniž by byl vyhozen. Bez zadaného bota příkaz vypíše aktuálně povolené boty. Každé povolení se zapíše do vašich logů.

:::info
RaidProtect potřebuje oprávnění „**Vyhodit členy**“ a roli nad rolí bota, aby ho mohl vyhodit. Jinak to log uvede a bot zůstane.
:::

## <BotIcon name="Calendar" />Minimální stáří účtu {#minage}

Raidy často používají účty vytvořené těsně předtím. Požadujte minimální stáří účtů Discordu u nových členů: příliš nové účty se vyhodí nebo zadrží. Filtr se uplatní při každém příchodu, nejen během raidu.

<SettingsPath to={['Příchody', 'Minimální stáří účtu']} />

1. V „**Minimální stáří účtu**“ vyberte 2 hodiny, 12 hodin, 1 den nebo 2 dny, nebo „**Vlastní hodnotu**“ (například `0y 3d 1h`, nejvýše 10 let).
2. V „**Akce**“ vyberte, co se stane s příliš novými účty.

Chcete-li filtr vypnout, klikněte na „**Resetovat**“. RaidProtect potřebuje oprávnění `KICK_MEMBERS`.

<Settings start="minage" />

### Akce {#minage-action}

| Akce | Účinek na příliš nový účet |
|---|---|
| „**Vyhodit**“ (výchozí) | Je vyhozen při každém pokusu, dokud je jeho účet příliš nový. |
| „**Karanténa do požadovaného stáří**“ | Vstoupí, aniž by na serveru cokoli viděl (přes [roli Jail](./sanctions.mdx#jail)), a z karantény vyjde, jakmile dosáhne požadovaného stáří, k uvedenému datu. |
| „**Zadržet při vstupu**“ | Je zablokován na [captchě](./captcha.md), kterou může vyřešit až po dosažení požadovaného stáří. |

Účet dostane přímou zprávu s datem, kdy bude mít k serveru přístup. Vyhození, karantény a bany se zapisují do kanálu pro logy.

Dvě akce vyžadují další nastavení:

- „**Karanténa do požadovaného stáří**“ vyžaduje roli Jail, nastavenou v záložce „**Moderace**“ > „**Sankce**“. Bez ní vám RaidProtect nabídne její nastavení, nebo místo toho „**Ban do požadovaného stáří**“: účet ze serveru odejde a jeho ban se automaticky zruší ve správný den.
- „**Zadržet při vstupu**“ vyžaduje aktivní [captchu](./captcha.md).

### Povolení příliš nového účtu {#bypass-minage}

<Command name="/bypass minage [user]" />

Nahraďte `[user]` [identifikátorem](../guides/id.mdx) člena: má 10 minut na to, aby se připojil k serveru, aniž by ho zablokovalo požadované stáří. Bez uživatele příkaz zobrazí seznam uživatelů, kteří jsou právě povoleni.

Příkaz také ukončí karanténu příliš nového účtu. `/unjail` ji neukončí: uvede příkaz, který je třeba použít.

## Časté dotazy {#faq}

### Jak na Discordu nastavit uvítací zprávu?

S RaidProtectem zadejte `/settings`, otevřete záložku „**Příchody**“ a klikněte na „**Nastavit**“ vedle „**Uvítací zpráva**“. Vyberte kanál: zpráva se zapne, s výchozím textem a kartou na jméno člena. Pak můžete změnit [text](#welcome-text), [vzhled](#welcome-look) a [tlačítka](#welcome-buttons).

### Jak na Discordu automaticky přidělit roli novým členům?

V `/settings` otevřete záložku „**Příchody**“, klikněte na „**Nastavit**“ vedle „**Automatické role**“ a vyberte role. Každý nový člen je dostane hned po příchodu, nebo po úspěšném zvládnutí [captchy](./captcha.md), pokud je zapnutá.

### Proč se uvítací zpráva neodesílá?

Ověřte, že je zapnutý přepínač a že je vybraný kanál: pokud byl kanál smazán, nastavení se vyprázdní. S captchou zpráva odejde až po jejím zvládnutí. Během raidu nebo [Join Locku](./join-lock.mdx) je také pozastavena.

### Jak zabránit přidávání botů na server Discord?

Zapněte „**Vyhazovat nepovolené boty**“ v nastavení [příchodu botů](#bots): každý přidaný bot se vyhodí, pokud jste ho předtím nepovolili příkazem `/bypass bot [bot]`.

### Je uvítací zpráva zdarma?

Ano, s kartou, 2 náhodně vybíranými zprávami a 2 tlačítky. [Premium](/premium) zvyšuje počet na 4 zprávy a 4 tlačítka a přidává barvu zprávy a vlastní barvu pozadí karty.

### Kdy se uvítací zpráva odešle?

Když je člen přijat: hned po příchodu, pokud se captcha neuplatní, jinak po úspěšném zvládnutí captchy. Neodešle se během raidu ani Join Locku.

### Lze uvítací kartu odebrat?

Ne, uvítací karta se přikládá ke každé uvítací zprávě. Můžete však změnit její pozadí ve [Vzhledu](#welcome-look): přechod RaidProtectu, jednobarevné světlé nebo tmavé pozadí, nebo barvu podle vašeho výběru s Premium.

### Kolik automatických rolí lze přidělit?

3 role ve verzi zdarma a 10 s Premium. Role, které nesou moderační oprávnění, se odmítají.

### Přidělují se automatické role před captchou?

Ne. Když se na člena captcha vztahuje, jeho automatické role se mu přidělí po úspěšném zvládnutí captchy.

### Jaké minimální stáří zvolit?

Hodnota od několika hodin do 1 dne stačí k odfiltrování většiny účtů vytvořených pro raid, aniž by to obtěžovalo skutečné členy. [Příkaz `/setup`](../setup.md) nastavuje výchozích 6 hodin.

### Je příliš nový účet zabanován?

Ne, ve výchozím stavu ne: je vyhozen při každém pokusu. Můžete ho také dát do karantény do požadovaného stáří nebo ho zadržet za captchou. Dočasný ban je jen záložní řešení, když role Jail není nastavena.
