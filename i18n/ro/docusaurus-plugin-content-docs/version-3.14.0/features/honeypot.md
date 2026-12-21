---
title: HoneyPot
description: "HoneyPot de la RaidProtect este un canal-capcană anti-spam care depistează și sancționează automat conturile sparte și boții de spam de pe serverul tău Discord."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

**HoneyPot** (sau canalul-capcană) de la RaidProtect este o funcție anti-spam: un canal în care **[nimeni nu trebuie să scrie](/ro/learn/honeypot-warming)**. Fiindcă membrii reali știu că trebuie să evite acest canal, singurii care postează acolo sunt **[conturile sparte](/ro/learn/token-grabber)** sau boții de spam: RaidProtect îi sancționează automat.

:::info
**Ai deja ScamLens implicit.** Sistemul anti-înșelătorii [ScamLens](./scam-images.md) este activ pe serverul tău fără nicio configurare: specializat pe **imaginile de înșelătorie**, le detectează, le șterge și sancționează contul compromis cu o fiabilitate foarte mare. Pentru înșelătoriile prin imagini, ScamLens este deci mai mult decât suficient. HoneyPot este util mai ales dacă vrei o securitate maximă și să blochezi **celelalte tipuri de spam**: spam de linkuri, raiduri prin text, boți.
:::

## ❓ Cum funcționează? {#working}

