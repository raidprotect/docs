---
title: Onboarding și Captcha
description: "Configurează onboardingul din Discord pentru ca captcha RaidProtect să funcționeze: fă canalul de verificare vizibil pentru membrii noi."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Dacă canalul `#verificare` nu este vizibil implicit pentru membrii noi, ei nu pot trece de [captcha](../features/captcha.md) și rămân blocați. Acest ghid privește **Onboardingul din Discord** (Setări server > Onboarding). Pentru mesajul de bun venit și rolurile automate din RaidProtect, vezi pagina [Sosiri și bun venit](../features/onboarding.md).

În majoritatea cazurilor, RaidProtect remediază problema în locul tău: începe cu pasul 1.

## 1️⃣ Lasă RaidProtect să remedieze {#auto-fix}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Captcha**”.
4. Dacă un chenar arată că canalul de verificare **nu este vizibil implicit**, apasă:
   - „**Mută în** _categorie_” pentru a pune canalul într-o categorie deja vizibilă pentru membrii noi;
   - sau „**Creează o categorie nouă**” pentru ca noi să creăm o categorie „Bun venit”, adăugată la canalele implicite.

Permisiunile canalului se păstrează la mutare.

<Settings start="captcha" />

:::tip
Același ecran semnalează **scurgerile** rolului `@Neverificat`: roluri date de Onboardingul din Discord care ocolesc verificarea, canale încă vizibile pentru membrii aflați în verificare. Butonul „**Remediază**” închide canalele în cauză. Vezi [alertele ecranului Captcha](../features/captcha.md#alerts).
:::

## 2️⃣ Verifică permisiunile canalului {#permissions}

RaidProtect setează singur permisiunile canalului `#verificare` și ale rolului `@Neverificat`. Dacă le-ai modificat, verifică-le:

1. Deschide setările canalului `#verificare` (clic dreapta > **Editează canalul**).
2. În fila **Permisiuni**:
   - Asigură-te că `@everyone` **nu are** permisiunea de a vedea canalul.
   - Verifică dacă rolul `@Neverificat` **are** permisiunea **Vezi canalul** și **Vezi mesajele mai vechi**.
   - `@Neverificat` **nu trebuie** să poată trimite mesaje: verificarea se face cu butonul „**Verifică**”.

## 3️⃣ Verifică categoria de bun venit {#default-category}

Dacă preferi să remediezi manual:

1. Mergi la **Setări server** > **Onboarding**.
2. În secțiunea **Canale implicite**, verifică dacă categoria care conține `#verificare` este bifată ca vizibilă pentru membrii noi.
3. Dacă este nevoie, mută `#verificare` într-o categorie bifată.
4. Salvează modificările.

![Captură de ecran a verificării categoriei de bun venit](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Reîmprospătează configurația în RaidProtect {#refresh-config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Captcha**”.
4. Dacă un chenar este încă afișat, apasă „**Reîmprospătează**” pentru a relua verificarea. Când chenarul dispare, captcha funcționează corect.

## 5️⃣ Testează cu un cont de test {#test-account}

Pentru a confirma că totul este bine configurat:

1. Intră pe server cu un alt cont Discord.
2. Verifică dacă canalul `#verificare` este vizibil la sosire.
3. Apasă „**Verifică**”, apoi rezolvă puzzle-ul.
4. Odată verificat, contul ar trebui să aibă acces la celelalte canale.

## 🛠️ Probleme frecvente și soluții {#common-issues}

| Problemă | Soluție |
|---------|----------|
| 🔴 Canalul `#verificare` rămâne invizibil | Apasă „**Mută în** _categorie_” pe ecranul Captcha sau pune canalul într-o **categorie bifată** din Onboardingul Discord. |
| 🚫 Rolul `@Neverificat` nu poate scrie | Normal: membrul apasă „**Verifică**”. |
| 🔓 Un membru neverificat vede alte canale | Apasă „**Remediază**” în chenarul de scurgere de pe ecranul Captcha și retrage rolurile pe care Onboardingul din Discord le dă la sosire. |
| ❌ Captcha nu funcționează după o modificare | Apasă „**Reîmprospătează**” pe ecranul Captcha (fila „**Sosiri**” din `/settings`). |

---

✅ Urmând acești pași, sistemul tău de verificare va fi pe deplin operațional pentru a primi membrii în siguranță și a bloca eficient boții sau raidurile.
