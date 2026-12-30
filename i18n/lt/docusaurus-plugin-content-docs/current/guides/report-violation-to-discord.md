---
title: "Kaip pranešti Discord apie žinutę ar paskyrą"
heading: "Kaip pranešti Discord apie žinutę, paskyrą ar serverį"
sidebar_label: Pranešimas apie pažeidimą Discord
description: "Praneškite Discord apie žinutę, profilį ar serverį žingsnis po žingsnio: kur spausti, kokius įrodymus išsaugoti ir kas vyksta toliau."
keywords: ["pranešti Discord", "susisiekti su Discord", "Trust and Safety", "priekabiavimas", "grasinimai"]
---

import Figure from '@site/src/components/learn/visuals/Figure';
import {ReportScene} from '@site/src/components/learn/visuals/defence';

Naudotojas priekabiauja prie jūsų narių, platina neteisėtą turinį ar skelbia privačią informaciją? Užblokavus jį apsaugomas jūsų serveris, bet jo paskyra kitur lieka aktyvi. Praneškite apie jį Discord **Trust & Safety** komandai: jei pažeidimas pasitvirtins, naudotojui gresia įspėjimas, o rimtais atvejais ir paskyros ištrynimas.

## <BotIcon name="Warning" />Apie kokius pažeidimus pranešti? {#types-of-violations}

- **Pranešti Discord:** apie elgesį, **kenkiantį bendruomenei** (šlamštas, neteisėto turinio reklama), ir **rimtą žalą žmogui** (doksingas, priekabiavimas).
- **Spręsti be Discord:** dėl mažiau rimto elgesio **užblokuokite** naudotoją savo serveryje arba [užblokuokite jį](https://support.discordapp.com/hc/lt/articles/217916488-Blocage-et-param%C3%A8tres-de-confidentialit%C3%A9) visame Discord.
- **Jei nesate serverio moderatorius:** praneškite ir serverio moderavimo komandai, kuri privalo imtis veiksmų.

Discord taisyklės aprašytos jo [Bendruomenės gairėse](https://discord.com/guidelines). [Naudojimo sąlygos](https://discord.com/terms) yra juridiškesnės ir sunkiau skaitomos.

## <BotIcon name="Report" />Pranešimas per Discord {#report-to-tns}

Tai greičiausias būdas: Discord gauna žinutę tiesiogiai, kartu su autoriumi ir data.

<Figure caption="Pranešimas pateikiamas iš žinutės meniu.">
  <ReportScene />
</Figure>

### Žinutė {#report-message}

1. Spustelėkite žinutę **dešiniuoju pelės klavišu** arba mobiliajame **ilgai paspauskite**.
2. Pasirinkite „**Pranešti apie žinutę**“.
3. Pasirinkite pažeidimą, kitame ekrane jį patikslinkite ir išsiųskite.

:::warning
**Praneškite prieš trindami.** Ištrynus žinutę, apie ją pranešti nebegalima. Užblokavus autorių ir kartu ištrynus jo naujausias žinutes, rezultatas toks pat.
:::

### Profilis {#report-profile}

Slapyvardis, avataras ar aprašymas pažeidžia taisykles? Atidarykite profilį, spustelėkite **tris taškus**, tada „**Pranešti apie profilį**“. Pažymėkite, kas kelia problemų.

### Serveris {#report-server}

Mobiliajame bakstelėkite **serverio pavadinimą** ir slinkite iki „**Pranešti apie serverį**“. Jei šios parinkties nerandate, praneškite apie kelias serverio žinutes: būtent jos parodo pažeidimą.

## <BotIcon name="Search" />Išsaugokite įrodymus {#evidence}

<Anchor id="recover-evidences" />Išsaugokite kiekvienos žinutės **nuorodą**, ypač kai pažeidimai kartojasi ar rengiate skundą: dešinysis pelės klavišas ant žinutės, tada „**Kopijuoti žinutės nuorodą**“. Užsirašykite ir paskyros [identifikatorių](./id.mdx): jis išlieka tas pats, net kai pasikeičia slapyvardis.

Vien ekrano nuotrauka Discord daug ko neįrodo, nes ją lengva suklastoti. Jūsų komandai ji vis tiek gali praversti.

:::danger
Jei kyla tiesioginis pavojus, pirmiausia kreipkitės į savo šalies pagalbos tarnybas. Discord negali jų pakeisti.
:::

## <BotIcon name="Info" />Neteisėto turinio pranešimas Europos Sąjungoje {#dsa}

Jei gyvenate Europos Sąjungoje, apie neteisėtą turinį galite pranešti ir per formą **[discord.com/report](https://discord.com/report)**. Joje prašoma žinutės nuorodos.

## <BotIcon name="Time" />Kas toliau? {#discord-response}

- **Jūsų pranešimas anonimiškas.** Discord nepasako asmeniui, kas apie jį pranešė.
- **Terminas priklauso nuo pažeidimo sunkumo.** Per Europos formą Discord rimtus atvejus stengiasi išnagrinėti per 24-48 valandas, kitus maždaug per savaitę.
- **Ne visada gausite atsakymą.** Discord gali pašalinti turinį, įspėti paskyrą ar ją sustabdyti, nepateikdamas išsamios informacijos.
- **Nesiųskite to paties pranešimo dešimt kartų:** pasikartojimai lėtina nagrinėjimą.

Kol laukiate, apsaugokite savo serverį: [užblokuokite](../features/moderation.mdx#ban) paskyrą ir pasilikite įrašą [žurnaluose](../features/logs.md).
