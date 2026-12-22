---
title: Invitații
description: "Comanda /invites de la RaidProtect îți arată invitațiile serverului tău Discord față de limita de 1.000, cu statisticile lor, creează invitații avansate și ține serverul sub limită."
---

Discord nu acceptă mai mult de **1.000 de invitații** pe server: odată atins acest număr, nimeni nu mai poate crea altele, nici membrii tăi, nici partenerii tăi. Comanda `/invites` îți arată unde se află serverul tău, cine creează invitațiile și care sunt cu adevărat folosite, și creează invitații cu setări pe care Discord nu le oferă în interfața sa.

Folosește comanda: ```/invites```

Răspunsul este efemer: doar tu îl vezi și nimic din el nu menționează pe nimeni. Comanda cere implicit permisiunea **Gestionează serverul**, iar RaidProtect are nevoie de ea ca să citească invitațiile.

## 📊 Statisticile invitațiilor {#stats}

Panoul „**Invitațiile serverului**” afișează numărul de invitații ale serverului din 1.000. Când serverul se apropie de limită sau a atins-o, un chenar o semnalează și amintește să ștergi invitațiile inutile din Setări server > Invitații.

Dedesubt, secțiunea „**Statistici**” detaliază:

| Statistică | Ce arată |
|---|---|
| „**Expirare**” | Ponderea invitațiilor fără expirare, sub formă de indicator, numărul de invitații cu și fără expirare și câte expiră în următoarele 24 de ore. |
| „**Utilizări**” | Ponderea invitațiilor deja folosite, sub formă de indicator, totalul utilizărilor și numărul de invitații niciodată folosite. |
| „**Cele mai folosite**” | Cele 3 invitații cele mai folosite, cu numărul lor de utilizări și creatorul. URL-ul personalizat apare acolo de îndată ce a fost folosit cel puțin o dată. |
| „**Cei mai activi creatori**” | Cei 3 membri care au adus cei mai mulți oameni. Fiecare rând dă cele două cifre: cu aldin cea a clasamentului, între paranteze cealaltă. Butonul de lângă titlu clasifică fie „**După persoanele invitate**” *(implicit, suma utilizărilor invitațiilor lor)*, fie „**După invitații**” create. |

### Grafic pe 15 zile {#chart}

Un grafic arată invitațiile create în fiecare zi în ultimele 15 zile, cu totalul, perioada și ziua de vârf. Este citit din jurnalul de audit Discord, deci contează și invitațiile șterse între timp. Fără permisiunea **Vezi jurnalul de audit**, RaidProtect vede doar invitațiile încă active, iar graficul o indică.

