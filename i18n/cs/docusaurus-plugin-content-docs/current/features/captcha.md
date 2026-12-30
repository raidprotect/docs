---
title: "Captcha na Discordu: ověřování nových členů"
heading: "Captcha: ověřování nových členů"
sidebar_label: Captcha (ověření)
description: "Přidejte captchu na vstup na svůj Discord server: každý nový člen prokáže, že je člověk, a raidy i selfboti zůstanou venku."
keywords: ["ověření", "člověk nebo bot", "boti při připojení", "ověřování členů", "selfboti"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raidy](/learn/discord-raid) a [selfboti](/learn/self-bot) přivádějí na váš Discord server automatické účty. **Captcha** RaidProtectu je zastaví u vchodu: každý nový člen musí vyřešit malou hádanku, než uvidí vaše kanály. Je volitelná a vy určíte, kdy ji vyžadovat: při každém příchodu, jen během raidu, nebo i u podezřelých účtů.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**K čemu to je:** pustit dovnitř lidi a zablokovat automatické účty dřív, než napíšou první zprávu.
- <BotIcon name="Time" />**Ve výchozím stavu:** po zapnutí se uplatní při každém příchodu, se 3 pokusy a 30 sekundami na vyřešení hádanky.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Příchody', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Jak captcha funguje? {#working}

Raid se téměř vždy opírá o jednorázové účty, vytvořené ve velkém, které se všechny připojí během pár sekund. Člověk malou hádanku vyřeší bez námahy, skript ji nezvládne, nebo se prozradí. Captcha tedy tyto účty zastaví, **než** stihnou napsat jedinou zprávu.

Opírá se o roli **@Neověřený** a kanál **#ověřování**. Když se uživatel připojí k vašemu serveru:

