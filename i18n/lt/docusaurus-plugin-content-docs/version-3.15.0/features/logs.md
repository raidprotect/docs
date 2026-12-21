---
title: Serverio žurnalai
description: "RaidProtect žurnalai seka viską, kas vyksta jūsų Discord serveryje: kanalus, roles, narius, žinutes, balsą, emoji ir reakcijas, nurodydami kiekvieno veiksmo autorių."
---

**Serverio žurnalai** išsaugo, kas vyksta jūsų serveryje: kas sukūrė kanalą, pakeitė rolę, ištrynė žinutę ar atjungė narį nuo balso kanalo. Kiekvienas žurnalo įrašas prasideda autoriumi („@modo sukūrė kanalą #bendras.“) ir parodo pakeitimo būseną prieš ir po.

## ⚙️ Žurnalų konfigūravimas {#config}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Atidarykite skirtuką „**Moderavimas**“.
3. Paspauskite „**Konfigūruoti**“ šalia „**Serverio žurnalai**“.
4. Pasirinkite kanalą kiekvienai grupei. [Žurnalų formatas](#format) nustatomas to paties ekrano viršuje.

Atidarykite grupę, kad nustatytumėte jos tipus. Yra du sąrašai:

- **Siunčiami tipai**: nuimkite tipo žymėjimą, kad jis niekur daugiau nebūtų siunčiamas.
- **Tipai kitame kanale**: skirkite tipui atskirą kanalą. Tipas be atskiro kanalo naudoja savo grupės kanalą.

**Limitai:** 3 skirtingi žurnalų kanalai nemokamoje versijoje, 15 su [Premium](/lt/premium). Be Premium žurnalus gauna tik pirmieji 3 kanalai: kiti pristabdomi, o jų nustatymai išsaugomi.

Paties RaidProtect žurnalai (kanalai „**Bendra**“, „**Moderavimas**“ ir „**Captcha**“) nustatomi atskirai, skirtuke „**Įrankiai**“ > „**RaidProtect žurnalai**“: žr. [moderavimo žurnalus](./moderation.mdx#logs).

## 📚 Žurnalų grupės {#families}

| Grupė | Kas įrašoma |
| --- | --- |
| **Techninė (serveris, kanalai ir rolės)** | Serverio pakeitimai. Kategorijos, kanalai, balso kanalai ir gijos: sukūrimas, keitimas, ištrynimas, prisijungimas, išėjimas arba nario pašalinimas, įskaitant leidimus, ir nauja kanalų tvarka (su perkeltais kanalais, daugiausia 15). Rolės (ir jų nauja tvarka) bei webhooks. Pridėti ar pašalinti botai su jų role, integracijos, Discord AutoMod taisyklės (su pridėtais ar pašalintais žodžiais ir posakiais) ir suplanuoti renginiai. Renginiu besidomintys nariai prieinami tik su [Premium](/lt/premium). |
| **Nariai** | Atvykimai (su paskyros amžiumi) ir išvykimai (su atvykimo data ir rolėmis), sukurti ar ištrinti kvietimai, priimtos taisyklės, pridėtos ar pašalintos rolės, slapyvardžiai, avatarai, pašalinti neaktyvūs nariai ir boostai. |
| **Žinutės** | Ištrintos žinutės su informacija, kas jas ištrynė, redaguotos žinutės, masiniai ištrynimai, prisegtos ar atsegtos žinutės. |
| **Balsas** <span className="badge-premium">Premium</span> | Prisijungimai, išėjimai su sesijos trukme, kanalo keitimai, mikrofonas, garsas, kamera ir ekrano bendrinimas. Komandos veiksmai (nutildymas, garso išjungimas, perkėlimas, atjungimas) rodomi atskirai, nurodant jų autorių. Pradėtos, pakeistos ar baigtos scenos bei nariai, kurie pradeda kalbėti arba pakelia ranką. |
| **Emoji ir reakcijos** | Sukurti, pakeisti ar ištrinti emoji, lipdukai ir Soundboard garsai. Kai emoji sukuriamas arba pakeičiamas, šalia žurnalo įrašo rodomas jo vaizdas. Pridėtos ar pašalintos reakcijos prieinamos tik su [Premium](/lt/premium) ir pagal numatytuosius nustatymus nepažymėtos. |

Redaguota žinutė rodoma prieš ir po pakeitimo. Ilgoje žinutėje rodomos tik pakeistos eilutės.

Žurnale paminėti nariai rodomi savo vardu, net jei jie nemato žurnalų kanalo arba ką tik paliko serverį. Jie niekada negauna pranešimo. Kvietimai rodomi kaip kodas, o ne kaip spustelėjama nuoroda.

Kai veiksmo autorius nurodė **priežastį** (matoma Discord audito žurnale), ji pasirodo žurnalo įraše. Žurnalų įrašai, susiję su role, turi mygtuką „**Rolė**“, atveriantį jos kortelę [`/roleinfo`](./utilities.mdx#roleinfo), susiję su kanalu ar gija turi mygtuką „**Kanalas**“, vedantį į [`/channel info`](./utilities.mdx#channel-info), o susiję su emoji turi mygtuką „**Emoji**“, vedantį į [`/emojis info`](./utilities.mdx#emojis-info).

Žinutės, kurias ištrynė pats RaidProtect (antispam, HoneyPot, apsauga nuo sukčiavimo, `/clear`), lieka atitinkamo modulio žurnaluose, be dubliavimo. Kai RaidProtect ištrina žinutę be sankcijos, pavyzdžiui, per [HoneyPot delsą prieš sankciją](./honeypot.md#grace), ištrintos žinutės žurnalas baigiasi priežastimi: `Honeypot (lengvatinis laikotarpis iki sankcijos)`.

## 🎨 Žurnalų formatas {#format}

Formatą pasirinkite per „**Žurnalų formatas**“, serverio žurnalų ekrano viršuje.

| Formatas | Rodymas |
| --- | --- |
| **Numatytasis** | Laikas, piktograma, paminėjimai su vardu, tada išsami informacija. |
| **Rėmelis** | Spalvotas blokas kiekvienam žurnalo įrašui, su pavadinimu ir išsamia informacija. |
| **Kompaktiškas** <span className="badge-premium">Premium</span> | Viena eilutė žurnalo įrašui: laikas, piktograma ir paminėjimai. |

Serveris, praradęs Premium, grįžta prie numatytojo formato. Jo pasirinkimas išsaugomas sugrįžimui.

## 🔘 Žurnalų mygtukai {#buttons}

Priklausomai nuo žurnalo įrašo tipo, pridedami mygtukai: „**Žiūrėti kanalą**“, „**Žiūrėti žinutę**“, „**Žiūrėti renginį**“, „**Žiūrėti emoji**“ (nuorodos) ir „**Nario informacija**“. „**Nario informacija**“ atveria nario moderavimo kortelę ([`/modview`](./moderation.mdx)) lange, kuriame pateikiami jos tekstai; langelis „**Atsiųsti man pilną kortelę su veiksmais**“ lango apačioje visą kortelę su mygtukais atsiunčia į pokalbį. Reikia turėti prieigą prie komandos `/modview`.

## 💾 Žinutės atmintyje {#cache}

Kad būtų galima atkurti ištrintos žinutės turinį, RaidProtect saugo naujausias žinutes atmintyje: **30 minučių** nemokamoje versijoje, **24 valandas** su [Premium](/lt/premium). Po šio laiko žurnalo įraše nurodoma, kad turinys neišsaugotas. Tas pats laikotarpis galioja [`/snipe`](./moderation.mdx#snipe), `/modview` snipe daliai ir langeliui „**Žinutės serveryje**“ [pranešimuose](./reports.md).

Su Premium ištrintų žinučių priedai taip pat nukopijuojami į žurnalo įrašą (10 MB failui, 100 MB serveriui, seniausi pakeičiami pirmi).