:::tip
Multe invitații fără expirare și niciodată folosite? Ele umplu limita. Șterge-le din Setări server > Invitații și creează în schimb invitații care expiră. [Limita automată](#auto-limit) se ocupă de asta în locul tău.
:::

## ➕ Creează o invitație {#create}

Butonul „**Creează o invitație**”, lângă titlul panoului, deschide un editor. Setează invitația din meniurile lui, apoi apasă „**Creează**”.

| Setare | Alegeri |
|---|---|
| „**Canal**” | Canalul în care ajung invitații: text, de anunțuri, vocal, de conferință, forum sau media. |
| „**Expirare**” | 30 de minute, 1 oră, 6 ore, 12 ore, 1 zi, 7 zile *(implicit)* sau Niciodată, ori „**Personalizat**”: o durată de la 1 minut la 7 zile, de exemplu `2h30m` sau `3d`. |
| „**Număr maxim de utilizări**” | Fără limită *(implicit)*, 1, 5, 10, 25, 50 sau 100 de utilizări, ori „**Personalizat**”: un număr de la 1 la 100. |
| „**Roluri oferite la sosire**” | Rolurile pe care le primește un membru care intră prin această invitație. |
| „**Aderare temporară**” | Când este activată, un membru sosit prin această invitație este exclus când se deconectează, cu excepția cazului în care a primit între timp un rol. |
| „**Lista de utilizatori**” | Opțională: doar acești utilizatori vor putea folosi invitația. Se completează apăsând „**Creează**”. |

**Lista de utilizatori:** în fereastra care se deschide la creare, lipește [ID-uri](../guides/id.mdx) separate prin virgule sau atașează un fișier `.csv` sau `.txt` cu un ID pe rând, chiar și pentru utilizatori care nu sunt pe server. Las-o goală ca toată lumea să o poată folosi. Discord aplică lista în fundal: poate dura câteva clipe până să aibă efect.

După ce invitația este creată, RaidProtect îi rezumă setările: canal, expirare, utilizări, roluri și lista de utilizatori.

:::warning Roluri refuzate
O invitație nu dă niciodată un rol care are o permisiune sensibilă (administrator, gestionare, moderare…), chiar dacă o creează proprietarul: [auditul de securitate](./audit.md) ar semnala imediat o astfel de invitație. Editorul refuză rolul și numește permisiunile în cauză.
:::

:::info
Ca să creezi o invitație, ai nevoie de permisiunea **Creează invitație** în canalul ales, iar RaidProtect la fel. Butonul este gri când serverul a atins 1.000 de invitații.
:::

## 🔢 Limita automată <span className="badge-premium">Premium</span> {#auto-limit}

Odată atinse cele 1.000 de invitații, nimeni nu mai poate crea altele: nici membrul care vrea să aducă un prieten în canalul lui vocal, nici echipa ta, nici partenerii tăi. Limita automată ține serverul sub cele 1.000 ale Discord: oricine poate crea în continuare o invitație când are nevoie, fără ca cineva să facă curățenie.

În panoul `/invites`, alege limita în selectorul secțiunii „**Limită automată**”: „**Dezactivată**” *(implicit)*, cel mult 999, 990 sau 950 de invitații.

Peste limită, fiecare invitație nouă șterge una veche, fie că a fost creată cu `/invites`, din Discord sau de un alt bot:

- **cele mai vechi și cele mai puțin folosite pleacă primele.** O invitație veche de 300 de zile și niciodată folosită pleacă cu mult înaintea unei invitații de aceeași vechime folosită de 50 de ori;
- **nu sunt șterse niciodată**: URL-ul personalizat, o invitație de mai puțin de o zi, invitația RaidProtect pentru serverul tău și cea care tocmai a fost creată.

Fiecare ștergere este consemnată în jurnalul de audit Discord. Dacă ai un canal de [loguri](./logs.md) al serverului, RaidProtect îți rezumă acolo fiecare trecere: invitațiile șterse și câte rămân peste limită din lipsa unor invitații suficient de vechi.

:::tip
Serverul depășește deja limita aleasă? Panoul o indică: la următoarea creare, RaidProtect va șterge cele mai vechi și cele mai puțin folosite invitații ca să revină sub limită.
:::

:::warning
Fără permisiunea **Gestionează serverul**, RaidProtect nu poate șterge nicio invitație, iar panoul o semnalează.
:::

## 🛡️ Anti-spam invitații {#antispam}

Un membru care creează prea multe invitații într-un timp scurt este sancționat, iar invitațiile din rafală sunt șterse. Setarea se deschide din `/invites` sau din anti-spamul din `/settings`: vezi [Anti-spam invitații](./anti-spam.mdx#invites).

## 🧹 Prune pentru invitații <span className="badge-experiment">Experimental</span> {#prune}

Prune este în testare pe câteva servere. Butonul „**Prune**”, sub panou, șterge dintr-odată invitațiile care îndeplinesc **toate** condițiile alese:

| Condiție | Ce reține |
|---|---|
| „**Creatorul invitației**” | „**A părăsit serverul**”, „**Fără niciun rol**” sau „**Fără niciun rol dintr-o listă**”: alegi atunci rolurile. Implicit, „**Oricare creator**”. |
| „**Canalul invitației**” | Doar invitațiile către acest canal. |
| „**Niciodată folosită**” | Invitațiile care nu au fost folosite niciodată. |
| „**Fără expirare**” | Invitațiile care nu expiră niciodată. |
| „**Temporară**” | Invitațiile cu aderare temporară. |
| „**Vechime și utilizări**” | Invitațiile mai vechi de un număr de zile sau folosite de mai multe ori decât un anumit număr. |

„**Previzualizare**” numără invitațiile vizate și arată câteva, cu creatorul, utilizările și canalul lor. Nimic nu este șters până nu apeși „**Șterge N invitații**”. Ștergerea continuă chiar dacă închizi mesajul: rezumatul ajunge în mesaj și în logurile serverului. URL-ul personalizat nu este șters niciodată.

| | Gratuit | <span className="badge-premium">Premium</span> |
|---|---|---|
| Frecvență | Un prune pe săptămână | Un prune pe zi |
| Invitații pe prune | Cel mult 100: cele mai puțin folosite, apoi cele mai vechi | Fără limită |

## Întrebări frecvente {#faq}

### Ce se întâmplă când un server atinge 1.000 de invitații?

Discord refuză orice invitație nouă: nici membrii tăi, nici echipa ta, nici partenerii tăi nu mai pot crea altele până nu ștergi câteva. `/invites` te avertizează când te apropii de limită. Șterge invitațiile inutile din Setări server > Invitații sau activează [limita automată](#auto-limit) ca să n-o mai atingi niciodată.

### De ce nu arată graficul invitațiile șterse?

RaidProtect le citește din jurnalul de audit Discord, ceea ce cere permisiunea **Vezi jurnalul de audit**. Fără ea, sunt numărate doar invitațiile încă active.

### Pot rezerva o invitație pentru anumite persoane?

Da: la creare, completează lista de utilizatori cu ID-urile lor sau atașează un fișier. Doar acești utilizatori vor putea intra cu această invitație.

### Rămân active invitațiile unui membru cu ban?

Da, atâta timp cât nimeni nu le șterge: continuă să aducă oameni. RaidProtect poate [șterge invitațiile unui membru sancționat](./sanctions.mdx#delete-invites), la cerere sau, în Premium, după fiecare sancțiune la alegerea ta.

### Cum verific o invitație de pe alt server?

Folosește [`/inviteinfo`](./utilities.mdx#inviteinfo): comanda analizează o invitație înainte să apeși pe ea.
