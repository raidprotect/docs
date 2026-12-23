---
title: Dupli računi
description: "RaidProtectovi dupli računi povezuju račune iste osobe na vašem Discord poslužitelju: ban jednog računa banira i ostale, bez zaobilaženja."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Dupli računi** omogućuju vašem timu da označi da nekoliko Discord računa pripada istoj osobi. [Sankcije](./sanctions.mdx) jednog računa tada se proširuju na ostale: banirani član se više ne vraća s drugim računom kako bi zaobišao svoju sankciju.

<ExperimentCard title="Identity Update">

Dupli računi dio su **Identity Updatea**, u eksperimentu i već dostupni u beti.

</ExperimentCard>

## ❓ Kako to radi? {#working}

- **Jedna skupina po osobi**: skupina okuplja račune koje vaš tim smatra istom osobom. Skupine su specifične za vaš poslužitelj: ništa se ne dijeli s drugim poslužiteljima.
- **Zajedničke sankcije** ([Premium](/hr/premium)): ban, izbacivanje, mute, jail i privremeno isključivanje proširuju se na ostale račune skupine, prema [načinu](#modes) koji odaberete za svaku sankciju. Sankcija ostaje na imenu ciljanog računa, a ostali preuzimaju njezin status. Nikad se ne proširuje na račune koji moderiraju poslužitelj (administracija, upravljanje poslužiteljem, zabrana, izbacivanje ili privremeno isključivanje članova), na vlasnika ni na botove. Bez Premiuma se računi mogu povezivati i pregledavati, ali se nijedna sankcija ne proširuje: zapisnik sankcije tada navodi ostale račune člana.
- **Zajedničko ukidanje**: ukidanje sankcije jednog računa, bilo kojeg, ukida je za sve, s Premiumom ili bez njega.
- **Grupno pretraživanje**: [pretraživanje sankcija](./sanctions.mdx#search) jednog računa prikazuje i sankcije ostalih računa skupine.
- **Discordov AutoMod**: privremena isključivanja i mutovi koje postavi Discordov AutoMod proširuju se i na povezane račune.
- **Uočeni captchom**: [Activity captche](./captcha.md#activity-alts) može sam povezati dva računa za koje je siguran da su ista osoba ili [upozoriti vaš tim](#alerts) na vjerojatnu vezu. Oslanja se na uređaj, [nikad na IP adresu](#ip).
- **Zapisnici**: povezivanja, uklanjanja i promjene glavnog računa bilježe se u [zapisnicima moderacije](./moderation.mdx#logs). Zapisnik sankcije navodi povezane račune s njihovim korisničkim imenom i, u obliku embeda, nosi gumb „**Povezani računi**“ koji otvara ploču `/alt` sankcioniranog člana.

**Ograničenja:** nema ograničenja ni za broj računa u skupini ni za broj skupina. Sankcija se proširuje na **10 povezanih računa** odjednom: sljedeći se sankcioniraju pri svojoj sljedećoj poruci ili dolasku, a gumb ispod sankcije sankcionira ih odmah.

## 🔗 Povezivanje računa pomoću /alt {#alt}

Koristite naredbu: ```/alt [user] [other]```

- Bez opcije: prikazuje popis skupina povezanih računa poslužitelja. Gumb „**Poveži račune**“ ondje povezuje dva člana poslužitelja ili dva računa koji nisu na njemu, pomoću njihovih ID-ova.
- S `[user]`: prikazuje skupinu tog računa ili samo taj račun ako nije povezan ni s jednim drugim. Svaki se račun ondje pojavljuje sa svojim stanjem (baniran s poslužitelja, na poslužitelju, nije na poslužitelju, u karanteni), a glavni račun je na vrhu.
- S `[user]` i `[other]`: izravno povezuje dva računa, označena kao ista osoba.

Ako je jedan od računa skupine već baniran ([Premium](/hr/premium)), povezani računi dijele isti ban: RaidProtect vam predlaže da „**Baniraj i ostale**“ račune, da „**Ukini ban**“ baniranog računa za sve ili da odlučite „**Kasnije**“.

Zamijenite `[user]` i `[other]` spominjanjem ili [ID-om](../guides/id.mdx) željenih računa. Botovi se ne mogu povezati.

Iz ploče skupine:

- „**Poveži člana**“ dodaje račun u skupinu: člana poslužitelja ili Discord ID računa koji nije na poslužitelju.
- Svaki račun ima svoj izbornik „...“: „**Glavni račun**“ od njega čini račun koji ostaje kad je uključeno [Jedan račun po osobi](#single-account), „**Otvori njegov /alt**“ prikazuje njegovu ploču, a „**Ukloni iz skupine**“ prekida vezu. Uklonjeni račun više se ne tretira kao ista osoba, ali ako je baniran sa skupinom, ostaje baniran.

Povezane račune člana pronaći ćete i u [moderacijskom prikazu `/modview`](./moderation.mdx#modview), s gumbom „**Upravljaj**“.

:::info
Naredba `/alt` i njezini gumbi traže dopuštenje **Zabrana članova**.
:::

## 🛠️ Podešavanje duplih računa {#config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Dupli računi**“.

<Settings start="alts" />

Zaslon se otvara besplatnom postavkom [Jedan račun po osobi](#single-account), a zatim slijede sankcije povezanih računa, označene kao Premium tamo gdje jesu.

### Sankcije povezanih računa <span className="badge-premium">Premium</span> {#modes}

Za svaku sankciju odaberite kako se proširuje na skupinu:

1. Na zaslonu Dupli računi kliknite „**Uredi**“ pokraj „**Sankcije povezanih računa**“.
2. U prozoru odaberite način za svaku sankciju.

Birač „**Postavi sve na…**“ na zaslonu primjenjuje isti način na sve sankcije odjednom.

<SettingsModal name="altsModes" />

| Način | Učinak | Dotične sankcije |
|---|---|---|
| „**Odmah**“ *(zadano)* | Ban: svi povezani računi se odmah banaju, bili prisutni ili ne. Izbacivanje: povezani računi prisutni na poslužitelju također se izbacuju. Mute, jail i privremeno isključivanje: prisutni računi sankcioniraju se odmah, ostali pri dolasku. | Sve |
| „**Prisutni odmah, ostali pri dolasku**“ | Prisutni računi se odmah banaju, a odsutni se banaju ako se pridruže poslužitelju tijekom bana. | Ban |
| „**Zamka**“ | Sankcionira se samo ciljani račun. Drugi račun skupine koji stigne ili piše tijekom sankcije smatra se zaobilaženjem i prima [sankciju za zaobilaženje](#evasion). | Sve osim izbacivanja |
| „**Isključeno**“ | Sankcija cilja samo odabrani račun. | Sve |

### Skupna sankcija {#group-sanction}

Kad se sankcija proširuje na više računa, u povijesti ([`/sanctions`](./sanctions.mdx#search), `/modview`) pojavljuje se kao **jedna skupna sankcija** (na primjer „**Skupni ban**“) koja navodi dotične račune („**Računi**“) sa stanjem svakog. Svaki račun zadržava svoj redak, označen „Dio je skupne sankcije“. Poništavanje, brisanje ili izmjena (razlog, trajanje) skupne sankcije djeluje na sve račune odjednom. Račun u `/my-sanctions` vidi samo svoj redak.

### Sankcija za zaobilaženje {#evasion}

Sankcija za zaobilaženje primjenjuje se na povezani račun uhvaćen u načinu „**Zamka**“: stiže na poslužitelj ili piše na njemu tijekom sankcije svoje skupine.

1. Na zaslonu Dupli računi kliknite „**Uredi**“ pokraj „**Sankcija za zaobilaženje**“.
2. U prozoru odaberite „**Sankcija**“ i, po potrebi, njezino „**Trajanje**“.

<SettingsModal name="altsEvasion" />

- „**Ostatak sankcije**“ *(zadano)*: račun dijeli sankciju skupine do njezina kraja, bez sankcije na svoje ime.
- **Sankcija** (Ban, Izbacivanje, Mute, Jail ili Privremeno isključivanje): postavlja se na njegovo ime, s vlastitim trajanjem, a zatim vrijedi za cijelu skupinu. Mute ili jail vraća se ako račun napusti poslužitelj pa mu se ponovno pridruži. Ostavite trajanje prazno za trajnu sankciju (npr. `1h`, `3d`, `2w`).

:::info
Privremeno isključivanje uvijek traži trajanje, najviše 28 dana. Mute i jail traže da je njihova [uloga](./sanctions.mdx#config) postavljena.
:::

### Jedan račun po osobi {#single-account}

Uz ovu postavku, besplatnu kao i otkrivanje captchom, po poslužitelju se kreće samo **glavni račun** svake skupine. Ostali računi stavljaju se u **karantenu** s [ulogom jaila](./sanctions.mdx#jail) (sankcija „**Karantena**“ u povijesti). Sami izlaze iz nje ako postanu glavni račun ili ako se uklone iz skupine.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Dupli računi**“.
4. Kliknite „**Uključi**“ pokraj „**Jedan račun po osobi**“.

:::info
Ova postavka traži [ulogu jaila](./sanctions.mdx#jail). Ako je nema, prozor vam nudi „**Uključi i postavi jail**“: postavka se uključuje, a sekundarni računi stavljaju se u karantenu čim uloga postoji.
:::

Za promjenu glavnog računa skupine koristite `/alt` s jednim od računa, a zatim birač „**Uredi račun skupine**“.

RaidProtect pamti potječe li veza od vašeg tima ili od bota ([captcha](./captcha.md#activity-alts)). Ručno potvrđivanje veze koju je postavio bot čini je vezom vašeg tima, a veza koju je postavio vaš tim nikad ne postaje ponovno vezom bota.

### Upozorenja o duplim računima {#alerts}

Pri captchi, pridošlica vjerojatno povezana s članom vašeg poslužitelja upozorava vaš tim, koji je povezuje ili ne. Veza postavljena automatski ne upozorava. Član kojeg sankcionirate, a za kojeg RaidProtect zna vjerojatne duple račune, također vam se javlja, u potvrdi sankcije ili upozorenjem „**Vjerojatno dvostruki račun: … (sankcionirani član)**“.

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Moderacija**“.
3. Kliknite „**Podesi**“ pokraj „**Dupli računi**“.
4. U retku „**Upozorenja o duplim računima**“ kliknite „**Pragovi**“ ili „**Kanal i uloga**“. Sažetak retka opisuje svaki prag i imenuje kanal i ulogu.

**Pragovi:**

| Postavka | Vrijednosti | Zadano |
|---|---|---|
| „**Prag upozorenja**“ | „**Nikad**“ (sumnje ostaju u zapisnicima captche), „**Slaba**“, „**Vjerojatna**“ ili „**Jaka**“: pouzdanost od koje se tim upozorava | Vjerojatna |
| „**Prag automatske veze**“ | „**Vjerojatna**“, „**Jaka**“ ili „**Nikad automatski**“: pouzdanost od koje captcha povezuje sama. Tim i već formirane skupine nikad se ne povezuju automatski | Jaka |

Prag upozorenja ostaje strogo ispod praga automatske veze.

**Kanal i uloga:** odaberite „**Kanal upozorenja**“ (neobavezno: inače kanal [prijava](./reports.md), zatim zapisnici captche, bez spominjanja) i „**Spominjanje**“: ulogu, @everyone ili @here. Kvačice „**Stvori kanal**“ i „**Stvori ulogu**“ dopuštaju RaidProtectu da stvori kanal #upozorenja-dupli-racuni, zatvoren za @everyone, i ulogu „Upozorenja dupli računi“; označena kvačica ima prednost pred odabranim kanalom ili ulogom. Uloga se obavještava pri prvom sumnjivcu, zatim svakih 5 upozorenja ili svaki sat.

U upozorenju svaki vjerojatni račun ima svoj redak i svoj izbornik „...“: „**Poveži**“ ili „**Zadrži nepovezano**“ za sumnju, „**Odvoji**“ ili „**Zadrži povezano**“ za automatski postavljenu vezu. Jedan odabir zamjenjuje izbornik ishodom i imenom osobe koja je odlučila; upozorenje je riješeno kad su riješeni svi njegovi retci.

## Često postavljana pitanja {#faq}

### Dijele li se dupli računi među poslužiteljima?

Ne. Skupine su specifične za vaš poslužitelj i ništa se ne dijeli s drugim poslužiteljima.

### Koristi li RaidProtect IP adresu za otkrivanje duplih računa? {#ip}

Ne. Nikad ne dohvaćamo IP adresu: bot je ne prima od Discorda, a [Activity captche](./captcha.md#privacy) prolazi kroz Discordov proxy, koji je ne prosljeđuje. Dupli računi povezuje vaš tim pomoću `/alt` ili ih otkriva provjera uređaja, provedena uz pristanak člana. Veza koja se temelji samo na uređaju nikad se ne primjenjuje automatski: predlaže se vašem timu. Više saznajte u našem članku o [captchi i provjeri na Discordu](/hr/learn/captcha-discord#alts).

### Što se događa kad ukinem ban jednog računa?

Ukidanje sankcije jednog računa ukida je za sve račune skupine.

### Mogu li povezati račun koji nije na mom poslužitelju?

Da. Na ploči `/alt` kliknite „**Poveži člana**“ i upišite njegov Discord ID.

### Tko može koristiti /alt?

Članovi koji imaju dopuštenje **Zabrana članova**.
