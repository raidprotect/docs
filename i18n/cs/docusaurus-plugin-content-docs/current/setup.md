---
title: Instalace
description: "Nainstalujte a nastavte RaidProtect na svém serveru Discord za pár minut pomocí průvodce /setup a poté ovládacího panelu /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Nastavení RaidProtectu na serveru Discord","description":"Instalace a nastavení ochranného bota RaidProtect pomocí příkazů /setup a /settings.","step":[{"@type":"HowToStep","position":1,"name":"Spusťte /setup","text":"Napište /setup do kanálu, kde bot funguje, a otevřete instalačního průvodce."},{"@type":"HowToStep","position":2,"name":"Vyberte moduly","text":"V nabídce „Vyberte moduly k instalaci“ zvolte funkce, které chcete nainstalovat, a klikněte na „Zapnout“."},{"@type":"HowToStep","position":3,"name":"Potvrďte souhrn","text":"Bot zobrazí souhrn toho, co vytvoří a zapne. Kliknutím znovu na „Zapnout“ ho použijete."},{"@type":"HowToStep","position":4,"name":"Upravte nastavení pomocí /settings","text":"Příkaz /settings můžete použít kdykoli: ovládací panel seskupuje nastavení do pěti záložek, Obecné, Příchody, Ochrana, Moderace a Nástroje."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect se nastavuje dvěma příkazy: [`/setup`](#install), průvodcem, který najednou nainstaluje základní ochrany, a [`/settings`](#settings), ovládacím panelem, kde můžete kdykoli upravit všechno ostatní. Tento návod vysvětluje, jak je používat.

## Kde začít {#etapes}

Pro server, který začíná od nuly, doporučujeme tento postup:

1. **Spusťte [`/setup`](#install)** a vyberte moduly k instalaci. RaidProtect vytvoří kanál s logy, potřebné kanály a role a po zobrazení souhrnu změny použije.
2. **Otevřete záložku „Příchody“ v [`/settings`](#settings)**: nastavte [captchu](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) a [uvítání nových členů](./features/onboarding.md).
3. **Otevřete záložku „Moderace“**: zkontrolujte kanál s logy a [sankce](./features/sanctions.mdx) (role jailu a mute).
4. **Nastavte [anti-spam](./features/anti-spam.mdx)** na záložce „Ochrana“: na začátek stačí předvolba.

:::info Komunita na Discordu
[Komunitní režim](./guides/community.md) Discordu vyžaduje jen několik nastavení, například blokování pozvánek v Auto RaidMode a [uzavření soukromých zpráv](./features/dm-lock.mdx). Captcha funguje i bez něj.
:::

## Řízená instalace {#install}

Příkaz `/setup` je vyhrazen administrátorům. Najednou nainstaluje moduly, které si vyberete, s osvědčenými výchozími hodnotami, které pak upravíte v `/settings`.

### 🔧 Výběr modulů {#recommended}

1. Spusťte příkaz `/setup`.
2. V nabídce „**Vyberte moduly k instalaci**“ zvolte požadované funkce: Příkazy ve zprávách, Auto RaidMode, Captcha, Minimální stáří účtu, Anti-spam, Nahlášení, Role podle tagu, Uzavření soukromých zpráv a HoneyPot. Moduly, které už jsou zapnuté, jsou předem zaškrtnuté.
3. Klikněte na „**Zapnout**“.
4. Bot shrne, co vytvoří nebo znovu použije. Kliknutím znovu na „**Zapnout**“ změny použijete, kliknutím na „**Zpět**“ upravíte výběr.

<Settings start="setup" />

Po potvrzení RaidProtect:

- vytvoří kanál `#raidprotect-logs`, pokud neexistuje; vidí ho administrátoři a osoba, která bota přidala;
- odebere roli `@everyone` nebezpečná oprávnění (Administrátor, Zabanovat členy, Vyhodit členy, Spravovat server, kanály, role, zprávy, webhooky a vlákna, Zmiňovat @everyone, @here a všechny role, Časově omezit členy);
- zapne každý vybraný modul s výchozími hodnotami: prefix `?`, Auto RaidMode při 10 členech za 10 sekund, captcha s kanálem `#ověření` a rolí `@Neověřený`, minimální stáří účtu 6 hodin, zapnutý anti-spam a nahlášení, role `@Tag`, uzavření soukromých zpráv, kanál-past [HoneyPotu](./features/honeypot.md).

:::tip Vypnutí modulu
Zrušení zaškrtnutí modulu v `/setup` ho nevypne. Chcete-li funkci vypnout, použijte [`/settings`](#settings).
:::

[Automatické role a uvítací zpráva](./features/onboarding.md) součástí průvodce nejsou: nastavte je na záložce „**Příchody**“ v `/settings`.

### 🧭 Nový instalační průvodce {#wizard}

Nový průvodce `/setup` nahrazuje seznam modulů řízeným postupem:

- **Sekci po sekci**: Obecné (včetně jazyka serveru), Příchody, Ochrana a Moderace, vždy jeden krok. **Stručný pohled** shromáždí všechno na jedné obrazovce, na jedno kliknutí.
- **Návrhy na míru**: podle velikosti serveru, podle toho, zda je veřejný, komunitní nebo má tag, průvodce předem zaškrtne doporučené ochrany a vysvětlí proč.
- **Více modulů**: [uvítací zpráva](./features/onboarding.md#welcome-message) (s kanálem), filtr [Jiné servery](./features/automod.md#servers), který maže pozvánky na jiné servery, a [preventivní pomalý režim](./features/slowmode.md) ([Premium](/cs/premium)) v kanálu, který si zvolíte. [DISCON](./features/discon.md) je tu vysvětlen: je vždy aktivní, nic se neinstaluje.
- **Kontrola před začátkem**: upozorní na oprávnění, která RaidProtectu chybí, a na role umístěné nad ním, s tlačítkem „**Zkontrolovat znovu**“.
- **Souhrn** toho, co se vytvoří, změní nebo nastaví. Nic se nepoužije před kliknutím na „**Nainstalovat**“.
- **Už nastavený server se kontroluje, nepřepisuje**: stávající panel captchy i už zapnuté uzavření soukromých zpráv zůstanou zachovány.
- **A potom**: instalaci uzavírá náhled [bezpečnostního auditu](./features/audit.md) se zkratkami pro vyzkoušení captchy, úpravu uvítací zprávy nebo otevření všech nastavení. Neúspěšný krok zopakujete novým spuštěním `/setup`.

## Změna nastavení {#settings}

Příkaz `/settings` otevře ovládací panel RaidProtectu. Je vyhrazen administrátorům a zobrazí se jako dočasná soukromá zpráva, kterou vidíte jen vy.

### 🔍 Ovládací panel {#menu}

Nastavení jsou uspořádána do pěti záložek:

- **Obecné**: [jazyk](./language.md), [příkazy ve zprávách](./guides/prefix.md), [oprávnění](./guides/prefix.md#permissions), časové pásmo serveru a [hierarchie rolí](#hierarchy).
- **Příchody**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimální stáří účtu](./features/onboarding.md#minage), [automatické role](./features/onboarding.md#autorole) a [uvítací zpráva](./features/onboarding.md#welcome-message).
- **Ochrana**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [Automod](./features/automod.md) ([filtr obrázků](./features/scam-images.md), [odkazy](./features/automod.md#links), [jiné servery](./features/automod.md#servers) a [přípony souborů](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventivní pomalý režim](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) a [uzavření soukromých zpráv](./features/dm-lock.mdx).
- **Moderace**: [sankce](./features/sanctions.mdx), [duplicitní účty](./features/alt-accounts.md)\*, logy, [nahlášení](./features/reports.md) a [transparentnost](./features/transparency.md).
- **Nástroje**: [role podle tagu](./features/tag-role.md), [uzamčení kanálu](./features/channel-lock.md), [role ve službě](./features/moderation.mdx#onduty) a cache zpráv.

\* Součást Identity Update, která je ve zkušebním provozu a už je dostupná v betě.

Každý řádek zobrazuje aktuální hodnotu nastavení a tlačítko: „**Nastavit**“ otevře samostatnou obrazovku, „**Upravit**“ otevře okno pro zadání. Každá změna se projeví okamžitě.

`/settings` se otevře, i když RaidProtect nemá oprávnění **Spravovat kanály** nebo **Spravovat role**. Každá akce, která je potřebuje („**Vytvořit jeden za mě**“, zapnutí captchy nebo výběr jejího kanálu, kanál HoneyPotu, jailu, nahlášení), pak odmítne a uvede chybějící oprávnění. Na obrazovce captchy jsou výběr kanálu a tlačítka „**Vytvořit**“ a „**Zapnout**“ zašedlé, dokud RaidProtect nemá **Vyhodit členy** a **Spravovat role**.

Po aktualizaci označí štítek **Novinka** dva týdny nově přidaná nastavení a také jejich záložku, dokud ji neotevřete.

Prohlédněte si ovládací panel níže, tlačítka jsou klikací:

<Settings start="home:arrivals" />

:::info Funkce Premium
Obrazovky vyhrazené pro [Premium](/cs/premium) lze prohlížet i bez něj.
:::

### 🕒 Časové pásmo {#timezone}

Časové pásmo se používá pro všechno, co RaidProtect zveřejňuje v pevný čas, například [přehledy transparentnosti](./features/transparency.md#recaps).

1. Spusťte příkaz `/settings`.
2. Na záložce „**Obecné**“ klikněte na „**Upravit**“ vedle položky „**Časové pásmo**“.
3. Vyberte posun od UTC nebo zadejte identifikátor pásma, například `Europe/Prague`, aby se letní čas řešil automaticky.

Bez nastavení je server v UTC.

### 🪜 Hierarchie rolí {#hierarchy}

Discord dovoluje botovi spravovat jen role umístěné pod jeho nejvyšší rolí. Roli nad RaidProtectem nemůže ani udělit, ani odebrat, ani sankcionovat člena, který ji má. Obrazovka „**Hierarchie**“ udělá přehled:

1. Spusťte příkaz `/settings`.
2. Na záložce „**Obecné**“ klikněte na „**Ověřit**“ vedle položky „**Hierarchie**“.

<Settings start="hierarchy" />

Obrazovka ukáže pozici nejvyšší role RaidProtectu a poté:

- **Nastavení, která nemohou fungovat**: role nad RaidProtectem, které přesto musí udělovat nebo odebírat, například role jailu nebo automatická role, spolu s nastavením, které je používá.
- **Role nad RaidProtectem**: každá s počtem členů. RaidProtect tyto členy nemůže sankcionovat.
- **Role spravované integrací**: role bota, boostů nebo předplatného. Nikdo je neuděluje ručně; nad RaidProtectem mu jen brání sankcionovat členy, kteří je mají.

Chcete-li to opravit, otevřete Nastavení serveru > Role, přetáhněte roli RaidProtectu nad role, které má spravovat, a klikněte na „**Zkontrolovat znovu**“. Tlačítko „**Jak RaidProtect posunout výše**“ tyto kroky připomene.

:::info
Roli můžete přesunout jen pod svou vlastní nejvyšší roli, pokud nejste vlastníkem serveru.
:::

### 🔄 Obnovení nastavení {#reset}

1. Přejděte na požadované nastavení.
2. Klikněte na „**Obnovit**“.

Obnovení se projeví hned, bez potvrzení. Potvrzení vyžadují jen destruktivní akce, například smazání captchy.

### 🎨 Přizpůsobení bota <span className="badge-premium">Premium</span> {#customize}

Tlačítko „**Přizpůsobit**“ ve spodní části ovládacího panelu mění vzhled RaidProtectu na vašem serveru: přezdívku, avatar, banner, písmo, efekt a barvy přezdívky.

<Settings start="customize" />

Podporované obrázky jsou ve formátu PNG, JPEG, GIF nebo WebP, do 10 MB. Pokud Premium skončí, avatar, banner a styl přezdívky se vrátí k těm od RaidProtectu; přezdívka zůstane zachována.

## Jaké nastavení pro váš server? {#quelle-config}

Průvodce `/setup` už pokrývá to nejdůležitější. Pokud začínáte od nuly nebo si instalaci připravujete s umělou inteligencí, najděte, co odpovídá vašemu serveru: každá potřeba odkazuje na funkci, která ji řeší.

- **[Raidy](/cs/learn/discord-raid), vlny účtů, které přijdou najednou**: [Auto RaidMode](./features/raid-mode.md) po dobu útoku blokuje nebo filtruje příchody a [DISCON](./features/discon.md) vám umožní zpřísnit celý server jedním kliknutím.
- **[Spam](/cs/learn/spam-discord), reklama, podvodné odkazy**: [anti-spam](./features/anti-spam.mdx) sankcionuje automaticky a [HoneyPot](./features/honeypot.md) chytá spamové účty do pasti.
- **[Boti](/cs/learn/self-bot), kteří se připojují hromadně**: [captcha](./features/captcha.md) nutí každého nově příchozího prokázat, že je člověk, a [minimální stáří účtu](./features/onboarding.md#minage) odfiltruje účty vytvořené včera.
- **Obrazové podvody** (falešné giveaway, phishing): [filtr obrázků](./features/scam-images.md) je rozpozná a smaže.
- **Riziko [nuku](/cs/learn/discord-nuke) nebo napadené účty týmu**: uplatněte [princip nejmenších oprávnění](/cs/learn/least-privilege) a [Authentication Manager](./features/authentication-manager.mdx).
- **Komunita, která vám může pomáhat s moderováním**: zapněte [nahlášení](./features/reports.md).

Poté upravte [sankce](./features/sanctions.mdx) (vyhození, timeout, ban, jail) podle svého serveru.

:::info Problém s nastavením?
Pokud narazíte na potíže, podívejte se do sekce [Poruchy](./guides/malfunctions.md) nebo se připojte k našemu [serveru podpory](https://raidprotect.bot/discord), kde vám pomůžeme.
:::
