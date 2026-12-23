---
title: Nahlášení
description: "Systém nahlašování v RaidProtectu umožňuje vaší komunitě upozornit moderátory na podezřelý obsah a členy, s přehledným zpracováním pro váš tým."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

Systém nahlašování v RaidProtectu umožňuje vaší komunitě několika kliknutími upozornit moderátory na jakoukoli podezřelou zprávu nebo člena, pravým tlačítkem, vyhrazeným tlačítkem nebo příkazem `/report`. Nastavuje se tak, aby váš tým nahlášení zpracovával co nejúčinněji.

## ❓ Jak nahlášení fungují? {#working}
Členové mohou obsah nahlásit čtyřmi hlavními způsoby.

1. **Kliknutí pravým tlačítkem na zprávu**
Člen může kliknout pravým tlačítkem na zprávu, o které si myslí, že porušuje pravidla, vybrat **`Aplikace`** a poté kliknout na **`Nahlásit zprávu`**. Otevře se okno, ve kterém upřesní důvod nahlášení.

2. **Kliknutí pravým tlačítkem na profil**
Stejným způsobem může člen kliknout pravým tlačítkem na profil, který považuje za problematický, vybrat **`Aplikace`** a poté kliknout na **`Nahlásit uživatele`**. Otevře se okno, ve kterém může upřesnit, co nahlašuje (profilový obrázek, uživatelské jméno, bio, aktivita v hlasovém kanálu, aktivita v soukromých zprávách), a důvod. Okno nabízí také „**Zprávy na serveru**“: vlákno nahlášení pak převezme poslední zprávy z kanálu, **včetně smazaných zpráv** (označených jako smazané, nahlášený člen tučně), v okně [zpráv v paměti](./logs.md#cache) (30 minut, 24 hodin v Premium).

3. **Tlačítko na informačním panelu**
Pokud je na [informačním panelu (`/display public`)](./display.mdx) zapnutá funkce „Nahlášení“, je přímo pod panelem k dispozici tlačítko „**Nahlásit člena**“, které členům umožňuje rychle nahlásit uživatele.

4. **Příkaz lomítkem**
Členové mohou uživatele nahlásit také příkazem **`/report`** v libovolném kanálu serveru.

Použijte příkaz: ```/report (member)```

Nahraďte `(member)` požadovaným uživatelem. Důvod se poté zadává v okně, stejně jako při kliknutí pravým tlačítkem na profil.

:::info
Zapnutí nahlášení zapne také [cache zpráv](./moderation.mdx#snipe): RaidProtect uchovává zprávy v paměti 30 minut (24 hodin v [Premium](/cs/premium)), aby mohl nahlášený obsah přiložit k upozornění.
:::

## 🚩 Nastavení nahlášení {#config}

Nahlášení docházejí do **kanálu nahlášení**. Pokud žádný nevyberete, posílají se do vašeho obecného kanálu s logy. Všechna nastavení jsou na jedné obrazovce:

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Nahlášení**“.
4. Klikněte na „**Zapnout**“ vpravo od nadpisu obrazovky, tím systém nahlašování zapnete.

<Settings start="reports" />

### Nastavení kanálu {#config-channel}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Nahlášení**“.
4. Klikněte na „**Upravit**“ vedle položky „**Příjem nahlášení**“.
5. V okně vyberte požadovaný kanál (_např. #nahlášení nebo #reports_), nebo zaškrtněte „**Vytvořit kanál za mě**“, aby RaidProtect vytvořil soukromý kanál `nahlášení`.

Pokud nevyberete žádný kanál, nebo vyberete kanál s logy, nahlášení se řídí vaším obecným kanálem s logy.

<SettingsModal name="reportChannel" />

### Nastavení role pro upozornění {#config-role}

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Nahlášení**“.
4. Klikněte na „**Upravit**“ vedle položky „**Role pro upozornění**“.
5. V okně vyberte požadovanou roli (_např. @Moderátor nebo @Upozornění na nahlášení_), nebo zaškrtněte „**Jiná zmínka**“: `@everyone`, `@here` nebo „**Vytvořit roli za mě**“ (RaidProtect vytvoří roli `Nové nahlášení`).

Bez nastavené role se zmiňuje `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanál musí být vyhrazen moderátorům a administrátorům, aby bylo zajištěno správné zpracování nahlášení.
:::

### Seskupování nahlášení {#group}

Přepínač „**Seskupování**“ určuje, jak se zobrazí několik nahlášení mířících na téhož člena:

- **Zapnuto** *(výchozí)*: nahlášení mířící na téhož člena se seskupí do jediného upozornění.
- **Vypnuto**: každé nahlášení vytvoří vlastní samostatné upozornění.

Klikněte na „**Zapnout**“ nebo „**Vypnout**“ vedle položky „**Seskupování**“ na obrazovce Nahlášení.

<a id="config-notify"></a>

### Upozornění pro nahlašovatele {#notify}

Tlačítko „**Upravit**“ vedle položky „**Upozornění pro nahlašovatele**“ otevře okno, ve kterém vyberete, co člen, který nahlášení podal, dostane v soukromé zprávě po jeho vyřízení:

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

„**Důvěryhodná role**“ umožňuje nejspolehlivějším členům zasáhnout okamžitě v naléhavém případě: když člen s touto rolí podá nahlášení, může zaškrtnout volbu „**Preventivní opatření**“ a nahlášenému uživateli udělit **preventivní timeout na 24 hodin**, než nahlášení vyřídí moderátor.

1. Spusťte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Nahlášení**“.
4. Klikněte na „**Upravit**“ vedle položky „**Důvěryhodná role**“.
5. V okně vyberte roli, nebo zaškrtněte „**Vytvořit roli za mě**“ (RaidProtect vytvoří roli `Důvěryhodný nahlašovatel`). Nechte pole prázdné, chcete-li důvěryhodnou roli vypnout.

Jak preventivní timeout funguje:

- Preventivní timeout je **tichý**: nahlášený uživatel nedostane soukromou zprávu, dokud moderátor sankci nepotvrdí.
- Jeho důvod je „**Preventivní sankce:**“ následovaný důvodem nahlášení.
- Pokud se nahlášení týká zprávy, zpráva se smaže.
- Upozornění je označeno jako naléhavé: zmínce předchází „**🛑 Naléhavé nahlášení**“.
- Sankce je svázána s nahlášením: moderátor, který ho vyřizuje, ji může potvrdit nebo zrušit.

:::info
Tato funkce je vyhrazena serverům s [**Premium**](/cs/premium).
:::

### Reputace nahlašovatelů {#bad-reporters}

Tlačítko „**Upravit**“ vedle položky „**Falešní nahlašovatelé**“ otevře okno „**Reputace nahlašovatelů**“, které umožňuje zasáhnout proti členům, jejichž nahlášení jsou pravidelně zamítána:

- **Práh**: počet zamítnutých nahlášení před zásahem (3, 5, 6, 10 nebo 15; ve výchozím stavu „**Vypnuto**“).
- **Okno**: období počítání (7, 14, 30, 60 nebo 90 dní; výchozí 30 dní).
- **Akce** po dosažení prahu:
  - „**Upozornit moderátory**“ *(výchozí)*: odešle se upozornění s tlačítkem „**Zablokovat nahlašování**“ a tlačítkem sankce (např.: „**Varovat nahlašovatele**“).
  - „**Blokovat automaticky**“: člen už nemůže odesílat nahlášení.
  - „**Sankcionovat automaticky**“: uplatní se nastavená sankce.
  - „**Blokovat a sankcionovat**“: kombinuje obě předchozí akce.
- **Sankce**: sankce uplatněná na falešného nahlašovatele (Varování je výchozí, Timeout, Mute, Vyhození nebo Ban).

<SettingsModal name="reportBad" />

:::info
Bez nastavené [role Mute](./sanctions.mdx#mute) se sankce Mute změní na timeout.
:::

:::tip
Člena můžete také kdykoli ručně zablokovat z nahlašování [příkazem `/block`](./utilities.mdx#block).
:::

## Vyřizování nahlášení {#manage}

Každé nahlášení dorazí do nastaveného kanálu jako upozornění s několika akcemi:

- **🙋 Převzít:** Kliknutím na „**Převzít**“ dáte ostatním moderátorům vědět, že se tímto nahlášením zabýváte. Tlačítko se pak změní na „**Převzato**“.

- **✅ Vyřešeno:** Pokud je nahlášení oprávněné, ale není třeba žádná sankce (věc byla vyřešena jinak: napomenutí, zpráva smazaná jejím autorem...), klikněte na „**Vyřešeno**“. Nahlášení se označí jako přijaté, aniž by byl nahlášený uživatel sankcionován. Chcete-li sankcionovat, použijte raději nabídku „**Sankcionovat tohoto člena…**“ níže.

- **❌ Odmítnout:** Pokud nahlášení není oprávněné, klikněte na „**Odmítnout**“. Odmítnutí se počítají do [reputace nahlašovatelů](#bad-reporters).

- **⚖️ Sankcionovat:** Nabídka „**Sankcionovat tohoto člena…**“, dostupná po převzetí nahlášení, umožňuje uplatnit sankci přímo na nahlášeného uživatele, aniž byste opustili kanál nahlášení.

Když je zapnuté [seskupování](#group), další nahlášení mířící na téhož člena se přidají k existujícímu upozornění (například „**3 zprávy a 1 profil nahlášené 2 uživateli**“), místo aby vytvořila nové.

:::note
Ujistěte se, že jsou vaši moderátoři na používání této funkce dobře připraveni, a povzbuzujte aktivní členy, aby ji používali zodpovědně!
:::

## Časté dotazy {#faq}

### Jak nahlásit člena nebo zprávu?

Člen může kliknout pravým tlačítkem na zprávu nebo profil, vybrat „Aplikace“ a poté „Nahlásit zprávu“ nebo „Nahlásit uživatele“. Může také použít tlačítko na informačním panelu nebo příkaz `/report (member)` v libovolném kanálu: důvod se poté zadává v okně.

### Kam nahlášení docházejí?

Posílají se do kanálu nahlášení, který nastavíte, nebo jinak do vašeho obecného kanálu s logy. Tento kanál musí být vyhrazen moderátorům a administrátorům, aby bylo zajištěno správné zpracování nahlášení.

### Která role se zmiňuje při každém nahlášení?

Role pro upozornění, kterou nastavíte, nebo `@everyone`. Bez nastavení RaidProtect zmiňuje `@here`.

### Jak omezit falešná nahlášení?

Nastavení „Falešní nahlašovatelé“ působí na členy, jejichž nahlášení jsou pravidelně zamítána. Určíte práh a období počítání a poté akci: upozornit moderátory, zablokovat nahlašování, sankcionovat, nebo obojí. Člena můžete také ručně zablokovat [příkazem `/block`](./utilities.mdx#block).