1. **Čeká u vchodu.** Dostane roli **@Neověřený**, která mu omezí přístup jen na kanál **#ověřování**. Tam je zmíněn a zmínka se poté smaže: kanál tak snadno najde.
2. **Projde zkouškou.** Klikne na tlačítko „**Ověřit**“ ve zprávě „**Systém ověření**“ a vyřeší hádanku v [Activity RaidProtect](#activity), aniž by opustil Discord. Pokud jste zvolili [klávesnici v Discordu](#keypad), zadá místo toho kód zobrazený na obrázku.
3. **Když uspěje, vstoupí.** Role **@Neověřený** se odebere a člen získá přístup na server. V tu chvíli dostane své [automatické role](./onboarding.md#autorole) a [uvítací zprávu](./onboarding.md#welcome-message).
4. **Když vyčerpá pokusy, je sankcionován.** Podle [vašeho nastavení](#difficulty) je vyhozen, dán do jailu, nebo zablokován na několik minut, než to může zkusit znovu. [Druhý neúspěch do 24 hodin](#lock) zamkne captchu na 24 hodin.

**Člen, který captchu nezkusí, není ve výchozím stavu vyhozen.** Zůstane na serveru bez přístupu, dokud se neověří. Můžete nastavit [lhůtu do vyhození](#timeout).

**Zpráva „Systém ověření“** je pro všechny příchozí stejná a do **#ověřování** nemůže nikdo psát. Její tlačítko „**Translate**“ ji přeloží do jazyka člena. Pokud se zpráva smaže, RaidProtect ji sám znovu pošle při dalším příchodu, při otevření obrazovky Captcha nebo příkazem `/display`.

**V lozích** je zapsán každý příchod s datem vzniku účtu, stejně jako úspěchy, neúspěchy a vypršené lhůty. Log úspěchu uvádí splněnou zkoušku („**Hádanka v Activity**“, „**Klávesnice na Discordu**“ nebo „**Zadaný kód**“) a čas, který člen potřeboval.

:::warning
RaidProtect nastavuje oprávnění role **@Neověřený** sám. Roli i kanál můžete přejmenovat, ale nemažte je. RaidProtect potřebuje oprávnění `KICK_MEMBERS` a `MANAGE_ROLES` a musí být umístěn nad rolí **@Neověřený**.
:::

### Hádanka v Activity {#activity}

Tlačítko „**Ověřit**“ otevře **Activity RaidProtect**: člen vyřeší malou hádanku přímo na Discordu, na počítači i na mobilu, v barvách vašeho serveru a s odkazy na kanály z vašeho [Onboardingu](../guides/onboarding.md). Na serveru s [Premium](/premium), který má ikonu, se zobrazí místo loga RaidProtect. Po ověření tam člen objeví svou [uvítací kartu](./onboarding.md#welcome-message).

Activity náhodně vybere jednu ze svých dvou zkoušek, a to z těch, které jsou zaškrtnuté v [Obtížnosti](#difficulty):

- **Přesunout dílek:** člen přetáhne logo (nebo ikonu vašeho serveru) na jeho místo.
- **Spojit body:** člen nakreslí čáru, která spojí body popořadě (například od 1 do 4), bez zvednutí prstu.

Během raidu, nebo u člena, který právě neuspěl, může Activity nabídnout náročnější zkoušku. Každá zkouška také kontroluje pohyb člena: příliš dokonalý, přehraný nebo skriptem vytvořený tah se pozná, i když dílek dorazí na správné místo.

<details>
<summary>Všechny případy: nezdařená hádanka, robot, kontrola týmem, odmítnutý souhlas</summary>

- **Nezdařená hádanka:** každý neúspěch spotřebuje jeden pokus a po vyčerpání pokusů přijde předvídaná sankce. Activity nejprve členovi oznámí výsledek, poté se sankce uplatní.
- **Úspěch:** člen je ověřen, když opustí obrazovku úspěchu. Pokud mezitím klikne na „**Ověřit**“, jeho ověření se uplatní hned, místo aby se Activity spustila znovu.
- **Robot:** captcha vyřešená automatem je sankcionována okamžitě, stejně jako při vyčerpání pokusů: vyhození, jail nebo zablokování podle vašeho nastavení.
- **Kontrola vaším týmem:** v případě pochybností člen zůstane zablokovaný u vchodu, bez běžící lhůty, a váš tým dostane automatickou zprávu o captche. Přijde do kanálu [nahlášení](./reports.md), případně do [logů captchy](#logs), případně do logů serveru. Jakmile je zpráva převzata, nabízí „**Vpustit**“, „**Propojit s jiným členem**“ (s [Identity Update](#activity-alts)) a „**Zamítnout**“, což uplatní vaši akci při neúspěchu captchy (vyhození, jail nebo zablokování): nabídka sankcí v ní není.
- **Jail po vyčerpání pokusů:** tento jail nemá dobu trvání a otevře také zprávu ke kontrole. „**Vpustit**“ jail zruší a člena ověří; jinak ho sankcionujte.
- **Odmítnutý souhlas:** pokud se zobrazuje krok [souhlasu](#consent) a člen odmítne ověření svého zařízení, postihne ho akce při neúspěchu jako po vyčerpání pokusů (vyhození, jail nebo zablokování).

</details>

### Když se Activity neotevře {#fallback}

Na některých zařízeních se Activity nespustí. Po několika sekundách pak člen dostane tlačítko „**Ověřit v prohlížeči**“: stejné ověření se otevře v jeho prohlížeči, kde se přihlásí přes Discord. Odkaz prochází proxy Discordu, takže RaidProtect v něm jeho IP adresu nevidí o nic víc. Pokud se ani stránka neotevře, další klik na „**Ověřit**“ pošle stejný odkaz znovu.

### Klávesnice v Discordu {#keypad}

Někteří členové váhají Activity otevřít, protože ji považují za podvod. Můžete jim místo ní nabídnout kód, který zadají na klávesnici ve zprávě na Discordu: ve výběru „**[Stav](#display-mode)**“ zvolte „**Klávesnice v Discordu (nedoporučeno)**“.

- Tlačítko „**Ověřit**“ pošle členovi v efemérní zprávě obrázek s kódem o 5 znacích (číslice a písmena od A do F) a klávesnici o 16 klávesách, které se při každé captche promíchají. „**Smazat**“ zadávání začne znovu.
- Kód se posuzuje, až je úplný. Špatný kód stojí jeden pokus, se stejnými [pokusy a stejnou akcí při neúspěchu](#difficulty) jako u hádanky.
- Při úspěchu člen vidí, za jak dlouho dostane přístup na server (zhruba patnáct sekund), a může kliknout na „**Dostávat oznámení o sankcích**“, aby si RaidProtect přidal ke svému účtu: o sankci se pak dozví, i když server opustí.
- Zpráva „**Systém ověření**“ zůstává stejná a [test týmu](#test-mode) nabídne klávesnici: zobrazí se jen výsledek, nic se neuplatní.

:::warning Proč se nedoporučuje?
Klávesnice nerozpozná duplicitní účty a robot ji vyřeší snáz než Activity. Obrazovka Captcha na to pod stavem upozorňuje. Nechte si Activity, pokud ji vaši členové skutečně neodmítají.
:::

Přepnutí z Activity na klávesnici, nebo naopak, ponechá zprávu captchy na místě. [Souhlas v Activity](#consent) se na klávesnici nevztahuje: jeho výběr z obrazovky zmizí.

### Soukromí: žádná IP adresa {#privacy}

RaidProtect nezískává IP adresu členů, kteří procházejí captchou, a Activity ji sama členovi zobrazí.

K rozpoznání automatů a duplicitních účtů Activity kontroluje zařízení člena. To, co zjišťujeme, slouží k poznání už viděného zařízení, ne k tomu, kdo ho používá. Krok, který člena informuje a žádá o jeho souhlas, se nastavuje v [souhlasu](#consent).

<details>
<summary>Co RaidProtect zjišťuje a co ne</summary>

- **Uvnitř Discordu, bez externího webu:** Activity se otevírá v Discordu a její komunikace prochází proxy Discordu, která nám IP adresu člena nepředává. Nikdy ji nevidíme, takže ji nemůžeme ani uchovávat, ani porovnávat. Platí to i pro [ověření v prohlížeči](#fallback). Ani sám bot ji nedostává: Discord ji nedává žádnému botovi.
- **Váš tým vidí jen výsledek:** úspěch, neúspěch, kontrolu nebo propojení duplicitních účtů, nikdy vlastnosti zařízení.

</details>

Člen může požádat o smazání svých ověřovacích údajů na [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Captchou pak projde znovu a jeho sankce zůstanou.

Chcete-li poznat různé způsoby ověřování členů, přečtěte si náš článek o [captche a ověřování na Discordu](/learn/captcha-discord).

### Duplicitní účty odhalené captchou <span className="badge-experiment">Experiment</span> {#activity-alts}

S [Identity Update](./alt-accounts.md) Activity také rozpozná příchozí, které pravděpodobně ovládá stejná osoba jako člena vašeho serveru:

<details>
<summary>Jisté propojení, pravděpodobné propojení, neuplatněné propojení: co se stane v každém případě</summary>

- **Jisté propojení:** účty se automaticky propojí v [`/alt`](./alt-accounts.md#alt). Logy captchy to oznámí s volbami „**Odpojit**“ a „**Ponechat propojené**“ v menu „...“ účtu. Pokud je skupina sankcionována, nebo pokud [Jeden účet na osobu](./alt-accounts.md#single-account) zadržuje sekundární účty, příchozí dostane sankci skupiny nebo přejde do karantény.
- **Pravděpodobné propojení:** pokud je [Jeden účet na osobu](./alt-accounts.md#single-account) zapnutý, člen jde na kontrolu. „**Propojit s jiným členem**“ je propojí v `/alt` a člena vpustí; pokud nebyl odhalen žádný účet, otevře se okno s žádostí o výběr člena („**Účet již na serveru**“). Jinak člen vstoupí a váš tým dostane [upozornění na duplicitní účet](./alt-accounts.md#alerts): každý pravděpodobný účet má v něm svůj řádek s volbami „**Propojit**“ a „**Ponechat nepropojené**“ v jeho menu „...“. Volba řádek rozhodne a uvede, kdo to udělal; upozornění je vyřízeno, když jsou vyřízeny všechny jeho řádky.
- **Neuplatněné jisté propojení:** nic se samo nepropojí, pokud je některý účet skupiny součástí týmu serveru, pokud je příchozí propojen s více skupinami `/alt`, nebo pokud už oba účty mají každý svou skupinu (dvě skupiny se nikdy samy neslučují). Propojení vám je pak nabídnuto stejným způsobem.

</details>

Zobrazují se vám jen účty z vašeho serveru: o jiných serverech se neříká nic. Úroveň jistoty, od které je tým upozorněn, a úroveň, od které captcha propojuje sama, se nastavují v [upozorněních na duplicitní účty](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** je experiment pouze pro servery <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />Jak captchu nastavit? {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete kartu „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Captcha**“.
4. Vyberte kanál, ve kterém se budou captchy provádět, nebo použijte tlačítko „**Vytvořit jeden za mě**“.
5. Klikněte na „**Zapnout**“. Role **@Neověřený** se vytvoří a její oprávnění se nastaví ve všech kanálech.

Captcha se spouští v režimu **Neustále**, se 3 pokusy, 30 sekundami na vyřešení hádanky a bez lhůty do vyhození. Každé nastavení pak změníte na téže obrazovce. Níže uvedené části ji sledují shora dolů.

<Settings start="captcha" />

### Stav {#display-mode}

<SettingsPath to={['Příchody', 'Captcha', 'Stav']} />

Výběr „**Stav**“ captchu zapíná a vypíná:

| Volba | Účinek |
|---|---|
| „**Zapnuto**“ | Zpráva „**Systém ověření**“ se odešle do kanálu a příchozí procházejí captchou podle jejího [spouštění](#trigger). |
| „**Klávesnice v Discordu (nedoporučeno)**“ | Jako „**Zapnuto**“, ale zkouškou je kód, který se zadává na [klávesnici v Discordu](#keypad), bez Activity. |
| „**Vypnuto**“ | Žádné ověřování: příchozí získají přístup na server rovnou. Vaše nastavení se zachová. |
| „**Smazat**“ | Smaže nastavení a ověřovací roli. RaidProtect si vyžádá potvrzení. |

:::tip
Aby byla captcha mimo raidy nenápadná, nastavte raději její [spouštění](#trigger) na **Automaticky**, než abyste ji vypínali.
:::

### Spouštění {#trigger}

<SettingsPath to={['Příchody', 'Captcha', 'Spouštění']} />

Výběr „**Spouštění**“ určuje, kdy příchozí procházejí captchou:

| Spouštění | Kdy se captcha uplatní |
|---|---|
| **Neustále**, výchozí | Při každém příchodu, bez podmínek. |
| **Automaticky** | Jen během raidu nebo při vysoké úrovni DISCON. Ostatní příchozí vstupují rovnou. |
| **Inteligentně** | Jako Automaticky, plus účty, které vypadají podezřele. |

U **Automaticky** se captcha během raidu uplatní jen tehdy, je-li [Auto RaidMode](./raid-mode.md#action) nastaven na „**Poslat na captchu**“ nebo „**Captcha pozastavená během raidu**“, a během upozornění [DISCON](./discon.md) od úrovně 3.

Spouštění **Inteligentně** vyhodnocuje profil každého příchozího. Člen, kterého váš tým schválil ručně, se nikdy nepovažuje za podezřelého.

### Kanál a role {#channel}

- **Kanál pro ověřování:** tlačítko „**Upravit**“ změní kanál, do kterého se odesílá zpráva „**Systém ověření**“. Když je s kanálem problém, zobrazí se u něj ikona upozornění, viz [upozornění obrazovky](#alerts). Stejná obrazovka vybírá také kanál pro [logy captchy](#logs).
- **Role členů při ověřování:** role **@Neověřený**, vytvořená při zapnutí. Z obrazovky se nemění, ale můžete ji přejmenovat v nastavení serveru.

### Obtížnost {#difficulty}

<SettingsPath to={['Příchody', 'Captcha', 'Obtížnost']} />

Klikněte na „**Upravit**“ vedle řádku „**Obtížnost**“, který toto nastavení shrnuje, a změňte ho v okně.

<SettingsModal name="captchaDifficulty" />

| Nastavení | Hodnoty | Výchozí |
|---|---|---|
| „**Pokusy**“ | od 1 do 10 pokusů | 3 pokusy |
| „**Vyčerpané pokusy**“ | „**Po vyčerpání pokusů: vyhodit**“, „**Po vyčerpání pokusů: jail**“ nebo „**Po vyčerpání pokusů: blokovat na 10 min**“ | Vyhodit |
| „**Doba řešení**“ | Vypnuto, 15, 30 nebo 45 sekund, 1, 2, 3 nebo 5 minut: čas na vyřešení hádanky, počítaný od první zkoušky | 30 sekund |
| „**Nabízené úlohy**“ | „**Puzzle**“ (přesunout dílek na jeho místo) a „**Spojit body**“, alespoň jedna: každá nová zkouška se losuje z těch zaškrtnutých. Jen s Activity | Obě |

Když se pokusy vyčerpají:

- „**Po vyčerpání pokusů: vyhodit**“ vyhodí člena ze serveru.
- „**Po vyčerpání pokusů: jail**“ dá člena do [jailu](./sanctions.mdx#jail). Vyžaduje roli Jail, nastavenou v záložce „**Moderace**“ > „**Sankce**“.
- „**Po vyčerpání pokusů: blokovat na 10 min**“ ponechá člena na serveru: počká 10 minut a pak začne znovu s novými pokusy.

Ve všech třech případech druhý cyklus vyčerpaných pokusů do 24 hodin spustí [24hodinový zámek](#lock).

:::tip Příklad nastavení
Pro komunitní server otevřený všem ponechte spouštění **Neustále**, 3 pokusy a 30 sekund, s volbou „**Po vyčerpání pokusů: blokovat na 10 min**“: skutečný člen, který se spletl, to rychle zkusí znovu, zatímco skript jen ztrácí čas. U uzavřenějšího serveru, kam se vstupuje hlavně na pozvánku, dejte přednost spouštění **Automaticky**: captcha se uplatní jen během raidu nebo vysokého upozornění DISCON, podle [Auto RaidMode](./raid-mode.md#action).
:::

### Připomenutí neověřeným <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Člen, který captchu nevyřešil, na ni často zapomene. RaidProtect mu to připomene: ve zvolené dny zmíní roli **@Neověřený** v kanálu captchy a o jednu až dvě sekundy později svou zprávu smaže. Každý člen, který captchu nevyřešil, dostane oznámení, které ho k ní přivede zpět, a kanál po tom nezachová žádnou stopu.

V <SettingsPath to={['Příchody', 'Captcha', 'Připomenutí neověřeným']} /> klikněte na „**Připomenutí**“ a nastavte ho v okně:

| Nastavení | Hodnoty |
|---|---|
| „**Frekvence**“ | „**Každý den**“, nebo každý 2. až 7. den |
| „**Časové okno v časovém pásmu serveru**“ | úsek o 3 hodinách, od „**Mezi 0 h a 3 h**“ po „**Mezi 21 h a 0 h**“ |
| „**Kromě těchto dnů**“ | dny v týdnu, kdy se připomenutí neodešle, například o víkendu |

Čas odeslání se každý den uvnitř okna mění, podle [časového pásma serveru](./transparency.md#recap-schedule). Pokud nemá roli **@Neověřený** žádný člen, nic se neodešle. Pokud RaidProtect nemůže psát do kanálu captchy, řádek „**Připomenutí neověřeným**“ zobrazí upozornění a uvede chybějící oprávnění.

</PremiumCard>

### 24hodinový zámek při druhém neúspěchu {#lock}

Každý cyklus vyčerpaných pokusů se členovi zapíše, i když pak server opustí. Započítá se i člen, který odejde po jednom nezdařeném pokusu. **Druhý neúspěch do 24 hodin** zamkne captchu na 24 hodin: člen to nemůže zkusit znovu, ani když server opustí a vrátí se.

- S akcí „**Blokovat**“ se blokace prodlouží do konce zámku a log neúspěchu to uvede.
- Úspěšné splnění captchy zámek smaže.
- Nic se nenastavuje: zámek platí na každém serveru, který captchu používá, a týká se jen tohoto serveru.

### Lhůta do vyhození {#timeout}

<SettingsPath to={['Příchody', 'Captcha', 'Lhůta do vyhození']} />

Lhůta se počítá od příchodu člena: pokud se včas neověří, postihne ho vaše akce při neúspěchu (vyhození, jail nebo zablokování). Termín se zachová, i když se bot restartuje.

Vyberte „**Vypnuto**“ (výchozí), 5, 15 nebo 30 minut, 1 hodinu, nebo „**Vlastní hodnota**“ od 30 sekund do 1 hodiny, až do 24 hodin s <PremiumTag />. Lhůta 15 až 30 minut dá skutečnému členovi čas vrátit se na Discord a captchu projít a vyřadí účty, které se nikdy nevrátí.

:::warning
Při vypnuté lhůtě zůstávají neověřené účty na serveru a mohou vašim členům psát v soukromých zprávách. Nastavte lhůtu, nebo soukromé zprávy zavřete pomocí [Uzavření soukromých zpráv](./dm-lock.mdx). Nad 15 minut vás obrazovka také vyzve k zapnutí Uzavření soukromých zpráv: po celou tuto lhůtu zůstávají neověřené účty na serveru.
:::

### Souhlas v Activity {#consent}

<SettingsPath to={['Příchody', 'Captcha', 'Souhlas v Activity']} />

Před hádankou může Activity zobrazit krok, který člena informuje o zjišťovaných údajích a žádá o jeho souhlas. Výběr „**Souhlas v Activity**“ určuje, komu se zobrazí:

| Volba | Komu se krok zobrazí |
|---|---|
| „**Členové z EHP**“, výchozí | Členům z Evropského hospodářského prostoru a těm, jejichž země je neznámá, kteří se považují za členy z EHP. |
| „**Všichni**“ | Všem členům, bez ohledu na zemi. |

Člena, který odmítne, postihne vaše akce při neúspěchu, stejně jako po vyčerpání pokusů.

### Logy {#logs}

Pokud je váš server oblíbený, logy captchy mohou zaplnit hlavní kanál logů. Chcete-li je posílat do jiného kanálu, otevřete <SettingsPath to={['Příchody', 'Captcha', 'Kanál pro ověřování']} />, klikněte na „**Upravit**“ a pod ověřovacím kanálem vyberte kanál v „**Logy Captchy**“. Bez vybraného kanálu jdou do kanálu logů serveru. Totéž nastavení najdete také v záložce „**Nástroje**“ > „**Logy RaidProtectu**“, na řádku „**Captcha**“.

Kanál captchy nemůže přijímat logy, protože k němu mají neověření členové přístup: RaidProtect odmítne vybrat ho jako kanál s logy a odmítne kanál, který logy přijímá, jako kanál captchy.

### Upozornění obrazovky Captcha {#alerts}

RaidProtect sám pozná problémy s oprávněními, ověřovací kanál neviditelný v [Onboardingu](../guides/onboarding.md) Discordu a úniky role **@Neověřený**. Obrazovka Captcha je zobrazuje v rámečcích a nabízí jejich opravu:

<details>
<summary>Čtyři možná upozornění a jak je vyřešit</summary>

- **Kanál není při příchodu vidět:** ověřovací kanál není v žádném výchozím kanálu Onboardingu Discordu. Klikněte na „**Přesunout do** _kategorie_“ nebo „**Vytvořit novou kategorii**“, abychom to opravili, nebo postupujte podle [průvodce Onboardingem](../guides/onboarding.md).
- **Úniky role @Neověřený:** role, které Onboarding Discordu uděluje současně s rolí **@Neověřený**, obcházejí ověření, role **@Neověřený** má oprávnění, `@everyone` má oprávnění `ADMINISTRATOR`, nebo zůstávají kanály viditelné pro členy při ověřování (nebo v jailu). Tlačítko „**Opravit**“ příslušné kanály zavře. Pokud je to záměr, „**Označit jako v pořádku**“ nechá upozornění vypnuté, stejně jako výjimky [auditu](./audit.md#ignore).
- **Vysoká úroveň ověření:** tato úroveň Discordu nutí čekat 10 minut, než se smí psát. Captcha už vstup filtruje: s captchou se doporučuje úroveň **Střední**.
- **Chybějící oprávnění:** RaidProtect potřebuje `KICK_MEMBERS` a `MANAGE_ROLES`.

</details>

Jakmile je problém vyřešen, klikněte na „**Obnovit**“.

### Vyzkoušení captchy {#test-mode}

Není co zapínat: člen vašeho týmu, který je už ověřen (vlastník nebo člen s oprávněním **Administrátor** či **Spravovat server**), může vždy kliknout na „**Ověřit**“ a captchu si projít znovu. Pokusy a doba řešení platí jako u příchozího. Nic se neuplatní: log captchy („**Test týmu**“) říká, co by se stalo.

Tlačítko „**Vyzkoušet captchu**“ v horní části obrazovky Captcha otevře Activity také, stejným způsobem (vyžaduje stejné oprávnění), a to i před zvolením ověřovacího kanálu.

## <BotIcon name="Role" />Přidělení role po captche {#autorole}

<Anchor id="additional-features" />Když je captcha aktivní, [automatické role](./onboarding.md#autorole) se přidělují po jejím úspěšném splnění. Nastavují se v <SettingsPath to={['Příchody', 'Automatické role']} /> a už ne v captche. Můžete jich vybrat několik a vaše dřívější nastavení se tam převzalo automaticky.

Dejte tam roli, která otevírá vaše kanály. Pokud jsou vaše kanály vyhrazeny této roli, neověřený účet je neuvidí.

## <BotIcon name="User" />Poslání člena zpět k captche {#reverify}

Zdá se vám účet po příchodu podezřelý, nebo vstoupil dřív, než jste captchu zapnuli? Pošlete ho zpět k captche:

<Command name="/reverify (member) [reason]" />

Můžete také kliknout pravým tlačítkem na člena: **Aplikace** → **Poslat k captchě**.

Člen přijde o své role, dostane **@Neověřený** a projde ověřením jako příchozí. Pokud uspěje, jeho role se mu vrátí. Pokud neuspěje, uplatní se vaše pravidlo pro neúspěch (vyhození, jail nebo zablokování) a také [lhůta do vyhození](#timeout). Poslání zpět se zapíše do jeho záznamu jako sankce „**Návrat k captchě**“.

RaidProtect potřebuje oprávnění **Spravovat role** a **Vyhodit členy**. Poslání zpět se odmítne u:

- vlastníka serveru;
- člena, jehož nejvyšší role je na úrovni vaší, nebo nad ní;
- člena, který už se ověřuje;
- člena v jailu: nejprve ho z jailu propusťte, jinak by mu splnění captchy vrátilo přístup, který mu jail odebírá.

## <BotIcon name="Key" />Vpuštění člena bez captchy {#bypass}

Partner, host nebo moderátor, kterého jste právě přijali, má vstoupit bez čekání? Osvoboďte ho od captchy:

<Command name="/bypass captcha [user]" />

Místo `[user]` zadejte jeho [identifikátor](../guides/id.mdx). Má 10 minut na připojení k serveru bez řešení captchy: upozorněte ho. Pokud už na serveru je, captcha se vyřeší automaticky. Bez uživatele příkaz zobrazí seznam uživatelů, kteří jsou právě osvobozeni.

## <BotIcon name="AntiraidWhite" />Použití captchy s anti-raidem {#raid}

Captcha spolupracuje s dalšími ochranami příchodů:
- **[Auto RaidMode](./raid-mode.md#action):** s akcí „**Poslat na captchu**“ příchozí z vlny projdou captchou místo vyhození. S akcí „**Captcha pozastavená během raidu**“ čekají za captchou a projdou jí po vlně.
- **[Minimální stáří účtu](./onboarding.md#minage):** akce „**Zadržet při vstupu**“ zablokuje příliš nový účet na captche, kterou bude moci vyřešit až po dosažení stáří.
- **[DISCON](./discon.md#captcha):** od úrovně 4 se captcha zapne, pokud je nastavená, i když jste ji měli vypnutou. Od úrovně 3 se uplatní na všechny příchozí, bez ohledu na její spouštění.

## Často kladené otázky {#faq}

### Jak dát captchu na Discord server?

Přidejte RaidProtect na svůj server, pak zadejte `/settings`, otevřete záložku „**Příchody**“ a klikněte na „**Nastavit**“ vedle „**Captcha**“. Vyberte ověřovací kanál, nebo nechte RaidProtect jeden vytvořit, a klikněte na „**Zapnout**“. Role **@Neověřený** a její oprávnění se vytvoří za vás.

### Je captcha RaidProtectu zdarma?

Ano. [Premium](/premium) přidává možnosti: [připomenutí neověřeným](#reminder), [lhůtu do vyhození](#timeout) až do 24 hodin a ikonu vašeho serveru v Activity.

### Proč noví členové nevidí ověřovací kanál?

Zkontrolujte, že kanál patří mezi výchozí kanály Onboardingu Discordu. Pokud ne, obrazovka Captcha zobrazí [upozornění](#alerts) a nabídne vám přesunout ho do kategorie nebo ji vytvořit. Můžete také postupovat podle [průvodce Onboardingem](../guides/onboarding.md).

### Zjišťuje captcha IP adresu členů?

Ne. Activity se otevírá v Discordu a prochází jeho proxy, která nám IP adresu nepředává. Platí to i pro ověření v prohlížeči. Viz [Soukromí](#privacy).

### Jak poslat k captche člena, který už na serveru je?

Použijte `/reverify (member)`, nebo klikněte pravým tlačítkem na člena a zvolte **Aplikace** → **Poslat k captchě**. Po dobu ověřování přijde o své role a získá je zpět, pokud uspěje.

### Kolik času je na vyřešení captchy?

Člen má ve výchozím stavu 3 pokusy (1 až 10) a 30 sekund na vyřešení hádanky (lze vypnout, až do 5 minut), počítáno od první zkoušky. Ve výchozím stavu se neuplatňuje žádná lhůta do vyhození, ale můžete nastavit lhůtu až do 1 hodiny (24 hodin s [Premium](/premium)).

### Co se stane, když člen captchu nezvládne?

Když vyčerpá pokusy, je vyhozen ze serveru, nebo dán do jailu či zablokován na 10 minut, než to může zkusit znovu, pokud jste si to zvolili. Pokud neuspěje podruhé do 24 hodin, captcha se zamkne na 24 hodin a nemůže to zkusit znovu, ani když server opustí a vrátí se. Úspěch zámek smaže. Viz [24hodinový zámek](#lock).

### Vyhazují se neověření členové automaticky?

Ne u nové captchy: lhůta do vyhození je ve výchozím stavu vypnutá. Neověření členové zůstávají na serveru bez přístupu do kanálů. Nastavte lhůtu do vyhození, nebo zavřete soukromé zprávy serveru, aby nemohli psát vašim členům soukromě. S Premium jim [připomenutí neověřeným](#reminder) připomene, aby se ověřili.

### A co když člen nemůže otevřít Activity?

Dostane odkaz, přes který provede stejné ověření ve svém prohlížeči a přihlásí se přes Discord. Viz [Když se Activity neotevře](#fallback).

### Moji členové odmítají otevřít Activity, co s tím?

Přepněte stav captchy na „**Klávesnice v Discordu (nedoporučeno)**“: zkouškou se stane kód zadávaný na klávesnici, aniž by člen opustil Discord. Klávesnice je méně bezpečná než Activity a nerozpozná duplicitní účty. Viz [Klávesnice v Discordu](#keypad).

### Dá se captcha zapnout jen během raidu?

Ano. Nastavte její spouštění na **Automaticky** a akci Auto RaidMode na „**Poslat na captchu**“ nebo „**Captcha pozastavená během raidu**“. Po zbytek času příchozí vstupují rovnou.

### Je k použití captchy potřeba zapnout komunitu na Discordu?

Ne, captcha funguje i bez komunity. Pokud je zapnutá, zkontrolujte, že ověřovací kanál patří mezi výchozí kanály [Onboardingu](../guides/onboarding.md).

### Dá se člen z captchy vyjmout?

Ano, příkazem `/bypass captcha [user]`. Člen má 10 minut na to, aby se připojil bez řešení captchy, a pokud už na serveru je, captcha se vyřeší automaticky.

### Dá se role @Neověřený a kanál #ověřování přejmenovat?

Ano, můžete je volně přejmenovat. Nemažte je, protože je RaidProtect potřebuje k fungování captchy a jejich oprávnění nastavuje automaticky.
