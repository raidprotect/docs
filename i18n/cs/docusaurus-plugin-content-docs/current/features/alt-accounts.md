---
title: Duplicitní účty
description: "Duplicitní účty v RaidProtectu propojují účty jedné osoby na vašem serveru Discord: ban jednoho zabanuje i ostatní, bez možnosti obejít."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Duplicitní účty** umožňují vašemu týmu prohlásit, že několik účtů Discord patří téže osobě. [Sankce](./sanctions.mdx) jednoho se pak rozšíří i na ostatní: zabanovaný člen se už nevrátí s druhým účtem, aby sankci obešel.

<ExperimentCard title="Identity Update">

Duplicitní účty jsou součástí **Identity Update**, která je ve zkušebním provozu a už je dostupná v betě.

</ExperimentCard>

## ❓ Jak to funguje? {#working}

- **Jedna skupina na osobu**: skupina sdružuje účty, které váš tým považuje za tutéž osobu. Skupiny patří vašemu serveru: nic se nesdílí s jinými servery.
- **Sdílené sankce** ([Premium](/cs/premium)): ban, vyhození, mute, jail a timeout se rozšíří na ostatní účty skupiny podle [režimu](#modes), který pro každou sankci zvolíte. Sankce zůstává na jméno zvoleného účtu, ostatní z ní přebírají stav. Nikdy se nerozšíří na účty, které server moderují (administrace, správa serveru, banování, vyhazování nebo časové omezování členů), na vlastníka ani na boty. Bez Premium se účty propojují a prohlížejí, ale žádná sankce se nerozšiřuje: log sankce pak uvede ostatní účty člena.
- **Společné zrušení**: zrušení sankce u kteréhokoli z účtů ji zruší pro všechny, s Premium i bez něj.
- **Skupinové vyhledávání**: [vyhledání sankcí](./sanctions.mdx#search) účtu zobrazí i sankce ostatních účtů skupiny.
- **AutoMod Discordu**: timeouty a mute uložené AutoModem Discordu se rozšíří i na propojené účty.
- **Odhalení captchou**: [Activity captchy](./captcha.md#activity-alts) dokáže sama propojit dva účty, u kterých si je jistá, že jde o tutéž osobu, nebo [upozornit váš tým](#alerts) na pravděpodobné propojení. Opírá se o zařízení, [nikdy o IP adresu](#ip).
- **Logy**: propojení, odebrání a změny hlavního účtu se zapisují do [moderátorských logů](./moderation.mdx#logs). Log sankce uvádí propojené účty s jejich uživatelským jménem a ve formátu embedu obsahuje tlačítko „**Propojené účty**“, které otevře panel `/alt` sankcionovaného člena.

**Limity:** žádné pro počet účtů ve skupině ani pro počet skupin. Sankce se rozšíří najednou na **10 propojených účtů**: další jsou sankcionovány při své další zprávě nebo při příchodu a tlačítko pod sankcí je sankcionuje hned.

## 🔗 Propojení účtů pomocí /alt {#alt}

Použijte příkaz: ```/alt [user] [other]```

- Bez parametru: zobrazí seznam skupin propojených účtů serveru. Tlačítko „**Propojit účty**“ v něm propojí dva členy serveru, nebo dva chybějící účty podle jejich identifikátorů.
- S `[user]`: zobrazí skupinu tohoto účtu, nebo samotný účet, pokud není propojen s žádným jiným. Každý účet je zde uveden se svým stavem (zabanován na serveru, na serveru, není na serveru, v karanténě), hlavní účet jako první.
- S `[user]` a `[other]`: přímo propojí oba účty, prohlášené za tutéž osobu.

Pokud je některý z účtů skupiny už zabanován ([Premium](/cs/premium)), propojené účty sdílejí jeden ban: RaidProtect vám nabídne „**Zabanovat také**“ ostatní účty, „**Zrušit ban**“ zabanovaného účtu pro všechny, nebo rozhodnout „**Později**“.

Nahraďte `[user]` a `[other]` zmínkou nebo [identifikátorem](../guides/id.mdx) požadovaných účtů. Boty propojit nelze.

Z panelu skupiny:

- „**Propojit člena**“ přidá do skupiny účet: člena serveru nebo identifikátor Discordu účtu, který na serveru není.
- Každý účet má své menu „...“: „**Hlavní účet**“ z něj udělá účet, který zůstane, když je zapnuto [Jeden účet na osobu](#single-account), „**Otevřít jeho /alt**“ zobrazí jeho panel a „**Odebrat ze skupiny**“ zruší propojení. Odebraný účet se už nepovažuje za tutéž osobu, ale pokud byl zabanován spolu se skupinou, zůstává zabanovaný.

Propojené účty člena najdete také v [moderátorském náhledu `/modview`](./moderation.mdx#modview) s tlačítkem „**Spravovat**“.

:::info
Příkaz `/alt` a jeho tlačítka vyžadují oprávnění **Zabanovat členy**.
:::

## 🛠️ Nastavení duplicitních účtů {#config}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Duplicitní účty**“.

<Settings start="alts" />

Obrazovka se otevře u bezplatného nastavení [Jeden účet na osobu](#single-account), poté následují sankce propojených účtů, označené Premium tam, kde jím jsou.

### Sankce propojených účtů <span className="badge-premium">Premium</span> {#modes}

U každé sankce zvolte, jak se rozšíří na skupinu:

1. Na obrazovce Duplicitní účty klikněte na „**Upravit**“ vedle položky „**Sankce propojených účtů**“.
2. V okně vyberte režim pro každou sankci.

Výběr „**Nastavit vše na…**“ na obrazovce použije stejný režim pro všechny sankce najednou.

<SettingsModal name="altsModes" />

| Režim | Účinek | Dotčené sankce |
|---|---|---|
| „**Okamžitě**“ *(výchozí)* | Ban: všechny propojené účty jsou ihned zabanovány, přítomné i nepřítomné. Vyhození: propojené účty přítomné na serveru jsou také vyhozeny. Mute, jail a timeout: přítomné účty jsou sankcionovány hned, ostatní při příchodu. | Všechny |
| „**Přítomné hned, ostatní při příchodu**“ | Přítomné účty jsou zabanovány ihned, nepřítomné, pokud se během banu připojí k serveru. | Ban |
| „**Past**“ | Sankcionován je jen zvolený účet. Jiný účet skupiny, který během sankce přijde nebo napíše, je považován za obcházení a dostane [sankci za obcházení](#evasion). | Všechny kromě vyhození |
| „**Vypnuto**“ | Sankce cílí jen na zvolený účet. | Všechny |

### Skupinová sankce {#group-sanction}

Když se sankce rozšíří na několik účtů, objeví se v historii ([`/sanctions`](./sanctions.mdx#search), `/modview`) jako **jediná skupinová sankce** (například „**Skupinový ban**“), která uvádí dotčené účty („**Účty**“) se stavem každého z nich. Každý účet si ponechává vlastní řádek, označený „Součást skupinové sankce“. Zrušení, smazání nebo úprava (důvod, délka) skupinové sankce působí na všechny účty najednou. Účet vidí v `/my-sanctions` jen svůj vlastní řádek.

### Sankce za obcházení {#evasion}

Sankce za obcházení se uplatní na propojený účet zachycený v režimu „**Past**“: přijde na server nebo na něm napíše během sankce své skupiny.

1. Na obrazovce Duplicitní účty klikněte na „**Upravit**“ vedle položky „**Sankce za obcházení**“.
2. V okně vyberte „**Sankce**“ a podle potřeby její „**Doba**“.

<SettingsModal name="altsEvasion" />

- „**Zbytek sankce**“ *(výchozí)*: účet sdílí sankci skupiny až do jejího konce, bez sankce na své jméno.
- **Sankce** (Ban, Vyhození, Mute, Jail nebo Timeout): uloží se na jeho jméno, s vlastní délkou, a poté platí pro celou skupinu. Mute nebo jail se vrátí, pokud účet server opustí a znovu se připojí. Nechte délku prázdnou pro trvalou sankci (např.: `1h`, `3d`, `2w`).

:::info
Timeout vždy vyžaduje délku, nejvýše 28 dní. Mute a jail vyžadují, aby byla nastavena jejich [role](./sanctions.mdx#config).
:::

### Jeden účet na osobu {#single-account}

S tímto nastavením, bezplatným stejně jako odhalování captchou, se po serveru pohybuje jen **hlavní účet** každé skupiny. Ostatní účty jsou dány do **karantény** s [rolí jailu](./sanctions.mdx#jail) (sankce „**Karanténa**“ v historii). Samy z ní vyjdou, pokud se stanou hlavním účtem nebo jsou odebrány ze skupiny.

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Duplicitní účty**“.
4. Klikněte na „**Zapnout**“ vedle položky „**Jeden účet na osobu**“.

:::info
Toto nastavení vyžaduje [roli Jail](./sanctions.mdx#jail). Pokud žádná není, okno vám nabídne „**Zapnout a nastavit jail**“: nastavení se zapne a vedlejší účty jsou dány do karantény, jakmile role existuje.
:::

Chcete-li změnit hlavní účet skupiny, použijte `/alt` s jedním z účtů a poté výběr „**Upravit účet ve skupině**“.

RaidProtect si pamatuje, zda propojení pochází od vašeho týmu, nebo od bota ([captcha](./captcha.md#activity-alts)). Ruční potvrzení propojení, které vytvořil bot, z něj udělá propojení vašeho týmu, a propojení vytvořené vaším týmem se už nikdy nestane propojením bota.

### Upozornění na duplicitní účty {#alerts}

U captchy příchozí, který je pravděpodobně propojen s členem vašeho serveru, upozorní váš tým, který propojí, nebo ne. Propojení vytvořené automaticky neupozorňuje. Také člen, kterého sankcionujete a u kterého RaidProtect zná pravděpodobné duplicitní účty, je vám oznámen, v potvrzení sankce nebo upozorněním „**Pravděpodobný dvojitý účet: … (sankcionovaný člen)**“.

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Duplicitní účty**“.
4. Na řádku „**Upozornění na duplicitní účty**“ klikněte na „**Prahy**“ nebo „**Kanál a role**“. Souhrn řádku popisuje každý práh a uvádí kanál a roli.

**Prahy:**

| Nastavení | Hodnoty | Výchozí |
|---|---|---|
| „**Práh upozornění**“ | „**Nikdy**“ (pochybnosti zůstanou v lozích captchy), „**Slabé**“, „**Pravděpodobné**“ nebo „**Silné**“: jistota, od které je tým upozorněn | Pravděpodobné |
| „**Práh automatického propojení**“ | „**Pravděpodobné**“, „**Silné**“ nebo „**Nikdy automaticky**“: jistota, od které captcha propojí sama. Tým a už vytvořené skupiny se nikdy automaticky nepropojují | Silné |

Práh upozornění zůstává přísně pod prahem automatického propojení.

**Kanál a role:** vyberte „**Kanál upozornění**“ (volitelné: jinak kanál [nahlášení](./reports.md), poté logy captchy, bez zmínky) a „**Zmínka**“: role, @everyone nebo @here. Zaškrtávací pole „**Vytvořit kanál**“ a „**Vytvořit roli**“ nechají RaidProtect vytvořit kanál #upozorneni-duplicitni-ucty, zavřený pro @everyone, a roli „Upozornění duplicitní účty“; zaškrtnuté pole má přednost před vybraným kanálem nebo rolí. Role je upozorněna při prvním podezření, poté každých 5 upozornění nebo každou hodinu.

V upozornění má každý pravděpodobný účet svůj řádek a své menu „...“: „**Propojit**“ nebo „**Ponechat nepropojené**“ pro pochybnost, „**Odpojit**“ nebo „**Ponechat propojené**“ pro propojení vytvořené automaticky. Volba nahradí menu výsledkem a jménem toho, kdo rozhodl; upozornění je vyřízeno, když jsou vyřízeny všechny jeho řádky.

## Časté dotazy {#faq}

### Sdílejí se duplicitní účty mezi servery?

Ne. Skupiny patří vašemu serveru a nic se nesdílí s jinými servery.

### Používá RaidProtect k odhalování duplicitních účtů IP adresu? {#ip}

Ne. IP adresu nikdy nezískáváme: bot ji od Discordu nedostává a [Activity captchy](./captcha.md#privacy) prochází přes proxy Discordu, která ji nepředává. Duplicitní účty propojuje váš tým pomocí `/alt` nebo je odhalí kontrola zařízení, provedená se souhlasem člena. Propojení, které se opírá jen o zařízení, se nikdy nepoužije automaticky: navrhne se vašemu týmu. Více se dozvíte v našem článku o [ověřování pomocí captchy na Discordu](/cs/learn/captcha-discord#alts).

### Co se stane, když zruším ban jednoho z účtů?

Zrušení sankce jednoho z účtů ji zruší pro všechny účty skupiny.

### Mohu propojit účet, který není na mém serveru?

Ano. V panelu `/alt` klikněte na „**Propojit člena**“ a zadejte jeho identifikátor Discordu.

### Kdo může používat /alt?

Členové, kteří mají oprávnění **Zabanovat členy**.
