---
title: "Discord žurnalai: sekite, kas vyksta serveryje"
heading: "Žurnalai: kas ką padarė jūsų serveryje"
sidebar_label: Serverio žurnalai
description: "Sužinokite, kas ištrynė žinutę, sukūrė kanalą ar pakeitė rolę Jūsų Discord serveryje: RaidProtect žurnalai fiksuoja kiekvieną veiksmą ir jo autorių."
keywords: ["žinučių istorija", "ištrinta žinutė", "redaguota žinutė", "žurnalas", "kas ištrynė", "stebėjimas", "balso kanalas"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Žinutė dingo, kanalas pervadintas, narys neteko rolės: kas tai padarė? RaidProtect **serverio žurnalai** saugo pėdsaką, kas vyksta Jūsų Discord serveryje: kas sukūrė kanalą, pakeitė rolę, ištrynė žinutę ar atjungė narį nuo balso kanalo. Kiekvienas žurnalo įrašas prasideda autoriumi („@modo sukūrė kanalą #bendras.“) ir rodo pakeitimo būseną prieš ir po.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Kam skirta:** žinoti, kas, ką ir kada padarė Jūsų serveryje.
- <BotIcon name="ChannelText" />**Kaip sutvarkyta:** žurnalai suskirstyti į 5 grupes, ir kiekvienai pasirenkate kanalą.
- <BotIcon name="Settings" />**Kur nustatyti:** <SettingsPath to={['Moderavimas', 'Serverio žurnalai']} />

</InBrief>

## <BotIcon name="Settings" />Žurnalų konfigūravimas {#config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Serverio žurnalai**“.
4. Pasirinkite kanalą kiekvienai grupei. [Žurnalų formatas](#format) nustatomas to paties ekrano viršuje.

Kiekvienoje grupėje yra keli žurnalų tipai. Atidarykite grupę, kad nustatytumėte juos po vieną, naudodami du sąrašus:

- **Siunčiami tipai**: nuimkite tipo žymėjimą, kad jis niekur daugiau nebūtų siunčiamas.
- **Tipai kitame kanale**: skirkite tipui atskirą kanalą. Tipas be atskiro kanalo naudoja savo grupės kanalą.

Galite naudoti **3 skirtingus žurnalų kanalus**, o su <PremiumTag /> **15**. Be Premium žurnalus gauna tik pirmieji 3 kanalai: kiti pristabdomi, o jų nustatymai išsaugomi.

Pačios RaidProtect žurnalai (kanalai „**Bendri**“, „**Moderavimas**“ ir „**Captcha**“) nustatomi atskirai: <SettingsPath to={['Įrankiai', 'RaidProtect žurnalai']} />. Jie paaiškinti kartu su [moderavimo žurnalais](./moderation.mdx#logs).

## <BotIcon name="Filter" />Žurnalų grupės {#families}

| Grupė | Kas įrašoma |
| --- | --- |
| **Techninė (serveris, kanalai ir rolės)** | **Serveris:** jo pakeitimai.<br />**Kanalai:** kategorijos, kanalai, balso kanalai ir gijos: sukūrimas, keitimas ar ištrynimas, įskaitant leidimus. Prisijungimas prie gijų, išėjimas iš jų ar nario pašalinimas. Nauja kanalų tvarka su perkeltais kanalais (daugiausia 15).<br />**Rolės ir webhook'ai:** jų pakeitimai ir nauja rolių tvarka.<br />**Botai ir integracijos:** pridėti ar pašalinti botai su jų role, integracijos.<br />**Discord AutoMod:** jo taisyklės su pridėtais ar pašalintais žodžiais ir posakiais.<br />**Suplanuoti renginiai:** jų pakeitimai ir besidomintys nariai <PremiumTag />. |
| **Nariai** | Atvykimai (su paskyros amžiumi) ir išvykimai (su atvykimo data ir rolėmis), sukurti ar ištrinti kvietimai, priimtos taisyklės, pridėtos ar pašalintos rolės, slapyvardžiai, avatarai, pašalinti neaktyvūs nariai ir boostai. |
| **Žinutės** | Ištrintos žinutės su informacija, kas jas ištrynė, redaguotos žinutės, masiniai ištrynimai, prisegtos ar atsegtos žinutės. |
| **Balsas** <PremiumTag /> | Prisijungimai, išėjimai su sesijos trukme, kanalo, mikrofono, garso, kameros ir ekrano bendrinimo pakeitimai. Darbuotojų veiksmai (nutildymas, garso išjungimas, perkėlimas, atjungimas) rodomi atskirai su autoriumi. Pradėtos, pakeistos ar baigtos konferencijos, nariai, kurie kalba ar pakelia ranką. |
| **Emoji ir reakcijos** | Sukurti, pakeisti ar ištrinti emoji, lipdukai ir soundboard garsai. Kuriant ar keičiant emoji, jo vaizdas rodomas šalia žurnalo įrašo. Pridėtos ar pašalintos reakcijos <PremiumTag /> pagal numatymą išjungtos. |

### Ką rodo žurnalo įrašas {#content}

Redaguota žinutė rodoma prieš ir po pakeitimo. Ilgoje žinutėje rodomos tik pakeistos eilutės.

Žurnale paminėti nariai rodomi savo vardu, net jei jie nemato žurnalų kanalo arba ką tik paliko serverį. Jie niekada negauna pranešimo. Kvietimai rodomi kaip kodas, o ne kaip spustelėjama nuoroda.

Kai veiksmo autorius nurodė **priežastį** (matomą Discord audito žurnale), ji rodoma žurnalo įraše.

### RaidProtect ištrintos žinutės {#raidprotect-deletions}

Pačios RaidProtect ištrintos žinutės (anti-spam, HoneyPot, anti-sukčiavimas, `/clear`) lieka atitinkamo modulio žurnaluose be dublių. Kai RaidProtect ištrina žinutę be sankcijos, pavyzdžiui, per [HoneyPot lengvatinį laikotarpį iki sankcijos](./honeypot.md#grace), ištrintos žinutės žurnalo įrašas baigiasi priežastimi: `Honeypot (lengvatinis laikotarpis iki sankcijos)`.

## <BotIcon name="Custom" />Žurnalų formatas {#format}

Formatą pasirinkite per „**Žurnalų formatas**“, serverio žurnalų ekrano viršuje.

| Formatas | Rodymas |
| --- | --- |
| **Numatytasis** | Laikas, piktograma, paminėjimai su vardu, tada išsami informacija. |
| **Rėmelis** | Spalvotas blokas kiekvienam žurnalo įrašui, su pavadinimu ir išsamia informacija. |
| **Kompaktiškas** <PremiumTag /> | Viena eilutė žurnalo įrašui: laikas, piktograma ir paminėjimai. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Serveris, praradęs Premium, grįžta prie numatytojo formato. Jo pasirinkimas išsaugomas sugrįžimui.

## <BotIcon name="Search" />Žurnalų mygtukai {#buttons}

Priklausomai nuo žurnalo tipo, po juo rodomi mygtukai:

| Mygtukas | Ką daro |
| --- | --- |
| „**Žiūrėti kanalą**“, „**Žiūrėti žinutę**“, „**Žiūrėti renginį**“, „**Žiūrėti emoji**“ | Nuoroda į susijusį elementą. |
| „**Rolė**“ | Atidaro rolės kortelę [`/roleinfo`](./utilities.mdx#roleinfo). |
| „**Kanalas**“ | Atidaro kanalo ar gijos kortelę [`/channel info`](./utilities.mdx#channel-info). |
| „**Emoji**“ | Atidaro emoji kortelę [`/emojis info`](./utilities.mdx#emojis-info). |
| „**Nario informacija**“ | Atidaro nario moderavimo kortelę ([`/modview`](./moderation.mdx)) lange. Reikia turėti prieigą prie komandos `/modview`. |

Lange „**Nario informacija**“ pateikiami kortelės tekstai. Kad visą kortelę su mygtukais gautumėte pokalbyje, lango apačioje pažymėkite „**Atsiųsti man pilną kortelę su veiksmais**“.

## <BotIcon name="Time" />Žinutės atmintyje {#cache}

Kad rastų ištrintos žinutės turinį, RaidProtect saugo naujausias žinutes atmintyje: **30 minučių** nemokamoje versijoje, **24 valandas** su [Premium](/premium). Tam įjunkite [žinučių kaupimą talpykloje](./utilities.mdx#message-cache) skirtuke „**Įrankiai**“. Ji jau įjungta, jei aktyvūs [anti-spam](./anti-spam.mdx) ar [pranešimai](./reports.md). Vėliau žurnalo įraše nurodoma, kad turinys nebuvo išsaugotas. Ta pati trukmė galioja [`/snipe`](./moderation.mdx#snipe), `/modview` snipe daliai ir langeliui „**Žinutės serveryje**“ [pranešimuose](./reports.md).

Su <PremiumTag /> ištrintų žinučių priedai taip pat nukopijuojami į žurnalo įrašą: 10 MB vienam failui, 100 MB serveriui. Seniausi pakeičiami pirmi.

## Dažni klausimai {#faq}

### Kaip sužinoti, kas ištrynė žinutę Discord?

[Serverio žurnaluose](#config) pasirinkite kanalą grupei „**Žinutės**“. Kiekviena ištrinta žinutė ten pažymima su ją ištrynusiu asmeniu. Jos turinys rodomas, jei [žinučių kaupimas talpykloje](#cache) aktyvus ir žinutė ne senesnė nei 30 minučių, o su [Premium](/premium) ne senesnė nei 24 valandų.

### Kaip įjungti žurnalus Discord serveryje?

Paleiskite `/settings`, atidarykite skirtuką „**Moderavimas**“, tada spustelėkite „**Konfigūruoti**“ šalia „**Serverio žurnalai**“. Tada kiekvienai žurnalų grupei pasirinkite kanalą.

### Kodėl ištrintos žinutės turinys nerodomas žurnaluose?

Arba [žinučių kaupimas talpykloje](#cache) buvo išjungtas, arba žinutė buvo per sena: RaidProtect jas saugo 30 minučių, o su [Premium](/premium) 24 valandas. Tada žurnalo įraše nurodoma, kad jos turinys nebuvo išsaugotas.

### Kaip sužinoti, kas atjungė narį nuo balso kanalo?

Grupė „**Balsas**“, skirta tik [Premium](/premium), fiksuoja darbuotojų veiksmus su jų autoriumi: nutildymą, garso išjungimą, perkėlimą ar nario atjungimą.

### Ar RaidProtect Discord žurnalai nemokami?

Taip, su 3 skirtingais žurnalų kanalais ir 30 minučių žinučių atmintyje. [Premium](/premium) padidina iki 15 kanalų ir 24 valandų bei prideda balso žurnalus, reakcijas, formatą Kompaktiškas ir ištrintų priedų kopijavimą.
