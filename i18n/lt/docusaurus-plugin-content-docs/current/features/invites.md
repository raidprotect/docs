---
title: Kvietimai
description: "RaidProtect komanda /invites parodo jūsų Discord serverio kvietimus lyginant su 1 000 riba, jų statistiką, kuria išplėstinius kvietimus ir laiko serverį žemiau ribos."
---

Discord leidžia ne daugiau kaip **1 000 kvietimų** serveryje: pasiekus šį skaičių niekas nebegali kurti naujų, nei jūsų nariai, nei partneriai. Komanda `/invites` parodo, kaip sekasi jūsų serveriui, kas kuria kvietimus ir kurie iš jų tikrai naudojami, o taip pat kuria kvietimus su nustatymais, kurių Discord savo sąsajoje nesiūlo.

Naudokite komandą: ```/invites```

Atsakymas yra laikinas: matote jį tik jūs, ir jame niekas nepaminimas. Komandai pagal numatytuosius nustatymus reikia leidimo **Tvarkyti serverį**, o RaidProtect jo reikia ir kvietimams perskaityti.

## 📊 Kvietimų statistika {#stats}

Skydelyje „**Serverio kvietimai**“ rodomas serverio kvietimų skaičius iš 1 000. Kai serveris artėja prie ribos arba ją pasiekė, tai nurodo langelis ir primena ištrinti nereikalingus kvietimus skiltyje Serverio nustatymai > Kvietimai.

Žemiau skiltyje „**Statistika**“ pateikiama:

| Statistika | Ką ji rodo |
|---|---|
| „**Galiojimas**“ | Kvietimų be galiojimo pabaigos dalis (matuokliu), kvietimų su galiojimo pabaiga ir be jos skaičius, taip pat kiek jų baigs galioti per 24 valandas. |
| „**Panaudojimai**“ | Jau panaudotų kvietimų dalis (matuokliu), bendras panaudojimų skaičius ir niekada nepanaudotų kvietimų skaičius. |
| „**Dažniausiai naudojami**“ | 3 dažniausiai naudoti kvietimai su panaudojimų skaičiumi ir kūrėju. Pasirinktinis URL čia atsiranda, kai tik panaudojamas bent kartą. |
| „**Aktyviausi kūrėjai**“ | 3 nariai, atvedę daugiausia žmonių. Kiekvienoje eilutėje pateikiami abu skaičiai: paryškintas yra reitingo, skliaustuose esantis yra kitas. Mygtukas šalia pavadinimo rūšiuoja arba „**Pagal pakviestus žmones**“ *(numatyta, jų kvietimų panaudojimų suma)*, arba „**Pagal kvietimus**“, kurie sukurti. |

### 15 dienų grafikas {#chart}

Grafike rodomi kiekvieną dieną per paskutines 15 dienų sukurti kvietimai, su bendru skaičiumi, laikotarpiu ir piko diena. Jis skaitomas iš Discord audito žurnalo, todėl skaičiuojami ir vėliau ištrinti kvietimai. Be leidimo **Peržiūrėti audito žurnalą** RaidProtect mato tik dar aktyvius kvietimus, ir grafikas tai nurodo.

