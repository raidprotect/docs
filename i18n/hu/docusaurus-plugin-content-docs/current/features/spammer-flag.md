---
title: A Discord által megjelölt fiókok
description: "A RaidProtect szankcionálja azokat a fiókokat, amelyeket a Discord spammerként vagy szokatlan privátüzenet-aktivitással jelöl meg: karantén, kirúgás vagy kitiltás, a fiók érkezésekor."
---

A Discord bizonyos fiókokat spammerként jelöl meg, de megengedi nekik, hogy szerverekhez csatlakozzanak. A RaidProtect **Discord által megjelölt fiókok** funkciója, amely a [Premium](/hu/premium) szervereknek van fenntartva, szankciót alkalmaz ezekre a fiókokra: az érkezésükkor, és amint egy már jelen lévő tagot megjelölnek.

<PremiumCard only />

## ❓ Működés {#working}

A RaidProtect a Discord által láthatóvá tett jelöléseket olvassa, külön kérés nélkül. Két jelölés létezik, mindegyik a saját szankciójával:

| Jelölés | Mi ez | Időtartam |
|---|---|---|
| „**Spammerként megjelölt fiók**” | A Discord figyelmeztetés mögé rejti a fiók üzeneteit. | A jelölés addig marad, amíg a Discord el nem távolítja. |
| „**Szokatlan privátüzenet-aktivitás**” | A fiók tömegesen küld privát üzeneteket. | A Discord magától eltávolítja, gyakran néhány óra után. |

:::info Csak béta
A „**Szokatlan privátüzenet-aktivitás**” jelölés csak a RaidProtect béta verzióján érhető el.
:::

## 🛠️ Beállítás {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Discord által megjelölt fiókok**” mellett.
4. Kapcsold be a funkciót, majd válaszd ki az egyes jelölések szankcióját.

A megjelölt fiókokkal szembeni fellépés a Premium szervereknek van fenntartva: Premium nélkül a képernyő megtekinthető, de semmilyen szankció nem érvényesül.

### A szankciók {#actions}

| Szankció | Hatás |
|---|---|
| „**Semmi**” | A jelölést figyelmen kívül hagyjuk. |
| „**Karantén**”, alapértelmezett | A tag megkapja a [jail szerepkört](./sanctions.mdx#jail). A karanténnak vége, amint a Discord eltávolítja a jelölést. |
| „**Kirúgás**” | A tagot kirúgjuk, és újra a visszatérésekor, ha még mindig meg van jelölve. |
| „**Kitiltás**” | Végleges a spammerként megjelölt fióknál; a privátüzenet-aktivitásnál a jelölés végéig tart. |

- **A karanténhoz jail szerepkör kell**, amelyet a „**Moderálás**” lap > „**Szankciók**” részén kell beállítani. Nélküle a RaidProtect nem engedi bekapcsolni, és szól erről.
- **A `/unjail` nem oldja fel a karantént**: akkor ér véget, amikor a Discord eltávolítja a jelölést, vagy amikor kikapcsolod a funkciót.
- **Két jelölés egyszerre**: a két szankció közül a súlyosabb érvényesül.

A szankciók a [`/sanctions`](./sanctions.mdx#search) parancsban jelennek meg a „**Discord-jelölés**” moderátorral.

### Akit soha nem érint {#exempt}

- a **botok**;
- a **csapat**: azok a tagok, akik rendelkeznek a „**Szerver kezelése**” vagy az „**Üzenetek kezelése**” jogosultsággal (az adminisztrátorokra is vonatkozik).

A RaidProtect szerepkörének a tag legmagasabb szerepköre **fölött** kell lennie, és a RaidProtectnek rendelkeznie kell a megfelelő jogosultsággal („**Szerepkörök kezelése**”, „**Tagok kirúgása**” vagy „**Tagok kitiltása**”). Különben a szankció nem érvényesül.

## Gyakori kérdések {#faq}

### Miért nincs szankcionálva egy megjelölt tag?

Ellenőrizd, hogy a funkció be van-e kapcsolva, a szerver Premium-e, a szankció nem „**Semmi**”-e, és hogy a tag nem bot, illetve nem a csapat tagja. A RaidProtect szerepkörének a tagéi fölött is kell lennie.

### Egy tag karanténban van, hogyan engedjem ki?

Nem a `/unjail` paranccsal: a karantén akkor oldódik fel, amikor a Discord eltávolítja a jelölést. Ha tévedésre gyanakszol, kapcsold ki a funkciót, vagy állítsd a jelölés szankcióját „**Semmi**”-re.

### Mi történik, ha a szerverem elveszíti a Premiumot?

Semmilyen szankció nem érvényesül többé, és a folyamatban lévő karanténok a tag következő üzenetekor vagy következő frissítésekor feloldódnak.
