---
title: "Conturi spammer pe Discord: blochează-le la intrare"
heading: "Blochează conturile marcate de Discord"
sidebar_label: Conturi marcate de Discord
description: "Pune în carantină, exclude sau interzice accesul conturilor marcate de Discord ca spammeri, de îndată ce intră pe serverul tău Discord."
keywords: ["cont suspect", "spammer", "insignă spammer", "cont semnalat"]
---

Discord marchează anumite conturi ca spammeri, dar le lasă să intre pe servere. Cu funcția **Conturi marcate de Discord**, RaidProtect aplică o sancțiune acestor conturi: la intrare și de îndată ce un membru deja prezent este marcat.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**La ce folosește:** îndepărtează conturile spammer deja cunoscute de Discord înainte să-ți deranjeze membrii.
- <BotIcon name="Sanctions" />**Implicit:** odată funcția activată, un cont marcat este pus în carantină.
- <BotIcon name="Settings" />**Unde se reglează:** <SettingsPath to={['Sosiri', 'Conturi marcate de Discord']} />

</InBrief>

## <BotIcon name="Warning" />Cum recunoaște RaidProtect conturile marcate? {#working}

Discord însuși pune un marcaj pe aceste conturi. RaidProtect citește marcajele pe care Discord le face vizibile, fără nicio cerere suplimentară. Există două, iar tu alegi o sancțiune pentru fiecare:

| Marcaj | Ce este | Durată |
|---|---|---|
| „**Cont marcat ca spammer**” | Discord ascunde mesajele contului în spatele unui avertisment. | Marcajul rămâne până când Discord îl retrage. |
| „**Activitate neobișnuită în mesaje private**” | Contul trimite mesaje private în masă. | Discord îl retrage singur, adesea în câteva ore. |

<ExperimentCard title="Activitate neobișnuită în mesaje private">

Acest marcaj este un experiment, disponibil doar în versiunea beta a RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Configurează sancțiunile {#config}

1. Folosește [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Sosiri**”.
3. Apasă „**Configurează**” lângă „**Conturi marcate de Discord**”.
4. Activează funcția, apoi alege sancțiunea fiecărui marcaj.

Fără Premium, ecranul poate fi consultat, dar nu se aplică nicio sancțiune.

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

### Permisiuni necesare {#permissions}

Rolul RaidProtect trebuie să fie **deasupra** celui mai înalt rol al membrului, iar RaidProtect trebuie să aibă permisiunea care corespunde sancțiunii. Altfel, sancțiunea nu este aplicată.

| Sancțiune | Permisiunea RaidProtect |
|---|---|
| Carantină | „**Gestionează rolurile**” |
| Excludere | „**Exclude membri**” |
| Ban | „**Interzice accesul membrilor**” |

## Întrebări frecvente {#faq}

### Cum blochez conturile spammer pe Discord?

Cu un server [Premium](/premium), activează „**Conturi marcate de Discord**” în fila „**Sosiri**” din `/settings`, apoi alege carantina, excluderea sau banul. Sancțiunea se aplică de la sosirea contului. Pentru membrii care fac spam fără să fie marcați de Discord, folosește [anti-spamul](./anti-spam.mdx).

### De ce marchează Discord un cont ca spammer?

Decide Discord, nu RaidProtect. Un cont marcat ca spammer are mesajele ascunse în spatele unui avertisment. Marcajul „**Activitate neobișnuită în mesaje private**” vizează conturile care trimit mesaje private în masă.

### Poate RaidProtect să retragă un marcaj de spam?

Nu, doar Discord îl poate retrage. RaidProtect ridică carantina când marcajul dispare.

### De ce un membru marcat nu este sancționat?

Verifică dacă funcția este activată, dacă serverul este Premium, dacă sancțiunea nu este „**Nu face nimic**” și dacă membrul nu este un bot și nici în echipă. Rolul RaidProtect trebuie să fie și deasupra rolului său.

### Un membru este în carantină, cum îl eliberez?

Nu cu `/unjail`: carantina se ridică atunci când Discord retrage marcajul. Dacă crezi că este o greșeală, dezactivează funcția sau treci sancțiunea marcajului pe „**Nu face nimic**”.

### Ce se întâmplă dacă serverul meu pierde Premium?

Nicio sancțiune nu mai este aplicată, iar carantinele în curs sunt ridicate la următorul mesaj sau la următoarea actualizare a membrului.
