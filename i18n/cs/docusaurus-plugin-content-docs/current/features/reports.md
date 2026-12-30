---
title: "Nahlášení na Discordu: nechte členy upozorňovat"
heading: "Nahlášení: nechte členy, ať vás upozorní"
sidebar_label: Nahlášení
description: "Nechte členy nahlásit zprávu nebo profil na vašem serveru na Discordu. Moderátoři dostanou upozornění a vyřídí ho z jednoho kanálu."
keywords: ["stížnost", "nahlásit člena", "nahlásit zprávu", "upozornit moderátory", "report"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Vaši moderátoři nemohou neustále číst všechny kanály vašeho serveru na Discordu, ale vaši členové problémy vidí. S **nahlášením** RaidProtectu upozorní váš tým na podezřelou zprávu nebo člena pravým kliknutím, tlačítkem nebo příkazem `/report`. Každé upozornění přijde do kanálu, kde ho moderátoři mohou vyřídit a udělit sankci.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**K čemu to je:** získat na jednom místě vše, co členové považují za podezřelé.
- <BotIcon name="ChannelText" />**Výchozí stav:** upozornění přicházejí do vašeho obecného kanálu s logy a zmiňují `@here`.
- <BotIcon name="Settings" />**Kde to nastavit:** <SettingsPath to={['Moderace', 'Nahlášení']} />

</InBrief>

## <BotIcon name="Report" />Jak nahlásit zprávu nebo člena? {#working}

Jakmile jsou nahlášení [zapnutá](#config), mají členové 4 způsoby. Po pravém kliknutí nebo příkazu se otevře okno, kde upřesní důvod.

1. **Pravé kliknutí na zprávu:** vybrat „**Aplikace**“ a poté „**Nahlásit zprávu**“.
2. **Pravé kliknutí na profil:** vybrat „**Aplikace**“ a poté „**Nahlásit uživatele**“.
3. **Tlačítko informačního panelu:** pokud je na [panelu `/display public`](./display.mdx) zapnutá funkce „Nahlášení“, zobrazí se přímo pod panelem tlačítko „**Nahlásit člena**“.
4. **Příkaz `/report`:** použije se v libovolném kanálu serveru.

<Command name="/report (member)" />

Nahraďte `(member)` požadovaným uživatelem.

### Co může člen nahlásit {#content}

U člena, nahlášeného pravým kliknutím na jeho profil nebo příkazem `/report`, se okno ptá i na to, co je problém: profilový obrázek, uživatelské jméno, bio, aktivita v hlasovém kanálu nebo aktivita v soukromých zprávách.

Nabízí také „**Zprávy na serveru**“. Vlákno nahlášení pak převezme poslední zprávy z kanálu, **včetně smazaných zpráv**: jsou označené jako smazané a nahlášený člen je tučně. RaidProtect sahá tak daleko, jak sahají [zprávy v paměti](./logs.md#cache): 30 minut, nebo 24 hodin na serveru <PremiumTag />.

:::info
Zapnutí nahlášení zapne také [cache zpráv](./moderation.mdx#snipe): díky ní lze k upozornění připojit nahlášený obsah.
:::

## <BotIcon name="Settings" />Nastavení nahlášení {#config}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Nahlášení**“.
4. Klikněte na „**Zapnout**“ vpravo od nadpisu obrazovky, tím systém nahlašování zapnete.

Všechna nastavení níže jsou na této obrazovce.

<Settings start="reports" />

### Nastavení kanálu {#config-channel}

<SettingsPath to={['Moderace', 'Nahlášení', 'Příjem nahlášení']} />

Klikněte na „**Upravit**“ a vyberte požadovaný kanál (_např. #nahlášení nebo #reports_). Můžete také zaškrtnout „**Vytvořit kanál za mě**“, aby RaidProtect vytvořil soukromý kanál `nahlášení`.

Pokud nevyberete žádný kanál, nebo vyberete kanál s logy, nahlášení se řídí vaším obecným kanálem s logy.

<SettingsModal name="reportChannel" />

:::warning
Kanál musí být vyhrazen moderátorům a administrátorům, aby bylo zajištěno správné zpracování nahlášení.
:::

### Nastavení role pro upozornění {#config-role}

<SettingsPath to={['Moderace', 'Nahlášení', 'Role pro upozornění']} />

Klikněte na „**Upravit**“ a vyberte roli, která se má zmiňovat (_např. @Moderátor nebo @Notifs reports_), nebo zaškrtněte „**Jiná zmínka**“: `@everyone`, `@here` nebo „**Vytvořit roli za mě**“ (RaidProtect vytvoří roli `Nové nahlášení`).

Bez nastavené role se zmiňuje `@here`.

<SettingsModal name="reportRole" />

### Seskupování nahlášení {#group}

<SettingsPath to={['Moderace', 'Nahlášení', 'Seskupování']} />

Když se na stejného člena vztahuje více nahlášení, můžete je dostávat společně, nebo zvlášť. Klikněte na „**Zapnout**“ nebo „**Vypnout**“:

- **Zapnuto** *(výchozí)*: sloučí se do jednoho upozornění. Další nahlášení se k němu přidávají, například „**3 zprávy a 1 profil nahlásili 2 uživatelé**“.
- **Vypnuto**: každé nahlášení vytvoří vlastní upozornění.

<a id="config-notify"></a>

### Upozornění pro nahlašovatele {#notify}

<SettingsPath to={['Moderace', 'Nahlášení', 'Upozornění pro nahlašovatele']} />

Klikněte na „**Upravit**“ a vyberte, co člen, který nahlášení podal, dostane v soukromé zprávě po jeho vyřízení:

| Úroveň | Účinek |
|---|---|
| **Vypnuto** | Nahlašovatelé nedostanou žádné upozornění. |
| **Jen vyřízení** *(výchozí)* | Nahlašovatel se dozví, že jeho nahlášení bylo vyřízeno. |
| **S výsledkem** | Uvede se, zda bylo nahlášení přijato, nebo zamítnuto. |
| **S moderátorem** | Uvede se také, který moderátor nahlášení vyřídil. |

Nahlašovatel dostane za nahlášení jen jednu zprávu, i když bylo seskupeno s dalšími.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Důvěryhodná role <span className="badge-premium">Premium</span> {#trusted-role}

<SettingsPath to={['Moderace', 'Nahlášení', 'Důvěryhodná role']} />

<PremiumCard only compact>

„**Důvěryhodná role**“ umožňuje vašim nejspolehlivějším členům jednat okamžitě v naléhavých případech. Když člen s touto rolí podá nahlášení, může zaškrtnout „**Preventivní opatření**“: nahlášený uživatel dostane **preventivní timeout na 24 hodin**, než nahlášení vyřídí moderátor.

Klikněte na „**Upravit**“ a vyberte roli, nebo zaškrtněte „**Vytvořit roli za mě**“ (RaidProtect vytvoří roli `Důvěryhodný nahlašovatel`). Necháte-li pole prázdné, důvěryhodná role se vypne.

Jak preventivní timeout funguje:

- Je **tichý**: nahlášený uživatel nedostane soukromou zprávu, dokud moderátor sankci nepotvrdí.
- Jeho důvod je „**Preventivní sankce:**“ následovaný důvodem nahlášení.
- Pokud se nahlášení týká zprávy, zpráva se smaže.
- Upozornění je označeno jako naléhavé: zmínce předchází „**🛑 Naléhavé nahlášení**“.
- Sankce je svázána s nahlášením: moderátor, který ho vyřizuje, ji může potvrdit nebo zrušit.

</PremiumCard>

### Reputace nahlašovatelů {#bad-reporters}

<SettingsPath to={['Moderace', 'Nahlášení', 'Falešní nahlašovatelé']} />

Někteří členové nahlašují neustále a neprávem. Klikněte na „**Upravit**“, otevřete okno „**Reputace nahlašovatelů**“ a rozhodněte, co se stane, když je příliš mnoho jejich nahlášení zamítnuto:

| Nastavení | Role | Hodnoty | Výchozí |
|---|---|---|---|
| **Práh** | Počet zamítnutých nahlášení před zásahem | 3, 5, 6, 10 nebo 15 | „**Vypnuto**“ |
| **Okno** | Období výpočtu | 7, 14, 30, 60 nebo 90 dní | 30 dní |
| **Akce** | Co se stane po dosažení prahu | Viz níže | „**Upozornit moderátory**“ |
| **Sankce** | Sankce uplatněná na falešného nahlašovatele | Varování, Timeout, Vyhození nebo Ban | Varování |

Možné akce:

- „**Upozornit moderátory**“: odešle se upozornění s tlačítkem „**Zablokovat nahlašování**“ a tlačítkem sankce (např. „**Varovat nahlašovatele**“).
- „**Blokovat automaticky**“: člen už nemůže nahlášení odesílat.
- „**Sankcionovat automaticky**“: uplatní se nastavená sankce.
- „**Blokovat a sankcionovat**“: spojí obě předchozí akce.

<SettingsModal name="reportBad" />

Člena můžete také kdykoli sami zablokovat v nahlašování [příkazem `/block`](./utilities.mdx#block).

:::info
Pokud má váš server [roli Mute](./sanctions.mdx#mute), timeout delší než váš [práh mute](./sanctions.mdx#mute-threshold) jde přes tuto roli.
:::

## <BotIcon name="Sanctions" />Vyřizování nahlášení {#manage}

Každé nahlášení dorazí do nastaveného kanálu jako upozornění s několika akcemi:

- „**Převzít**“ dá ostatním moderátorům najevo, že se tímto nahlášením zabýváte. Tlačítko se pak změní na „**Převzato**“.
- „**Sankcionovat tohoto člena…**“ je nabídka, dostupná po převzetí nahlášení. Uplatní sankci na nahlášeného uživatele přímo, bez opuštění kanálu nahlášení.
- „**Vyřešeno**“ označí nahlášení za přijaté, bez sankce pro nahlášeného uživatele. Použijte ho, když je nahlášení oprávněné, ale situace je už vyřešená: upozornění, zpráva smazaná jejím autorem…
- „**Zamítnout**“ odmítne nahlášení, které není oprávněné. Zamítnutí se započítávají do [reputace nahlašovatelů](#bad-reporters).

:::note
Ujistěte se, že vaši moderátoři tyto akce umí používat, a vybízejte aktivní členy, aby nahlašovali zodpovědně.
:::

## Časté dotazy {#faq}

### Jak nahlásit člena nebo zprávu?

Člen může kliknout pravým tlačítkem na zprávu nebo profil, vybrat „**Aplikace**“ a poté „**Nahlásit zprávu**“ nebo „**Nahlásit uživatele**“. Může také použít tlačítko informačního panelu nebo příkaz `/report (člen)` v libovolném kanálu: důvod pak zadá v okně.

### Jak přidat tlačítko nahlášení na server Discord?

Vytvořte [informační panel](./display.mdx) příkazem `/display public` a zapněte funkci „Nahlášení“. Pod panelem se v kanálu podle vašeho výběru zobrazí tlačítko „**Nahlásit člena**“.

### Kam nahlášení přicházejí?

Posílají se do kanálu nahlášení, který nastavíte, nebo jinak do vašeho obecného kanálu s logy. Tento kanál musí být vyhrazen moderátorům a administrátorům, aby bylo zajištěno správné zpracování nahlášení.

### Jaká role se zmiňuje při každém nahlášení?

Role pro upozornění, kterou nastavíte, nebo `@everyone`. Bez nastavení RaidProtect zmiňuje `@here`.

### Dozví se člen, který nahlašuje, jak to dopadlo?

Ano, výchozím nastavením: po vyřízení nahlášení dostane soukromou zprávu. Můžete mu také sdělit výsledek a jméno moderátora, nebo nic neposílat, nastavením [Upozornění pro nahlašovatele](#notify).

### Lze vidět smazané zprávy nahlášeného člena?

Ano, pokud se nahlášení týká „**Zpráv na serveru**“: vlákno převezme poslední zprávy z kanálu, včetně smazaných, v rozsahu 30 minut (24 hodin na serveru [Premium](/premium)).

### Jak omezit falešná nahlášení?

Nastavení „**Falešní nahlašovatelé**“ působí na členy, jejichž nahlášení jsou pravidelně zamítána. Určíte práh a okno výpočtu a poté akci: upozornit moderátory, zablokovat nahlašování, sankcionovat, nebo obojí. Člena můžete také zablokovat ručně [příkazem `/block`](./utilities.mdx#block).

### Jsou nahlášení RaidProtectu zdarma?

Ano. Jen [důvěryhodná role](#trusted-role) a prodloužení paměti zpráv na 24 hodin jsou vyhrazeny serverům [Premium](/premium).
