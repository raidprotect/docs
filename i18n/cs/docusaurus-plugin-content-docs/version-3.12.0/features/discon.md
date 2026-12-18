---
title: DISCON
description: "DISCON v RaidProtectu nastaví úroveň nebezpečí vašeho serveru Discord jedním kliknutím: 5 úrovní, které během raidu zpřísňují ochrany."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** je úroveň nebezpečí vašeho serveru podle vzoru DEFCON. Během [raidu](/cs/learn/discord-raid) už váš tým nemusí otevírat `/settings`, aby jednu po druhé změnil ověření Discordu, zapnul captchu a uzavřel soukromé zprávy: stačí jedno kliknutí na panel DISCON a my najednou použijeme všechny ochrany zvolené úrovně. Druhé kliknutí a vrátíme zpět to, co jsme zapnuli.

## ❓ Jak to funguje? {#working}

- **Pět úrovní**: od úrovně 5 (klid) po úroveň 1 (katastrofa). Čím nižší úroveň, tím přísnější ochrana.
- **Panel pro tým**: zpráva zveřejněná v kanálu vyhrazeném pro tým, s jedním tlačítkem pro každou úroveň. Ke změně úrovně stačí jedno kliknutí.
- **Účinky vypočítané pro váš server**: co úroveň udělá, závisí na vašem nastavení (zda je captcha nastavena, komunitní režim, akce Auto RaidMode). Stupnice zobrazená v nastavení a na panelu přesně popisuje, co se u vás stane.
- **Čistý návrat**: při snížení úrovně vypneme jen to, co DISCON sám zapnul. Captcha, Uzavření soukromých zpráv nebo režim raidu, které jste zapnuli ručně, zůstanou zachovány.
- **Ruční změna**: úroveň se nikdy nemění sama, rozhoduje váš tým.

## 🚦 Pět úrovní {#levels}

| Úroveň | Název | Co uplatňujeme |
|---|---|---|
| 🔵 **DISCON 5** | Vše v pořádku | Střední ověření Discordu, nic dalšího. Je to výchozí úroveň. |
| 🟢 **DISCON 4** | Ostražitost | [Captcha](./captcha.md) zapnutá, pokud je nastavena (kanál a role). Bez captchy se místo ní zvýší ověření Discordu na vysoké. |
| 🟡 **DISCON 3** | Poplach | Nejvyšší ověření Discordu, captcha zapnutá, pokud je nastavena, [Uzavření soukromých zpráv](./dm-lock.mdx). Captcha platí pro **všechny** příchozí. |
| 🔴 **DISCON 2** | Kritický stav | Vše z úrovně 3 a navíc **zmrazená captcha**: nikdo nevstoupí. Bez captchy místo ní zapneme [režim raidu](./raid-mode.md). |
| ⚪ **DISCON 1** | Katastrofa | Vše z úrovně 2 a navíc **uzamčení**: @everyone už nemůže psát, reagovat, mluvit v hlasovém kanálu ani používat příkazy. |

### Ověření Discordu {#verification}

Každá úroveň nastavuje úroveň ověření Discordu vašeho serveru: střední na úrovních 5 a 4 (vysoké na úrovni 4, pokud captcha není nastavena), nejvyšší od úrovně 3 po úroveň 1.

### Captcha při vstupu a zmrazená captcha {#captcha}

