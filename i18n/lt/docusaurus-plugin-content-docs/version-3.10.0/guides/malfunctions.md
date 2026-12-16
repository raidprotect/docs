---
title: Trikdžiai
description: "Kilo problema su RaidProtect? Čia rasite dažniausių trikdžių sprendimus, kad jūsų botas vėl veiktų kaip reikia."
---

Kilo problema su RaidProtect? Sprendimas tikriausiai yra čia.

Kartais viskas neveikia taip, kaip numatyta. Štai **dažniausios problemos**, su kuriomis galite susidurti, ir kaip jas išspręsti. 🤗 

Jei šiame puslapyje neradote atsakymo į jums kilusią problemą, [**drąsiai kreipkitės į mūsų pagalbą**](https://raidprotect.bot/discord), mielai jums padės!

## Botas rodo klaidą, kai naudoju komandą {#commands}

Jei komanda nepavyksta, **RaidProtect gali parodyti klaidą** vietoj laukto rezultato. Dažniausiai žinutėje pateikiama užuomina, bet kartais žinutė gali būti bendresnė. Štai kaip daugeliu atvejų išspręsti šią problemą. 🧐 

- **Padarykite tai, kas nurodyta.** Kai kurios klaidos aiškiai paaiškina problemą. Jei botas prašo ką nors padaryti, tai padarykite.

- **Patikrinkite komandos parametrus.** Gali būti, kad komanda tiesiog parašyta neteisingai, pažiūrėkite pagalboje, kaip ją naudoti. Nepamirškite, kad laužtinių skliaustų ([]) rašyti nereikia.

- **Patikrinkite boto leidimus.** Jis turi turėti leidimą **Administratorius** ir būti administratorių lygyje rolių eilėje.

- **Pabandykite komandą dar kartą.** Kartais problema išsisprendžia nežinia kodėl.

Jei laikydamiesi šių patarimų vis tiek gaunate klaidą, [susisiekite su mūsų pagalba](https://raidprotect.bot/discord), kad galėtume jums padėti. 🤝 

## Boto žurnalų kanalas nesusikūrė pats {#logs}

Kad praneštų apie savo veiksmus, RaidProtect reikia žurnalų kanalo. Šis kanalas sukuriamas automatiškai, kai botas prisijungia pirmą kartą, bet kartais joks kanalas nesusikuria. Štai kaip tai ištaisyti. ⚙️ 

- **Įsitikinkite, kad botas yra Administratorius.** Kad botas veiktų tinkamai, jam reikia suteikti leidimą Administratorius. Jei to nepadaryta, eikite į rolių nustatymus ir suteikite šį leidimą RaidProtect rolei. Tada belieka rankiniu būdu inicializuoti botą, kad viskas veiktų (žr. iškart žemiau)!

- **Patikrinkite, ar botas tinkamai inicializuotas.** Paprastai tai atliekama automatiškai, bet šį inicializavimą galite priversti [komanda `/setup`](../setup.md#install). Žurnalų kanalas turėtų susikurti automatiškai.

- **Nustatykite kanalą rankiniu būdu.** Jei niekas neveikia, nesijaudinkite, žurnalų kanalą galite pasirinkti patys! Paleiskite [komandą `/settings`](../setup.md#settings), atidarykite skirtuką „**Įrankiai**“, tada spustelėkite „**Konfigūruoti**“ šalia „**RaidProtect žurnalai**“. Ten galite pasirinkti bendrą kanalą ir, jei norite, atskirą moderavimo kanalą bei atskirą captcha kanalą: palikti tušti, šie du naudoja bendrą kanalą.

## Naudotojas siuntė šlamštą, bet botas jo nenubaudė {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) yra viena pagrindinių RaidProtect funkcijų, ir erzina, kai ji neveikia. Bet nesijaudinkite, dažniausiai tai nieko rimto. 😇 

- **Jei anti-spam prašo nustoti siųsti šlamštą**, bet nebaudžia, tai tikriausiai dėl leidimų trūkumo. Atminkite, kad botas turi turėti leidimą Administratorius ir būti administratorių lygyje rolių eilėje. Ekrane [„**Hierarchija**“](../setup.md#hierarchy) `/settings` išvardytos virš jo esančios rolės.

- **Patikrinkite anti-spam konfigūraciją.** Atrodo paprasta, bet kai kurie pamiršta, kad ignoravo kanalą. Kanalas, kurio pavadinime yra „spam“, taip pat visada ignoruojamas.

- **Paleiskite imitaciją.** Anti-spam ekrane „**Žinutės**“ mygtukas „**Imituoti**“ pasako, ar nurodytam nariui, kanalui ir šlamšto tipui anti-spam suveiktų, o jei ne, tai kodėl (modulis išjungtas, kanalas ar rolė ignoruojami, narys aukščiau už botą…). [Komanda `/feedback`](../features/utilities.mdx#feedback) šią diagnostiką siūlo ir tada, kai pranešate apie anti-spam klaidą.

- **Patikrinkite šlamštininko leidimus.** Komandos nariai (Administratorius, Tvarkyti serverį, Tvarkyti žinutes) ignoruojami, kol patys neignoravote nė vienos rolės ar nario. Jei anti-spam išbandote savo serveryje, jis gali jūsų neaptikti.

- **Ar šlamštas pakankamai ilgas?** Anti-spam reaguoja į žinučių kiekį, o ne į pavienę žinutę. Neskubėkite ir patikrinkite, ar atitinkamo [aktyvatoriaus](../features/anti-spam.mdx#triggers) sankcija neišjungta.

Jei nepaisant to šlamštas vis tiek neaptinkamas, [susisiekite su mumis mūsų pagalbos serveryje](https://raidprotect.bot/discord), pridėdami **problemos ekrano nuotrauką**.

## Naudotojai patenka į serverį neišlaikę captcha {#captcha}

Ši problema gana dažna, bet priklauso nuo **jūsų serverio konfigūracijos**. Pažiūrėkime, kaip ją ištaisyti. 🏥 

- **Ar turite automatinę rolę?** Jei sukonfigūravote botą (ne RaidProtect), kuris naujai atvykusiems suteikia rolę, tai gali trukdyti captcha. Pakeiskite jį [RaidProtect automatinėmis rolėmis](../features/onboarding.md#autorole), kurios suteikiamos išlaikius captcha.

- **Ar įjungėte captcha?** Tai neprivaloma funkcija: įjunkite ją [`/settings`](../setup.md#settings) skirtuke „**Atvykimai**“. Daugiau sužinosite [captcha puslapyje](../features/captcha.md#config).

- **Koks jos suveikimas?** Esant „**Automatinis**“, captcha taikoma tik reido metu arba esant aukštam [DISCON](../features/discon.md) lygiui: likusį laiką atvykstantieji įeina tiesiogiai. Pasirinkite „**Visada**“, kad kiekvienas atvykstantysis išlaikytų captcha.

- **Ar jos neapeina rolė ar kanalas?** Captcha ekrane nurodomi kanalai, vis dar matomi patikros rolei, ir rolės, kurios suteikia prieigą prie serverio jos neišlaikius, su mygtuku tai ištaisyti.

## Komanda /snipe neranda jokios žinutės {#snipe}

[Komanda `/snipe`](../features/moderation.mdx#snipe) skaito žinutes, kurias RaidProtect laiko atmintyje 30 minučių (24 valandas su [Premium](/lt/premium)). Be aktyvaus anti-spam ar pranešimų šis kaupimas pagal numatytuosius nustatymus išjungtas: įjunkite „**Žinučių kaupimas talpykloje**“ [`/settings`](../setup.md#settings) skirtuke „**Įrankiai**“. Galima surasti tik žinutes, ištrintas jį įjungus.

## Naudotojai vis dar gali kalbėti, kai užrakinu kanalą {#lock}

Užrakinimo komanda atrodo stebuklinga, bet turi ir silpnybių. Kaip [pažymėta šioje dokumentacijoje](../features/channel-lock.md#lock), komanda **veikia tik @everyone rolę**. Tai reiškia, kad jei kanale, kurį norite užrakinti, kuri nors rolė aiškiai turi leidimą kalbėti, ji vis tiek galės tai daryti. Vienas vaizdas pasako daugiau nei tūkstantis žodžių, štai kaip tai atrodo praktiškai. 🔍 

![Kanalo užrakinimo konfigūracijos ekrano nuotrauka](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
