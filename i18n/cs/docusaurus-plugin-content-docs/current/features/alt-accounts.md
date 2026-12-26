---
title: "Duplicitní účty na Discordu: odhalení a sankce"
heading: "Duplicitní účty: jak je odhalit a sankcionovat"
sidebar_label: Duplicitní účty
description: "Odhalte duplicitní účty na svém Discord serveru, propojte je příkazem /alt a zabraňte zabanovanému členovi vrátit se s druhým účtem."
keywords: ["multiúčet", "druhý účet", "alt", "jiný účet", "obcházení banu", "zabanovaný se vrací", "obejití zákazu"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Zabanujete člena svého Discord serveru a on se druhý den vrátí s druhým účtem. **Duplicitní účty** v RaidProtectu umožňují vašemu týmu prohlásit, že několik účtů patří téže osobě. [Sankce](./sanctions.mdx) jednoho se pak rozšíří i na ostatní.

<ExperimentCard title="Identity Update">

**Identity Update** je experiment pouze pro servery <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**K čemu to je:** propojit účty téže osoby, aby se nevyhnula svým sankcím.
- <BotIcon name="Alert" />**Ve výchozím stavu:** u captchy pravděpodobný duplicitní účet upozorní váš tým; bot sám propojí jen účty s jistotou „**Silné**“.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Moderace', 'Duplicitní účty']} />

</InBrief>

## <BotIcon name="User" />Jak duplicitní účty fungují? {#working}

**Skupina** sdružuje účty, které váš tým považuje za jednu osobu. Skupiny jsou jen pro váš server: nic se nesdílí s jinými servery. Účet se do skupiny dostane dvěma způsoby:

- **Vaším týmem** příkazem [`/alt`](#alt).
- **Captchou**: [Activity captchy](./captcha.md#activity-alts) může sama propojit dva účty, u nichž je si jistá, že jde o tutéž osobu, nebo [upozornit váš tým](#alerts) na pravděpodobné propojení. Opírá se o zařízení, [nikdy o IP adresu](#ip).

Jakmile jsou účty propojeny:

- **Sdílené sankce** <PremiumTag />: ban, vyhození, mute, jail a timeout se rozšíří na ostatní účty skupiny podle [režimu](#modes), který zvolíte pro každou sankci. Sankce zůstane na jméno cílového účtu, ostatní z ní převezmou stav. Rozšiřují se i timeouty a mute udělené AutoModem Discordu.
- **Společné zrušení**: zrušení sankce kteréhokoli z účtů ji zruší pro všechny.
- **Skupinové vyhledávání**: [vyhledání sankcí](./sanctions.mdx#search) účtu zobrazí i sankce ostatních účtů skupiny.
- **Logy**: propojení, odebrání a změny hlavního účtu se zapisují do [moderátorských logů](./moderation.mdx#logs). Log sankce uvádí propojené účty s jejich uživatelským jménem a ve formátu embedu obsahuje tlačítko „**Propojené účty**“, které otevře panel `/alt` sankcionovaného člena.

Sankce se **nikdy** nerozšíří na účty, které server moderují (správa, správa serveru, banování, vyhazování nebo vyloučení členů), na vlastníka ani na boty.

**Limity:** počet účtů ve skupině ani počet skupin není omezen. Sankce se rozšíří na **10 propojených účtů** najednou: další jsou sankcionovány při své příští zprávě nebo příchodu a tlačítko pod sankcí je sankcionuje hned.

## <BotIcon name="Invite" />Propojení účtů příkazem /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Bez volby** příkaz zobrazí seznam skupin propojených účtů serveru. Tlačítko „**Propojit účty**“ tam propojí dva členy serveru, nebo dva účty, které na serveru nejsou, podle jejich identifikátorů.
- **S `[user]`** zobrazí skupinu tohoto účtu, nebo tento účet samotný, pokud není s žádným jiným propojen. Každý účet je tam uveden se svým stavem (zabanovaný na serveru, na serveru, ne na serveru, v karanténě), hlavní účet jako první.
- **S `[user]` a `[other]`** propojí oba účty přímo, prohlášené za tutéž osobu.

Místo `[user]` a `[other]` zadejte zmínku nebo [identifikátor](../guides/id.mdx) požadovaných účtů. Boty propojit nelze. Tlačítka `/alt` vyžadují stejné oprávnění jako příkaz.

Pokud je některý účet skupiny už zabanovaný, propojené účty sdílejí jeden ban <PremiumTag />. RaidProtect vám nabídne „**Zabanovat také**“ ostatní účty, „**Zrušit ban**“ zabanovaného účtu pro všechny, nebo rozhodnout „**Později**“.

### Správa skupiny {#manage-group}

V panelu skupiny „**Propojit člena**“ přidá účet: člena serveru, nebo identifikátor Discordu účtu, který na serveru není. Každý účet má také menu „...“:

- „**Hlavní účet**“ z něj udělá účet, který zůstane, když je zapnutý [Jeden účet na osobu](#single-account).
- „**Otevřít jeho /alt**“ zobrazí jeho panel.
- „**Odebrat ze skupiny**“ přeruší propojení. Odebraný účet se už nepovažuje za tutéž osobu, ale pokud byl zabanován se skupinou, zůstane zabanovaný.

Propojené účty člena najdete také v [moderátorském náhledu `/modview`](./moderation.mdx#modview) s tlačítkem „**Spravovat**“.

## <BotIcon name="Settings" />Nastavení duplicitních účtů {#config}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Duplicitní účty**“.

<Settings start="alts" />

Obrazovka se otevře nastavením [Jeden účet na osobu](#single-account), poté následují sankce propojených účtů.

### Sankce propojených účtů <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderace', 'Duplicitní účty', 'Sankce propojených účtů']} />

<PremiumCard only compact>

U každé sankce zvolte, jak se rozšíří na skupinu: klikněte na „**Upravit**“ a zvolte režim pro každou z nich. Výběr „**Nastavit vše na…**“ na obrazovce použije stejný režim na všechny sankce najednou.

</PremiumCard>

<SettingsModal name="altsModes" />

| Režim | Účinek | Dotčené sankce |
|---|---|---|
| „**Okamžitě**“ *(výchozí)* | Ban: všechny propojené účty jsou ihned zabanovány, přítomné i nepřítomné. Vyhození: propojené účty přítomné na serveru jsou také vyhozeny. Mute, jail a timeout: přítomné účty jsou sankcionovány hned, ostatní při příchodu. | Všechny |
| „**Přítomné hned, ostatní při příchodu**“ | Přítomné účty jsou zabanovány ihned, nepřítomné, pokud se během banu připojí k serveru. | Ban |
| „**Past**“ | Sankcionován je jen zvolený účet. Jiný účet skupiny, který během sankce přijde nebo napíše, je považován za obcházení a dostane [sankci za obcházení](#evasion). | Všechny kromě vyhození |
| „**Vypnuto**“ | Sankce cílí jen na zvolený účet. | Všechny |

### Skupinová sankce {#group-sanction}

Když se sankce rozšíří na více účtů, historie ([`/sanctions`](./sanctions.mdx#search), `/modview`) zobrazí **jedinou skupinovou sankci**, například „**Skupinový ban**“. Uvádí dotčené účty („**Účty**“) se stavem každého z nich.

- Zrušení, smazání nebo úprava (důvod, délka) skupinové sankce působí na všechny účty najednou.
- Každý účet si ponechá svůj vlastní řádek, označený „Součást skupinové sankce“. Jen ten vidí v `/my-sanctions`.

### Sankce za obcházení {#evasion}

<SettingsPath to={['Moderace', 'Duplicitní účty', 'Sankce za obcházení']} />

Uplatní se na propojený účet v režimu „**Past**“: přijde na server nebo na něm píše během sankce své skupiny. Klikněte na „**Upravit**“, poté zvolte „**Sankce**“ a podle potřeby její „**Délku**“:

- „**Zbytek sankce**“ *(výchozí)*: účet sdílí sankci skupiny až do jejího konce, bez sankce na své jméno.
- **Sankce** (Ban, Vyhození, Mute, Jail nebo Timeout): uloží se na jeho jméno, s vlastní délkou, a poté platí pro celou skupinu. Mute nebo jail se vrátí, pokud účet server opustí a znovu se připojí. Nechte délku prázdnou pro trvalou sankci (např.: `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout vždy vyžaduje délku, nejvýše 28 dní. Mute a jail vyžadují, aby byla nastavena jejich [role](./sanctions.mdx#config).
:::

### Jeden účet na osobu {#single-account}

<SettingsPath to={['Moderace', 'Duplicitní účty', 'Jeden účet na osobu']} />

Klikněte na „**Zapnout**“, aby se na serveru pohyboval jen **hlavní účet** každé skupiny. Ostatní účty se dají do **karantény** s [rolí jailu](./sanctions.mdx#jail) (sankce „**Karanténa**“ v historii). Vyjdou z ní samy, pokud se stanou hlavním účtem nebo budou ze skupiny odebrány.

:::info
Toto nastavení vyžaduje [roli Jail](./sanctions.mdx#jail). Pokud žádná není, okno vám nabídne „**Zapnout a nastavit jail**“: nastavení se zapne a vedlejší účty jsou dány do karantény, jakmile role existuje.
:::

Chcete-li změnit hlavní účet skupiny, použijte `/alt` s jedním z účtů a poté výběr „**Upravit účet ve skupině**“.

RaidProtect si pamatuje, zda propojení pochází od vašeho týmu, nebo od bota ([captcha](./captcha.md#activity-alts)). Ruční potvrzení propojení, které vytvořil bot, z něj udělá propojení vašeho týmu, a propojení vytvořené vaším týmem se už nikdy nestane propojením bota.

### Upozornění na duplicitní účty {#alerts}

<SettingsPath to={['Moderace', 'Duplicitní účty', 'Upozornění na duplicitní účty']} />

Váš tým je upozorněn ve dvou případech:

- **U captchy**, když je příchozí pravděpodobně spojen s členem vašeho serveru. Váš tým rozhodne, zda propojit. Propojení uplatněné automaticky neupozorní.
- **U sankce**, když RaidProtect zná pravděpodobné duplicitní účty sankcionovaného člena. Upozorní vás na ně potvrzení sankce, nebo upozornění „**Pravděpodobný duplicitní účet: … (sankcionovaný člen)**“.

Klikněte na „**Prahy**“ nebo „**Kanál a role**“ a tato upozornění nastavte. Souhrn řádku popisuje každý práh a uvádí kanál a roli.

**Prahy:**

| Nastavení | Hodnoty | Výchozí |
|---|---|---|
| „**Práh upozornění**“ | „**Nikdy**“ (pochybnosti zůstanou v lozích captchy), „**Slabé**“, „**Pravděpodobné**“ nebo „**Silné**“: jistota, od které je tým upozorněn | Pravděpodobné |
| „**Práh automatického propojení**“ | „**Pravděpodobné**“, „**Silné**“ nebo „**Nikdy automaticky**“: jistota, od které captcha propojí sama. Tým a už vytvořené skupiny se nikdy automaticky nepropojují | Silné |

Práh upozornění zůstává přísně pod prahem automatického propojení.

**Kanál a role:**

- „**Kanál pro upozornění**“: volitelný. Bez vybraného kanálu jdou upozornění do kanálu [nahlášení](./reports.md), poté do logů captchy, bez zmínky.
- „**Zmínka**“: role, `@everyone` nebo `@here`. Role je upozorněna při prvním podezření, poté každých 5 upozornění nebo každou hodinu.
- „**Vytvořit kanál**“ a „**Vytvořit roli**“: RaidProtect vytvoří kanál #upozorneni-duplicitni-ucty, zavřený pro `@everyone`, a roli „Upozornění duplicitní účty“. Zaškrtnuté pole má přednost před vybraným kanálem nebo rolí.

**Vyřízení upozornění:** každý pravděpodobný účet má svůj řádek a menu „...“. U pochybnosti zvolte „**Propojit**“ nebo „**Ponechat nepropojené**“, u propojení uplatněného automaticky „**Odpojit**“ nebo „**Ponechat propojené**“. Volba nahradí menu výsledkem a jménem toho, kdo rozhodl; upozornění je vyřízeno, když jsou vyřízeny všechny jeho řádky.

## Časté dotazy {#faq}

### Jak poznat, že má člen na Discordu duplicitní účet?

U [captchy](./captcha.md#activity-alts) RaidProtectu je příchozí, který pravděpodobně patří téže osobě jako člen vašeho serveru, nahlášen vašemu týmu. Chcete-li vidět účty už propojené s členem, použijte `/alt` s jeho zmínkou nebo [identifikátorem](../guides/id.mdx).

### Jak zabránit zabanovanému členovi, aby se vrátil s jiným účtem?

Propojte jeho účty příkazem `/alt`. V režimu „**Okamžitě**“ zabanování jednoho zabanuje i všechny ostatní, i ty, které na serveru nejsou. Rozšiřování sankcí je vyhrazeno serverům [Premium](/premium).

### Jak zakázat duplicitní účty na Discord serveru?

Zapněte [Jeden účet na osobu](#single-account): přístup na server si ponechá jen hlavní účet každé skupiny, ostatní se dají do karantény s rolí Jail. Nastavení působí na účty propojené vaším týmem nebo captchou.

### Sdílejí se duplicitní účty mezi servery?

Ne. Skupiny patří vašemu serveru a nic se nesdílí s jinými servery.

### Používá RaidProtect k odhalení duplicitních účtů IP adresu? {#ip}

Ne. IP adresu nikdy nezískáváme: bot ji od Discordu nedostává a [Activity captchy](./captcha.md#privacy) prochází přes proxy Discordu, která ji nepředává. Duplicitní účty propojuje váš tým pomocí `/alt` nebo je odhalí kontrola zařízení, provedená se souhlasem člena. Propojení, které se opírá jen o zařízení, se nikdy nepoužije automaticky: navrhne se vašemu týmu. Více se dozvíte v našem článku o [ověřování pomocí captchy na Discordu](/learn/captcha-discord#alts).

### Co se stane, když zruším sankci jednoho z účtů?

Zrušení sankce jednoho z účtů ji zruší pro všechny účty skupiny.

### Mohu propojit účet, který na mém serveru není?

Ano. V panelu `/alt` klikněte na „**Propojit člena**“ a zadejte jeho identifikátor Discordu.

### Kdo může používat /alt?

Členové, kteří mají oprávnění **Zabanovat členy**.
