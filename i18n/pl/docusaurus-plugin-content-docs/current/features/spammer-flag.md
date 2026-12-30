---
title: "Konta spamerskie na Discordzie: blokada przy dołączeniu"
heading: "Blokuj konta oznaczone przez Discord"
sidebar_label: Konta oznaczone przez Discord
description: "Izoluj, wyrzucaj albo banuj konta, które Discord oznacza jako spamerskie, gdy tylko dołączą do Twojego serwera Discord."
keywords: ["podejrzane konto", "spamer", "oznaczenie spamera", "zgłoszone konto"]
---

Discord oznacza niektóre konta jako spamerskie, ale pozwala im dołączać do serwerów. Dzięki funkcji **Konta oznaczone przez Discord** RaidProtect nakłada karę na te konta: przy dołączeniu i gdy tylko oznaczony zostanie członek, który już jest na serwerze.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Do czego służy:** odsunięcie kont spamerskich znanych już Discordowi, zanim zaczną przeszkadzać Twoim członkom.
- <BotIcon name="Sanctions" />**Domyślnie:** po włączeniu funkcji oznaczone konto trafia na kwarantannę.
- <BotIcon name="Settings" />**Gdzie to ustawić:** <SettingsPath to={['Dołączenia', 'Konta oznaczone przez Discord']} />

</InBrief>

## <BotIcon name="Warning" />Jak RaidProtect rozpoznaje oznaczone konta? {#working}

Discord sam nakłada oznaczenie na te konta. RaidProtect odczytuje oznaczenia, które Discord udostępnia, bez dodatkowych zapytań. Są dwa i dla każdego wybierasz karę:

| Oznaczenie | Co to jest | Czas trwania |
|---|---|---|
| „**Konto oznaczone jako spamerskie**” | Discord ukrywa wiadomości konta za ostrzeżeniem. | Oznaczenie trwa, dopóki Discord go nie usunie. |
| „**Nietypowa aktywność w wiadomościach prywatnych**” | Konto masowo wysyła wiadomości prywatne. | Discord usuwa je sam, często po kilku godzinach. |

<ExperimentCard title="Nietypowa aktywność w wiadomościach prywatnych">

To oznaczenie jest eksperymentem, dostępnym tylko w wersji beta RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Konfiguracja kar {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Konta oznaczone przez Discord**”.
4. Włącz funkcję, a potem wybierz karę dla każdego oznaczenia.

Bez Premium ekran można przeglądać, ale żadna kara nie jest nakładana.

### Kary {#actions}

| Kara | Efekt |
|---|---|
| „**Nic nie rób**” | Oznaczenie jest ignorowane. |
| „**Kwarantanna**”, domyślnie | Członek dostaje [rolę jail](./sanctions.mdx#jail). Kwarantanna jest zdejmowana, gdy Discord usunie oznaczenie. |
| „**Wyrzucenie**” | Członek zostaje wyrzucony, i ponownie po powrocie, jeśli nadal jest oznaczony. |
| „**Ban**” | Bezterminowy przy oznaczeniu konta spamerskiego; przy aktywności w wiadomościach prywatnych do końca oznaczenia. |

- **Kwarantanna wymaga roli jail** skonfigurowanej w zakładce „**Moderacja**” > „**Kary**”. Bez niej RaidProtect odmawia jej włączenia i Ci o tym mówi.
- **`/unjail` nie zdejmuje kwarantanny**: kończy się ona, gdy Discord usunie oznaczenie albo gdy wyłączysz funkcję.
- **Dwa oznaczenia naraz**: stosowana jest cięższa z dwóch kar.

Kary pojawiają się w [`/sanctions`](./sanctions.mdx#search) z moderatorem „**Oznaczenie Discorda**”.

### Kogo to nigdy nie dotyczy {#exempt}

- **botów**;
- **zespołu**: członków z uprawnieniem „**Zarządzaj serwerem**” lub „**Zarządzaj wiadomościami**” (administratorzy też są objęci).

### Wymagane uprawnienia {#permissions}

Rola RaidProtect musi być **powyżej** najwyższej roli członka, a RaidProtect musi mieć uprawnienie odpowiadające karze. W przeciwnym razie kara nie jest nakładana.

| Kara | Uprawnienie RaidProtect |
|---|---|
| Kwarantanna | „**Zarządzaj rolami**” |
| Wyrzucenie | „**Wyrzucaj członków**” |
| Ban | „**Banuj członków**” |

## Najczęstsze pytania {#faq}

### Jak zablokować konta spamerskie na Discordzie?

Na serwerze [Premium](/premium) włącz „**Konta oznaczone przez Discord**” w zakładce „**Dołączenia**” w `/settings`, a potem wybierz kwarantannę, wyrzucenie albo ban. Kara jest nakładana od razu po dołączeniu konta. Dla członków, którzy spamują, ale nie są oznaczeni przez Discord, użyj [anti-spamu](./anti-spam.mdx).

### Dlaczego Discord oznacza konto jako spamerskie?

Decyduje o tym Discord, nie RaidProtect. Konto oznaczone jako spamerskie ma wiadomości ukryte za ostrzeżeniem. Oznaczenie „**Nietypowa aktywność w wiadomościach prywatnych**” dotyczy kont, które masowo wysyłają wiadomości prywatne.

### Czy RaidProtect może usunąć oznaczenie spamu?

Nie, tylko Discord może je usunąć. RaidProtect zdejmuje kwarantannę, gdy oznaczenie znika.

### Dlaczego oznaczony członek nie został ukarany?

Sprawdź, czy funkcja jest włączona, czy serwer ma Premium, czy kara nie jest ustawiona na „**Nic nie rób**” oraz czy członek nie jest botem ani częścią zespołu. Rola RaidProtect musi też być powyżej jego roli.

### Członek jest na kwarantannie, jak go uwolnić?

Nie przez `/unjail`: kwarantanna jest zdejmowana, gdy Discord usunie oznaczenie. Jeśli podejrzewasz pomyłkę, wyłącz funkcję albo ustaw karę dla oznaczenia na „**Nic nie rób**”.

### Co się stanie, jeśli mój serwer straci Premium?

Żadna kara nie jest już nakładana, a trwające kwarantanny są zdejmowane przy następnej wiadomości lub następnej aktualizacji członka.
