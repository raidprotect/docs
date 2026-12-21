---
title: Bendruomenės įjungimas
description: "Įjunkite savo serverio Discord bendruomenę, kad atrakintumėte RaidProtect reikalingus saugumo nustatymus: PM užrakinimą, RaidMode ir kita."
---

Įjungus bendruomenę tampa prieinami keli išplėstiniai Discord saugumo nustatymai, kurių reikia kai kurioms RaidProtect funkcijoms:
- [PM užrakinimas](../features/dm-lock.mdx) (**DM Lock**);
- [RaidMode](../features/raid-mode.md) ir [Join Lock](../features/join-lock.mdx), **tik** su veiksmu reido metu „**Blokuoti kvietimus**“ (numatytasis nustatymas).

[Captcha](../features/captcha.md) ir kiti RaidMode veiksmai („**Šalinti atvykstančius**“, „**Siųsti į captcha**“, „**Captcha užšaldyta reido metu**“) veikia ir be bendruomenės.

## 🚦 Reikalavimai {#requirement}

- Būti Discord serverio administratoriumi.

## 🚩 Bendruomenės funkcijų įjungimas {#steps}

1. **Atidarykite serverio nustatymus**
   - Paspauskite serverio pavadinimą viršuje kairėje > „Serverio nustatymai“.

2. **Eikite į skiltį „Bendruomenė“**
   - Šoniniame meniu atidarykite skirtuką **Įjungti bendruomenę** ir paspauskite **Pradėti**.

:::note
Jei jūsų serveryje bendruomenė jau įjungta, skiltis vadinsis **Bendruomenės apžvalga**.
:::

3. **Vykdykite įjungimo vedlį**
   - Įjunkite patikrą el. paštu visiems nariams.
   - Įjunkite aiškaus turinio filtrą.
   - Nustatykite taisyklių ir skelbimų kanalą.
   - Sutikite su bendruomenės serverių naudojimo gairėmis.

4. **Užbaikite sąranką**
   - Paspauskite „Baigti sąranką“. Kai įjungimas bus užbaigtas, jūsų serveryje atsiras ženklelis „Bendruomenė“.

![Discord bendruomenės įjungimo ekrano kopija](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 DM Lock ir RaidMode modulių naudojimas po įjungimo {#use}

1. Įvykdykite [komandą `/settings`](../setup.md#settings).
2. Norėdami naudoti [PM užrakinimą](../features/dm-lock.mdx), atidarykite skirtuką „**Apsauga**“ ir paspauskite „**Keisti**“ šalia „**PM užrakinimas**“.
3. Norėdami naudoti [RaidMode](../features/raid-mode.md#config), atidarykite skirtuką „**Atvykimai**“ ir paspauskite „**Konfigūruoti**“ šalia „**Auto RaidMode**“.

Jei pranešimo blokas prašė įjungti bendruomenę, paspauskite „**Atnaujinti**“: įjungus bendruomenę jis išnyks.
