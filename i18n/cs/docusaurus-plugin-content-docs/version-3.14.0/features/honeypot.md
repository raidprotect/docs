---
title: HoneyPot
description: "HoneyPot od RaidProtectu je antispamový kanál-past, který na vašem serveru Discordu automaticky odhalí a sankcionuje napadené účty a spamovací boty."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

**HoneyPot** (neboli kanál-past) od RaidProtectu je antispamová funkce: kanál, do kterého **[nemá nikdo psát](/cs/learn/honeypot-warming)**. Skuteční členové vědí, že se mu mají vyhnout, takže do něj píšou jen **[napadené účty](/cs/learn/token-grabber)** nebo spamovací boty. RaidProtect je automaticky sankcionuje.

:::info
**ScamLens už máte ve výchozím nastavení.** Ochrana proti podvodům [ScamLens](./scam-images.md) je na vašem serveru aktivní bez jakéhokoli nastavení: specializuje se na **podvodné obrázky**, odhaluje je, maže a napadený účet sankcionuje s velmi vysokou spolehlivostí. Na podvody s obrázky tedy ScamLens zcela stačí. HoneyPot se hodí hlavně tehdy, když chcete maximální zabezpečení a blokovat **další druhy spamu**: spam s odkazy, textové raidy, boty.
:::

## ❓ Jak to funguje? {#working}

