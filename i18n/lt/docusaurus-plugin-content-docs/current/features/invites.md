---
title: "Discord kvietimai: stebėjimas, riba ir valymas"
heading: "Kvietimai: sekite, kurkite ir tvarkykite"
sidebar_label: Kvietimai
description: "Sužinokite, kas kviečia į Discord serverį, kurkite pritaikytus kvietimus ir neviršykite 1 000 ribos su komanda /invites."
keywords: ["kas pakvietė", "kvietimo nuorodos", "kvietimo kūrėjas", "kvietimų skaičiuoklė"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Discord serveris negali turėti daugiau nei **1 000 kvietimų**: pasiekus šį skaičių niekas nebegali sukurti naujo, nei Jūsų nariai, nei partneriai. RaidProtect komanda `/invites` parodo, kiek kvietimų turi Jūsų serveris, kas juos kuria ir kurie iš tikrųjų naudojami. Ji taip pat sukuria kvietimus su nustatymais, kurių Discord sąsajoje nėra.

<InBrief>

- <BotIcon name="Invite" />**Kam skirta:** stebėti serverio kvietimus, kurti pritaikytus ir trinti nebereikalingus.
- <BotIcon name="Settings" />**Komanda:** `/invites`

</InBrief>

<Command name="/invites" />

Atsakymą mato tik Jūs, ir niekas jame neminimas. RaidProtect taip pat reikia leidimo **Tvarkyti serverį**, kad galėtų skaityti kvietimus.

## <BotIcon name="Activity" />Kvietimų statistika {#stats}

Skydelyje „**Serverio kvietimai**“ rodomas serverio kvietimų skaičius iš 1 000. Kai serveris artėja prie ribos arba ją pasiekė, tai nurodo langelis ir primena ištrinti nereikalingus kvietimus skiltyje Serverio nustatymai > Kvietimai.

<Settings start="invites" />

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
Daug kvietimų be galiojimo pabaigos, kurie niekada nebuvo panaudoti? Būtent jie užpildo ribą. Ištrinkite juos skiltyje Serverio nustatymai > Kvietimai, o vietoj jų kurkite kvietimus su galiojimo pabaiga. [Automatinė riba](#auto-limit) <PremiumTag /> tai padaro už Jus.
:::

## <BotIcon name="Invite" />Kvietimo kūrimas {#create}

Mygtukas „**Sukurti kvietimą**“ šalia skydelio pavadinimo atidaro redaktorių. Nustatykite kvietimą jo meniu, tada paspauskite „**Sukurti**“. Mygtukas pilkas, kai serveris pasiekė 1 000 kvietimų.

Pasirinktame kanale Jums reikia leidimo **Kurti kvietimą**, jo reikia ir RaidProtect.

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
Kvietimas niekada nesuteikia rolės, turinčios [jautrų leidimą](/learn/discord-permissions) (administravimo, valdymo, moderavimo…), net jei jį kuria savininkas: [saugumo auditas](./audit.md) tokį kvietimą iškart pažymėtų. Redaktorius rolę atmeta ir įvardija leidimus, dėl kurių tai nutiko.
:::

## <BotIcon name="Filter" />Automatinė riba <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Automatinė riba laiko serverį žemiau Discord 1 000 kvietimų ribos. Narys, norintis pakviesti draugą į balso kanalą, Jūsų komanda ar partneriai visada gali sukurti kvietimą, ir niekam nereikia valyti rankiniu būdu.

`/invites` skydelyje pasirinkite ribą skilties „**Automatinė riba**“ parinkiklyje: „**Išjungta**“ *(numatyta)*, ne daugiau kaip 999, 990 arba 950 kvietimų.

Viršijus ribą, kiekvienas naujas kvietimas ištrina vieną senesnį, nesvarbu, ar jis sukurtas su `/invites`, per Discord ar kitu botu:

- **Pirmiausia trinami seniausi ir mažiausiai naudoti.** 300 dienų senumo niekada nepanaudotas kvietimas ištrinamas gerokai anksčiau nei tokio paties amžiaus kvietimas, panaudotas 50 kartų.
- **Niekada netrinami:** pasirinktinis URL, jaunesnis nei vienos dienos kvietimas, RaidProtect kvietimas į Jūsų serverį ir ką tik sukurtas kvietimas.

Kiekvienas ištrynimas įrašomas į Discord audito žurnalą. Jei turite serverio [žurnalų](./logs.md) kanalą, RaidProtect jame apibendrina kiekvieną vykdymą: ištrintus kvietimus ir kiek jų lieka virš ribos dėl pakankamai senų kvietimų trūkumo.

Serveris jau viršija pasirinktą ribą? Skydelis tai nurodo: kitą kartą kuriant kvietimą RaidProtect ištrins seniausius ir mažiausiai naudotus, kad grįžtų žemiau ribos. Be leidimo **Tvarkyti serverį** jis negali ištrinti jokio kvietimo, ir skydelis tai pažymi.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Kvietimų antispam {#antispam}

Narys per trumpą laiką sukuria daug kvietimų? Antispam gali tuo pasirūpinti. Nustatymas atidaromas iš `/invites` arba iš `/settings` antispam skiltyje.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Narys, per trumpą laiką sukūręs per daug kvietimų, baudžiamas, o ką tik paeiliui sukurti jo kvietimai ištrinami.

</FeatureCard>

## <BotIcon name="Trash" />Kvietimų prune <span className="badge-experiment">Eksperimentas</span> {#prune}

Prune yra didelis kvietimų valymas. Jis išbandomas keliuose serveriuose. Mygtukas „**Prune**“ po skydeliu vienu metu ištrina kvietimus, atitinkančius **visas** pasirinktas sąlygas:

| Sąlyga | Ką ji palieka |
|---|---|
| „**Kvietimo kūrėjas**“ | „**Išėjo iš serverio**“, „**Be jokios rolės**“ arba „**Be jokios rolės iš sąrašo**“: tada pasirinkite roles. Numatyta „**Kūrėjas nesvarbus**“. |
| „**Kvietimo kanalas**“ | Tik kvietimai į šį kanalą. |
| „**Niekada nepanaudoti**“ | Kvietimai, kurių niekas niekada nepanaudojo. |
| „**Be galiojimo pabaigos**“ | Kvietimai, kurie niekada nebaigia galioti. |
| „**Laikina narystė**“ | Laikinos narystės kvietimai. |
| „**Amžius ir panaudojimai**“ | Kvietimai, senesni nei tam tikras dienų skaičius, arba panaudoti daugiau nei tam tikrą kartų skaičių. |

„**Peržiūra**“ suskaičiuoja paveikiamus kvietimus ir parodo kelis iš jų su kūrėju, panaudojimais ir kanalu. Niekas neištrinama, kol nespustelėjote „**Ištrinti kvietimus: N**“. Trynimas tęsiasi, net jei uždarote žinutę: suvestinė atkeliauja į žinutę ir serverio žurnalus. Pasirinktinis URL niekada netrinamas.

| | Nemokama | <PremiumTag /> |
|---|---|---|
| Dažnis | Vienas prune per savaitę | Vienas prune per dieną |
| Kvietimai per prune | Ne daugiau kaip 100: mažiausiai naudoti, tada seniausi | Be apribojimo |

## Dažniausiai užduodami klausimai {#faq}

### Kiek kvietimų gali turėti Discord serveris?

Daugiausia 1 000. Įvykdykite `/invites`, kad pamatytumėte, kiek jų jau turi Jūsų serveris ir kiek niekada nebuvo panaudoti.

### Kaip sužinoti, kas Discord serveryje pakviečia daugiausia žmonių?

Įvykdykite `/invites` ir pažiūrėkite „**Aktyviausi kūrėjai**“: skiltyje rodomi 3 nariai, atvedę daugiausia žmonių. Taip pat galite juos rūšiuoti pagal sukurtų kvietimų skaičių.

### Kaip sukurti Discord kvietimą, kuris suteikia rolę?

Skiltyje `/invites` paspauskite „**Sukurti kvietimą**“, „**Atvykus suteikiamos rolės**“ pasirinkite roles, tada paspauskite „**Sukurti**“. Rolės su jautriu leidimu atmetamos.

### Kaip ištrinti nereikalingus Discord kvietimus?

Rankiniu būdu, skiltyje Serverio nustatymai > Kvietimai. Su [Premium](/premium) [automatinė riba](#auto-limit) ištrina seniausius ir mažiausiai naudotus kvietimus, kai serveris viršija pasirinktą skaičių.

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
