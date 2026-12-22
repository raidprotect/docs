---
title: Logy serveru
description: "Logy RaidProtectu sledují vše, co se děje na vašem serveru Discord: kanály, role, členy, zprávy, hlas, emoji i reakce, vždy s autorem každé akce."
---

**Logy serveru** uchovávají záznam o tom, co se na vašem serveru děje: kdo vytvořil kanál, změnil roli, smazal zprávu nebo odpojil člena z hlasového kanálu. Každý log začíná jeho autorem („@moderátor vytvořil(a) kanál #obecné.“) a u změny ukazuje stav před a po.

## ⚙️ Nastavení logů {#config}

1. Použijte [příkaz `/settings`](../setup.md#settings).
2. Otevřete záložku „**Moderace**“.
3. Klikněte na „**Nastavit**“ vedle položky „**Logy serveru**“.
4. Vyberte kanál pro každou rodinu. [Formát logů](#format) se nastavuje nahoře na stejné obrazovce.

Otevřete rodinu a nastavte její typy pomocí dvou seznamů:

- **Odesílané typy**: zrušte zaškrtnutí typu a přestane se odesílat kamkoli.
- **Typy v jiném kanálu**: dejte typu vlastní kanál. Typ bez vlastního kanálu jde do kanálu své rodiny.

**Limity:** 3 různé kanály logů ve verzi zdarma, 15 s [Premiem](/cs/premium). Bez Premia logy dostávají jen první 3 kanály: ostatní jsou pozastaveny a jejich nastavení zůstává zachováno.

Logy samotného RaidProtectu (kanály „**Obecné**“, „**Moderace**“ a „**Captcha**“) se nastavují zvlášť, na záložce „**Nástroje**“ > „**Logy RaidProtectu**“: viz [moderační logy](./moderation.mdx#logs).

## 📚 Rodiny logů {#families}

| Rodina | Co se zaznamenává |
| --- | --- |
| **Technické (server, kanály a role)** | Změny serveru. Kategorie, kanály, hlasové kanály a vlákna: vytvoření, úpravy, smazání, připojení, odchody nebo odebrání člena, včetně oprávnění, a nové pořadí kanálů (s přesunutými kanály, nejvýše 15). Role (a jejich nové pořadí) a webhooky. Přidaní nebo odebraní boti s jejich rolí, integrace, pravidla AutoModu Discordu (včetně přidaných nebo odebraných slov a výrazů) a naplánované události. Členové se zájmem o událost jsou vyhrazeni pro [Premium](/cs/premium). |
| **Členové** | Příchody (se stářím účtu) a odchody (s datem příchodu a rolemi), vytvořené nebo smazané pozvánky, přijatá pravidla, přidané nebo odebrané role, přezdívky, avatary, odebraní neaktivní členové a boosty. |
| **Zprávy** | Smazané zprávy včetně toho, kdo je smazal, upravené zprávy, hromadná mazání, připnuté nebo odepnuté zprávy. |
| **Hlas** <span className="badge-premium">Premium</span> | Příchody, odchody s délkou relace, změny kanálu, mikrofon, zvuk, kamera a sdílení obrazovky. Akce týmu (ztlumení, vypnutí zvuku, přesun, odpojení) jsou zvlášť, s jejich autorem. Zahájená, upravená nebo ukončená pódia a členové, kteří začnou mluvit nebo zvednou ruku. |
| **Emoji a reakce** | Vytvořená, upravená nebo smazaná emoji, nálepky a zvuky soundboardu. Když se emoji vytvoří nebo upraví, zobrazí se jeho obrázek vedle logu. Přidané nebo odebrané reakce jsou vyhrazeny pro [Premium](/cs/premium) a ve výchozím stavu jsou nezaškrtnuté. |

Upravená zpráva ukazuje stav před a po. U dlouhé zprávy se zobrazí jen změněné řádky.

Členové zmínění v logu se zobrazují svým jménem, i když nevidí kanál logů nebo právě opustili server. Nikdy nedostanou upozornění. Pozvánky se zobrazují jako kód, ne jako odkaz, na který lze kliknout.

Když autor akce uvedl **důvod** (viditelný v protokolu auditu Discordu), objeví se v logu. Logy týkající se role mají tlačítko „**Role**“, které otevře její kartu [`/roleinfo`](./utilities.mdx#roleinfo), logy týkající se kanálu nebo vlákna tlačítko „**Kanál**“ vedoucí na [`/channel info`](./utilities.mdx#channel-info) a logy týkající se emoji tlačítko „**Emoji**“ vedoucí na [`/emojis info`](./utilities.mdx#emojis-info).

Zprávy smazané samotným RaidProtectem (anti-spam, HoneyPot, ochrana proti podvodům, `/clear`) zůstávají v lozích příslušného modulu, bez duplicit. Když RaidProtect smaže zprávu bez sankce, například během [odkladu před sankcí v HoneyPotu](./honeypot.md#grace), log smazané zprávy končí příčinou: `Honeypot (odklad před sankcí)`.

## 🎨 Formát logů {#format}

Formát vyberte v „**Formát logů**“, nahoře na obrazovce logů serveru.

| Formát | Zobrazení |
| --- | --- |
| **Výchozí** | Čas, ikona, zmínky se jménem a poté podrobnosti. |
| **Rámeček** | Barevný rámeček pro každý log s názvem a podrobnostmi. |
| **Kompaktní** <span className="badge-premium">Premium</span> | Jeden řádek na log: čas, ikona a zmínky. |

Server, který o Premium přijde, se vrátí k formátu Výchozí. Jeho volba se uchovává pro případ návratu.

## 🔘 Tlačítka logů {#buttons}

Podle typu logu jsou připojena tlačítka: „**Zobrazit kanál**“, „**Zobrazit zprávu**“, „**Zobrazit událost**“, „**Zobrazit emoji**“ (odkazy) a „**Info o členovi**“. „**Info o členovi**“ otevře moderační kartu člena ([`/modview`](./moderation.mdx)) v okně, které přebírá její texty. Políčko „**Poslat mi úplnou kartu i s jejími akcemi**“ ve spodní části okna pošle celou kartu do chatu, s jejími tlačítky. Je potřeba mít přístup k příkazu `/modview`.

## 💾 Zprávy v paměti {#cache}

Aby bylo možné najít obsah smazané zprávy, RaidProtect uchovává nedávné zprávy v paměti: **30 minut** ve verzi zdarma, **24 hodin** s [Premiem](/cs/premium). Po této době log uvede, že obsah nebyl uchován. Stejné časové okno platí pro [`/snipe`](./moderation.mdx#snipe), část snipe v `/modview` a políčko „**Zprávy na serveru**“ v [nahlášeních](./reports.md).

S Premiem se přílohy smazaných zpráv také kopírují do logu (10 MB na soubor, 100 MB na server, nejstarší se nahrazují jako první).
