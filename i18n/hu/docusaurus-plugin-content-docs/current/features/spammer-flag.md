---
title: "Discordos spammerfiókok: blokkold őket belépéskor"
heading: "A Discord által megjelölt fiókok blokkolása"
sidebar_label: Discord által megjelölt fiókok
description: "Tedd karanténba, rúgd ki vagy tiltsd ki azokat a fiókokat, amelyeket a Discord spammerként jelöl meg, amint csatlakoznak a Discord-szervereden."
keywords: ["gyanús fiók", "spammer", "spammer jelvény", "megjelölt fiók"]
---

A Discord megjelöl bizonyos fiókokat spammerként, de beengedi őket a szerverekre. A **Discord által megjelölt fiókok** funkcióval a RaidProtect szankciót alkalmaz ezekre a fiókokra: belépésükkor, és akkor is, ha egy már jelen lévő tagot jelölnek meg.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Mire jó:** kizárja a Discord által már ismert spammerfiókokat, mielőtt zavarnák a tagjaidat.
- <BotIcon name="Sanctions" />**Alapértelmezés szerint:** a funkció bekapcsolása után a megjelölt fiók karanténba kerül.
- <BotIcon name="Settings" />**Hol állítható:** <SettingsPath to={['Érkezések', 'Discord által megjelölt fiókok']} />

</InBrief>

## <BotIcon name="Warning" />Hogyan ismeri fel a RaidProtect a megjelölt fiókokat? {#working}

A jelölést maga a Discord teszi ezekre a fiókokra. A RaidProtect azokat a jelöléseket olvassa, amelyeket a Discord láthatóvá tesz, külön lekérdezés nélkül. Kétféle létezik, és mindegyikhez választasz egy szankciót:

| Jelölés | Mi ez | Időtartam |
|---|---|---|
| „**Spammerként megjelölt fiók**” | A Discord figyelmeztetés mögé rejti a fiók üzeneteit. | A jelölés addig marad, amíg a Discord el nem távolítja. |
| „**Szokatlan privátüzenet-aktivitás**” | A fiók tömegesen küld privát üzeneteket. | A Discord magától eltávolítja, gyakran néhány óra után. |

<ExperimentCard title="Szokatlan privátüzenet-aktivitás">

Ez a jelölés kísérlet, és csak a RaidProtect béta verziójában érhető el.

</ExperimentCard>

## <BotIcon name="Settings" />A szankciók beállítása {#config}

1. Add ki a [`/settings` parancsot](../setup.md#settings).
2. Nyisd meg az „**Érkezések**” lapot.
3. Kattints a „**Beállítás**” gombra a „**Discord által megjelölt fiókok**” mellett.
4. Kapcsold be a funkciót, majd válaszd ki az egyes jelölések szankcióját.

Premium nélkül a képernyő megtekinthető marad, de semmilyen szankció nem érvényesül.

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

### Szükséges jogosultságok {#permissions}

A RaidProtect szerepkörének a tag legmagasabb szerepköre **fölött** kell lennie, és a RaidProtectnek rendelkeznie kell a szankcióhoz tartozó jogosultsággal. Különben a szankció nem érvényesül.

| Szankció | A RaidProtect jogosultsága |
|---|---|
| Karantén | „**Szerepkörök kezelése**” |
| Kirúgás | „**Tagok kirúgása**” |
| Kitiltás | „**Tagok kitiltása**” |

## Gyakori kérdések {#faq}

### Hogyan blokkoljam a spammerfiókokat a Discordon?

[Premium](/premium) szerverrel kapcsold be a `/settings` „**Érkezések**” lapján a „**Discord által megjelölt fiókok**” funkciót, majd válaszd a karantént, a kirúgást vagy a kitiltást. A szankció a fiók érkezésekor érvényesül. Azokra a tagokra, akik spamelnek, de a Discord nem jelölte meg őket, használd az [anti-spamet](./anti-spam.mdx).

### Miért jelöl meg a Discord egy fiókot spammerként?

Ezt a Discord dönti el, nem a RaidProtect. Egy spammerként megjelölt fiók üzenetei figyelmeztetés mögé rejtve jelennek meg. A „**Szokatlan privátüzenet-aktivitás**” jelölés azokat a fiókokat célozza, amelyek tömegesen küldenek privátüzeneteket.

### Eltávolíthatja a RaidProtect a spamjelölést?

Nem, csak a Discord távolíthatja el. A RaidProtect feloldja a karantént, amikor a jelölés eltűnik.

### Miért nincs szankcionálva egy megjelölt tag?

Ellenőrizd, hogy a funkció be van-e kapcsolva, a szerver Premium-e, a szankció nem „**Semmi**”-e, és hogy a tag nem bot, illetve nem a csapat tagja. A RaidProtect szerepkörének a tagéi fölött is kell lennie.

### Egy tag karanténban van, hogyan engedjem ki?

Nem a `/unjail` paranccsal: a karantén akkor oldódik fel, amikor a Discord eltávolítja a jelölést. Ha tévedésre gyanakszol, kapcsold ki a funkciót, vagy állítsd a jelölés szankcióját „**Semmi**”-re.

### Mi történik, ha a szerverem elveszíti a Premiumot?

Semmilyen szankció nem érvényesül többé, és a folyamatban lévő karanténok a tag következő üzenetekor vagy következő frissítésekor feloldódnak.
