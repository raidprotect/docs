---
title: "Slå på fellesskap på en Discord-server"
sidebar_label: Slå på fellesskap
description: "Slå på fellesskap på Discord-serveren din i fire trinn, for å låse opp stengte DM og blokkering av invitasjoner i RaidProtect."
keywords: ["fellesskapsserver", "aktivere fellesskap", "community-server", "fellesskapsfunksjoner"]
---

Fellesskap er en modus i Discord som låser opp flere sikkerhetsinnstillinger på serveren din. Noen av RaidProtects beskyttelser bygger på den. Denne veiledningen viser deg hvordan du slår den på.

Fellesskap trengs for:
- [Stengte DM](../features/dm-lock.mdx);
- [raidmodus](../features/raid-mode.md) og [Join lock](../features/join-lock.mdx), **bare** med handlingen under raidet «**Blokker invitasjoner**» (standardinnstillingen).

[Captchaen](../features/captcha.md) og de andre handlingene i raidmodus («**Kast ut nyankomne**», «**Send til captcha**», «**Captcha på vent under raidet**») fungerer uten fellesskap.

## <BotIcon name="ServerOwner" />Før du begynner {#requirement}

Du må være administrator på Discord-serveren.

## <BotIcon name="Succeed" />Slå på fellesskap {#steps}

1. **Åpne innstillingene til serveren din.** Klikk på navnet på serveren øverst til venstre, og deretter på «**Serverinnstillinger**».

2. **Åpne fanen «Aktiver fellesskap»** i sidefeltet, og klikk deretter på «**Kom i gang**». Hvis fanen heter «**Fellesskapsoversikt**», er det allerede slått på: du trenger ikke gjøre noe.

   ![Skjermbilde av aktivering av Discord-fellesskap](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Følg veiviseren fra Discord**:
   - slå på e-postverifisering for alle medlemmer;
   - slå på filteret for eksplisitt innhold;
   - velg en regelkanal og en kunngjøringskanal;
   - godta retningslinjene for fellesskapsservere.

4. **Klikk på «Fullfør oppsettet».** Merket «Fellesskap» vises da på serveren din.

## <BotIcon name="Settings" />Slå på beskyttelsene i RaidProtect {#use}

Er fellesskap slått på? Still nå inn beskyttelsene som trengte det, med [kommandoen `/settings`](../setup.md#settings):

- **[Stengte DM](../features/dm-lock.mdx)**: <SettingsPath to={['Beskyttelse', 'Stengte DM']} />, knappen «**Rediger**».
- **[Raidmodus](../features/raid-mode.md#config)**: <SettingsPath to={['Ankomster', 'Auto RaidMode']} />, knappen «**Konfigurer**».

Hvis en boks ba deg om å slå på fellesskap, klikk på «**Oppdater**»: den forsvinner når fellesskap er slått på.

## Ofte stilte spørsmål {#faq}

### Gjør fellesskap Discord-serveren offentlig?

Nei. Discord sier det på aktiveringssiden: fellesskap gjør ikke serveren din synlig i søk i Serveroppdagelse.

### Kan man bruke RaidProtect uten å slå på fellesskap?

Ja. [Captchaen](../features/captcha.md) fungerer uten, og [raidmodus](../features/raid-mode.md#action) også, hvis du velger en annen handling enn «**Blokker invitasjoner**». [Stengte DM](../features/dm-lock.mdx) krever derimot alltid fellesskap.