- **Úroveň 4**: zapneme captchu, pokud je nastavena, i když jste ji vypnuli, aniž bychom sahali na její kanál nebo roli. Pak se řídí vaším nastavením [spouštění](./captcha.md#trigger): v režimu **Automaticky** se mimo raid zatím nikomu nevnucuje.
- **Úroveň 3**: captcha platí pro všechny příchozí, bez ohledu na své spouštění (viz [přednost před spouštěči](#priority)).
- **Úrovně 2 a 1**: captchu zapneme a **zmrazíme**. Příchozí dostanou ověřovací roli a čekají před branou: dokud úroveň platí, nemohou úkol vyřešit. Po zvýšení úrovně projdou captchou normálně, aniž by se museli znovu připojovat. Při snížení úrovně vrátíme captchu do stavu, v jakém byla předtím.

### Uzavření soukromých zpráv {#dm-lock}

Od úrovně 3 zapneme [Uzavření soukromých zpráv](./dm-lock.mdx): právě soukromými zprávami se šíří podvody, když se server zavírá. Vyžaduje [komunitní režim](../guides/community.md) a oprávnění „**Spravovat server**“ pro RaidProtect. Bez těchto předpokladů se úroveň přesto uplatní a upozornění vám oznámí, že blokaci soukromých zpráv nešlo zapnout.

### Uzamčení úrovně 1 {#lockdown}

Na úrovni 1 odebereme roli **@everyone** oprávnění k vyjadřování: posílat zprávy (včetně vláken), přidávat reakce, vytvářet vlákna, posílat hlasové zprávy, přikládat soubory, mluvit v hlasovém kanálu a používat příkazy aplikací. Při snížení úrovně se obnoví přesně tak, jak byla.

## 🧩 Předpoklady úrovní 2 a 1 {#requirements}

Aby úrovně 2 a 1 příchozí skutečně zadržely u vstupu, musí být splněna jedna z těchto dvou podmínek:

- **Nastavená captcha** (kanál a ověřovací role): je to doporučené řešení. Zmrazená captcha zadrží všechny a po uklidnění situace pustí dovnitř oprávněné členy. [Nastavte captchu](./captcha.md#config).
- **Jinak akce Auto RaidMode „Vyhazovat nově příchozí“**: bez captchy zapneme režim raidu a o osudu příchozích rozhoduje jeho akce. S akcí „**Zablokovat pozvánky**“ (výchozí nastavení) režim raidu otevřený DISCONem nikoho nevyhodí. Nastavíte ji v [nastavení Auto RaidMode](./raid-mode.md#config).

Uzamčení na úrovni 1 také vyžaduje, aby RaidProtect mohl upravit roli @everyone (oprávnění „**Spravovat role**“). Pokud se mu to nepodaří, zobrazí se varování.

## 🔓 Co úroveň 1 neuzamkne {#lockdown-leaks}

Uzamčení se týká jen role **@everyone**. Člen tedy zůstane schopen psát, pokud mu to umožňuje jiný zdroj:

- **Role získaná bez moderátora**, která sama tato oprávnění má: role z otázek Onboardingu Discordu, [automatické role](./onboarding.md#autorole) RaidProtectu.
- **Udělení oprávnění v kanálu** pro jednu z těchto rolí.
- **Udělení oprávnění @everyone v kanálu** (například „Posílat zprávy“ povolené v `#obecné`).

Nastavení DISCON vám tyto přístupy vypíše v oranžovém rámečku. Chcete-li je zneškodnit, odeberte tato oprávnění dotčeným rolím a ponechte je @everyone na úrovni serveru: stačí oprávnění serveru, udělení v kanálu je pak zbytečné.

:::tip
Role vašeho týmu si mohou ponechat vlastní udělení oprávnění v kanálech: díky tomu mohou během uzamčení dál moderovat.
:::

## ⚖️ Přednost před automatickými spouštěči {#priority}

[Captcha](./captcha.md#trigger) má nastavení spouštění (Automaticky, Inteligentně, Neustále). Od **úrovně 3** má DISCON přednost před tímto nastavením: captcha platí pro **všechny** příchozí, bez posuzování jednotlivých případů. DISCON je rozhodnutí vašeho týmu a automatický spouštěč ho nezpochybňuje.

K tomu musí být captcha [nastavena](./captcha.md#config), s kanálem a rolí. Pokud je jen vypnutá, zapneme ji na dobu poplachu. Pokud nebyla nikdy nastavena, DISCON ji nemůže vnutit: ověření Discordu se zpřísní a na úrovních 2 a 1 převezme roli [režim raidu](./raid-mode.md).

## 🛠️ Nastavení DISCON {#config}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle položky „**DISCON**“.
4. Vyberte ve výběru kanál panelu (textový nebo hlasový), nebo klikněte na „**Vytvořit kanál panelu**“.
5. Volitelně ([Premium](/cs/premium)) vyberte stavový hlasový kanál, nebo klikněte na „**Vytvořit stavový kanál**“.

Pod nastavením najdete aktuální úroveň, pět tlačítek úrovní a **stupnici úrovní**, která popisuje, co každá úroveň udělá na vašem serveru.

<Settings start="discon" />

### Kanál panelu {#panel-channel}

Tlačítka panelu nevyžadují žádné oprávnění: **jako kontrola slouží přístup ke kanálu**. Vyberte proto kanál vyhrazený vašemu týmu.

- Kanál viditelný pro celý server je odmítnut: kterýkoli člen by v něm mohl změnit úroveň.
- Hlasový kanál také vyhovuje: panel se pak zveřejní v jeho integrovaném textovém kanálu.
- „**Vytvořit kanál panelu**“ vytvoří kanál `#discon` neviditelný pro @everyone. Poté ho otevřete rolím svého týmu.

### Stavový hlasový kanál <span className="badge-premium">Premium</span> {#voice}

Hlasový kanál, jehož název zobrazuje aktuální úroveň, viditelný na první pohled v seznamu kanálů: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Nikdo se do něj nemůže připojit. „**Vytvořit stavový kanál**“ ho vytvoří vedle kanálu panelu, se stejnými oprávněními.

:::info
Discord omezuje přejmenování kanálu zhruba na 2krát za 10 minut. Pokud měníte úroveň rychleji, může se název hlasového kanálu zpožďovat: referenční je panel.
:::

## 📟 Panel DISCON {#panel}

Panel je zpráva zveřejněná ve zvoleném kanálu. Zobrazuje aktuální úroveň, legendu pěti úrovní s jejich účinky na váš server a pět tlačítek úrovní. Jeho barva sleduje aktuální úroveň.

Chcete-li změnit úroveň, jednoduše klikněte na odpovídající tlačítko. Pokud lze úroveň použít jen částečně (captcha není nastavena, chybí komunitní režim, chybí oprávnění), zobrazí se dočasné varování.

Panel DISCON je také [vyhrazené místo pro `/display staff`](./display.mdx#staff): můžete do něj přidávat bloky z `/display staff`, ale jeho kanál se nastavuje jen v nastavení DISCON.

## 📑 Logy DISCON {#logs}

Každá změna úrovně se zapíše do vašich [logů serveru](./moderation.mdx#logs) spolu s členem, který ji provedl:

- „**Úroveň nebezpečí** byla zvýšena z 5 na 3 členem @Moderátor.“
- „**Úroveň nebezpečí** byla snížena z 3 na 5 členem @Moderátor.“

## Časté dotazy {#faq}

### Kdo může měnit úroveň DISCON?

Každý, kdo vidí kanál panelu. Tlačítka nekontrolují žádné oprávnění: jako filtr slouží kanál vyhrazený týmu. Administrátoři mohou úroveň měnit také z `/settings`.

### Mění se úroveň DISCON během raidu automaticky?

Ne. DISCON vždy řídí váš tým. [Auto RaidMode](./raid-mode.md) zůstává automatickou ochranou proti vlnám příchodů.

### Co se stane, když se vrátíme na úroveň 5?

Vrátíme střední ověření a zrušíme to, co DISCON zapnul: captchu, režim captchy, Uzavření soukromých zpráv, režim raidu a uzamčení. To, co jste před zvýšením úrovně zapnuli sami, zůstane zachováno.

### Funguje úroveň 2 bez captchy?

Ano, ale pak zapne režim raidu, který příchozí vyhazuje, jen pokud je akce Auto RaidMode „Vyhazovat nově příchozí“. Aby úroveň 2 zadržela všechny, nastavte captchu.

### Proč mohou někteří členové na úrovni 1 stále psát?

Uzamčení odebírá hlas jen roli @everyone. Příchozí role nebo udělení oprávnění v kanálu, které dává oprávnění psát, ho přesto vrátí. Nastavení DISCON tyto přístupy vypisuje, abyste je mohli odebrat.

### Je stavový hlasový kanál povinný?

Ne, je volitelný a vyhrazený pro Premium. K ovládání a zobrazení úrovně stačí panel.
