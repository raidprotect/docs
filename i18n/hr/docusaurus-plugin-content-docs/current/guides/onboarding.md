---
title: "Discord onboarding i captcha: kako ih uskladiti"
sidebar_label: Onboarding i captcha
description: "Kanal za provjeru nevidljiv je novim članovima? Postavite Discordov onboarding kako bi mogli proći captchu."
keywords: ["onboarding", "pitanja pri ulasku", "zadani kanali", "uvod na server"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discordov **onboarding** određuje koje kanale vide vaši novi članovi. Ako `#provjera` nije među njima, ne mogu pronaći [captchu](../features/captcha.md) i ostaju blokirani na ulazu. U većini slučajeva RaidProtect problem ispravlja umjesto vas: počnite s korakom 1.

Onboarding se nalazi u **Postavke poslužitelja** > **Onboarding**. Za RaidProtectovu poruku dobrodošlice i automatske uloge pogledajte stranicu [Dolasci i dobrodošlica](../features/onboarding.md).

## <BotIcon name="Settings" />Korak 1: prepustite ispravak RaidProtectu {#auto-fix}

1. Pokrenite [naredbu `/settings`](../setup.md#settings).
2. Otvorite karticu „**Dolasci**”.
3. Kliknite „**Postavi**” pokraj „**Captcha**”.
4. Ako okvir javlja da kanal provjere **nije prema zadanim postavkama vidljiv**, kliknite:
   - „**Premjesti u** _kategoriju_” kako biste kanal stavili u kategoriju koju novi članovi već vide;
   - ili „**Izradi novu kategoriju**” kako bismo izradili kategoriju „Dobrodošlica” dodanu zadanim kanalima.

Kanal zadržava svoja dopuštenja kad se premjesti.

<Settings start="captcha" />

Isti zaslon javlja i **propuštanja** uloge `@Neprovjereni`: uloge koju dodjeljuje onboarding, a koja zaobilazi provjeru, ili kanala koji je još vidljiv članovima u provjeri. Gumb „**Ispravi**” zatvara dotične kanale. Pogledajte [upozorenja na zaslonu Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Korak 2: provjerite dopuštenja kanala {#permissions}

RaidProtect sam postavlja dopuštenja kanala `#provjera` i uloge `@Neprovjereni`. Ako ste ih mijenjali, provjerite ih:

1. Desnom tipkom miša kliknite kanal `#provjera`, a zatim „**Izmijeni kanal**”.
2. Otvorite karticu „**Dopuštenja**” i provjerite da:
   - `@everyone` **nema** dopuštenje za pregled kanala;
   - `@Neprovjereni` **ima** dopuštenja **Pregled kanala** i **Čitanje povijesti poruka**;
   - `@Neprovjereni` **ne može** slati poruke. To je normalno: provjera se obavlja gumbom „**Provjeri**”.

## <BotIcon name="ChannelText" />Korak 3: provjerite zadane kanale {#default-category}

Ako radije ispravljate ručno, bez koraka 1:

1. Otvorite **Postavke poslužitelja** > **Onboarding**.
2. U odjeljku **Zadani kanali** provjerite je li kategorija koja sadrži `#provjera` označena.
3. Ako nije, označite je ili premjestite `#provjera` u označenu kategoriju.
4. Spremite izmjene.

![Snimka zaslona provjere kategorije dobrodošlice](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Korak 4: ponovno pokrenite provjeru u RaidProtectu {#refresh-config}

<SettingsPath to={['Dolasci', 'Captcha']} />

Ako je okvir još prikazan, kliknite „**Osvježi**”. Kad okvir nestane, captcha radi ispravno.

## <BotIcon name="User" />Korak 5: testirajte s drugim računom {#test-account}

1. Pridružite se poslužitelju drugim Discord računom.
2. Provjerite je li kanal `#provjera` vidljiv pri dolasku.
3. Kliknite „**Provjeri**”, a zatim riješite slagalicu.
4. Provjerite ima li račun sada pristup ostalim kanalima.

## <BotIcon name="Warning" />Česti problemi i rješenja {#common-issues}

| Problem | Rješenje |
|---------|----------|
| Kanal `#provjera` ostaje nevidljiv | Kliknite „**Premjesti u** _kategoriju_” na zaslonu Captcha ili stavite kanal u **označenu kategoriju** onboardinga. |
| Uloga `@Neprovjereni` ne može pisati | To je normalno: član klikne „**Provjeri**”. |
| Neprovjereni član vidi druge kanale | Kliknite „**Ispravi**” u okviru o propuštanju na zaslonu Captcha i uklonite uloge koje onboarding dodjeljuje pri dolasku. |
| Captcha ne radi nakon izmjene | Kliknite „**Osvježi**” na zaslonu Captcha. |

Za ostale probleme s captchom pogledajte [kvarove](./malfunctions.md#captcha).
