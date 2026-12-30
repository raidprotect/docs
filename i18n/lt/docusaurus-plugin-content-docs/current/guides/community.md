---
title: "Bendruomenės įjungimas Discord serveryje"
sidebar_label: Bendruomenės įjungimas
description: "Įjunkite bendruomenę savo Discord serveryje per keturis žingsnius, kad veiktų RaidProtect PM užrakinimas ir kvietimų blokavimas."
keywords: ["bendruomenės serveris", "įjungti bendruomenę", "community", "community serveris"]
---

Bendruomenė yra Discord režimas, atrakinantis papildomus saugumo nustatymus Jūsų serveryje. Kai kurios RaidProtect apsaugos jais remiasi. Šis vadovas parodo, kaip ją įjungti.

Bendruomenė reikalinga:
- [PM užrakinimui](../features/dm-lock.mdx);
- [RaidMode](../features/raid-mode.md) ir [Join Lock](../features/join-lock.mdx), **tik** su veiksmu reido metu „**Blokuoti kvietimus**“ (numatytasis nustatymas).

[Captcha](../features/captcha.md) ir kiti RaidMode veiksmai („**Šalinti atvykstančius**“, „**Siųsti į captcha**“, „**Captcha užšaldyta reido metu**“) veikia ir be bendruomenės.

## <BotIcon name="ServerOwner" />Prieš pradedant {#requirement}

Turite būti Discord serverio administratorius.

## <BotIcon name="Succeed" />Bendruomenės įjungimas {#steps}

1. **Atidarykite serverio nustatymus.** Spustelėkite serverio pavadinimą viršuje kairėje, tada „**Serverio nustatymai**“.

2. **Šoninėje juostoje atidarykite skirtuką „Įjungti bendruomenę“**, tada spustelėkite „**Pradėti**“. Jei skirtukas vadinasi „**Bendruomenės apžvalga**“, ji jau įjungta: nieko daryti nereikia.

   ![Discord bendruomenės įjungimo ekrano kopija](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Sekite Discord vedlį**:
   - įjunkite el. pašto patvirtinimą visiems nariams;
   - įjunkite aiškaus turinio filtrą;
   - pasirinkite taisyklių ir skelbimų kanalą;
   - sutikite su bendruomenės serverių naudojimo taisyklėmis.

4. **Spustelėkite „Baigti sąranką“.** Tada Jūsų serveryje atsiranda ženklelis „Bendruomenė“.

## <BotIcon name="Settings" />RaidProtect apsaugų įjungimas {#use}

Bendruomenė aktyvi? Dabar sureguliuokite apsaugas, kurioms jos reikėjo, su [komanda `/settings`](../setup.md#settings):

- **[PM užrakinimas](../features/dm-lock.mdx)**: <SettingsPath to={['Apsauga', 'PM užrakinimas']} />, mygtukas „**Keisti**“.
- **[Reido režimas](../features/raid-mode.md#config)**: <SettingsPath to={['Atvykimai', 'Auto RaidMode']} />, mygtukas „**Konfigūruoti**“.

Jei pranešimo blokas prašė įjungti bendruomenę, paspauskite „**Atnaujinti**“: įjungus bendruomenę jis išnyks.

## Dažni klausimai {#faq}

### Ar bendruomenės įjungimas padaro Discord serverį viešą?

Ne. Discord tai nurodo įjungimo puslapyje: bendruomenė nepadaro Jūsų serverio matomo Serverių atradimo paieškose.

### Ar galima naudoti RaidProtect neįjungus bendruomenės?

Taip. [Captcha](../features/captcha.md) veikia be jos, kaip ir [reido režimas](../features/raid-mode.md#action), jei pasirenkate kitą veiksmą nei „**Blokuoti kvietimus**“. [PM užrakinimui](../features/dm-lock.mdx) bendruomenės vis tiek reikia.
