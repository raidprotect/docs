---
title: Εντολές με μήνυμα
description: "Ενεργοποιήστε τις εντολές με μήνυμα του RaidProtect ως συμπλήρωμα των εντολών Slash, επιλέξτε το πρόθεμά τους και εφαρμόστε σε αυτές τα δικαιώματα του Discord."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Πρόθεμα απενεργοποιημένο (προεπιλογή) {#disabled}

Από προεπιλογή, το RaidProtect χρησιμοποιεί μόνο τις εντολές Slash (`/`). Έτσι η χρήση είναι διαισθητική και συνεπής με τα πρότυπα του Discord.

## Εντολές με μήνυμα (προαιρετικό) {#activated}

Αν προτιμάτε να πληκτρολογείτε ορισμένες εντολές μέσα σε ένα μήνυμα, επιλέξτε ένα πρόθεμα, για παράδειγμα `?`. Αυτές οι εντολές γίνονται τότε διαθέσιμες με αυτό:

- [`?raidmode`](../features/raid-mode.md) και [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban) και [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) και [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail) και [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) και [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo) και [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Επιλογή του προθέματος {#config}

1. Εκτελέστε την [εντολή `/settings`](../setup.md#settings).
2. Στην καρτέλα «**Γενικά**», πατήστε «**Επεξεργασία**» δίπλα στις «**Εντολές με μήνυμα**».
3. Επιλέξτε ένα πρόθεμα από τη λίστα (`?`, `!`, `>` ή `$`) ή πληκτρολογήστε το δικό σας στο «**Προσαρμοσμένο πρόθεμα**» (έως τρεις χαρακτήρες, υπερισχύει της λίστας). Επιλέξτε «**Απενεργοποιημένο**» για να απενεργοποιήσετε τις εντολές με μήνυμα.
4. Επιλέξτε «**Διαγραφή κατά την κλήση**» αν θέλετε το RaidProtect να διαγράφει το μήνυμα που περιέχει την εντολή μόλις το διαβάσει.

<SettingsModal name="prefix" />

:::note
Οι εντολές Slash (`/`) παραμένουν διαθέσιμες ακόμη και με ένα πρόθεμα.
Αποφύγετε τα προθέματα που χρησιμοποιούν ήδη άλλα bots, ώστε να μην προκύψουν συγκρούσεις εντολών.
:::

## 🔒 Εφαρμογή των δικαιωμάτων των εντολών {#permissions}

Τα δικαιώματα των εντολών του RaidProtect ρυθμίζονται στο Discord: **Ρυθμίσεις διακομιστή → Ενσωματώσεις → RaidProtect**. Εκεί μπορείτε να επιτρέψετε ή να απαγορεύσετε κάθε εντολή ανά ρόλο, μέλος ή κανάλι. Το Discord τα εφαρμόζει μόνο στις εντολές Slash.

Για να εφαρμόζονται και στις εντολές με μήνυμα και στις κυρώσεις που προτείνει το μενού «**Επιβολή κύρωσης**» (δεξί κλικ σε ένα μέλος):

1. Εκτελέστε την [εντολή `/settings`](../setup.md#settings).
2. Στην καρτέλα «**Γενικά**», πατήστε «**Επεξεργασία**» δίπλα στα «**Δικαιώματα**».
3. Επιλέξτε «**Εφαρμογή των δικαιωμάτων των ενσωματώσεων**».

<SettingsModal name="permissions" />

Ένα μέλος που έχει άδεια να χρησιμοποιεί το `/ban` θα μπορεί τότε να αποκλείει από το μενού «**Επιβολή κύρωσης**» και ένα μέλος στο οποίο απαγορεύεται το `/ban` δεν θα μπορεί πια να χρησιμοποιεί το `?ban`. Η επιλογή είναι απενεργοποιημένη από προεπιλογή.

:::warning
Το μενού **Ενσωματώσεις** του Discord είναι διαθέσιμο μόνο στην εφαρμογή για υπολογιστή και στο Web, όχι στο κινητό.
:::
