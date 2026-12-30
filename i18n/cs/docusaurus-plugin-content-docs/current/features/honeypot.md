---
title: "HoneyPot na Discordu: kanál-past proti spammerům"
heading: "HoneyPot: kanál-past na spammery"
sidebar_label: HoneyPot
description: "Vytvořte na Discord serveru kanál-past: napadené účty a spamovací boty, kteří do něj napíšou, jsou sankcionováni a jejich zprávy smazány."
keywords: ["kanál past", "past na boty", "návnada", "hrnec medu"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Napadený účet](/learn/token-grabber) nebo spamovací bot často pošle tutéž zprávu do všech kanálů Discord serveru. **HoneyPot** RaidProtectu toho využívá k jejich chycení: je to antispamový kanál-past, kam **[nemá nikdo psát](/learn/honeypot-warming)**. Vaši skuteční členové se mu vyhýbají a ti, kdo tam přesto napíšou, jsou sankcionováni automaticky.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**K čemu to je:** chytat [napadené účty](/learn/hacked-account) a boty, které spamují odkazy nebo text.
- <BotIcon name="Sanctions" />**Ve výchozím stavu:** po zapnutí uplatní okamžitý softban.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Ochrana', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Jak kanál-past funguje? {#working}

Když HoneyPot zapnete, RaidProtect vytvoří textový kanál **úplně nahoře na vašem serveru** s výstižným názvem vybraným náhodně. Tento kanál má tři vlastnosti:

