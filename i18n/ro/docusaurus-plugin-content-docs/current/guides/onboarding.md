---
title: "Onboarding Discord și captcha: fă-le să meargă împreună"
sidebar_label: Onboarding și Captcha
description: "Canalul de verificare e invizibil pentru membrii noi? Configurează Onboardingul din Discord ca să poată trece de captcha."
keywords: ["onboarding", "întrebări la intrare", "canale implicite", "întâmpinare Discord"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Onboardingul** din Discord alege canalele pe care le văd membrii noi. Dacă `#verificare` nu face parte dintre ele, nu găsesc [captcha](../features/captcha.md) și rămân blocați la intrare. În majoritatea cazurilor, RaidProtect remediază problema în locul tău: începe cu pasul 1.

Onboardingul se găsește în **Setări server** > **Onboarding**. Pentru mesajul de bun venit și rolurile automate RaidProtect, vezi pagina [Sosiri și bun venit](../features/onboarding.md).

## <BotIcon name="Settings" />Pasul 1: lasă RaidProtect să remedieze {#auto-fix}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Captcha**”.
4. Dacă un chenar arată că canalul de verificare **nu este vizibil implicit**, apasă:
   - „**Mută în** _categorie_” pentru a pune canalul într-o categorie deja vizibilă pentru membrii noi;
   - sau „**Creează o categorie nouă**” pentru ca noi să creăm o categorie „Bun venit”, adăugată la canalele implicite.

Permisiunile canalului se păstrează la mutare.

<Settings start="captcha" />

Același ecran semnalează **scurgerile** rolului `@Neverificat`: un rol dat de Onboardingul din Discord care ocolește verificarea sau un canal încă vizibil pentru membrii aflați în verificare. Butonul „**Remediază**” închide canalele în cauză. Vezi [alertele ecranului Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Pasul 2: verifică permisiunile canalului {#permissions}

RaidProtect setează singur permisiunile canalului `#verificare` și ale rolului `@Neverificat`. Dacă le-ai modificat, verifică-le:

1. Clic dreapta pe canalul `#verificare`, apoi apasă „**Editează canalul**”.
2. Deschide fila „**Permisiuni**” și verifică dacă:
   - `@everyone` **nu are** permisiunea de a vedea canalul;
   - `@Neverificat` **are** permisiunile **Vezi canalul** și **Vezi mesajele mai vechi**;
   - `@Neverificat` **nu poate** trimite mesaje. Este normal: verificarea se face cu butonul „**Verifică**”.

## <BotIcon name="ChannelText" />Pasul 3: verifică canalele implicite {#default-category}

Dacă preferi să remediezi manual, fără pasul 1:

1. Deschide **Setări server** > **Onboarding**.
2. În secțiunea **Canale implicite**, verifică dacă este bifată categoria care conține `#verificare`.
3. Dacă nu este, bifeaz-o sau mută `#verificare` într-o categorie bifată.
4. Salvează modificările.

![Captură de ecran a verificării categoriei de bun venit](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Pasul 4: reia verificarea în RaidProtect {#refresh-config}

<SettingsPath to={['Sosiri', 'Captcha']} />

Dacă un chenar este încă afișat, apasă „**Reîmprospătează**”. Când chenarul dispare, captcha funcționează corect.

## <BotIcon name="User" />Pasul 5: testează cu un alt cont {#test-account}

1. Intră pe server cu un alt cont Discord.
2. Verifică dacă canalul `#verificare` este vizibil la sosire.
3. Apasă „**Verifică**”, apoi rezolvă puzzle-ul.
4. Verifică dacă acum contul are acces la celelalte canale.

## <BotIcon name="Warning" />Probleme frecvente și soluții {#common-issues}

| Problemă | Soluție |
|---------|----------|
| Canalul `#verificare` rămâne invizibil | Apasă „**Mută în** _categorie_” pe ecranul Captcha sau pune canalul într-o **categorie bifată** din Onboarding. |
| Rolul `@Neverificat` nu poate scrie | Este normal: membrul apasă „**Verifică**”. |
| Un membru neverificat vede alte canale | Apasă „**Remediază**” în chenarul de scurgere de pe ecranul Captcha și retrage rolurile pe care Onboardingul le dă la sosire. |
| Captcha nu funcționează după o modificare | Apasă „**Reîmprospătează**” pe ecranul Captcha. |

Pentru alte probleme cu captcha, vezi [problemele de funcționare](./malfunctions.md#captcha).