:::tip
Daug kvietimų be galiojimo pabaigos, kurių niekas niekada nepanaudojo? Būtent jie užpildo ribą. Ištrinkite juos skiltyje Serverio nustatymai > Kvietimai ir verčiau kurkite kvietimus, kurie baigia galioti. [Automatinė riba](#auto-limit) tai padarys už jus.
:::

## ➕ Kvietimo kūrimas {#create}

Mygtukas „**Sukurti kvietimą**“ šalia skydelio pavadinimo atidaro redaktorių. Nustatykite kvietimą jo meniu, tada spustelėkite „**Sukurti**“.

| Nustatymas | Pasirinkimai |
|---|---|
| „**Kanalas**“ | Kanalas, į kurį patenka pakviestieji: teksto, skelbimų, balso, konferencijos, forumo ar medijos. |
| „**Galiojimo pabaiga**“ | 30 minučių, 1 valanda, 6 valandos, 12 valandų, 1 diena, 7 dienos *(numatyta)* arba Niekada, arba „**Pasirinktinis**“: trukmė nuo 1 minutės iki 7 dienų, pavyzdžiui, `2h30m` arba `3d`. |
| „**Maks. panaudojimų skaičius**“ | Be apribojimo *(numatyta)*, 1, 5, 10, 25, 50 arba 100 panaudojimų, arba „**Pasirinktinis**“: skaičius nuo 1 iki 100. |
| „**Atvykus suteikiamos rolės**“ | Rolės, kurias gauna per šį kvietimą prisijungęs narys. |
| „**Laikina narystė**“ | Įjungus, per šį kvietimą atėjęs narys pašalinamas, kai atsijungia, nebent per tą laiką gavo rolę. |
| „**Naudotojų sąrašas**“ | Neprivalomas: šį kvietimą galės naudoti tik šie naudotojai. Užpildomas spustelėjus „**Sukurti**“. |

**Naudotojų sąrašas:** kūrimo metu atsidariusiame lange įklijuokite kableliais atskirtus [ID](../guides/id.mdx) arba pridėkite `.csv` ar `.txt` failą su vienu ID eilutėje, net ir naudotojų, kurių nėra serveryje. Palikite tuščią, jei kvietimą turi galėti naudoti visi. Discord sąrašą pritaiko fone: jis gali įsigalioti ne iš karto.

Sukūrus kvietimą, RaidProtect apibendrina jo nustatymus: kanalą, galiojimo pabaigą, panaudojimus, roles ir naudotojų sąrašą.

:::warning Atmestos rolės
Kvietimas niekada nesuteikia rolės, turinčios jautrų leidimą (administravimo, valdymo, moderavimo…), net jei jį kuria savininkas: [saugumo auditas](./audit.md) tokį kvietimą iškart pažymėtų. Redaktorius rolę atmeta ir įvardija leidimus, dėl kurių tai nutiko.
:::

:::info
Kad sukurtumėte kvietimą, jums reikia leidimo **Kurti kvietimą** pasirinktame kanale, o RaidProtect to paties. Mygtukas pilkas, kai serveris pasiekė 1 000 kvietimų.
:::

## 🔢 Automatinė riba <span className="badge-premium">Premium</span> {#auto-limit}

Pasiekus 1 000 kvietimų, niekas nebegali kurti naujų: nei narys, norintis pakviesti draugą į savo balso kanalą, nei jūsų komanda, nei partneriai. Automatinė riba laiko serverį žemiau Discord 1 000: kiekvienas visada gali sukurti kvietimą, kai jo reikia, ir niekam nereikia tvarkytis.

`/invites` skydelyje pasirinkite ribą skilties „**Automatinė riba**“ parinkiklyje: „**Išjungta**“ *(numatyta)*, ne daugiau kaip 999, 990 arba 950 kvietimų.

Viršijus ribą, kiekvienas naujas kvietimas ištrina vieną senesnį, nesvarbu, ar jis sukurtas su `/invites`, per Discord ar kitu botu:

- **pirmiausia išeina seniausi ir mažiausiai naudoti.** 300 dienų senumo niekada nepanaudotas kvietimas išeina gerokai anksčiau nei tokio paties amžiaus 50 kartų panaudotas;
- **niekada neištrinami**: pasirinktinis URL, mažiau nei vienos dienos senumo kvietimas, RaidProtect kvietimas į jūsų serverį ir ką tik sukurtasis.

Kiekvienas ištrynimas įrašomas į Discord audito žurnalą. Jei turite serverio [žurnalų](./logs.md) kanalą, RaidProtect jame apibendrina kiekvieną vykdymą: ištrintus kvietimus ir kiek jų lieka virš ribos dėl pakankamai senų kvietimų trūkumo.

:::tip
Serveris jau viršija pasirinktą ribą? Skydelis tai nurodo: kitą kartą kuriant kvietimą RaidProtect ištrins seniausius ir mažiausiai naudotus, kad grįžtų į ribą.
:::

:::warning
Be leidimo **Tvarkyti serverį** RaidProtect negali ištrinti jokio kvietimo, ir skydelis tai nurodo.
:::

## 🛡️ Kvietimų anti-spam {#antispam}

Narys, kuris per trumpą laiką sukuria per daug kvietimų, baudžiamas, o antplūdžio kvietimai ištrinami. Nustatymas atidaromas iš `/invites` arba iš anti-spam skiltyje `/settings`: žr. [Kvietimų anti-spam](./anti-spam.mdx#invites).

## 🧹 Kvietimų prune <span className="badge-experiment">Eksperimentas</span> {#prune}

Prune bandomas keliuose serveriuose. Mygtukas „**Prune**“ po skydeliu vienu metu ištrina kvietimus, atitinkančius **visas** pasirinktas sąlygas:

| Sąlyga | Ką ji palieka |
|---|---|
| „**Kvietimo kūrėjas**“ | „**Išėjo iš serverio**“, „**Be jokios rolės**“ arba „**Be jokios rolės iš sąrašo**“: tada pasirinkite roles. Numatyta „**Kūrėjas nesvarbus**“. |
| „**Kvietimo kanalas**“ | Tik kvietimai į šį kanalą. |
| „**Niekada nepanaudoti**“ | Kvietimai, kurių niekas niekada nepanaudojo. |
| „**Be galiojimo pabaigos**“ | Kvietimai, kurie niekada nebaigia galioti. |
| „**Laikina narystė**“ | Laikinos narystės kvietimai. |
| „**Amžius ir panaudojimai**“ | Kvietimai, senesni nei tam tikras dienų skaičius, arba panaudoti daugiau nei tam tikrą kartų skaičių. |

„**Peržiūra**“ suskaičiuoja paveikiamus kvietimus ir parodo kelis iš jų su kūrėju, panaudojimais ir kanalu. Niekas neištrinama, kol nespustelėjote „**Ištrinti kvietimus: N**“. Trynimas tęsiasi, net jei uždarote žinutę: suvestinė atkeliauja į žinutę ir serverio žurnalus. Pasirinktinis URL niekada netrinamas.

| | Nemokama | <span className="badge-premium">Premium</span> |
|---|---|---|
| Dažnis | Vienas prune per savaitę | Vienas prune per dieną |
| Kvietimai per prune | Ne daugiau kaip 100: mažiausiai naudoti, tada seniausi | Be apribojimo |

## Dažniausiai užduodami klausimai {#faq}

### Kas nutinka, kai serveris pasiekia 1 000 kvietimų?

Discord atmeta bet kokį naują kvietimą: nei jūsų nariai, nei komanda, nei partneriai nebegali kurti naujų, kol nesate kai kurių ištrynę. `/invites` įspėja, kai artėjate prie ribos. Ištrinkite nereikalingus kvietimus skiltyje Serverio nustatymai > Kvietimai arba įjunkite [automatinę ribą](#auto-limit), kad jos daugiau niekada nepasiektumėte.

### Kodėl grafike nematyti ištrintų kvietimų?

RaidProtect juos skaito iš Discord audito žurnalo, kuriam reikia leidimo **Peržiūrėti audito žurnalą**. Be jo skaičiuojami tik dar aktyvūs kvietimai.

### Ar galima rezervuoti kvietimą tik tam tikriems žmonėms?

Taip: kurdami užpildykite naudotojų sąrašą jų ID arba pridėkite failą. Tik šie naudotojai galės prisijungti per šį kvietimą.

### Ar užblokuoto nario kvietimai lieka aktyvūs?

Taip, kol jų niekas neištrina: jie ir toliau atveda žmonių. RaidProtect gali [ištrinti nubausto nario kvietimus](./sanctions.mdx#delete-invites), pagal prašymą arba, su Premium, po kiekvienos jūsų pasirinktos sankcijos.

### Kaip patikrinti kito serverio kvietimą?

Naudokite [`/inviteinfo`](./utilities.mdx#inviteinfo): komanda išanalizuoja kvietimą, kol jo dar nespustelėjote.
