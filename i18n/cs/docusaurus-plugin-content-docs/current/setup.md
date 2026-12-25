---
title: "Instalace RaidProtectu na Discord server"
sidebar_label: Instalace
description: "Nainstalujte RaidProtect na svůj Discord server během pár minut: průvodce /setup zapne doporučené ochrany a /settings upraví zbytek."
keywords: ["instalace", "pozvat bota", "přidat bota", "nastavení", "jak začít", "první použití"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Instalace RaidProtectu na Discord server","description":"Instalace a nastavení ochranného bota RaidProtect pomocí příkazů /setup a /settings.","step":[{"@type":"HowToStep","position":1,"name":"Spustit /setup","text":"Zadejte /setup v kanálu, kde je bot aktivní, a otevře se instalační průvodce."},{"@type":"HowToStep","position":2,"name":"Vybrat ochrany","text":"Projděte sekce Obecné, Příchody, Ochrana a Moderace. Doporučené ochrany pro váš server jsou už zaškrtnuté: upravte je podle sebe."},{"@type":"HowToStep","position":3,"name":"Potvrdit shrnutí","text":"Bot zobrazí shrnutí toho, co vytvoří, změní a nastaví. Kliknutím na „Nainstalovat“ ho použijete."},{"@type":"HowToStep","position":4,"name":"Upravit v /settings","text":"Použijte /settings kdykoli: ovládací panel seskupuje nastavení do pěti záložek, Obecné, Příchody, Ochrana, Moderace a Nástroje."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Právě jste přidali RaidProtect na svůj Discord server? K nastavení stačí dva příkazy: [`/setup`](#install) nainstaluje najednou doporučené ochrany a [`/settings`](#settings) vám pak umožní všechno upravit, kdykoli budete chtít. Bot ještě na vašem serveru není? Nejdřív ho [pozvěte](https://raidprotect.bot/invite).

## <BotIcon name="Info" />Čím začít {#etapes}

U serveru, který začíná od nuly, postupujte v tomto pořadí:

1. **Zkontrolujte pozici bota.** RaidProtect potřebuje oprávnění **Administrátor** a roli na úrovni rolí administrátorů: nemůže sankcionovat členy [umístěné nad ním](#hierarchy).
2. **Spusťte [`/setup`](#install)** a vyberte ochrany, které chcete nainstalovat. RaidProtect po zobrazení shrnutí vytvoří kanál pro logy a potřebné kanály a role.
3. **Nastavte příchody** v záložce „**Příchody**“ příkazu [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md) a [přivítání nových členů](./features/onboarding.md).
4. **Nastavte sankce** v záložce „**Moderace**“: [role pro jail a mute](./features/sanctions.mdx). [Kanál logů](./features/moderation.mdx#logs) RaidProtectu zkontrolujete v záložce „**Nástroje**“.
5. **Nastavte [anti-spam](./features/anti-spam.mdx)** v záložce „**Ochrana**“: na začátek stačí jedna předvolba.

:::info Komunita na Discordu
Jen několik nastavení vyžaduje [komunitní režim](./guides/community.md) Discordu, například blokování pozvánek v Auto RaidMode a [uzavření soukromých zpráv](./features/dm-lock.mdx). Captcha funguje i bez něj.
:::

## <BotIcon name="Succeed" />Instalace ochran příkazem /setup {#install}

<Command name="/setup" />

Průvodce vás provede sekci po sekci. Nic se nevytvoří ani nezmění před závěrečným shrnutím, kromě jazyka, který se použije hned po výběru.

### Postup s průvodcem {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Zadejte příkaz `/setup`. Pokud RaidProtectu chybí oprávnění nebo jsou nad jeho rolí jiné role, průvodce vás upozorní. Když se zobrazí tlačítko „**Zkontrolovat znovu**“, problém opravte a klikněte na něj.
2. Projděte sekce **Obecné**, **Příchody**, **Ochrana** a **Moderace** tlačítkem „**Další**“. V každé zaškrtněte požadované ochrany. Chcete-li vidět všechno na jedné obrazovce, klikněte na „**Stručný pohled**“.
3. Kliknutím na „**Pokračovat**“ zobrazíte shrnutí toho, co se vytvoří, změní nebo nastaví.
4. Kliknutím na „**Nainstalovat**“ ho použijete.

Průvodce už zaškrtává ochrany doporučené pro váš server podle jeho velikosti, podle toho, zda je veřejný, komunitní nebo má tag, a vysvětlí proč. Co nabízí každá sekce a s jakým výchozím nastavením:

| Sekce | Ochrana | Výchozí nastavení |
|---|---|---|
| **Obecné** | [Jazyk](./language.md) serveru | Jazyk vašeho Discord serveru |
| | [Příkazy ve zprávách](./guides/prefix.md) | Prefix `?` |
| **Příchody** | [Auto RaidMode](./features/raid-mode.md) | 10 členů za 10 sekund |
| | [Captcha](./features/captcha.md) | Kanál `#overeni` a role `@Neověřený` |
| | [Minimální stáří účtu](./features/onboarding.md#minage) | 6 hodin |
| | [Uvítací zpráva](./features/onboarding.md#welcome-message) | V kanálu podle vašeho výběru |
| **Ochrana** | [Anti-spam](./features/anti-spam.mdx) | Zapnutý |
| | [Jiné servery](./features/automod.md#servers) | Maže pozvánky na jiné servery |
| | [HoneyPot](./features/honeypot.md) | Jeden návnadový kanál |
| | [Preventivní slowmode](./features/slowmode.md) <PremiumTag /> | V kanálu podle vašeho výběru |
| | [Uzavření soukromých zpráv](./features/dm-lock.mdx) | Zapnuté |
| **Moderace** | [Nahlášení](./features/reports.md) | Zapnutá |
| | [Role podle tagu](./features/tag-role.md) | Role `@Tag` |

[DISCON](./features/discon.md) průvodce také vysvětluje: je vždy aktivní a není co instalovat. [Automatické role](./features/onboarding.md#autorole) v něm naopak nejsou: nastavte je v záložce „**Příchody**“ příkazu `/settings`.

### Co RaidProtect na vašem serveru změní {#changes}

Kromě vybraných ochran instalace:

- **vytvoří kanál `#raidprotect-logs`**, pokud neexistuje, viditelný pro administrátory a pro osobu, která přidala bota;
- **odebere `@everyone` nebezpečná oprávnění**: Administrátor, Zabanovat členy, Vyhodit členy, Spravovat server, kanály, role, zprávy, webhooky a vlákna, Zmínit `@everyone`, Časově omezit členy.

Na konci vám náhled [bezpečnostního auditu](./features/audit.md) ukáže, co se ještě dá zlepšit. Zkratky vám umožní vyzkoušet captchu, upravit uvítací zprávu nebo otevřít všechna nastavení.

### Opětovné spuštění /setup {#rerun}

`/setup` můžete spustit znovu na už nastaveném serveru, nebo když chcete navázat na neúspěšný krok. Aktivní ochrany jsou už zaškrtnuté a nedělají se znovu: stávající panel captchy i už zapnuté uzavření soukromých zpráv zůstanou zachovány.

:::warning Vypnutí ochrany
Odškrtnutí ochrany v `/setup` ji nevypne. Vypnete ji v [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Změna nastavení příkazem /settings {#settings}

<Command name="/settings" />

Tento příkaz otevře ovládací panel RaidProtectu v dočasné zprávě, kterou vidíte jen vy.

### Ovládací panel {#menu}

Prohlédněte si ho níže, tlačítka jsou klikací:

<Settings start="home:arrivals" />

Každý řádek zobrazuje aktuální hodnotu nastavení a tlačítko: „**Nastavit**“ otevře samostatnou obrazovku, „**Upravit**“ otevře okno pro zadání. Každá změna se projeví okamžitě.

| Záložka | Co v ní nastavujete |
|---|---|
| **Obecné** | [Jazyk](./language.md), [příkazy ve zprávách](./guides/prefix.md), [oprávnění](./guides/prefix.md#permissions), [časové pásmo](#timezone) serveru a [hierarchie rolí](#hierarchy) |
| **Příchody** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [minimální stáří účtu](./features/onboarding.md#minage), [automatické role](./features/onboarding.md#autorole) a [uvítací zpráva](./features/onboarding.md#welcome-message) |
| **Ochrana** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([filtr obrázků](./features/scam-images.md), [odkazy](./features/automod.md#links), [jiné servery](./features/automod.md#servers) a [přípony souborů](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [preventivní slowmode](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx) a [uzavření soukromých zpráv](./features/dm-lock.mdx) |
| **Moderace** | [Sankce](./features/sanctions.mdx), [moderační politiky](./features/sanctions.mdx#escalation), [vedlejší účty](./features/alt-accounts.md) (Identity Update, experiment vyhrazený pro servery Premium), [logy serveru](./features/logs.md), [nahlášení](./features/reports.md) a [transparentnost](./features/transparency.md) |
| **Nástroje** | [Zálohy](./features/backup.md), [role podle tagu](./features/tag-role.md), [uzamčení kanálu](./features/channel-lock.md), [role ve službě](./features/moderation.mdx#onduty), [logy RaidProtectu](./features/moderation.mdx#logs) a ukládání zpráv do mezipaměti |

Obrazovky vyhrazené pro [Premium](/premium) si můžete prohlédnout. Po aktualizaci označí štítek **Nové** dva týdny nastavení, která právě přibyla, a také jejich záložku, dokud ji neotevřete.

<details>
<summary>Tlačítko je zašedlé nebo je akce odmítnuta</summary>

`/settings` se otevře, i když RaidProtect nemá oprávnění **Spravovat kanály** nebo **Spravovat role**. Každá akce, která je potřebuje („**Vytvořit jeden za mě**“, zapnutí captchy nebo výběr jejího kanálu, kanál HoneyPotu, jailu, nahlášení), pak odmítne a uvede chybějící oprávnění.

Na obrazovce captchy jsou výběr kanálu a tlačítka „**Vytvořit**“ a „**Zapnout**“ zašedlá, dokud RaidProtect nemá **Vyhodit členy** a **Spravovat role**.

</details>

### Hierarchie rolí {#hierarchy}

Discord dovoluje botovi spravovat jen role pod jeho nejvyšší rolí. Je-li nějaká role nad RaidProtectem, bot ji nemůže přidělit ani odebrat a nemůže sankcionovat člena, který ji má. Obrazovka „**Hierarchie**“ ukáže, kterých rolí se to týká:

<SettingsPath to={['Obecné', 'Hierarchie']} />

Klikněte na „**Zkontrolovat**“.

<Settings start="hierarchy" />

Obrazovka ukáže pozici nejvyšší role RaidProtectu a poté:

- **Nastavení, která nemohou fungovat**: role nad RaidProtectem, které přesto musí udělovat nebo odebírat, například role jailu nebo automatická role, spolu s nastavením, které je používá.
- **Role nad RaidProtectem**: každá s počtem členů. RaidProtect tyto členy nemůže sankcionovat.
- **Role spravované integrací**: role bota, boostů nebo předplatného. Nikdo je nepřiděluje ručně; nad RaidProtectem mu jen brání sankcionovat členy, kteří je mají.

**Oprava:** otevřete Nastavení serveru > Role a přetáhněte roli RaidProtectu nad role, které má spravovat. Pak klikněte na „**Zkontrolovat znovu**“. „**Jak RaidProtect posunout výše**“ tyto kroky připomene.

:::info
Roli můžete přesunout jen pod svou vlastní nejvyšší roli, pokud nejste vlastníkem serveru.
:::

### Časové pásmo {#timezone}

<SettingsPath to={['Obecné', 'Časové pásmo']} />

Používá se u všeho, co RaidProtect zveřejňuje v pevný čas, například u [přehledů transparentnosti](./features/transparency.md#recaps). Klikněte na „**Upravit**“ a vyberte svůj posun UTC, nebo zadejte identifikátor pásma, například `Europe/Prague`, aby se letní čas řešil automaticky. Bez nastavení je server v UTC.

### Resetování nastavení {#reset}

Otevřete nastavení v `/settings` a klikněte na „**Resetovat**“. Resetuje se okamžitě, bez potvrzení. Potvrzení vyžadují jen destruktivní akce, například smazání captchy.

### Přizpůsobení bota <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Tlačítko „**Přizpůsobit**“ ve spodní části ovládacího panelu mění vzhled RaidProtectu na vašem serveru: přezdívku, avatar, banner, písmo, efekt a barvy přezdívky.

Podporované obrázky jsou PNG, JPEG, GIF nebo WebP, do 10 MB. Po skončení Premia se avatar, banner a styl přezdívky vrátí k těm RaidProtectu; přezdívka se zachová.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Jaké nastavení pro váš server? {#quelle-config}

Průvodce `/setup` pokryje to hlavní. Chcete-li jít dál, nebo si instalaci připravit s pomocí AI, vyjděte z toho, co vás trápí:

| Váš problém | Co nastavit |
|---|---|
| [Raidy](/learn/discord-raid): vlny účtů, které přijdou najednou | [Auto RaidMode](./features/raid-mode.md) zablokuje nebo filtruje příchody po dobu útoku. [DISCON](./features/discon.md) vám umožní zpřísnit celý server jedním kliknutím. |
| [Spam](/learn/spam-discord), reklamy, podvodné odkazy | [Anti-spam](./features/anti-spam.mdx) sankcionuje automaticky. [HoneyPot](./features/honeypot.md) chytá spamové účty do pasti. |
| [Boti](/learn/self-bot), kteří se připojují hromadně | [Captcha](./features/captcha.md) nutí každého příchozího dokázat, že je člověk. [Minimální stáří účtu](./features/onboarding.md#minage) odfiltruje účty vytvořené den předtím. |
| Podvody v obrázcích (falešné giveaway, phishing) | [Filtr obrázků](./features/scam-images.md) je odhalí a smaže. |
| Riziko [nuke](/learn/discord-nuke) nebo napadené účty týmu | Uplatněte [princip nejmenších oprávnění](/learn/least-privilege) a použijte [Authentication Manager](./features/authentication-manager.mdx). |
| Komunita, která vám může pomáhat s moderováním | Zapněte [nahlášení](./features/reports.md). |

Poté upravte [sankce](./features/sanctions.mdx) (vyhození, timeout, ban, jail) podle svého serveru.

Potíže s nastavením? Podívejte se na [poruchy](./guides/malfunctions.md) nebo se připojte na náš [server podpory](https://raidprotect.bot/discord).

## Často kladené otázky {#faq}

### Jak přidat RaidProtect na Discord server?

[Pozvěte RaidProtect](https://raidprotect.bot/invite) z našeho oficiálního webu, udělte mu oprávnění Administrátor a spusťte `/setup`. Pod stejným jménem kolují kopie bota: nepoužívejte jiný odkaz.

### Kdo může používat /setup a /settings?

Oba příkazy jsou vyhrazené pro administrátory serveru.

### Proč RaidProtect potřebuje oprávnění Administrátor?

Díky němu může automaticky moderovat všechny vaše kanály. Umístěte také jeho roli na úroveň rolí administrátorů: Discord mu nedovolí sankcionovat člena, jehož role je nad jeho vlastní.

### Jak vypnout funkci RaidProtectu?

Otevřete `/settings`, přejděte do záložky dané funkce a vypněte ji. Nestačí znovu spustit `/setup` a ochranu odškrtnout.
