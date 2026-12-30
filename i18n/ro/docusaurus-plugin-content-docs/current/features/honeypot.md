---
title: "HoneyPot Discord: canalul-capcană împotriva spammerilor"
heading: "HoneyPot: un canal-capcană împotriva spammerilor"
sidebar_label: HoneyPot
description: "Creează un canal-capcană pe serverul tău Discord: conturile sparte și boții de spam care scriu în el sunt sancționați, iar mesajele lor șterse."
keywords: ["canal capcană", "capcană pentru boți", "momeală", "borcan cu miere"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Un [cont spart](/learn/token-grabber) sau un bot de spam postează adesea același mesaj în toate canalele unui server Discord. **HoneyPot** din RaidProtect se folosește de asta ca să îl prindă: este un canal-capcană antispam în care **[nimeni nu trebuie să scrie](/learn/honeypot-warming)**. Membrii tăi reali îl ocolesc, iar cei care postează totuși acolo sunt sancționați automat.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**La ce folosește:** prinde [conturile sparte](/learn/hacked-account) și boții care dau spam cu linkuri sau text.
- <BotIcon name="Sanctions" />**Implicit:** odată activat, aplică imediat un softban.
- <BotIcon name="Settings" />**Unde se reglează:** <SettingsPath to={['Protecție', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Cum funcționează canalul-capcană? {#working}

Când activezi HoneyPot, RaidProtect creează un canal text **chiar în vârful serverului tău**, cu un nume clar, ales la întâmplare. Acest canal are trei caracteristici:

- **Oricine poate scrie în el**, inclusiv membrii care nu au validat încă captcha și cei care au [rolul Jail](./sanctions.mdx#jail). Este făcut intenționat: un cont spart sau un bot nu trebuie să poată ocoli capcana.
- **Un mesaj de avertizare** („NU TRIMITE NICIUN MESAJ AICI”) este postat la crearea canalului, cu un buton „**Tradu**” ca fiecare să îl poată citi în limba lui.
- **Un contor de conturi semnalate** apare sub forma unui buton lângă „**Tradu**”, din momentul în care este prins primul cont.

De îndată ce un membru postează în acest canal:

1. RaidProtect aplică **sancțiunea pe care ai ales-o** (ban, softban, excludere, timeout sau jail), fără să-i trimită mesaj privat.
2. **Mesajele trimise de acest membru în ultimele 10 minute** sunt șterse pe tot serverul, ca să oprească spamul dacă s-a răspândit deja în alte canale.
3. Acțiunea este adăugată în logurile de moderare automată (motiv: *Spam printr-un cont de utilizator compromis*).

Dacă ai ales o [întârziere înainte de sancțiune](#grace), membrul are mai întâi șansa să spună că a fost o greșeală.

## <BotIcon name="Settings" />Pune HoneyPot în funcțiune {#config}

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**HoneyPot**”.
4. Apasă „**Activează**” în dreapta sus: RaidProtect creează canalul, setează permisiunile și postează mesajul de avertizare.

<Settings start="honeypot" />

După ce canalul este creat, poți:

- **Regenera canalul** (butonul de lângă „**Canal HoneyPot**”): șterge canalul vechi și creează unul nou, cu un nume nou. Util dacă bănuiești că un membru a împărțit numele canalului-capcană ca să ajute alte conturi să îl evite.
- **Dezactiva** (comutatorul din dreapta sus): șterge canalul și oprește funcția.

:::warning Permisiuni necesare
RaidProtect are nevoie de permisiunile `Gestionează canalele` și `Interzice accesul membrilor`. Fără ele, apare un chenar de eroare, iar butoanele rămân gri.
:::

### Deschide ecranul cu /honeypot {#command}

Comanda `/honeypot` deschide direct acest ecran, fără să treci prin `/settings`.

<Command name="/honeypot" />

### Alege sancțiunea {#sanction}

<SettingsPath to={['Protecție', 'HoneyPot', 'Sancțiune aplicată']} />

Implicit, HoneyPot aplică un **Softban**. Este un compromis bun: curăță mesajele și exclude contul spart, dar proprietarul legitim poate reveni după ce își securizează contul. Sunt disponibile și alte [sancțiuni](/learn/discord-sanctions):

| Sancțiune | Efect | Durate propuse | Disponibilitate |
|---|---|---|---|
| **Ban** | Scoate membrul de pe server și șterge mesajele lui recente. Temporar (1 zi implicit). | Permanent, 1 zi, 7 zile, 30 de zile | Gratuit |
| **Softban** | Dă ban, apoi îl ridică: șterge mesajele, dar membrul poate reveni | Niciuna | Gratuit |
| **Excludere (Kick)** | Scoate membrul, care poate reveni liber | Niciuna | <PremiumTag /> |
| **Timeout** | Îl împiedică pe membru să scrie pentru o perioadă aleasă (cel mult 28 de zile fără rol Mute) | 5 minute, 1 oră, 1 zi, 28 de zile | <PremiumTag /> |
| **Jail** | Dă [rolul Jail](./sanctions.mdx#jail) configurat pe serverul tău | Permanent, 1 oră, 1 zi, 7 zile | <PremiumTag /> |

Pentru sancțiunile cu durată, alege-o în selectorul „**Durată**” (1 zi implicit) sau „**Valoare personalizată**” pentru a o scrie pe a ta (de exemplu `5m`, `1h`, `2d`; minimum 1 minut). Selectorul este gri pentru Softban și Excludere.

Un Ban sau un Jail **permanent** nu se ridică singur. Dacă schimbi sancțiunea, durata aleasă este păstrată atunci când rămâne posibilă (un permanent nu devine Timeout).

Numai **Ban** și **Softban** permit ca Discord să șteargă nativ mesajele contului spart **de peste tot de pe server** dintr-odată.

<PremiumCard only>

Pentru celelalte sancțiuni (Excludere, Timeout, Jail), RaidProtect șterge singur mesajele.

</PremiumCard>

:::info Când se schimbă sancțiunea
- Un **Jail** fără rol configurat devine un **Timeout**. Selectorul o arată sub sancțiune.
- Dacă serverul tău are un [rol Mute](./sanctions.mdx#mute), un timeout mai lung decât [pragul Mute](./sanctions.mdx#mute-threshold) trece prin acest rol.
- Dacă serverul tău pierde Premium, o sancțiune Premium revine automat la **Softban** la următoarea declanșare.
:::

### Întârziere înainte de sancțiune {#grace}

<SettingsPath to={['Protecție', 'HoneyPot', 'Întârziere înainte de sancțiune']} />

Un membru de bună-credință poate scrie în HoneyPot din greșeală. **Întârzierea înainte de sancțiune** îi lasă timp să spună asta înainte de a fi sancționat. Alege „**Sancțiune imediată**” (implicit) sau „**Întreabă mai întâi, sancțiune după**” 30 de secunde, 1 minut, 2 minute sau 5 minute.

Cu o întârziere:

- mesajul este **retras**, iar membrul este **menționat** în canalul-capcană, cu butonul „**A fost o greșeală**”;
- doar acest membru poate apăsa butonul. Dacă apasă la timp, nu se aplică nicio sancțiune;
- dacă nu apasă înainte de sfârșitul întârzierii, sancțiunea se aplică.

:::info
Un bot de spam postează de obicei același text peste tot. Un cont care postează **același mesaj** în altă parte este sancționat **imediat**, fără să aștepte.
:::

### Membri ignorați {#ignore}

<SettingsPath to={['Protecție', 'HoneyPot', 'Membri ignorați']} />

Alege **cine nu este sancționat** în cazul unui mesaj în HoneyPot:

- „**Nimeni (în afară de membrii care nu pot fi moderați)**” *(implicit)*: toată lumea este sancționată, chiar și staff-ul. Doar membrii pe care botul nu îi poate modera (rol mai înalt decât cel al RaidProtect) sunt scutiți automat.
- „**Staff (Admin / Gestionează serverul / Gestionează canalele)**”: membrii cu permisiunea `Administrator`, `Gestionează serverul` sau `Gestionează canalele` nu sunt sancționați.
- „**Membri ignorați de Antispam**”: RaidProtect refolosește rolurile și membrii ignorați de [Anti-spam](./anti-spam.mdx#ignore). Dacă această listă este goală, sunt ignorați membrii cu permisiunea `Administrator`, `Gestionează serverul` sau `Gestionează mesajele`.

În toate cazurile, RaidProtect **nu se sancționează niciodată pe el însuși și nici pe ceilalți boți**: boții nu declanșează HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot și ScamLens: cine face ce? {#scamlens-combo}

**[ScamLens](./scam-images.md)** este anti-înșelătoria RaidProtect. Este activ implicit pe serverul tău, fără nicio configurare: analizează imaginile, șterge pe cele care sunt înșelătorii cunoscute (crypto, giveaway-uri false, promoții false de cazinouri) și sancționează contul compromis, cu o fiabilitate foarte mare.

Pentru înșelătoriile prin imagini, ScamLens este deci mai mult decât suficient. HoneyPot îl completează dacă vrei o securitate maximă și să blochezi **celelalte tipuri de spam**. Când ambele sunt active:

- **ScamLens trece primul.** Dacă imaginea postată în HoneyPot este deja cunoscută, ScamLens șterge mesajul și sancționează contul compromis; sancțiunea HoneyPot nu se aplică în plus. Dacă ScamLens șterge mesajul fără să sancționeze, HoneyPot sancționează imediat, fără [întârziere](#grace).
- **HoneyPot preia restul**: imagini noi, încă necunoscute, spam de linkuri, mențiuni în masă, raiduri prin text, boți.
- **Fiecare imagine nouă prinsă de un HoneyPot îmbogățește ScamLens**, care o va putea apoi bloca pe toate serverele protejate.
- **ScamLens urmează HoneyPot-ul tău**: cât timp nu îi dai o setare proprie, aplică [sancțiunea și durata](./scam-images.md#config) din HoneyPot.

## Întrebări frecvente {#faq}

### Cum blochez boții de spam pe Discord?

Activează HoneyPot în `/settings`, fila Protecție: un bot care postează în toate canalele scrie și în canalul-capcană și este sancționat automat. [Anti-spamul](./anti-spam.mdx) se ocupă de membrii care trimit prea multe mesaje în celelalte canale, iar [ScamLens](./scam-images.md) de imaginile de înșelătorie.

### Cum creez un canal HoneyPot pe Discord?

Nu trebuie să creezi canalul singur. Dă comanda `/honeypot`, apoi apasă „**Activează**”: RaidProtect creează canalul-capcană în vârful serverului, îi setează permisiunile și postează acolo mesajul de avertizare.

### Este HoneyPot gratuit?

Da. Canalul-capcană este gratuit, cu Softban sau Ban ca sancțiune. Excluderea, Timeout-ul și Jailul sunt rezervate serverelor [Premium](/premium).

### Este HoneyPot util dacă am deja ScamLens?

Pentru înșelătoriile prin imagini, ScamLens este mai mult decât suficient: este activ implicit și le detectează, le șterge și le sancționează singur. HoneyPot este util mai ales ca să blochezi celelalte tipuri de spam, precum spamul de linkuri, raidurile prin text și boții.

### Ce sancțiune aplică HoneyPot?

Implicit, un Softban. Poți alege altă sancțiune: Ban și Softban sunt gratuite, în timp ce Excludere, Timeout și Jail sunt rezervate serverelor Premium. Banul din HoneyPot durează 1 zi implicit, o durată pe care o poți modifica.

### Un membru a scris în HoneyPot din greșeală, ce fac?

Activează întârzierea înainte de sancțiune: mesajul este retras, membrul este menționat și are între 30 de secunde și 5 minute să apese „**A fost o greșeală**”. Dacă apasă la timp, nu este sancționat. Un cont care a postat același mesaj în altă parte este, în schimb, sancționat imediat.

### Sunt membrii staff-ului sancționați dacă scriu în HoneyPot?

Depinde de opțiunea „**Membri ignorați**”. Implicit, toată lumea este sancționată, chiar și staff-ul. RaidProtect nu se sancționează niciodată pe el însuși, iar boții nu declanșează niciodată capcana.

### Ce se întâmplă cu mesajele unui cont prins de HoneyPot?

Pe lângă sancțiune, mesajele trimise de acest membru în ultimele 10 minute sunt șterse pe tot serverul, ca să oprească spamul dacă s-a răspândit deja în alte canale.
