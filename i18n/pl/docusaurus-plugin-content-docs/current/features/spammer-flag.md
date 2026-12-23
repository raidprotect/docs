---
title: Konta oznaczone przez Discord
description: "RaidProtect karze konta, które Discord oznacza jako spamerskie lub z nietypową aktywnością w wiadomościach prywatnych: kwarantanna, wyrzucenie lub ban, od chwili dołączenia konta."
---

Discord oznacza niektóre konta jako spamerskie, ale pozwala im dołączać do serwerów. Funkcja **Konta oznaczone przez Discord** w RaidProtect, zarezerwowana dla serwerów [Premium](/pl/premium), nakłada karę na te konta: przy ich dołączeniu oraz gdy tylko obecny już członek zostanie oznaczony.

<PremiumCard only />

## ❓ Jak to działa? {#working}

RaidProtect odczytuje oznaczenia, które Discord udostępnia, bez dodatkowych zapytań. Istnieją dwa oznaczenia, każde z własną karą:

| Oznaczenie | Co to jest | Czas trwania |
|---|---|---|
| „**Konto oznaczone jako spamerskie**” | Discord ukrywa wiadomości konta za ostrzeżeniem. | Oznaczenie trwa, dopóki Discord go nie usunie. |
| „**Nietypowa aktywność w wiadomościach prywatnych**” | Konto masowo wysyła wiadomości prywatne. | Discord usuwa je sam, często po kilku godzinach. |

:::info Tylko beta
Oznaczenie „**Nietypowa aktywność w wiadomościach prywatnych**” jest dostępne tylko w wersji beta RaidProtect.
:::

## 🛠️ Konfiguracja {#config}

1. Użyj [komendy `/settings`](../setup.md#settings).
2. Otwórz zakładkę „**Dołączenia**”.
3. Kliknij „**Konfiguruj**” obok „**Konta oznaczone przez Discord**”.
4. Włącz funkcję, a potem wybierz karę dla każdego oznaczenia.

Reagowanie na oznaczone konta jest zarezerwowane dla serwerów Premium: bez Premium ekran można przeglądać, ale żadna kara nie jest nakładana.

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

Rola RaidProtect musi być **powyżej** najwyższej roli członka, a RaidProtect musi mieć odpowiednie uprawnienie („**Zarządzaj rolami**”, „**Wyrzucaj członków**” lub „**Banuj członków**”). W przeciwnym razie kara nie jest nakładana.

## Najczęstsze pytania {#faq}

### Dlaczego oznaczony członek nie został ukarany?

Sprawdź, czy funkcja jest włączona, czy serwer ma Premium, czy kara nie jest ustawiona na „**Nic nie rób**” oraz czy członek nie jest botem ani częścią zespołu. Rola RaidProtect musi też być powyżej jego roli.

### Członek jest na kwarantannie, jak go uwolnić?

Nie przez `/unjail`: kwarantanna jest zdejmowana, gdy Discord usunie oznaczenie. Jeśli podejrzewasz pomyłkę, wyłącz funkcję albo ustaw karę dla oznaczenia na „**Nic nie rób**”.

### Co się stanie, jeśli mój serwer straci Premium?

Żadna kara nie jest już nakładana, a trwające kwarantanny są zdejmowane przy następnej wiadomości lub następnej aktualizacji członka.