Când activezi HoneyPot, RaidProtect creează un canal text **chiar în vârful serverului tău**, cu un nume clar, ales la întâmplare. Acest canal are trei caracteristici:
- **Oricine poate scrie în el**, inclusiv membrii care nu au validat încă captcha și cei care au [rolul Jail](./sanctions.mdx#jail). Este făcut intenționat: un cont spart sau un bot nu trebuie să poată ocoli capcana.
- **Un mesaj de avertizare** („NU TRIMITE NICIUN MESAJ AICI”) este postat la crearea canalului, cu un buton „**Tradu**” ca fiecare să îl poată citi în limba lui.
- **Un contor de conturi semnalate** apare sub forma unui buton lângă „**Tradu**”, din momentul în care este prins primul cont.

De îndată ce un membru postează în acest canal:
- RaidProtect aplică **sancțiunea pe care ai ales-o** (ban, softban, excludere, timeout, jail sau mute), fără să îi trimită un mesaj privat.
- **Mesajele trimise de acest membru în ultimele 10 minute** sunt șterse pe tot serverul, ca să oprească spamul dacă s-a răspândit deja în alte canale.
- Acțiunea este adăugată la logurile de moderare automată (motiv: *Spam printr-un cont de utilizator compromis*).

Dacă ai ales o [întârziere înainte de sancțiune](#grace), membrul are mai întâi șansa să spună că a fost o greșeală.

## 🛠️ Configurează HoneyPot {#config}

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

### Alege sancțiunea {#sanction}

Implicit, HoneyPot aplică un **Softban**. Mai multe [sancțiuni](/ro/learn/discord-sanctions) sunt disponibile în selectorul „**Sancțiune aplicată**”:

| Sancțiune | Efect | Disponibilitate |
|---|---|---|
| **Ban** | Exclude membrul de pe server și șterge mesajele lui recente. Temporar (1 zi implicit). | Gratuit |
| **Softban** | Dă ban apoi unban: șterge mesajele, dar membrul poate reveni | Gratuit |
| **Excludere (Kick)** | Exclude membrul, care poate reveni liber | Premium |
| **Timeout** | Împiedică membrul să vorbească pentru o durată aleasă (maximum 28 de zile) | Premium |
| **Jail** | Dă [rolul Jail](./sanctions.mdx#jail) configurat pe serverul tău | Premium |
| **Mute** | Dă [rolul Mute](./sanctions.mdx#mute) configurat pe serverul tău | Premium |

Pentru sancțiunile cu durată (Ban, Timeout, Jail, Mute), alege o durată în selectorul „**Durată**” (1 zi implicit) sau „**Valoare personalizată**” ca să o scrii pe a ta (de exemplu `5m`, `1h`, `2d`; minimum 1 minut). Selectorul este gri pentru Softban și Excludere, care nu au durată.

Reperele selectorului urmează sancțiunea:

| Sancțiune | Repere propuse |
|---|---|
| **Ban** | Permanent, 1 zi, 7 zile, 30 de zile |
| **Jail** | Permanent, 1 oră, 1 zi, 7 zile |
| **Mute** | 5 minute, 1 oră, 1 zi, 7 zile |
| **Timeout** | 5 minute, 1 oră, 1 zi, 28 de zile |

Banul și Jailul pot fi **permanente**: sancțiunea nu se ridică de la sine. Când schimbi sancțiunea, durata aleasă este păstrată dacă rămâne posibilă (o sancțiune permanentă nu trece la Timeout sau Mute, iar un Timeout rămâne sub 28 de zile).

:::tip
**Softban** este un bun compromis: curăță mesajele și exclude contul spart, dar proprietarul legitim poate reveni după ce își securizează contul.
:::

:::info
Numai **Ban** și **Softban** permit ca Discord să șteargă nativ mesajele contului spart **de peste tot de pe server** dintr-odată.  
Pentru celelalte sancțiuni (Excludere, Timeout, Jail, Mute), RaidProtect șterge singur mesajele: ele sunt rezervate serverelor [Premium](/ro/premium).
:::

:::info
- Un **Jail** sau un **Mute** fără rol configurat devine un **Timeout**. Selectorul o arată sub sancțiune.
- Dacă serverul tău pierde Premium, o sancțiune Premium revine automat la **Softban** la următoarea declanșare.
:::

### Întârziere înainte de sancțiune {#grace}

Un membru de bună-credință poate scrie în HoneyPot din greșeală. **Întârzierea înainte de sancțiune** îi lasă timp să o semnaleze înainte de a fi sancționat.

1. Rulează [comanda `/settings`](../setup.md#settings).
2. Deschide fila „**Protecție**”.
3. Apasă „**Configurează**” lângă „**HoneyPot**”.
4. La „**Întârziere înainte de sancțiune**”, alege „**Sancțiune imediată**” (implicit) sau „**Întreabă mai întâi, sancțiune după**” 30 de secunde, 1 minut, 2 minute sau 5 minute.

Cu o întârziere:
- mesajul este **retras**, iar membrul este **menționat** în canalul-capcană, cu butonul „**A fost o greșeală**”;
- doar acest membru poate apăsa butonul. Dacă apasă la timp, nu se aplică nicio sancțiune;
- dacă nu apasă înainte de sfârșitul întârzierii, sancțiunea se aplică.

:::info
Un bot de spam postează de obicei același text peste tot. Un cont care postează **același mesaj** în altă parte este sancționat **imediat**, fără să aștepte.
:::

### Membri ignorați {#ignore}

Poți alege **cine nu este sancționat** când scrie în HoneyPot, în selectorul „**Membri ignorați**”:
- „**Nimeni (în afară de membrii care nu pot fi moderați)**” *(implicit)*: toată lumea este sancționată, chiar și staff-ul. Doar membrii pe care botul nu îi poate modera (rol mai înalt decât cel al RaidProtect) sunt scutiți automat.
- „**Staff (Admin / Gestionează serverul / Gestionează canalele)**”: membrii cu permisiunea `Administrator`, `Gestionează serverul` sau `Gestionează canalele` nu sunt sancționați.
- „**Membri ignorați de Antispam**”: RaidProtect refolosește rolurile și membrii ignorați de [Anti-spam](./anti-spam.mdx#ignore). Dacă această listă este goală, sunt ignorați membrii cu permisiunea `Administrator`, `Gestionează serverul` sau `Gestionează mesajele`.

:::info
În toate cazurile, RaidProtect **nu se sancționează niciodată pe sine și nici pe ceilalți boți**. Boții nu declanșează HoneyPot.
:::

## ℹ️ Comanda /honeypot {#command}

Comanda `/honeypot` deschide direct ecranul de configurare HoneyPot, fără să treci prin `/settings`. Cere permisiunea `Gestionează serverul`.

Folosește comanda: ```/honeypot```

## 🤝 HoneyPot și ScamLens, mai bine împreună {#scamlens-combo}

RaidProtect integrează deja **[ScamLens](./scam-images.md)**, care analizează imaginile și le șterge pe cele care sunt înșelătorii cunoscute (cripto, giveawayuri false, promoții false de cazinouri).

Cele două lucrează mână în mână:
- **ScamLens intervine primul.** Dacă imaginea postată în HoneyPot este deja cunoscută, ScamLens este cel care șterge mesajul și sancționează contul compromis; sancțiunea HoneyPot nu se mai aplică în plus. Dacă ScamLens șterge mesajul fără să sancționeze, HoneyPot sancționează imediat, fără [întârziere](#grace).
- **HoneyPot preia restul**: imagini noi, încă necunoscute, spam de linkuri, mențiuni în masă, raiduri prin text, boți.
- **Fiecare imagine nouă prinsă de un HoneyPot îmbogățește ScamLens**, care o va putea apoi bloca pe toate serverele protejate.
- **ScamLens urmează HoneyPot-ul tău**: cât timp nu îi dai o setare proprie, aplică [sancțiunea și durata](./scam-images.md#config) din HoneyPot.

ScamLens este deja activ implicit pe serverul tău. **Activarea HoneyPot nu strică nimic**: doar completează ce există deja și ajută RaidProtect să protejeze mai bine toată comunitatea.

## Întrebări frecvente {#faq}

### Este HoneyPot util dacă am deja ScamLens?

Pentru înșelătoriile prin imagini, ScamLens este mai mult decât suficient: este activ implicit și le detectează, le șterge și le sancționează singur. HoneyPot este util mai ales ca să blochezi celelalte tipuri de spam, precum spamul de linkuri, raidurile prin text și boții.

### Ce sancțiune aplică HoneyPot?

Implicit, un Softban. Poți alege altă sancțiune: Ban și Softban sunt gratuite, în timp ce Excludere, Timeout, Jail și Mute sunt rezervate serverelor Premium. Banul din HoneyPot durează 1 zi implicit, o durată pe care o poți modifica.

### Un membru a scris în HoneyPot din greșeală, ce fac?

Activează întârzierea înainte de sancțiune: mesajul este retras, membrul este menționat și are între 30 de secunde și 5 minute să apese „A fost o greșeală”. Dacă apasă la timp, nu este sancționat. Un cont care a postat același mesaj în altă parte este, în schimb, sancționat imediat.

### Membrii staff-ului sunt sancționați dacă scriu în HoneyPot?

Depinde de opțiunea „Membri ignorați”. Implicit, toată lumea este sancționată, chiar și staff-ul. RaidProtect nu se sancționează niciodată pe sine, iar boții nu declanșează niciodată capcana.

### Ce se întâmplă cu mesajele unui cont prins de HoneyPot?

Pe lângă sancțiune, mesajele trimise de acest membru în ultimele 10 minute sunt șterse pe tot serverul, ca să oprească spamul dacă s-a răspândit deja în alte canale.