Když HoneyPot zapnete, RaidProtect vytvoří textový kanál **úplně nahoře na vašem serveru** s výstižným názvem vybraným náhodně. Tento kanál má tři vlastnosti:
- **Psát do něj může každý**, včetně členů, kteří ještě neprošli captchou, a těch, kdo mají [roli Jail](./sanctions.mdx#jail). Je to záměr: napadený účet nebo bot se nesmí pastí vyhnout.
- Při vytvoření kanálu se zveřejní **varovná zpráva** („SEM NEPOSÍLEJTE ŽÁDNÉ ZPRÁVY“) s tlačítkem „**Translate**“, aby si ji každý mohl přečíst ve svém jazyce.
- **Počítadlo nahlášených účtů** se objeví jako tlačítko vedle „**Translate**“ hned od prvního chyceného účtu.

Jakmile člen do tohoto kanálu napíše:
- RaidProtect uplatní **sankci, kterou jste zvolili** (ban, softban, vyhození, timeout, jail nebo mute), aniž by mu poslal soukromou zprávu.
- **Zprávy, které tento člen poslal za posledních 10 minut**, se smažou na celém serveru, aby se zastavil spam, pokud se už rozšířil do jiných kanálů.
- Akce se přidá do logů automatické moderace (důvod: *Spam z napadeného uživatelského účtu*).

Pokud jste zvolili [odklad před sankcí](#grace), má člen nejdřív možnost říct, že šlo o omyl.

## 🛠️ Nastavení HoneyPotu {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle „**HoneyPot**“.
4. Vpravo nahoře klikněte na „**Zapnout**“: RaidProtect vytvoří kanál, nastaví oprávnění a zveřejní varovnou zprávu.

<Settings start="honeypot" />

Po vytvoření kanálu můžete:
- **Vytvořit kanál znovu** (tlačítko vedle „**Kanál HoneyPot**“): smaže starý kanál a vytvoří nový s novým názvem. Hodí se, pokud si myslíte, že člen název kanálu-pasti sdílel, aby ho ostatní účty mohly obejít.
- **Vypnout** (přepínač vpravo nahoře): kanál se smaže a funkce se zastaví.

:::warning Požadovaná oprávnění
RaidProtect potřebuje oprávnění `Spravovat kanály` a `Zabanovat členy`. Bez nich se zobrazí chybové upozornění a tlačítka zůstanou zašedlá.
:::

### Výběr sankce {#sanction}

Ve výchozím nastavení HoneyPot uplatňuje **Softban**. Ve výběru „**Použitá sankce**“ je k dispozici několik [sankcí](/cs/learn/discord-sanctions):

| Sankce | Účinek | Dostupnost |
|---|---|---|
| **Ban** | Vyloučí člena ze serveru a smaže jeho nedávné zprávy. Dočasný (ve výchozím nastavení 1 den). | Zdarma |
| **Softban** | Zabanuje a hned odbanuje: zprávy se smažou, ale člen se může vrátit | Zdarma |
| **Vyhození (Kick)** | Vyloučí člena, který se může volně vrátit | Premium |
| **Timeout** | Člen nemůže po zvolenou dobu mluvit (max. 28 dní) | Premium |
| **Jail** | Přidělí [roli Jail](./sanctions.mdx#jail) nastavenou na vašem serveru | Premium |
| **Mute** | Přidělí [roli Mute](./sanctions.mdx#mute) nastavenou na vašem serveru | Premium |

U sankcí s dobou trvání (Ban, Timeout, Jail, Mute) zvolte dobu ve výběru „**Doba**“ (ve výchozím nastavení 1 den) nebo „**Vlastní hodnota**“ a zadejte vlastní (například `5m`, `1h`, `2d`; minimum je 1 minuta). U Softbanu a Vyhození, které dobu trvání nemají, je výběr zašedlý.

Nabízené hodnoty ve výběru se řídí sankcí:

| Sankce | Nabízené hodnoty |
|---|---|
| **Ban** | Trvale, 1 den, 7 dní, 30 dní |
| **Jail** | Trvale, 1 hodina, 1 den, 7 dní |
| **Mute** | 5 minut, 1 hodina, 1 den, 7 dní |
| **Timeout** | 5 minut, 1 hodina, 1 den, 28 dní |

Ban a Jail mohou být **trvalé**: sankce sama nevyprší. Při změně sankce se zvolená doba zachová, pokud je stále možná (trvalá sankce se nepřenese na Timeout ani Mute a Timeout zůstane pod 28 dny).

:::tip
**Softban** je dobrý kompromis: vyčistí zprávy a napadený účet vyhodí, ale oprávněný majitel se může vrátit, jakmile svůj účet zabezpečí.
:::

:::info
Jen **Ban** a **Softban** umožňují Discordu nativně smazat zprávy napadeného účtu **na celém serveru** najednou.  
U ostatních sankcí (Kick, Timeout, Jail, Mute) zprávy maže sám RaidProtect: jsou vyhrazeny serverům s [Premium](/cs/premium).
:::

:::info
- **Jail** nebo **Mute** bez nastavené role se změní na **Timeout**. Výběr to uvádí pod sankcí.
- Pokud váš server o Premium přijde, sankce Premium se při dalším spuštění automaticky vrátí na **Softban**.
:::

### Odklad před sankcí {#grace}

Člen jednající v dobré víře může do HoneyPotu napsat omylem. **Odklad před sankcí** mu dá čas to nahlásit, než bude sankcionován.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Ochrana**“.
3. Klikněte na „**Nastavit**“ vedle „**HoneyPot**“.
4. V části „**Odklad před sankcí**“ zvolte „**Okamžitá sankce**“ (výchozí) nebo „**Nejdřív se zeptat, sankce po**“ 30 sekundách, 1 minutě, 2 minutách či 5 minutách.

S odkladem:
- zpráva se **odstraní** a člen je v kanálu-pasti **zmíněn** s tlačítkem „**Byl to omyl**“;
- tlačítko může stisknout jen tento člen. Pokud ho stiskne včas, žádná sankce se neuplatní;
- pokud tlačítko do konce odkladu nestiskne, sankce přijde.

:::info
Spamovací bot obvykle posílá všude stejný text. Účet, který **stejnou zprávu** pošle i jinde, je sankcionován **okamžitě**, bez čekání.
:::

### Ignorovaní členové {#ignore}

Ve výběru „**Ignorovaní členové**“ můžete zvolit, **kdo sankcionován není**, když napíše do HoneyPotu:
- „**Nikdo (kromě členů, které nelze moderovat)**“ *(výchozí)*: sankcionován je každý, i tým. Automaticky ušetřeni jsou jen členové, které bot nemůže moderovat (role výše než role RaidProtectu).
- „**Tým (Admin / Spravovat server / Spravovat kanály)**“: členové s oprávněním `Administrátor`, `Spravovat server` nebo `Spravovat kanály` sankcionováni nejsou.
- „**Členové ignorovaní Antispamem**“: RaidProtect znovu použije role a členy ignorované [Anti-spamem](./anti-spam.mdx#ignore). Pokud je tento seznam prázdný, ignorují se členové s oprávněním `Administrátor`, `Spravovat server` nebo `Spravovat zprávy`.

:::info
RaidProtect **nikdy nesankcionuje sám sebe ani jiné boty**. Boty HoneyPot nespouštějí.
:::

## ℹ️ Příkaz /honeypot {#command}

Příkaz `/honeypot` otevře přímo obrazovku nastavení HoneyPotu, bez cesty přes `/settings`. Vyžaduje oprávnění `Spravovat server`.

Použijte příkaz: ```/honeypot```

## 🤝 HoneyPot a ScamLens jsou lepší spolu {#scamlens-combo}

RaidProtect už obsahuje **[ScamLens](./scam-images.md)**, který analyzuje obrázky a maže ty, které jsou známými podvody (krypto, falešné giveaway, falešné nabídky kasin).

Oba fungují ruku v ruce:
- **ScamLens je na řadě první.** Pokud je obrázek zveřejněný v HoneyPotu už známý, zprávu smaže a napadený účet sankcionuje ScamLens; sankce HoneyPotu se navíc neuplatní. Pokud ScamLens zprávu smaže, ale nesankcionuje, HoneyPot sankcionuje okamžitě, bez [odkladu](#grace).
- **HoneyPot přebírá štafetu** u všeho ostatního: nové obrázky, které ještě nejsou známé, spam s odkazy, hromadné zmínky, textové raidy, boty.
- **Každý nový obrázek chycený HoneyPotem obohatí ScamLens**, který ho pak může blokovat na všech chráněných serverech.
- **ScamLens se řídí vaším HoneyPotem**: dokud mu nedáte vlastní nastavení, uplatňuje [sankci a dobu](./scam-images.md#config) vašeho HoneyPotu.

ScamLens je na vašem serveru už ve výchozím nastavení aktivní. **Zapnutí HoneyPotu nic nerozbije**: jen doplní to, co už existuje, a pomůže RaidProtectu lépe chránit celou komunitu.

## Často kladené otázky {#faq}

### Je HoneyPot užitečný, když už mám ScamLens?

Na podvody s obrázky ScamLens zcela stačí: je aktivní ve výchozím nastavení a sám je odhaluje, maže a sankcionuje. HoneyPot se hodí hlavně k blokování dalších druhů spamu, například spamu s odkazy, textových raidů a botů.

### Jakou sankci HoneyPot uplatňuje?

Ve výchozím nastavení Softban. Můžete zvolit jinou sankci: Ban a Softban jsou zdarma, zatímco Kick, Timeout, Jail a Mute jsou vyhrazeny serverům s Premium. Ban v HoneyPotu trvá ve výchozím nastavení 1 den, tuto dobu můžete změnit.

### Člen napsal do HoneyPotu omylem, co mám dělat?

Zapněte odklad před sankcí: zpráva se odstraní, člen je zmíněn a má 30 sekund až 5 minut na to, aby klikl na „Byl to omyl“. Pokud klikne včas, sankcionován není. Účet, který stejnou zprávu poslal i jinde, je naproti tomu sankcionován okamžitě.

### Jsou členové týmu sankcionováni, když napíšou do HoneyPotu?

Záleží na možnosti „Ignorovaní členové“. Ve výchozím nastavení je sankcionován každý, i tým. RaidProtect nikdy nesankcionuje sám sebe a boty past nikdy nespouštějí.

### Co se stane se zprávami účtu chyceného HoneyPotem?

Kromě sankce se zprávy, které tento člen poslal za posledních 10 minut, smažou na celém serveru, aby se zastavil spam, pokud se už rozšířil do jiných kanálů.
