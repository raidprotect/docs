---
title: Onboarding i captcha
description: "Postavite Discordov onboarding kako bi RaidProtectov captcha radila: učinite kanal provjere vidljivim novim članovima."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Ako kanal `#provjera` nije prema zadanim postavkama vidljiv novim članovima, oni ne mogu proći [captchu](../features/captcha.md) i ostaju blokirani. Ovaj se vodič odnosi na **Discordov onboarding** (Postavke poslužitelja > Onboarding). Za RaidProtectovu poruku dobrodošlice i automatske uloge pogledajte stranicu [Dolasci i dobrodošlica](../features/onboarding.md).

U većini slučajeva RaidProtect problem ispravlja umjesto Vas: počnite s korakom 1.

## 1️⃣ Prepustite ispravak RaidProtectu {#auto-fix}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**”.
3. Kliknite „**Postavi**” pokraj „**Captcha**”.
4. Ako okvir javlja da kanal provjere **nije prema zadanim postavkama vidljiv**, kliknite:
   - „**Premjesti u** _kategorija_” da kanal smjestite u kategoriju koja je novim članovima već vidljiva;
   - ili „**Izradi novu kategoriju**” da mi izradimo kategoriju „Dobrodošlica” koja se dodaje zadanim kanalima.

Dopuštenja kanala čuvaju se pri premještanju.

<Settings start="captcha" />

:::tip
Isti zaslon javlja i **propuštanja** uloge `@Neprovjereno`: uloge koje dodjeljuje Discordov onboarding i zaobilaze provjeru, kanale koji su još vidljivi članovima u provjeri. Gumb „**Ispravi**” zatvara dotične kanale. Pogledajte [upozorenja na zaslonu Captcha](../features/captcha.md#alerts).
:::

## 2️⃣ Provjerite dopuštenja kanala {#permissions}

RaidProtect sam postavlja dopuštenja kanala `#provjera` i uloge `@Neprovjereno`. Ako ste ih mijenjali, provjerite ih:

1. Otvorite postavke kanala `#provjera` (desni klik > **Uredi kanal**).
2. Na kartici **Dopuštenja**:
   - Pazite da `@everyone` **nema** dopuštenje za pregled kanala.
   - Provjerite da uloga `@Neprovjereno` **ima** dopuštenje **Pregled kanala** i **Čitanje povijesti poruka**.
   - `@Neprovjereno` **ne smije** moći slati poruke: provjera se obavlja gumbom „**Provjeri**”.

## 3️⃣ Provjerite kategoriju dobrodošlice {#default-category}

Ako ispravak radije radite ručno:

1. Idite u **Postavke poslužitelja** > **Onboarding**.
2. U odjeljku **Zadani kanali** provjerite je li kategorija koja sadrži `#provjera` označena kao vidljiva novim članovima.
3. Po potrebi premjestite `#provjera` u označenu kategoriju.
4. Spremite izmjene.

![Snimka zaslona provjere kategorije dobrodošlice](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Osvježite postavke u RaidProtectu {#refresh-config}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**”.
3. Kliknite „**Postavi**” pokraj „**Captcha**”.
4. Ako je okvir još prikazan, kliknite „**Osvježi**” da ponovno pokrenete provjeru. Kad okvir nestane, captcha radi ispravno.

## 5️⃣ Testirajte s probnim računom {#test-account}

Da biste potvrdili da je sve dobro postavljeno:

1. Pridružite se poslužitelju drugim Discord računom.
2. Provjerite je li kanal `#provjera` vidljiv pri dolasku.
3. Kliknite „**Provjeri**”, zatim riješite slagalicu.
4. Nakon provjere račun bi trebao imati pristup ostalim kanalima.

## 🛠️ Česti problemi i rješenja {#common-issues}

| Problem | Rješenje |
|---------|----------|
| 🔴 Kanal `#provjera` ostaje nevidljiv | Kliknite „**Premjesti u** _kategorija_” na zaslonu Captcha ili kanal stavite u **označenu kategoriju** Discordova onboardinga. |
| 🚫 Uloga `@Neprovjereno` ne može pisati | Normalno: član klikne „**Provjeri**”. |
| 🔓 Neprovjereni član vidi druge kanale | Kliknite „**Ispravi**” u okviru o propuštanju na zaslonu Captcha i uklonite uloge koje Discordov onboarding dodjeljuje pri dolasku. |
| ❌ Captcha ne radi nakon izmjene | Kliknite „**Osvježi**” na zaslonu Captcha (kartica „**Dolasci**” u `/settings`). |

---

✅ Slijedeći ove korake, Vaš će sustav provjere biti potpuno operativan za sigurno dočekivanje članova i učinkovito blokiranje botova ili raidova.
