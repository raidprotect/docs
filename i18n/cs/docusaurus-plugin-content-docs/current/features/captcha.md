---
title: Captcha (ověření)
description: "Captcha RaidProtectu blokuje selfboty a raidy: každý nový člen musí před vstupem na váš server na Discordu prokázat, že je člověk."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** RaidProtectu žádá každého nového člena, aby před vstupem na váš server na Discordu vyřešil malou hádanku. Tím blokuje [selfboty](/cs/learn/self-bot) a [raidy](/cs/learn/discord-raid), protože odfiltruje účty, které nejsou lidské.

Je to jedna z nejoblíbenějších funkcí RaidProtectu a zůstává zcela volitelná. Sami si vyberete, kdy ji vyžadovat: při každém příchodu, jen během raidu, nebo i u podezřelých účtů.

:::tip Proč captcha?
Raid se téměř vždy opírá o jednorázové účty, které se vytvářejí ve velkém a všechny se připojí během několika sekund. Člověk malou hádanku vyřeší bez námahy, skript ne, nebo se prozradí. Captcha tedy tyto účty zastaví **dříve**, než stihnou napsat jedinou zprávu.
:::

## ❓ Jak captcha funguje {#working}

Captcha stojí na roli **@Neověřený** a kanálu **#ověřování**. Když se uživatel připojí na váš server:
- **Čekání:** dostane roli **@Neověřený**, která mu omezí přístup jen na kanál **#ověřování**. Je v něm zmíněn a zmínka se pak smaže: kanál tak v seznamu najde.
- **Zkouška:** v kanálu klikne na tlačítko „**Ověřit**“ u zprávy „**Systém ověření**“ a vyřeší hádanku v [Activity RaidProtect](#activity), aniž by opustil Discord. Pokud jste zvolili [klávesnici v Discordu](#keypad), zadá místo toho kód zobrazený na obrázku.
- **Úspěch:** role **@Neověřený** se odebere a člen získá přístup na server. V tu chvíli se odešlou jeho [automatické role](./onboarding.md#autorole) a [uvítací zpráva](./onboarding.md#welcome-message).
- **Neúspěch:** když vyčerpá pokusy, je podle vašeho nastavení vyhozen, dán do jailu, nebo zablokován na několik minut, než to může zkusit znovu. Každý cyklus vyčerpaných pokusů se u člena zaznamená, i když server opustí (také po jednom nezdařeném pokusu): [druhý neúspěch do 24 h](#lock) captchu na 24 h zamkne.
- **Logy:** každý příchod se zapíše do kanálu s logy spolu s datem vytvoření účtu, stejně jako úspěchy, neúspěchy a vypršené lhůty. Log úspěchu uvádí, kterou zkouškou člen prošel („**Hádanka v Activity**“, „**Klávesnice na Discordu**“ nebo „**Zadaný kód**“), a jak dlouho mu to trvalo.
- **Diagnostika:** RaidProtect sám najde problémy s oprávněními, s viditelností kanálu v [Onboardingu](../guides/onboarding.md) Discordu a s úniky role **@Neověřený** a nabídne jejich opravu.

Zpráva „**Systém ověření**“ zůstává na místě pro všechny příchozí: jediná zpráva, pořád stejná, a do kanálu **#ověřování** nikdo nemůže psát. Její tlačítko „**Translate**“ ji přeloží do jazyka člena. Pokud je zpráva smazána, RaidProtect ji sám znovu odešle při dalším příchodu, při otevření obrazovky Captcha nebo příkazem `/display`.

:::info
**Ve výchozím stavu bez vyhazování.** Nová captcha členy, kteří ji nevyřeší, nevyhazuje: zůstávají na serveru bez přístupu, dokud nejsou ověřeni. Můžete nastavit [lhůtu do vyhození](#timeout).
:::
:::warning
**Správa oprávnění:** oprávnění role **@Neověřený** nastavuje RaidProtect automaticky. Roli i kanál můžete přejmenovat, ale nemažte je. RaidProtect potřebuje oprávnění `KICK_MEMBERS` a `MANAGE_ROLES` a musí být umístěn nad rolí **@Neověřený**.
:::

### Hádanka v Activity {#activity}

Tlačítko „**Ověřit**“ otevře **Activity RaidProtect**: člen vyřeší malou hádanku přímo na Discordu, na počítači i na mobilu, v barvách vašeho serveru a s odkazy na kanály z vašeho [Onboardingu](../guides/onboarding.md). Na serveru s [Premium](/cs/premium), který má ikonu, se zobrazí místo loga RaidProtect. Po ověření tam člen objeví svou [uvítací kartu](./onboarding.md#welcome-message).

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
- **Výmaz údajů:** člen může požádat o výmaz svých ověřovacích údajů na [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Poté captchu projde znovu a jeho sankce zůstanou.

</details>

### Když se Activity neotevře {#fallback}

Na některých zařízeních se Activity nespustí. Po několika sekundách pak člen dostane tlačítko „**Ověřit v prohlížeči**“: stejné ověření se otevře v jeho prohlížeči, kde se přihlásí přes Discord. Odkaz prochází proxy Discordu, takže RaidProtect v něm jeho IP adresu nevidí o nic víc. Pokud se ani stránka neotevře, další klik na „**Ověřit**“ pošle stejný odkaz znovu.

### Klávesnice v Discordu {#keypad}

Někteří členové váhají s otevřením Activity, protože ji považují za podvod. Můžete jim místo ní nabídnout captchu, která zůstává celá v Discordu: ve výběru „**Stav**“ zvolte „**Klávesnice v Discordu (nedoporučeno)**“.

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

- **Kontrola zařízení:** aby našla automaty a duplicitní účty, Activity kontroluje zařízení člena. To, co zjišťujeme, slouží k rozpoznání už viděného zařízení, ne k tomu, abychom věděli, kdo ho používá. Krok, který člena informuje a žádá o souhlas, se nastavuje v [souhlasu](#consent).

<details>
<summary>Co RaidProtect zjišťuje a co ne</summary>

- **Uvnitř Discordu, bez externího webu:** Activity se otevírá v Discordu a její komunikace prochází proxy Discordu, která nám IP adresu člena nepředává. Nikdy ji nevidíme, takže ji nemůžeme ani uchovávat, ani porovnávat. Platí to i pro [ověření v prohlížeči](#fallback). Ani sám bot ji nedostává: Discord ji nedává žádnému botovi.
- **Váš tým vidí jen výsledek:** úspěch, neúspěch, kontrolu nebo propojení duplicitních účtů, nikdy vlastnosti zařízení.

</details>

Člen může požádat o výmaz svých ověřovacích údajů na [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Abyste pochopili různé způsoby ověřování členů, přečtěte si náš článek o [captche a ověřování na Discordu](/cs/learn/captcha-discord).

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

Rozpoznávání duplicitních účtů je součástí **Identity Update**, která je v experimentu: zatím není dostupná na všech serverech.

</ExperimentCard>

## 🚪 Jak captchu nastavit? {#config}

Nastavení captchy je jednoduché a rychlé.

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete kartu „**Příchody**“.
3. Klikněte na „**Nastavit**“ vedle „**Captcha**“.
4. Vyberte kanál, ve kterém se budou captchy provádět, nebo použijte tlačítko „**Vytvořit jeden za mě**“.
5. Klikněte na „**Zapnout**“. Role **@Neověřený** se vytvoří a její oprávnění se nastaví ve všech kanálech.

Captcha se spouští **Neustále**, s 3 pokusy, 30 sekundami na vyřešení hádanky a bez lhůty do vyhození. Každé nastavení pak upravíte na obrazovce Captcha, jejíž části následují v pořadí shora dolů.

<Settings start="captcha" />

### Stav {#display-mode}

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

Řádek „**Obtížnost**“ shrnuje tato nastavení. Kliknutím na „**Upravit**“ vedle něj je změníte v okně.

<SettingsModal name="captchaDifficulty" />

| Nastavení | Hodnoty | Výchozí |
|---|---|---|
| „**Pokusy**“ | od 1 do 10 pokusů | 3 pokusy |
| „**Vyčerpané pokusy**“ | „**Po vyčerpání pokusů: vyhodit**“, „**Po vyčerpání pokusů: jail**“ nebo „**Po vyčerpání pokusů: blokovat na 10 min**“ | Vyhodit |
| „**Doba řešení**“ | Vypnuto, 15, 30 nebo 45 sekund, 1, 2, 3 nebo 5 minut: čas na vyřešení hádanky, počítaný od první zkoušky | 30 sekund |
| „**Nabízené úlohy**“ | „**Puzzle**“ (přesunout dílek na jeho místo) a „**Spojit body**“, alespoň jedna: každá nová zkouška se losuje z těch zaškrtnutých. Jen s Activity | Obě |

:::info
Volba „**Po vyčerpání pokusů: jail**“ dá člena do [jailu](./sanctions.mdx#jail) místo vyhození. K tomu je potřeba nastavená role jailu na kartě „**Moderace**“ > „**Sankce**“. Volba „**Po vyčerpání pokusů: blokovat na 10 min**“ nechá člena na serveru: počká 10 minut a pak začne znovu s novými pokusy.
:::

:::note
Bez ohledu na zvolenou akci druhý cyklus vyčerpaných pokusů do 24 h captchu na 24 h zamkne: viz [24hodinový zámek](#lock).
:::

:::tip Příklad nastavení
Pro komunitní server otevřený všem ponechte spouštění **Neustále**, 3 pokusy a 30 sekund, s volbou „**Po vyčerpání pokusů: blokovat na 10 min**“: skutečný člen, který se spletl, to rychle zkusí znovu, zatímco skript jen ztrácí čas. U uzavřenějšího serveru, kam se vstupuje hlavně na pozvánku, dejte přednost spouštění **Automaticky**: captcha se uplatní jen během raidu nebo vysokého upozornění DISCON, podle [Auto RaidMode](./raid-mode.md#action).
:::

### Připomenutí neověřeným <span className="badge-premium">Premium</span> {#reminder}

Člen, který captchu nevyřešil, na ni často zapomene. S [Premium](/cs/premium) mu to RaidProtect připomene: ve zvolené dny zmíní roli **@Neověřený** v kanálu captchy a svou zprávu po jedné až dvou sekundách smaže. Každý člen, který ji nevyřešil, dostane oznámení, které ho přivede zpět k captche, a kanál po tom nezachová žádnou stopu.

Kliknutím na „**Připomenutí**“ vedle řádku „**Připomenutí neověřeným**“ ho nastavíte v okně:

| Nastavení | Hodnoty |
|---|---|
| „**Frekvence**“ | „**Každý den**“, nebo každý 2. až 7. den |
| „**Časové okno v časovém pásmu serveru**“ | úsek o 3 hodinách, od „**Mezi 0 h a 3 h**“ po „**Mezi 21 h a 0 h**“ |
| „**Kromě těchto dnů**“ | dny v týdnu, kdy se připomenutí neodešle, například o víkendu |

Čas odeslání se každý den uvnitř okna mění, podle [časového pásma serveru](./transparency.md#recap-schedule). Pokud nemá roli **@Neověřený** žádný člen, nic se neodešle. Pokud RaidProtect nemůže psát do kanálu captchy, řádek „**Připomenutí neověřeným**“ zobrazí upozornění a uvede chybějící oprávnění.

### 24hodinový zámek při druhém neúspěchu {#lock}

Každý cyklus vyčerpaných pokusů se u člena zaznamená, i když server poté opustí; započítá se i člen, který odejde po jednom nezdařeném pokusu. **Druhý neúspěch do 24 h** captchu na 24 h zamkne: člen to už nemůže zkusit znovu, ani když server opustí a vrátí se.

- S akcí „**Blokovat**“ se blokace prodlouží do konce zámku a log neúspěchu to uvede.
- Úspěšné splnění captchy zámek smaže.
- Nic se nenastavuje: zámek platí na každém serveru, který captchu používá, a týká se jen tohoto serveru.

### Lhůta do vyhození {#timeout}

Výběr „**Lhůta do vyhození**“ nabízí „**Vypnuto**“ (výchozí), 5, 15 nebo 30 minut, 1 hodinu, nebo „**Vlastní hodnotu**“ od 30 sekund do 1 hodiny, s [Premium](/cs/premium) až do 24 hodin. Tato lhůta se počítá od příchodu člena: pokud není včas ověřen, postihne ho vaše akce při neúspěchu (vyhození, jail nebo zablokování). Lhůta přežije restart bota.

:::warning
Při vypnuté lhůtě zůstávají neověřené účty na serveru a mohou vašim členům psát v soukromých zprávách. Nastavte lhůtu, nebo soukromé zprávy zavřete pomocí [Uzavření soukromých zpráv](./dm-lock.mdx). Nad 15 minut vás obrazovka také vyzve k zapnutí Uzavření soukromých zpráv: po celou tuto lhůtu zůstávají neověřené účty na serveru.
:::

:::tip Jakou lhůtu zvolit?
Lhůta 15 až 30 minut dá skutečnému členovi čas vrátit se na Discord a captchu projít, a přitom odstraní účty, které se už nikdy nevrátí.
:::

### Souhlas v Activity {#consent}

Před hádankou může Activity zobrazit krok, který člena informuje o zjišťovaných údajích a žádá o jeho souhlas. Výběr „**Souhlas v Activity**“ určuje, komu se zobrazí:

| Volba | Komu se krok zobrazí |
|---|---|
| „**Členové z EHP**“, výchozí | Členům z Evropského hospodářského prostoru a těm, jejichž země je neznámá, kteří se považují za členy z EHP. |
| „**Všichni**“ | Všem členům, bez ohledu na zemi. |

Člena, který odmítne, postihne vaše akce při neúspěchu, stejně jako po vyčerpání pokusů.

### Logy {#logs}

Pokud je váš server oblíbený, mohou logy captchy zaplnit váš hlavní kanál s logy. Chcete-li je poslat do jiného kanálu, klikněte na „**Upravit**“ vedle kanálu pro ověřování a pod ním vyberte kanál v „**Logy captchy**“. Bez vybraného kanálu jdou do kanálu s logy serveru. Toto nastavení najdete také na kartě „**Nástroje**“ > „**Logy RaidProtectu**“, na řádku „**Captcha**“.

Kanál captchy nemůže přijímat logy, protože k němu mají neověření členové přístup: RaidProtect odmítne vybrat ho jako kanál s logy a odmítne kanál, který logy přijímá, jako kanál captchy.

### Upozornění obrazovky Captcha {#alerts}

Obrazovka Captcha zobrazuje oznámení, když něco brání správnému fungování ověřování:

<details>
<summary>Čtyři možná upozornění a jak je vyřešit</summary>

- **Kanál není při příchodu vidět:** ověřovací kanál není v žádném výchozím kanálu Onboardingu Discordu. Klikněte na „**Přesunout do** _kategorie_“ nebo „**Vytvořit novou kategorii**“, abychom to opravili, nebo postupujte podle [průvodce Onboardingem](../guides/onboarding.md).
- **Úniky role @Neověřený:** role, které Onboarding Discordu uděluje současně s rolí **@Neověřený**, obcházejí ověření, role **@Neověřený** má oprávnění, **@everyone** má oprávnění `ADMINISTRATOR`, nebo zůstávají kanály viditelné pro členy při ověřování (nebo v jailu). Tlačítko „**Opravit**“ příslušné kanály zavře. Pokud je to záměr, „**Označit jako v pořádku**“ nechá upozornění vypnuté, stejně jako výjimky [auditu](./audit.md#ignore).
- **Vysoká úroveň ověření:** tato úroveň Discordu nutí čekat 10 minut, než se smí psát. Captcha už vstup filtruje: s captchou se doporučuje úroveň **Střední**.
- **Chybějící oprávnění:** RaidProtect potřebuje `KICK_MEMBERS` a `MANAGE_ROLES`.

</details>

Jakmile je problém vyřešen, klikněte na „**Obnovit**“.

### Vyzkoušení captchy {#test-mode}

Není co zapínat: člen vašeho týmu, který je už ověřen (vlastník nebo člen s oprávněním **Administrátor** či **Spravovat server**), může vždy kliknout na „**Ověřit**“ a captchu si projít znovu. Pokusy a doba řešení platí jako u příchozího. Nic se neuplatní: log captchy („**Test týmu**“) říká, co by se stalo.

Tlačítko „**Vyzkoušet captchu**“ v horní části obrazovky Captcha otevře Activity také, stejným způsobem (vyžaduje stejné oprávnění), a to i před zvolením ověřovacího kanálu.

## ✨ Další funkce {#additional-features}

### Automatická role {#autorole}

Automatická role se už v captche nenastavuje: přesunula se mezi [Automatické role](./onboarding.md#autorole) na kartě „**Příchody**“, které přijímají více rolí. Vaše dřívější nastavení se tam převzalo automaticky. Když je captcha aktivní, tyto role se udělí po úspěšném projití captchou.

:::tip Roli člena udělte až po ověření
Dejte do automatických rolí tu, která otevírá vaše kanály: udělí se až po úspěšné captche, takže účet, který nebyl ověřen, vaše kanály nevidí, pokud jsou vyhrazeny této roli.
:::

### Poslání člena zpět k captche {#reverify}

Zdá se vám účet po příchodu podezřelý, nebo byl ověřen dřív, než jste captchu zapnuli? Pošlete ho k captche:

- příkazem ```/reverify (member) [reason]```;
- nebo kliknutím pravým tlačítkem na člena: **Aplikace** → **Poslat k captchě**.

Člen přijde o své role, dostane **@Neověřený** a projde ověřením jako příchozí. Pokud uspěje, jeho role se mu vrátí. Pokud neuspěje, uplatní se vaše pravidlo pro neúspěch (vyhození, jail nebo zablokování) a také [lhůta do vyhození](#timeout). Poslání zpět se zapíše do jeho záznamu jako sankce „**Návrat k captchě**“.

Je potřeba oprávnění **Časově omezit členy** a RaidProtect potřebuje **Spravovat role** a **Vyhodit členy**. Poslání zpět se odmítne u vlastníka serveru, u člena, jehož nejvyšší role je na úrovni vaší nebo výš, u člena, který už je při ověřování, a u člena v jailu: nejprve mu jail zrušte, jinak by mu úspěšná captcha vrátila přístup, který mu jail odebírá.

### Bypass captchy {#bypass}

Použijte příkaz: ```/bypass captcha [user]```

Nahraďte `[user]` požadovaným [ID](../guides/id.mdx); tento uživatel bude mít 10 minut na to, aby se připojil k serveru, aniž by musel captchu řešit. Pokud už uživatel na serveru je, captcha se vyřeší automaticky. Příkaz můžete použít i bez zadání uživatele, abyste zjistili aktuální seznam uživatelů s bypassem.

:::tip Pro koho ho použít?
Pro důvěryhodnou osobu, která musí vstoupit bez čekání: partnera, hosta, moderátora, kterého jste právě přijali. Upozorněte ji, aby se připojila do 10 minut po příkazu.
:::

## 🤝 Captcha a anti-raid jsou lepší společně {#raid}

Captcha spolupracuje s dalšími ochranami příchodů:
- **[Auto RaidMode](./raid-mode.md#action):** s akcí „**Poslat na captchu**“ příchozí z vlny projdou captchou místo vyhození. S akcí „**Captcha pozastavená během raidu**“ čekají za captchou a projdou jí po vlně.
- **[Minimální stáří účtu](./onboarding.md#minage):** akce „**Zadržet při vstupu**“ zablokuje příliš nový účet na captche, kterou bude moci vyřešit až po dosažení stáří.
- **[DISCON](./discon.md#captcha):** od úrovně 4 se captcha zapne, pokud je nastavená, i když jste ji měli vypnutou. Od úrovně 3 se uplatní na všechny příchozí, bez ohledu na její spouštění.

## Často kladené otázky {#faq}

### Kolik času je na vyřešení captchy?

Člen má ve výchozím stavu 3 pokusy (1 až 10) a 30 sekund na vyřešení hádanky (lze vypnout, až do 5 minut), počítáno od první zkoušky. Ve výchozím stavu se neuplatňuje žádná lhůta do vyhození, ale můžete nastavit lhůtu až do 1 hodiny (24 hodin s [Premium](/cs/premium)).

### Co se stane, když člen captchu nezvládne?

Když vyčerpá pokusy, je vyhozen ze serveru, nebo dán do jailu či zablokován na 10 minut, než to může zkusit znovu, pokud jste to tak zvolili. Každý vyčerpaný cyklus se u člena zaznamená, i když server opustí, po nezdařeném pokusu stejně jako při vyčerpání pokusů: pokud neuspěje podruhé do 24 h, captcha se zamkne na 24 h a už to nemůže zkusit, ani když server opustí a vrátí se. Úspěch zámek smaže. Viz [24hodinový zámek](#lock).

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