- **Psát do něj může každý**, včetně členů, kteří ještě neprošli captchou, a těch, kdo mají [roli Jail](./sanctions.mdx#jail). Je to záměr: napadený účet nebo bot se nesmí pastí vyhnout.
- Při vytvoření kanálu se zveřejní **varovná zpráva** („SEM NEPOSÍLEJTE ŽÁDNÉ ZPRÁVY“) s tlačítkem „**Translate**“, aby si ji každý mohl přečíst ve svém jazyce.
- **Počítadlo nahlášených účtů** se objeví jako tlačítko vedle „**Translate**“ hned od prvního chyceného účtu.

Jakmile člen do tohoto kanálu napíše:

1. RaidProtect uplatní **sankci, kterou jste zvolili** (ban, softban, vyhození, timeout nebo jail), aniž by členovi poslal soukromou zprávu.
2. **Zprávy, které tento člen poslal za posledních 10 minut,** se smažou na celém serveru, aby se zastavil spam, pokud se už rozšířil do jiných kanálů.
3. Akce se zapíše do logů automatické moderace (důvod: *Spam z napadeného uživatelského účtu*).

Pokud jste zvolili [odklad před sankcí](#grace), má člen nejdřív možnost říct, že šlo o omyl.

## <BotIcon name="Settings" />Nastavení HoneyPotu {#config}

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

### Otevření obrazovky příkazem /honeypot {#command}

Příkaz `/honeypot` otevře tuto obrazovku přímo, bez `/settings`.

<Command name="/honeypot" />

### Výběr sankce {#sanction}

<SettingsPath to={['Ochrana', 'HoneyPot', 'Použitá sankce']} />

Ve výchozím stavu HoneyPot uplatní **Softban**. Je to dobrý kompromis: smaže zprávy a napadený účet vyhodí, ale jeho oprávněný majitel se může vrátit, až účet zabezpečí. K dispozici jsou i další [sankce](/learn/discord-sanctions):

| Sankce | Účinek | Nabízené délky | Dostupnost |
|---|---|---|---|
| **Ban** | Vyloučí člena ze serveru a smaže jeho nedávné zprávy. Dočasný (ve výchozím stavu 1 den). | Trvale, 1 den, 7 dní, 30 dní | Zdarma |
| **Softban** | Zabanuje a hned zruší ban: smaže zprávy, ale člen se může vrátit | Žádná | Zdarma |
| **Vyhození (Kick)** | Vyloučí člena, který se může volně vrátit | Žádná | <PremiumTag /> |
| **Timeout** | Zabrání členovi psát po zvolenou dobu (nejvýše 28 dní bez role Mute) | 5 minut, 1 hodina, 1 den, 28 dní | <PremiumTag /> |
| **Jail** | Udělí [roli Jail](./sanctions.mdx#jail) nastavenou na vašem serveru | Trvale, 1 hodina, 1 den, 7 dní | <PremiumTag /> |

U sankcí s dobou ji zvolte ve výběru „**Doba**“ (ve výchozím stavu 1 den), nebo zvolte „**Vlastní hodnota**“ a zadejte vlastní (například `5m`, `1h`, `2d`; nejméně 1 minuta). U Softbanu a Vyhození je výběr zašedlý.

**Trvalý** ban nebo jail se sám nezruší. Když sankci změníte, zvolená doba se zachová, pokud je stále možná (trvalá sankce se nezmění na Timeout).

Jen **Ban** a **Softban** umožňují Discordu nativně smazat zprávy napadeného účtu **na celém serveru** najednou.

<PremiumCard only>

U ostatních sankcí (Kick, Timeout, Jail) zprávy maže sám RaidProtect.

</PremiumCard>

:::info Když se sankce změní
- **Jail** bez nastavené role se změní na **Timeout**. Výběr to uvádí pod sankcí.
- Pokud má váš server [roli Mute](./sanctions.mdx#mute), timeout delší než váš [práh mute](./sanctions.mdx#mute-threshold) jde přes tuto roli.
- Pokud váš server o Premium přijde, sankce Premium se při dalším spuštění automaticky vrátí na **Softban**.
:::

### Odklad před sankcí {#grace}

<SettingsPath to={['Ochrana', 'HoneyPot', 'Odklad před sankcí']} />

Člen v dobré víře může do HoneyPotu napsat omylem. **Odklad před sankcí** mu dá čas to nahlásit, než bude sankcionován. Zvolte „**Okamžitá sankce**“ (výchozí), nebo „**Nejdřív se zeptat, sankce po**“ 30 sekundách, 1 minutě, 2 minutách či 5 minutách.

S odkladem:

- zpráva se **odstraní** a člen je v kanálu-pasti **zmíněn** s tlačítkem „**Byl to omyl**“;
- tlačítko může stisknout jen tento člen. Pokud klikne včas, žádná sankce se neuplatní;
- pokud tlačítko do konce odkladu nestiskne, sankce přijde.

:::info
Spamovací bot obvykle posílá všude stejný text. Účet, který **stejnou zprávu** pošle i jinde, je sankcionován **okamžitě**, bez čekání.
:::

### Ignorovaní členové {#ignore}

<SettingsPath to={['Ochrana', 'HoneyPot', 'Ignorovaní členové']} />

Vyberte, **kdo nebude sankcionován**, když napíše do HoneyPotu:

- „**Nikdo (kromě členů, které nelze moderovat)**“ *(výchozí)*: sankcionován je každý, i tým. Automaticky ušetřeni jsou jen členové, které bot nemůže moderovat (role výše než role RaidProtectu).
- „**Tým (Admin / Spravovat server / Spravovat kanály)**“: členové s oprávněním `Administrátor`, `Spravovat server` nebo `Spravovat kanály` sankcionováni nejsou.
- „**Členové ignorovaní Antispamem**“: RaidProtect znovu použije role a členy ignorované [Anti-spamem](./anti-spam.mdx#ignore). Pokud je tento seznam prázdný, ignorují se členové s oprávněním `Administrátor`, `Spravovat server` nebo `Spravovat zprávy`.

V každém případě RaidProtect **nikdy nesankcionuje sám sebe ani jiné boty**: boti HoneyPot nespouštějí.

## <BotIcon name="ScamLens" />HoneyPot a ScamLens: kdo dělá co? {#scamlens-combo}

**[ScamLens](./scam-images.md)** je antipodvodová ochrana RaidProtectu. Na vašem serveru je ve výchozím stavu aktivní, bez jakéhokoli nastavení: analyzuje obrázky, maže ty, které jsou známými podvody (krypto, falešné giveaway, falešné nabídky kasin), a sankcionuje napadený účet, s velmi vysokou spolehlivostí.

Na podvody s obrázky tedy ScamLens zcela stačí. HoneyPot ho doplňuje, pokud chcete nejvyšší bezpečnost a blokovat i **další druhy spamu**. Když jsou aktivní oba:

- **ScamLens jde první.** Pokud je obrázek zaslaný do HoneyPotu už známý, zprávu smaže a napadený účet sankcionuje ScamLens; sankce HoneyPotu se navíc neuplatní. Pokud ScamLens zprávu smaže bez sankce, HoneyPot sankcionuje okamžitě, bez [odkladu](#grace).
- **HoneyPot přebírá štafetu** u všeho ostatního: nové obrázky, které ještě nejsou známé, spam s odkazy, hromadné zmínky, textové raidy, boty.
- **Každý nový obrázek chycený HoneyPotem obohatí ScamLens**, který ho pak může blokovat na všech chráněných serverech.
- **ScamLens se řídí vaším HoneyPotem**: dokud mu nedáte vlastní nastavení, uplatňuje [sankci a dobu](./scam-images.md#config) vašeho HoneyPotu.

## Často kladené otázky {#faq}

### Jak zablokovat spamovací boty na Discordu?

Zapněte HoneyPot v `/settings`, záložka Ochrana: bot, který píše do všech kanálů, napíše i do kanálu-pasti a je sankcionován automaticky. [Anti-spam](./anti-spam.mdx) se stará o členy, kteří v ostatních kanálech posílají příliš mnoho zpráv, a [ScamLens](./scam-images.md) o podvodné obrázky.

### Jak vytvořit kanál HoneyPot na Discordu?

Kanál nemusíte vytvářet sami. Zadejte příkaz `/honeypot` a klikněte na „**Zapnout**“: RaidProtect vytvoří kanál-past v horní části serveru, nastaví jeho oprávnění a zveřejní v něm varovnou zprávu.

### Je HoneyPot zdarma?

Ano. Kanál-past je zdarma, se sankcí Softban nebo Ban. Vyhození, Timeout a Jail jsou vyhrazeny serverům [Premium](/premium).

### Je HoneyPot užitečný, když už mám ScamLens?

Na podvody s obrázky ScamLens zcela stačí: je aktivní ve výchozím nastavení a sám je odhaluje, maže a sankcionuje. HoneyPot se hodí hlavně k blokování dalších druhů spamu, například spamu s odkazy, textových raidů a botů.

### Jakou sankci HoneyPot uplatní?

Ve výchozím nastavení Softban. Můžete zvolit jinou sankci: Ban a Softban jsou zdarma, zatímco Kick, Timeout a Jail jsou vyhrazeny serverům s Premium. Ban v HoneyPotu trvá ve výchozím nastavení 1 den, tuto dobu můžete změnit.

### Člen napsal do HoneyPotu omylem, co dělat?

Zapněte odklad před sankcí: zpráva se odstraní, člen je zmíněn a má 30 sekund až 5 minut na kliknutí na „**Byl to omyl**“. Pokud klikne včas, sankcionován není. Účet, který tutéž zprávu poslal i jinde, je naopak sankcionován okamžitě.

### Jsou členové týmu sankcionováni, když napíšou do HoneyPotu?

Záleží na volbě „**Ignorovaní členové**“. Ve výchozím stavu je sankcionován každý, i tým. RaidProtect nikdy nesankcionuje sám sebe a boti past nikdy nespouštějí.

### Co se stane se zprávami účtu chyceného HoneyPotem?

Kromě sankce se zprávy, které tento člen poslal za posledních 10 minut, smažou na celém serveru, aby se zastavil spam, pokud se už rozšířil do jiných kanálů.
