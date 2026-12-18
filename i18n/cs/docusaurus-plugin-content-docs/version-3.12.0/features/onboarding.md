---
title: Příchody a uvítání
description: "Uvítání od RaidProtectu vítá nové členy vašeho serveru Discordu, přiděluje jim role a filtruje příliš nové účty."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Uvítání** od RaidProtectu se stará o nové členy vašeho serveru Discordu hned po jejich příchodu: **uvítací zpráva** s kartou na jejich jméno, **automatické role** a **minimální stáří účtu**, které drží od serveru účty vytvořené jen pro tuto příležitost, často používané při [raidech](/cs/learn/discord-raid). Tato tři nastavení najdete na záložce „**Příchody**“ v `/settings`, vedle [captchy](./captcha.md) a [Auto RaidModu](./raid-mode.md).

## ❓ Jak to funguje? {#working}

Když se uživatel připojí k vašemu serveru, před jeho přijetím se uplatní [režim raidu](./raid-mode.md#action), [minimální stáří účtu](#minage) a poté [captcha](./captcha.md). Po přijetí dostane své [automatické role](#autorole) a [uvítací zprávu](#welcome-message).

## 👋 Uvítací zpráva {#welcome-message}

Uvítací zpráva se odešle do vámi zvoleného kanálu, když je člen na serveru přijat. Obsahuje **uvítací kartu** vytvořenou pro každého člena (jeho avatar, „Vítejte na“ a název serveru a jeho pořadové číslo člena, boty se nepočítají), které předchází váš text, pokud jste nějaký napsali. K rozpoznání botů potřebuje RaidProtect oprávnění **Spravovat server**: bez něj vás obrazovka uvítací zprávy upozorní a číslo na kartě i `{server.human_count}` počítají i boty.

<Settings start="welcome" />

### Zapnutí uvítací zprávy {#welcome-config}

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Uvítací zpráva**“.
4. V „**Uvítací kanál**“ vyberte textový kanál, do kterého se zpráva odešle. Výběrem kanálu se zpráva zapne.

Tlačítko „**Odebrat kanál**“, které se pod výběrem zobrazí, když je kanál vybrán, kanál odebere: zpráva se pak už veřejně neodesílá a zůstává aktivní jen uvítací karta z [Activity captchy](./captcha.md#activity).

Vypínač vpravo nahoře na obrazovce uvítací zprávu zapíná nebo vypíná. Náhled zprávy se zobrazuje pod obrazovkou a při každé změně se aktualizuje.

:::info
Uvítacím kanálem nemůže být kanál captchy, jailu, HoneyPotu ani DISCONu. Pokud se kanál smaže, nastavení se vyprázdní.
:::

### Text a proměnné {#welcome-text}

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Uvítací zpráva**“.
4. V „**Obsah zprávy**“ klikněte na „**Text**“.
5. Napište zprávu do pole „**Zpráva 1**“ (nejvýše 400 znaků na zprávu) a potvrďte. Ponecháte-li všechna pole prázdná, odešle se jen karta: zpráva pak odejde bez textu a karta a [tlačítka](#welcome-buttons) se zobrazí samostatně, bez barevného pruhu.

<SettingsModal name="welcomeText" />

**Více náhodně vybíraných zpráv:** vyplňte také „**Zpráva 2**“ a uvítání bude pestřejší. Každý příchozí dostane jednu z vyplněných zpráv, vybranou náhodně, a náhled na obrazovce ukazuje první z nich. Ve verzi zdarma máte 2 zprávy, s [Premium](/cs/premium) 4 („**Zpráva 3 (Premium)**“ a „**Zpráva 4 (Premium)**“).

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

Tlačítko „**Vzhled**“ v „**Obsah zprávy**“ otevře okno se dvěma nastaveními:

<SettingsModal name="welcomeLook" />

| Nastavení | Možnosti |
|---|---|
| „**Formát zprávy**“ | „**Embed**“ *(výchozí)*: klasický formát, text a karta v embedu. „**Komponenty V2**“: text, karta a tlačítka v jednom bloku, s novým rozložením Discordu. |
| „**Pozadí karty**“ | „**RaidProtect**“ *(výchozí)*: přechod RaidProtectu. „**Jednobarevné světlé**“ nebo „**Jednobarevné tmavé**“: jednobarevné pozadí bez přechodu. „**Vlastní barva**“ (**Premium**): barva podle vašeho výběru, s výběrem barev „**Barva pozadí (premium)**“. |

Bez Premium se vlastní barva neuloží, ostatní vaše volby ano.

### Volby {#welcome-mention}

Řádek „**Volby**“ shrnuje volby zprávy. Kliknutím na „**Nastavit**“ je změníte v okně:

<SettingsModal name="welcomeOptions" />

- „**Zmínit člena**“, ve výchozím stavu zaškrtnuto: zmínka člena upozorní, když se jeho uvítací zpráva odešle. Zmiňuje jen příchozí, nikdy @everyone ani role.
- „**Smazat uvítání, když člen brzy odejde**“, ve výchozím stavu nezaškrtnuto: pokud člen opustí server do 30 minut (do 24 hodin s [Premium](/cs/premium)), jeho uvítací zpráva se smaže. Hromadné odchody, například po raidu, se zpracují společně.

### Tlačítka {#welcome-buttons}

Pod zprávu můžete přidat tlačítka, která vedou do některého kanálu serveru, například „Přečíst pravidla“.

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Uvítací zpráva**“.
4. V „**Spravovat tlačítka**“ vyberte „**Přidat tlačítko**“.
5. Dejte tlačítku název, vyberte kanál, který se má propojit, a případně i **emoji**: standardní emoji, nebo emoji z tohoto serveru (`<:nazev:id>`, `:nazev:` nebo jeho ID). Neplatné emoji uložení nebrání: tlačítko se vytvoří bez emoji.

Chcete-li tlačítko upravit nebo smazat, vyberte ho ve stejném seznamu.

Pokud má váš server průvodce serverem (Server Guide) s akcemi, nabízí „**Spravovat tlačítka**“ také „**Přidat z průvodce serveru**“ („Převezme akce z vašeho průvodce serverem“). Okno „**Tlačítka z průvodce serveru**“ vypíše akce průvodce: každá zaškrtnutá akce se stane tlačítkem do svého kanálu, s jejím popiskem a emoji. Tlačítko, které pro stejný kanál už existuje, se nahradí. Celkový počet zůstává v níže uvedeném limitu: při jeho překročení se nic neuloží a zpráva uvede maximum.

**Limity:** 2 tlačítka ve verzi zdarma, 4 tlačítka ve verzi [Premium](/cs/premium). Pokud Premium vyprší, zůstanou zobrazena jen první 2 tlačítka.

### Barva <span className="badge-premium">Premium</span> {#welcome-color}

S [Premium](/cs/premium) klikněte v „**Obsah zprávy**“ na „**Barva**“ a vyberte barvu pruhu vlevo od zprávy: barvu RaidProtectu ze seznamu, nebo libovolnou barvu pomocí výběru barev „**Vlastní barva**“. Pokud ji změníte, nahradí barvu ze seznamu. Pokud nic nevyberete, zpráva převezme barvu přezdívky bota, pokud jste ho [přizpůsobili](/cs/premium), jinak výchozí barvu. Uvítací karta je odstíněna stejnou barvou.

### Nával a raidy {#welcome-raid}

- **Seskupování:** když přichází mnoho členů najednou, příchody se seskupí, aby nezaplavily kanál.
- **Pauza během raidu:** dokud je aktivní [režim raidu](./raid-mode.md) RaidProtectu nebo [Join Lock](./join-lock.mdx), neodesílá se žádná uvítací zpráva.

## 🏷️ Automatické role {#autorole}

Automatické role se přidělují každému novému členu hned po příchodu, nebo po úspěšném zvládnutí [captchy](./captcha.md), pokud je aktivní. Nahrazují dřívější automatickou roli captchy, jejíž nastavení se převzalo automaticky.

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Automatické role**“.
4. Vyberte jednu nebo více rolí.

Chcete-li odebrat všechny automatické role, klikněte na „**Resetovat**“.

<Settings start="autorole" />

**Limity:** 3 role ve verzi zdarma, 10 rolí ve verzi [Premium](/cs/premium).

:::warning
Vybírejte role bez oprávnění: role přidělená při příchodu by neměla dávat žádnou moc. RaidProtect odmítne role spravované integrací, role umístěné nad jeho rolí nebo nad vaší, role, které dávají moderační oprávnění, a neověřenou roli captchy. Upozorní vás, pokud vybraná role později získá oprávnění. Když vybraná role nese odmítnutá oprávnění, nabídne chybové okno tlačítko „**Odebrat tato oprávnění**“ („**Opravit @role**“, pokud je rolí více), které je odebere za vás, za stejných podmínek jako u [Role podle tagu](./tag-role.md): oprávnění **Spravovat role**, role umístěná výše a žádné oprávnění, které sami nemáte.
:::
:::info
Pokud váš server používá pro automatickou roli jiného bota, může roli přidělit dřív než captcha. Nahraďte ho automatickými rolemi RaidProtectu.
:::

## 🤖 Příchod botů {#bots}

Toto je **antibot** RaidProtectu: kontroluje boty, kteří se připojují k vašemu serveru.

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Boti**“.

- **Role botů**: přidělují se každému botovi hned po příchodu, **místo** [automatických rolí](#autorole). Pokud není vybrána žádná role, dostanou boti automatické role. **Limity:** 1 role ve verzi zdarma, 15 s [Premium](/cs/premium).
- **Vyhazovat nepovolené boty**: každý přidaný bot je vyhozen, pokud nebyl předem [povolen](#bypass-bot). Ve výchozím stavu vypnuto.
- **Správa příchodu botů**: kdo může vyhazování zapnout nebo vypnout a povolit bota příkazem `/bypass bot`: „**Jen vlastník**“, „**Ověření administrátoři**“ (oprávnění Administrátor a otevřená relace [Authentication Manageru](./authentication-manager.mdx) na serveru) nebo „**Administrátoři**“ (stačí oprávnění Administrátor). Vlastník serveru může vždy a jen on toto nastavení mění. Ve výchozím stavu: jen vlastník na serverech, které už RaidProtect měly, ověření administrátoři na nových.

RaidProtect odmítne role spravované integrací, role umístěné nad jeho rolí nebo nad vaší a role, které dávají oprávnění **Administrátor**. Role s moderačním oprávněním se přijme, s upozorněním: vyhraďte ji důvěryhodným botům.

### Povolení bota {#bypass-bot}

Použijte příkaz: ```/bypass bot [bot]```

Nahraďte `[bot]` botem, kterého chcete povolit: bude se moci připojit k serveru **jednou**, během následujících 10 minut, aniž by byl vyhozen. Bez zadaného bota příkaz vypíše boty, které jsou aktuálně povolené. Každé povolení se zapíše do vašich logů.

:::info
RaidProtect potřebuje oprávnění „**Vyhodit členy**“ a roli nad rolí bota, aby ho mohl vyhodit. Jinak to log uvede a bot zůstane.
:::

## 🎂 Minimální stáří účtu {#minage}

Pro vyšší bezpečnost můžete u účtů Discordu nových členů vyžadovat minimální stáří. Účty vytvořené těsně před raidem dveřmi neprojdou. Filtr se uplatní při každém příchodu.

1. Zadejte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Minimální stáří účtu**“.
4. V „**Minimální stáří účtu**“ vyberte 2 hodiny, 12 hodin, 1 den nebo 2 dny, nebo „**Vlastní hodnotu**“ (například `0y 3d 1h`, nejvýše 10 let).
5. V „**Akce**“ vyberte, co se stane s příliš novými účty.

Chcete-li filtr vypnout, klikněte na „**Resetovat**“. RaidProtect potřebuje oprávnění `KICK_MEMBERS`.

<Settings start="minage" />

### Akce {#minage-action}

| Akce | Účinek na příliš nový účet |
|---|---|
| „**Vyhodit**“ (výchozí) | Je vyhozen při každém pokusu, dokud je jeho účet příliš nový. |
| „**Karanténa do požadovaného stáří**“ | Vstoupí, aniž by na serveru cokoli viděl (přes [roli Jail](./sanctions.mdx#jail)), a z karantény vyjde, jakmile dosáhne požadovaného stáří, k uvedenému datu. |
| „**Zadržet při vstupu**“ | Je zablokován na [captchě](./captcha.md), kterou může vyřešit až po dosažení požadovaného stáří. |

Účet dostane přímou zprávu s datem, kdy bude mít k serveru přístup. Vyhození, karantény a bany se zapisují do kanálu pro logy.

:::info
- „**Karanténa do požadovaného stáří**“ vyžaduje Roli jailu, nastavenou na záložce „**Moderace**“ > „**Sankce**“. Bez ní vám RaidProtect nabídne, abyste ji nastavili, nebo se vrátili k „**Ban do požadovaného stáří**“: účet ze serveru odejde a jeho ban se ve správný den automaticky zruší.
- „**Zadržet při vstupu**“ vyžaduje aktivní [captchu](./captcha.md).
:::

### 🎫 Bypass minimálního stáří {#bypass-minage}

Použijte příkaz: ```/bypass minage [user]```

Nahraďte `[user]` požadovaným [ID](../guides/id.mdx), takový uživatel bude mít 10 minut na připojení k serveru, aniž by ho zablokovalo požadované stáří. Příkaz můžete použít i bez zadání uživatele a zjistit tak aktuální seznam uživatelů s bypassem. Zruší také karanténu příliš nového účtu. `/unjail` ji nezruší: uvede příkaz, který je třeba použít.

## Časté dotazy {#faq}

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
