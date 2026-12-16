---
title: Anti-raid
description: "Režim raidu od RaidProtectu okamžitě zablokuje hromadné příchody na vašem serveru Discordu, automaticky ve chvíli, kdy odhalí podezřelou vlnu."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : zastaralé od verze 3.5.0 (ukazuje vyhození jako jedinou akci režimu raidu) */}

## Režim raidu {#raid-mode}

**Režim raidu** od RaidProtectu je nouzová funkce, která po dobu nejvýše 24 hodin řeší nové uživatele, kteří se během [podezřelé vlny příchodů](/cs/learn/discord-raid) pokoušejí připojit k vašemu serveru. Náš ochranný bot ho zapne sám, jakmile vlnu odhalí, a můžete ho spustit i ručně. Vy volíte, co s příchozími uděláme: zablokovat pozvánky, vyhazovat je, nebo je poslat na [captchu](./captcha.md). Chcete-li server pro nové členy zavřít natrvalo, použijte [příkaz `/joinlock`](./join-lock.mdx).

### ❓ Jak režim raidu funguje? {#working}

- **Detekce:** **Auto RaidMode** zapne režim raidu, když se k vašemu serveru připojí příliš mnoho uživatelů najednou. Ve výchozím nastavení se spustí při 10 příchodech za 10 sekund.
- **Reakce:** během režimu raidu se s příchozími zachází podle [akce během raidu](#action), kterou jste zvolili. Řeší se i účty z vlny, která režim spustila: jsou vyhozeny, nebo se u akcí s captchou vrátí před captchu.
- **Konec:** režim raidu se sám vypne po [nastavené době](#duration), ve výchozím nastavení po 5 minutách.
- **Logy:** při každém zapnutí a vypnutí se do kanálu logů zveřejní zpráva.
- **Uvítání:** [uvítací zpráva](./onboarding.md#welcome-message) během vlny mlčí, aby nezaplavila uvítací kanál.

:::warning
U akce „**Zablokovat pozvánky**“ (výchozí) jsou komunitní funkce Discordu pro režim raidu nezbytné. [Podle našeho návodu si ověřte, že je na vašem serveru zapnutá komunita.](../guides/community.md) Ostatní akce fungují i bez komunity.
:::

#### Zapnutí {#enable}

Uživatel s oprávněním vyhazovat může režim raidu zapnout ručně.

Použijte příkaz: ```/raidmode [status] [duration]```

- Bez možností příkaz zobrazí stav režimu raidu s tlačítkem pro jeho zapnutí nebo vypnutí.
- Za `[status]` dosaďte **True** pro zapnutí, **False** pro vypnutí.
- Za `[duration]` dosaďte požadovanou dobu (například `30m` nebo `2h`, nejvýše 24 hodin). Bez uvedené doby použijeme tu z Auto RaidMode.

O zapnutí se automaticky zveřejní zpráva v kanálu logů. Ruční režim raidu uplatní stejnou [akci](#action) jako Auto RaidMode.

#### Vypnutí {#disable}

Režim raidu se sám vypne na konci své doby. Až hrozba pomine, můžete ho zastavit i dříve příkazem `/raidmode`. 😇

:::info
Příkaz `raidmode` lze [použít s prefixem](../guides/prefix.md).
:::

### 🚨 Nastavení automatického režimu raidu {#config}

Pokud na váš server často přichází hodně nových členů najednou, je rozumné práh upravit, aby nedocházelo k falešným poplachům. Všechna nastavení najdete na jedné obrazovce.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.

Přepínač vpravo nahoře na obrazovce Auto RaidMode zapíná a vypíná. RaidProtect potřebuje oprávnění `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Práh počtu členů {#threshold}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.
4. V části „**Počet členů / 10 sekund**“ zvolte 10, 15, 20 nebo 30 členů, nebo „**Vlastní hodnota**“.

Práh se počítá v okně 10 sekund. Výchozí hodnota je 10 členů.

:::note
Pro dobrou účinnost systému doporučujeme hodnotu mezi 10 a 20 členy za 10 sekund.
:::

#### Doba trvání režimu raidu {#duration}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.
4. V části „**Délka do vypnutí**“ zvolte 1, 2, 5 nebo 10 minut, nebo „**Vlastní hodnota**“ od 10 sekund do 24 hodin (například `5m 30s`).

Výchozí doba je 5 minut.

#### Akce během raidu {#action}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.
4. V části „**Akce během raidu**“ zvolte akci, která se na příchozí uplatní.

| Akce | Účinek na příchozí | Dostupnost |
|---|---|---|
| „**Zablokovat pozvánky**“ (výchozí) | Discord zavře pozvánky serveru, nikdo nový se nepřipojí. | Zdarma, vyžaduje komunitu |
| „**Vyhazovat nově příchozí**“ | Každý příchozí je vyhozen a dostane soukromou zprávu s výzvou, aby se vrátil, až bude režim raidu vypnutý. | [Premium](/cs/premium) |
| „**Poslat na captchu**“ | Příchozí projdou captchou místo vyhození. | Zdarma, vyžaduje aktivní captchu |
| „**Captcha pozastavená během raidu**“ | Příchozí čekají před captchou a projdou ji po vlně. | Zdarma, vyžaduje aktivní captchu |

:::tip
U akcí s captchou nastavte [spouštění captchy](./captcha.md#trigger) na **Automatické**: captcha se pak vyžaduje jen během raidů a vaši příchozí jinak vstupují rovnou.
:::

#### Režim vyhazování <span className="badge-premium">Premium</span> {#kick-mode}

Dřívější přepínač „**Režim vyhazování**“ se stal akcí „**Vyhazovat nově příchozí**“ v části [akce během raidu](#action). Zůstává vyhrazena serverům s [**Premium**](/cs/premium) a funguje bez komunity Discordu. Pokud Premium vyprší, akce se vrátí na „**Zablokovat pozvánky**“. Stejně tak akce s captchou, jejíž captchu nelze použít, spadne zpět do běžného režimu (vlna se vyhodí, pak se zablokují pozvánky), nikdy ne na vyhazování.

#### Automatické zavření soukromých zpráv {#close-dm}

**Auto RaidMode** můžete nastavit tak, aby po svém zapnutí **automaticky zavřel soukromé zprávy serveru**. Přidá to další vrstvu ochrany během raidu: nové účty už nemohou členy kontaktovat soukromě, aby je [phishovaly](/cs/learn/token-grabber) nebo okrádaly.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Auto RaidMode**“.
4. Klikněte na „**Zapnout**“ vedle „**Zavřít soukromé zprávy**“.

Když režim raidu skončí, soukromé zprávy se vrátí k předchozímu nastavení.

:::info
Tato možnost se uplatní jen u akce „**Zablokovat pozvánky**“, která využívá bezpečnostní akce Discordu. Doplňuje [trvalé zavření soukromých zpráv](./dm-lock.mdx): bez trvalého zavření jsou soukromé zprávy zavřené jen během aktivního raidu.
:::

### 🎫 Bypass režimu raidu {#bypass-raid}

Čekáte na důvěryhodného člena, zatímco probíhá raid? Povolte mu připojení navzdory režimu raidu:

Použijte příkaz: ```/bypass raid [user]```

Za `[user]` dosaďte požadované [ID](../guides/id.mdx). Dotyčný bude mít 10 minut na to, aby se připojil k serveru, aniž by ho režim raidu vyhodil. Příkaz můžete použít i bez zadání uživatele, abyste zjistili aktuální seznam uživatelů s bypassem (nejvýše 7 uživatelů současně).

:::warning
Bypass režimu raidu se uplatní jen u akce „**Vyhazovat nově příchozí**“: uživatele zablokovaného na úrovni pozvánky nelze bypassovat. U akcí s captchou použijte raději [bypass captchy](./captcha.md#bypass).
:::

## Minimální stáří {#minage}

Minimální stáří účtu má vlastní část na stránce [Příchody a uvítání](./onboarding.md#minage): nastavení stáří, volba akce (vyhození, jail do dosažení požadovaného stáří, zadržení při vstupu) a bypass.

### 🎂 Bypass minimálního stáří účtu {#bypass-minage}

Použijte příkaz ```/bypass minage [user]```, podrobně popsaný v [bypassu minimálního stáří](./onboarding.md#bypass-minage).

## Často kladené otázky {#faq}

### Zapíná se režim raidu automaticky?

Ano. Ve výchozím nastavení režim raidu zapneme, jakmile se k vašemu serveru za 10 sekund připojí 10 uživatelů. Tento práh lze nastavit v Auto RaidMode.

### Co režim raidu dělá s novými příchozími?

Záleží na zvolené akci: zablokovat pozvánky (výchozí), vyhazovat příchozí ([Premium](/cs/premium)), poslat je na captchu, nebo je nechat čekat před pozastavenou captchou do konce vlny.

### Jak zapnu režim raidu ručně?

Uživatel s oprávněním vyhazovat spustí příkaz `/raidmode`. V kanálu logů se pak zveřejní zpráva o zapnutí a na příchozí se uplatní zvolená akce.

### Vypíná se režim raidu sám?

Ano. Vypne se po době zvolené v `/raidmode`, jinak po době z Auto RaidMode (ve výchozím nastavení 5 minut, nejvýše 24 hodin). Stejným příkazem ho můžete zastavit i dříve.

### Musím mít zapnutou komunitu Discordu?

Jen pro akci „**Zablokovat pozvánky**“, která využívá zavření pozvánek v Discordu. Akce „**Vyhazovat nově příchozí**“, „**Poslat na captchu**“ a „**Captcha pozastavená během raidu**“ fungují i bez ní.

### Mohu nechat důvěryhodného člena připojit se během raidu?

Ano, příkazem `/bypass raid [user]`, pokud je akce „**Vyhazovat nově příchozí**“: člen pak má 10 minut na to, aby se připojil bez vyhození (nejvýše 7 uživatelů s bypassem současně). U akcí s captchou použijte `/bypass captcha [user]`.
