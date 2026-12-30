---
title: "Anti-raid na Discordu: ochrana serveru před raidy"
heading: "Anti-raid: blokování hromadných příchodů"
sidebar_label: Anti-raid
description: "Anti-raid RaidProtectu odhalí vlny nových účtů na vašem Discord serveru a automaticky je zablokuje. Nastavení, příkazy a časté dotazy."
keywords: ["útok", "raid", "hromadné připojování", "útok na server", "ochrana před raidy"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Raid na Discordu](/learn/discord-raid) je vlna účtů, které se během několika sekund připojí na váš server, aby ho spamovaly nebo obtěžovaly vaše členy. **Anti-raid** RaidProtectu tuto vlnu pozná a zastaví sám, i když není připojený žádný moderátor. Vy určíte, co bot s příchozími udělá: zablokuje pozvánky, vyhodí je, nebo je pošle na [captchu](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**K čemu to je:** zastavit hromadný příchod účtů a po odeznění vlny server zase otevřít.
- <BotIcon name="Time" />**Výchozí stav:** spustí se při 10 příchodech za 10 sekund a trvá 5 minut.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Příchody', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Jak anti-raid funguje? {#raid-mode}

<Anchor id="working" />Během raidu přicházejí účty rychleji, než je moderátoři stíhají banovat. RaidProtect je proto nevyřizuje jeden po druhém: přepne server do **režimu raidu**, který zasáhne všechny příchody najednou.

1. **Pozná vlnu.** **Auto RaidMode** počítá příchody za 10 sekund. Když překročí váš práh, zapne režim raidu.
2. **Zablokuje příchozí.** Ve výchozím stavu Discord zavře pozvánky. Můžete zvolit [jinou akci](#action).
3. **Vyřídí vlnu.** Účty, které už vstoupily, se vyhodí, nebo se vrátí za captchu, pokud jste zvolili akci s captchou.
4. **Znovu otevře server.** Režim raidu se vypne po [zvolené době](#duration), nejvýše po 24 hodinách.

Každé zapnutí i vypnutí oznámí zpráva ve vašem kanálu logů. [Uvítací zpráva](./onboarding.md#welcome-message) je během té doby pozastavená, aby nezaplnila vstupní kanál.

## <BotIcon name="Settings" />Nastavení automatického anti-raidu {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.
4. Zapněte ho přepínačem vpravo nahoře.

Všechna nastavení níže jsou na této obrazovce. RaidProtect potřebuje oprávnění **Spravovat server**.

<Settings start="antiraid" />

### Počet příchodů {#threshold}

<SettingsPath to={['Příchody', 'Auto RaidMode', 'Počet členů / 10 sekund']} />

Zvolte 10, 15, 20 nebo 30 členů za 10 sekund, nebo „**Vlastní hodnotu**“. Pro většinu serverů vyhovuje 10 až 20. Pokud u vás často přichází hodně členů najednou, číslo zvyšte: jinak může režim raidu spustit i obyčejné oznámení nebo partnerství, aniž by šlo o raid (falešný poplach).

### Délka {#duration}

<SettingsPath to={['Příchody', 'Auto RaidMode', 'Délka do vypnutí']} />

Zvolte 1, 2, 5 nebo 10 minut, nebo „**Vlastní hodnotu**“ od 10 sekund do 24 hodin (například `5m 30s`). Ve výchozím stavu režim raidu trvá 5 minut.

### Akce během raidu {#action}

<SettingsPath to={['Příchody', 'Auto RaidMode', 'Akce během raidu']} />

| Akce | Co se stane s novými účty | Dostupnost |
|---|---|---|
| „**Zablokovat pozvánky**“ (výchozí) | Discord zavře pozvánky serveru, nikdo nevstoupí. | Zdarma, vyžaduje komunitu |
| „**Vyhazovat nově příchozí**“ | Každý příchozí je vyhozen a dostane soukromou zprávu, která ho vyzve, aby se po raidu vrátil. | <PremiumTag /> |
| „**Poslat na captchu**“ | Příchozí musí captchu splnit, aby vstoupili. | Zdarma, vyžaduje aktivní captchu |
| „**Captcha pozastavená během raidu**“ | Příchozí čekají na konec vlny, než captchu projdou. | Zdarma, vyžaduje aktivní captchu |

:::warning
„**Zablokovat pozvánky**“ vyžaduje komunitní funkce Discordu. [Ověřte, že je na vašem serveru komunita zapnutá.](../guides/community.md) Ostatní akce fungují i bez ní.

Pokud zvolíte akci s captchou, ale captcha nejde použít, RaidProtect vlnu vyhodí a poté zablokuje pozvánky.
:::

:::tip
Při akci s captchou nastavte [spouštění captchy](./captcha.md#trigger) na **Automaticky**: noví členové ji pak procházejí jen během raidu.
:::

#### Vyhazovat nově příchozí <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Akce „**Vyhazovat nově příchozí**“ funguje i bez komunity Discordu. Nahrazuje dřívější přepínač „**Režim vyhazování**“. Pokud Premium skončí, akce se vrátí na „**Zablokovat pozvánky**“.

</PremiumCard>

### Zavřít soukromé zprávy během raidu {#close-dm}

<SettingsPath to={['Příchody', 'Auto RaidMode', 'Zavřít soukromé zprávy']} />

Raideři často využijí příležitost a posílají vašim členům v soukromých zprávách [podvody](/learn/token-grabber) a phishing. S touto volbou se soukromé zprávy mezi členy serveru zavřou, jakmile se Auto RaidMode zapne, a na konci se vrátí k předchozímu nastavení.

Platí jen s akcí „**Zablokovat pozvánky**“. Chcete-li soukromé zprávy zavřít trvale, použijte [Uzavření soukromých zpráv](./dm-lock.mdx).

## <BotIcon name="Alert" />Ruční zapnutí nebo zastavení režimu raidu {#enable}

Vidíte, že raid začíná pod prahem, nebo útok očekáváte? Nečekejte na detekci.

<Command name="/raidmode [status] [duration]" />

- **Bez volby** příkaz zobrazí stav režimu raidu s tlačítkem pro jeho zapnutí nebo zastavení.
- <Anchor id="disable" />**`[status]`**: `True` pro zapnutí, `False` pro zastavení.
- **`[duration]`**: například `30m` nebo `2h`, nejvýše 24 hodin. Bez zadané doby platí doba Auto RaidMode.

Ruční režim raidu uplatní stejnou [akci](#action) jako Auto RaidMode. Příkaz lze také [používat s prefixem](../guides/prefix.md).

Chcete-li server zavřít novým členům na déle než 24 hodin, použijte raději [Uzavření příchodů](./join-lock.mdx) příkazem `/joinlock`.

## <BotIcon name="User" />Pustit člena dovnitř během raidu {#bypass-raid}

Čekáte někoho důvěryhodného? Dejte mu 10 minut, aby se připojil k serveru a nebyl vyhozen.

<Command name="/bypass raid [user]" />

Nahraďte `[user]` jeho [ID](../guides/id.mdx). Bez uživatele příkaz zobrazí seznam povolených členů, nejvýše 7 současně.

:::warning
Tento příkaz se používá jen s akcí „**Vyhazovat nově příchozí**“. Když jsou pozvánky zablokované, Discord nepustí nikoho. U akce s captchou použijte [bypass captchy](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Odmítání příliš nových účtů {#minage}

Raidy často využívají účty vytvořené ten samý den. Můžete je odmítat celý rok, ne jen během vlny.

<FeatureCard icon="Calendar" title="Minimální stáří účtu" to="/docs/features/onboarding#minage">

Zvolte požadované stáří a co se stane s příliš novými účty: vyhození, karanténa do dosažení požadovaného stáří, nebo čekání za captchou.

</FeatureCard>

### Povolení nového účtu {#bypass-minage}

<Command name="/bypass minage [user]" />

Vše je vysvětleno v části o [bypassu minimálního stáří](./onboarding.md#bypass-minage).

## Často kladené otázky {#faq}

### Můj Discord server je pod raidem, co dělat?

Okamžitě zapněte režim raidu příkazem `/raidmode` a zastavte příchody. Pokud raideři, kteří už vstoupili, spamují, uzamkněte dotčené kanály příkazem [`/lock`](./channel-lock.md), nebo přepněte [DISCON](./discon.md) na úroveň 1, čímž `@everyone` ztratí právo psát. Až se situace uklidní, zabanujte zbývající účty a postižené kanály či role opravte pomocí [záloh](./backup.md).

### Jak chránit Discord server před raidy?

Zapněte Auto RaidMode, vyžadujte [minimální stáří účtu](./onboarding.md#minage) a přidejte u vstupu [captchu](./captcha.md). [Anti-spam](./anti-spam.mdx) se postará o zprávy těch, kteří přesto projdou.

### Je anti-raid RaidProtectu zdarma?

Ano. Automatická detekce, příkaz `/raidmode`, blokování pozvánek a obě akce s captchou jsou zdarma. Jen akce „**Vyhazovat nově příchozí**“ je vyhrazena pro servery [Premium](/premium).

### Režim raidu se zapnul bez raidu, jak tomu předejít?

Přišlo najednou hodně členů, například po oznámení. Zastavte ho příkazem `/raidmode` a poté zvyšte [počet příchodů](#threshold) v nastavení Auto RaidMode.

### Jaký je rozdíl mezi anti-raidem a anti-spamem?

Anti-raid sleduje **příchody**: zastaví vlnu účtů, které se připojují na server. [Anti-spam](./anti-spam.mdx) sleduje **zprávy**: sankcionuje člena, který jich posílá příliš mnoho.

### Zapíná se režim raidu automaticky?

Ano. Ve výchozím stavu zapneme režim raidu, jakmile se na váš server za 10 sekund připojí 10 uživatelů. Tento práh lze nastavit v Auto RaidMode.

### Co režim raidu dělá s novými příchozími?

Záleží na zvolené akci: zablokovat pozvánky (výchozí), vyhazovat příchozí ([Premium](/premium)), poslat je na captchu, nebo je nechat čekat před pozastavenou captchou do konce vlny.

### Jak zapnu režim raidu ručně?

Uživatel s oprávněním vyhazovat spustí příkaz `/raidmode`. V kanálu logů se pak zveřejní zpráva o zapnutí a na příchozí se uplatní zvolená akce.

### Vypíná se režim raidu sám?

Ano. Vypne se po době zvolené v `/raidmode`, jinak po době Auto RaidMode (ve výchozím stavu 5 minut, nejvýše 24 hodin). Můžete ho zastavit dřív stejným příkazem.

### Musím mít zapnutou komunitu Discordu?

Jen pro akci „**Zablokovat pozvánky**“, která využívá zavření pozvánek v Discordu. Akce „**Vyhazovat nově příchozí**“, „**Poslat na captchu**“ a „**Captcha pozastavená během raidu**“ fungují i bez ní.

### Mohu nechat důvěryhodného člena připojit se během raidu?

Ano, příkazem `/bypass raid [user]`, když je akce „**Vyhazovat nově příchozí**“: člen má pak 10 minut na připojení bez vyhození (nejvýše 7 uživatelů s bypassem současně). U akcí s captchou použijte `/bypass captcha [user]`.
