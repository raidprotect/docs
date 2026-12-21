---
title: Slå på fellesskap
description: "Slå på Discord-fellesskap på serveren din for å låse opp sikkerhetsinnstillingene RaidProtect trenger: DM-lås, raidmodus og mer."
---

Når du slår på fellesskap, blir flere avanserte sikkerhetsinnstillinger i Discord tilgjengelige, og noen av RaidProtects funksjoner trenger dem:
- [DM-låsen](../features/dm-lock.mdx) (**DM Lock**),
- [raidmodus](../features/raid-mode.md) og [Join lock](../features/join-lock.mdx), **bare** med handlingen under raidet «**Blokker invitasjoner**» (standardinnstillingen).

[Captchaen](../features/captcha.md) og de andre handlingene i raidmodus («**Kast ut nyankomne**», «**Send til captcha**», «**Captcha på vent under raidet**») fungerer uten fellesskap.

## 🚦 Krav {#requirement}

- Være administrator på Discord-serveren.

## 🚩 Slå på fellesskapsfunksjonene {#steps}

1. **Åpne serverinnstillingene**
   - Klikk på servernavnet øverst til venstre > «Serverinnstillinger».

2. **Gå til delen «Fellesskap»**
   - I sidefeltet åpner du fanen **Aktiver fellesskap** og klikker på **Kom i gang**.

:::note
Hvis fellesskap allerede er slått på på serveren din, heter delen **Fellesskapsoversikt**.
:::

3. **Følg aktiveringsveiviseren**
   - Slå på e-postverifisering for alle medlemmer.
   - Slå på filteret for eksplisitt innhold.
   - Sett opp en regelkanal og en kunngjøringskanal.
   - Godta retningslinjene for fellesskapsservere.

4. **Fullfør oppsettet**
   - Klikk på «Fullfør oppsettet». Merket «Fellesskap» vises på serveren din når aktiveringen er ferdig.

![Skjermbilde av å slå på Discord-fellesskap](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Bruk modulene DM-lås og raidmodus etter aktivering {#use}

1. Kjør [kommandoen `/settings`](../setup.md#settings).
2. For [DM-låsen](../features/dm-lock.mdx) åpner du fanen «**Beskyttelse**» og klikker på «**Endre**» ved siden av «**DM-lås**».
3. For [raidmodus](../features/raid-mode.md#config) åpner du fanen «**Ankomster**» og klikker på «**Konfigurer**» ved siden av «**Auto RaidMode**».

Hvis en boks ba deg om å slå på fellesskap, klikk på «**Oppdater**»: den forsvinner når fellesskap er slått på.
