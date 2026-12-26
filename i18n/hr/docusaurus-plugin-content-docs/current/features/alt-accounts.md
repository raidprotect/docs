---
title: "Dupli računi na Discordu: otkrivanje i sankcioniranje"
heading: "Dupli računi: kako ih otkriti i sankcionirati"
sidebar_label: Dupli računi
description: "Otkrijte dupli račune na svom Discord poslužitelju, povežite ih naredbom /alt i spriječite banirana člana da se vrati s drugim računom."
keywords: ["multiračun", "drugi račun", "alt račun", "više računa", "zaobilaženje bana", "banani se vraća", "izbjegavanje bana"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Banirate člana sa svog Discord poslužitelja, a on se sutradan vrati s drugim računom. **Dupli računi** RaidProtecta omogućuju vašem timu da označi da više računa pripada istoj osobi. [Sankcije](./sanctions.mdx) jednog računa tada se prenose i na ostale.

<ExperimentCard title="Identity Update">

**Identity Update** je eksperiment samo za <PremiumTag /> servere.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Čemu služi:** povezuje račune iste osobe kako ne bi zaobilazila svoje sankcije.
- <BotIcon name="Alert" />**Prema zadanim postavkama:** kod captche vjerojatan dupli račun upozorava vaš tim; bot sam povezuje samo račune s pouzdanošću „**Jaka**“.
- <BotIcon name="Settings" />**Gdje se postavlja:** <SettingsPath to={['Moderacija', 'Dupli računi']} />

</InBrief>

## <BotIcon name="User" />Kako rade dupli računi? {#working}

**Skupina** okuplja račune koje vaš tim smatra istom osobom. Skupine su specifične za vaš poslužitelj: ništa se ne dijeli s drugim poslužiteljima. Račun ulazi u skupinu na dva načina:

- **Preko vašeg tima**, [naredbom `/alt`](#alt).
- **Preko captche**: [Activity captche](./captcha.md#activity-alts) može sama povezati dva računa za koje je sigurna da su ista osoba ili [upozoriti vaš tim](#alerts) na vjerojatnu vezu. Oslanja se na uređaj, [nikad na IP adresu](#ip).

Kad su računi povezani:

- **Zajedničke sankcije** <PremiumTag />: ban, izbacivanje, mute, jail i privremeno isključivanje prenose se na ostale račune skupine, prema [načinu](#modes) koji odaberete za svaku sankciju. Sankcija ostaje na ime ciljanog računa, a ostali preuzimaju njezin status. Prenose se i privremena isključenja i muteovi koje postavi Discordov AutoMod.
- **Zajedničko ukidanje**: ukidanje sankcije bilo kojeg računa ukida je za sve.
- **Grupno pretraživanje**: [pretraživanje sankcija](./sanctions.mdx#search) jednog računa prikazuje i sankcije ostalih računa skupine.
- **Zapisnici**: povezivanja, uklanjanja i promjene glavnog računa bilježe se u [zapisnicima moderacije](./moderation.mdx#logs). Zapisnik sankcije navodi povezane račune s njihovim korisničkim imenom i, u obliku embeda, nosi gumb „**Povezani računi**“ koji otvara ploču `/alt` sankcioniranog člana.

Sankcija se **nikad** ne prenosi na račune koji moderiraju poslužitelj (administracija, upravljanje poslužiteljem, banovanje, izbacivanje ili isključivanje članova), na vlasnika ni na botove.

**Ograničenja:** nema ograničenja broja računa po skupini ni broja skupina. Sankcija se odjednom prenosi na **10 povezanih računa**: ostali se sankcioniraju pri sljedećoj poruci ili dolasku, a gumb ispod sankcije sankcionira ih odmah.

## <BotIcon name="Invite" />Povezivanje računa naredbom /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Bez opcija** naredba prikazuje popis skupina povezanih računa poslužitelja. Gumb „**Poveži račune**“ u njemu povezuje dva člana poslužitelja ili dva računa koji nisu na poslužitelju, preko njihovih identifikatora.
- **S `[user]`** prikazuje skupinu tog računa ili samo taj račun ako nije povezan ni s jednim drugim. Svaki se račun prikazuje sa svojim stanjem (baniran na poslužitelju, na poslužitelju, nije na poslužitelju, u karanteni), a glavni račun je na vrhu.
- **S `[user]` i `[other]`** izravno povezuje ta dva računa, označena kao ista osoba.

Zamijenite `[user]` i `[other]` spominjanjem ili [identifikatorom](../guides/id.mdx) željenih računa. Botovi se ne mogu povezati. Gumbi `/alt` traže isto dopuštenje kao i naredba.

Ako je neki račun skupine već baniran, povezani računi dijele isti ban <PremiumTag />. RaidProtect vam predlaže da „**Baniraj i ostale**“ račune, da „**Ukini ban**“ baniranog računa za sve ili da odlučite „**Kasnije**“.

### Upravljanje skupinom {#manage-group}

Na ploči skupine „**Poveži člana**“ dodaje račun: člana poslužitelja ili Discord identifikator računa koji nije na poslužitelju. Svaki račun ima i svoj izbornik „...“:

- „**Glavni račun**“ čini ga računom koji ostaje kad je uključeno [Jedan račun po osobi](#single-account).
- „**Otvori njegov /alt**“ prikazuje njegovu ploču.
- „**Ukloni iz skupine**“ prekida vezu. Uklonjeni se račun više ne tretira kao ista osoba, ali ako je baniran sa skupinom, ostaje baniran.

Povezane račune člana pronaći ćete i u [moderacijskom prikazu `/modview`](./moderation.mdx#modview), s gumbom „**Upravljaj**“.

## <BotIcon name="Settings" />Postavke duplih računa {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Dupli računi**“.

<Settings start="alts" />

Zaslon se otvara postavkom [Jedan račun po osobi](#single-account), a zatim slijede sankcije povezanih računa.

### Sankcije povezanih računa <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderacija', 'Dupli računi', 'Sankcije povezanih računa']} />

<PremiumCard only compact>

Za svaku sankciju odaberite kako se prenosi na skupinu: kliknite „**Izmijeni**“, a zatim odaberite način za svaku. Birač „**Postavi sve na…**“ na zaslonu primjenjuje isti način na sve sankcije odjednom.

</PremiumCard>

<SettingsModal name="altsModes" />

| Način | Učinak | Dotične sankcije |
|---|---|---|
| „**Odmah**“ *(zadano)* | Ban: svi povezani računi se odmah banaju, bili prisutni ili ne. Izbacivanje: povezani računi prisutni na poslužitelju također se izbacuju. Mute, jail i privremeno isključivanje: prisutni računi sankcioniraju se odmah, ostali pri dolasku. | Sve |
| „**Prisutni odmah, ostali pri dolasku**“ | Prisutni računi se odmah banaju, a odsutni se banaju ako se pridruže poslužitelju tijekom bana. | Ban |
| „**Zamka**“ | Sankcionira se samo ciljani račun. Drugi račun skupine koji stigne ili piše tijekom sankcije smatra se zaobilaženjem i prima [sankciju za zaobilaženje](#evasion). | Sve osim izbacivanja |
| „**Isključeno**“ | Sankcija cilja samo odabrani račun. | Sve |

### Skupna sankcija {#group-sanction}

Kad se sankcija prenosi na više računa, povijest ([`/sanctions`](./sanctions.mdx#search), `/modview`) prikazuje **jednu skupnu sankciju**, na primjer „**Skupni ban**“. Navodi dotične račune („**Računi**“) sa stanjem svakog.

- Poništavanje, brisanje ili izmjena (razlog, trajanje) skupne sankcije djeluje na sve račune odjednom.
- Svaki račun zadržava svoj redak, označen „Dio je skupne sankcije“. To je jedini koji vidi u `/my-sanctions`.

### Sankcija za zaobilaženje {#evasion}

<SettingsPath to={['Moderacija', 'Dupli računi', 'Sankcija za zaobilaženje']} />

Primjenjuje se na povezani račun u načinu „**Zamka**“: dolazi na poslužitelj ili piše na njemu tijekom sankcije svoje skupine. Kliknite „**Izmijeni**“, a zatim odaberite „**Sankcija**“ i, po potrebi, njezino „**Trajanje**“:

- „**Ostatak sankcije**“ *(zadano)*: račun dijeli sankciju skupine do njezina kraja, bez sankcije na svoje ime.
- **Sankcija** (Ban, Izbacivanje, Mute, Jail ili Privremeno isključivanje): postavlja se na njegovo ime, s vlastitim trajanjem, a zatim vrijedi za cijelu skupinu. Mute ili jail vraća se ako račun napusti poslužitelj pa mu se ponovno pridruži. Ostavite trajanje prazno za trajnu sankciju (npr. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Privremeno isključivanje uvijek traži trajanje, najviše 28 dana. Mute i jail traže da je njihova [uloga](./sanctions.mdx#config) postavljena.
:::

### Jedan račun po osobi {#single-account}

<SettingsPath to={['Moderacija', 'Dupli računi', 'Jedan račun po osobi']} />

Kliknite „**Uključi**“ da samo **glavni račun** svake skupine koristi poslužitelj. Ostali se računi stavljaju u **karantenu** s [ulogom jaila](./sanctions.mdx#jail) (sankcija „**Karantena**“ u povijesti). Iz nje izlaze sami ako postanu glavni račun ili ako se uklone iz skupine.

:::info
Ova postavka traži [ulogu jaila](./sanctions.mdx#jail). Ako je nema, prozor vam nudi „**Uključi i postavi jail**“: postavka se uključuje, a sekundarni računi stavljaju se u karantenu čim uloga postoji.
:::

Za promjenu glavnog računa skupine koristite `/alt` s jednim od računa, a zatim birač „**Uredi račun skupine**“.

RaidProtect pamti potječe li veza od vašeg tima ili od bota ([captcha](./captcha.md#activity-alts)). Ručno potvrđivanje veze koju je postavio bot čini je vezom vašeg tima, a veza koju je postavio vaš tim nikad ne postaje ponovno vezom bota.

### Upozorenja o duplim računima {#alerts}

<SettingsPath to={['Moderacija', 'Dupli računi', 'Upozorenja o duplim računima']} />

Vaš se tim upozorava u dva slučaja:

- **Kod captche**, kad je pridošlica vjerojatno povezana s članom vašeg poslužitelja. Vaš tim odlučuje hoće li povezati. Veza postavljena automatski ne upozorava.
- **Kod sankcije**, kad RaidProtect zna za vjerojatne dvostruke račune sankcioniranog člana. Prijavljuju se u potvrdi sankcije ili upozorenjem „**Vjerojatno dvostruki račun: … (sankcionirani član)**“.

Kliknite „**Pragovi**“ ili „**Kanal i uloga**“ za postavljanje tih upozorenja. Sažetak u retku opisuje svaki prag i navodi kanal i ulogu.

**Pragovi:**

| Postavka | Vrijednosti | Zadano |
|---|---|---|
| „**Prag upozorenja**“ | „**Nikad**“ (sumnje ostaju u zapisnicima captche), „**Slaba**“, „**Vjerojatna**“ ili „**Jaka**“: pouzdanost od koje se tim upozorava | Vjerojatna |
| „**Prag automatske veze**“ | „**Vjerojatna**“, „**Jaka**“ ili „**Nikad automatski**“: pouzdanost od koje captcha povezuje sama. Tim i već formirane skupine nikad se ne povezuju automatski | Jaka |

Prag upozorenja ostaje strogo ispod praga automatske veze.

**Kanal i uloga:**

- „**Kanal upozorenja**“: neobavezno. Bez odabranog kanala upozorenja idu u kanal [prijava](./reports.md), zatim u zapisnike captche, bez spominjanja.
- „**Spominjanje**“: uloga, `@everyone` ili `@here`. Uloga se obavještava pri prvoj sumnji, a zatim svakih 5 upozorenja ili svaki sat.
- „**Stvori kanal**“ i „**Stvori ulogu**“: RaidProtect izrađuje kanal #upozorenja-dupli-racuni, zatvoren za `@everyone`, i ulogu „Upozorenja duplih računa“. Označena kućica ima prednost pred odabranim kanalom ili ulogom.

**Obrada upozorenja:** svaki vjerojatan račun ima svoj redak i izbornik „...“. Odaberite „**Poveži**“ ili „**Zadrži nepovezano**“ za sumnju, „**Odvoji**“ ili „**Zadrži povezano**“ za automatski postavljenu vezu. Odabir zamjenjuje izbornik ishodom i imenom osobe koja je odlučila; upozorenje je obrađeno kad su obrađeni svi njegovi retci.

## Često postavljana pitanja {#faq}

### Kako saznati ima li član dupli račun na Discordu?

Uz [captchu](./captcha.md#activity-alts) RaidProtecta vaš tim dobiva obavijest o pridošlici koja je vjerojatno ista osoba kao neki član vašeg poslužitelja. Za prikaz računa već povezanih s članom koristite `/alt` s njegovim spominjanjem ili [identifikatorom](../guides/id.mdx).

### Kako spriječiti banirana člana da se vrati s drugim računom?

Povežite njegove račune naredbom `/alt`. U načinu „**Odmah**“ banirati jedan račun znači banirati i sve ostale, čak i one koji nisu na poslužitelju. Prenošenje sankcija rezervirano je za [Premium](/premium) poslužitelje.

### Kako zabraniti dupli račune na Discord poslužitelju?

Uključite [Jedan račun po osobi](#single-account): samo glavni račun svake skupine zadržava pristup poslužitelju, a ostali se stavljaju u karantenu s ulogom Jail. Postavka djeluje na račune povezane od strane vašeg tima ili captche.

### Dijele li se dupli računi među poslužiteljima?

Ne. Skupine su specifične za vaš poslužitelj i ništa se ne dijeli s drugim poslužiteljima.

### Koristi li RaidProtect IP adresu za otkrivanje duplih računa? {#ip}

Ne. Nikad ne dohvaćamo IP adresu: bot je ne prima od Discorda, a [Activity captche](./captcha.md#privacy) prolazi kroz Discordov proxy, koji je ne prosljeđuje. Dupli računi povezuje vaš tim pomoću `/alt` ili ih otkriva provjera uređaja, provedena uz pristanak člana. Veza koja se temelji samo na uređaju nikad se ne primjenjuje automatski: predlaže se vašem timu. Više saznajte u našem članku o [captchi i provjeri na Discordu](/learn/captcha-discord#alts).

### Što se događa kad ukinem ban jednom od računa?

Ukidanje sankcije jednog računa ukida je za sve račune skupine.

### Mogu li povezati račun koji nije na mom poslužitelju?

Da. Na ploči `/alt` kliknite „**Poveži člana**“ i upišite njegov Discord ID.

### Tko može koristiti /alt?

Članovi koji imaju dopuštenje **Zabrana članova**.
