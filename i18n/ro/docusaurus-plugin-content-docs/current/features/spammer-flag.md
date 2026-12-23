---
title: Conturi marcate de Discord
description: "RaidProtect sancționează conturile pe care Discord le marchează ca spammeri sau cu activitate neobișnuită în mesaje private: carantină, excludere sau ban, din momentul sosirii contului."
---

Discord marchează unele conturi ca spammeri, dar le lasă să intre pe servere. Funcția **Conturi marcate de Discord** din RaidProtect, rezervată serverelor [Premium](/ro/premium), aplică o sancțiune acestor conturi: la sosirea lor și imediat ce un membru deja prezent este marcat.

<PremiumCard only />

## ❓ Cum funcționează {#working}

RaidProtect citește marcajele pe care Discord le face vizibile, fără nicio cerere suplimentară. Există două marcaje, fiecare cu sancțiunea ei:

| Marcaj | Ce este | Durată |
|---|---|---|
| „**Cont marcat ca spammer**” | Discord ascunde mesajele contului în spatele unui avertisment. | Marcajul rămâne până când Discord îl retrage. |
| „**Activitate neobișnuită în mesaje private**” | Contul trimite mesaje private în masă. | Discord îl retrage singur, adesea în câteva ore. |

:::info Doar în beta
Marcajul „**Activitate neobișnuită în mesaje private**” este disponibil doar în versiunea beta a RaidProtect.
:::

## 🛠️ Configurare {#config}

1. Folosește [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Conturi marcate de Discord**”.
4. Activează funcția, apoi alege sancțiunea fiecărui marcaj.

Acțiunea asupra conturilor marcate este rezervată serverelor Premium: fără Premium, ecranul poate fi consultat, dar nicio sancțiune nu este aplicată.

### Sancțiunile {#actions}

| Sancțiune | Efect |
|---|---|
| „**Nu face nimic**” | Marcajul este ignorat. |
| „**Carantină**”, implicit | Membrul primește [rolul de jail](./sanctions.mdx#jail). Carantina este ridicată când Discord retrage marcajul. |
| „**Excludere**” | Membrul este exclus, și din nou la revenire dacă este încă marcat. |
| „**Ban**” | Definitiv pentru marcajul de cont spammer; pentru activitatea în mesaje private, până la sfârșitul marcajului. |

- **Carantina cere un rol de jail** configurat în fila „**Moderare**” > „**Sancțiuni**”. Fără el, RaidProtect refuză să o activeze și îți spune.
- **`/unjail` nu ridică carantina**: ea se termină când Discord retrage marcajul sau când dezactivezi funcția.
- **Două marcaje în același timp**: se aplică cea mai grea dintre cele două sancțiuni.

Sancțiunile apar în [`/sanctions`](./sanctions.mdx#search) cu moderatorul „**Marcaj Discord**”.

### Cine nu este niciodată vizat {#exempt}

- **boții**;
- **echipa**: membrii care au permisiunea „**Gestionează serverul**” sau „**Gestionează mesajele**” (administratorii sunt acoperiți și ei).

Rolul RaidProtect trebuie să fie **deasupra** celui mai înalt rol al membrului, iar RaidProtect trebuie să aibă permisiunea corespunzătoare („**Gestionează rolurile**”, „**Exclude membri**” sau „**Interzice accesul membrilor**”). Altfel, sancțiunea nu este aplicată.

## Întrebări frecvente {#faq}

### De ce un membru marcat nu este sancționat?

Verifică dacă funcția este activată, dacă serverul este Premium, dacă sancțiunea nu este „**Nu face nimic**” și dacă membrul nu este un bot și nici în echipă. Rolul RaidProtect trebuie să fie și deasupra rolului său.

### Un membru este în carantină, cum îl eliberez?

Nu cu `/unjail`: carantina se ridică atunci când Discord retrage marcajul. Dacă crezi că este o greșeală, dezactivează funcția sau treci sancțiunea marcajului pe „**Nu face nimic**”.

### Ce se întâmplă dacă serverul meu pierde Premium?

Nicio sancțiune nu mai este aplicată, iar carantinele în curs sunt ridicate la următorul mesaj sau la următoarea actualizare a membrului.
