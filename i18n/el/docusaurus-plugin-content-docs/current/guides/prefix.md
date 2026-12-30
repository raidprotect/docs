---
title: "Εντολές με πρόθεμα στο Discord"
sidebar_label: Εντολές με μήνυμα
description: "Πληκτρολογήστε ?ban ή ?mute σε ένα κανάλι Discord: ενεργοποιήστε τις εντολές με πρόθεμα του RaidProtect, επιλέξτε πρόθεμα και ρυθμίστε τα δικαιώματα."
keywords: ["θαυμαστικό", "χωρίς slash", "παλιές εντολές", "πρόθεμα"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Προτιμάτε να γράφετε `?ban` σε ένα κανάλι αντί να συμπληρώνετε μια εντολή Slash; Το RaidProtect δέχεται και εντολές με πρόθεμα στο Discord, που στις ρυθμίσεις του λέγονται **εντολές με μήνυμα**.

<Anchor id="disabled" />Από προεπιλογή είναι απενεργοποιημένες και λειτουργούν μόνο οι εντολές Slash (`/`). Αυτές παραμένουν διαθέσιμες ακόμα και με πρόθεμα.

## <BotIcon name="Settings" />Επιλογή του προθέματος {#config}

1. Εκτελέστε την [εντολή `/settings`](../setup.md#settings).
2. Στην καρτέλα «**Γενικά**», πατήστε «**Επεξεργασία**» δίπλα στις «**Εντολές με μήνυμα**».
3. Επιλέξτε ένα πρόθεμα από τη λίστα (`?`, `!`, `>` ή `$`) ή γράψτε δικό σας στο «**Προσαρμοσμένο πρόθεμα**» (έως τρεις χαρακτήρες, υπερισχύει της λίστας).
4. Επιλέξτε «**Διαγραφή κατά την κλήση**» αν θέλετε το RaidProtect να διαγράφει το μήνυμα που περιέχει την εντολή μόλις το διαβάσει.

Για να απενεργοποιήσετε τις εντολές με μήνυμα, επιλέξτε «**Απενεργοποιημένο**» στην ίδια λίστα.

<SettingsModal name="prefix" />

:::tip
Αποφύγετε ένα πρόθεμα που χρησιμοποιεί ήδη άλλο bot του διακομιστή σας: οι εντολές τους θα συγκρούονταν.
:::

## <BotIcon name="SupportsCommand" />Εντολές διαθέσιμες με πρόθεμα {#activated}

Ο πίνακας χρησιμοποιεί το πρόθεμα `?`: αντικαταστήστε το με το δικό σας. Οι [κανόνες γραφής](../commands.mdx#prefix) (σειρά των επιλογών, διάρκεια, λόγος) βρίσκονται στη λίστα εντολών.

| Εντολή | Άλλα ονόματα |
|---|---|
| [`?raidmode`](../features/raid-mode.md) | |
| [`?joinlock`](../features/join-lock.mdx) | |
| [`?ban`](../features/moderation.mdx#ban) | |
| [`?tempban`](../features/moderation.mdx#tempban) | |
| [`?softban`](../features/moderation.mdx#softban) | |
| [`?unban`](../features/moderation.mdx#unban) | |
| [`?kick`](../features/moderation.mdx#kick) | |
| [`?mute`](../features/moderation.mdx#timeout) | `?timeout`, `?tempmute` |
| [`?unmute`](../features/moderation.mdx#untimeout) | `?untimeout`, `?untempmute` |
| [`?jail`](../features/moderation.mdx#jail) | |
| [`?tempjail`](../features/moderation.mdx#tempjail) | |
| [`?unjail`](../features/moderation.mdx#unjail) | |
| [`?warn`](../features/moderation.mdx#warn) | |
| [`?slowmode`](../features/moderation.mdx#slowmode) | `?slow` |
| [`?lock`](../features/channel-lock.md#lock) | |
| [`?unlock`](../features/channel-lock.md#unlock) | |
| [`?clear`](../features/moderation.mdx#clear) | `?clean` |
| [`?nick`](../features/moderation.mdx#nick) | `?nickname`, `?rename`, `?setnick` |
| [`?userinfo`](../features/utilities.mdx#userinfo) | `?ui` |
| [`?serverinfo`](../features/utilities.mdx#serverinfo) | `?ginfo` |
| [`?inviteinfo`](../features/utilities.mdx#inviteinfo) | `?ii` |

## <BotIcon name="Key" />Εφαρμογή των δικαιωμάτων των εντολών {#permissions}

Στο Discord, το **Ρυθμίσεις διακομιστή → Ενσωματώσεις → RaidProtect** σας επιτρέπει να επιτρέψετε ή να απαγορεύσετε κάθε εντολή ανά ρόλο, μέλος ή κανάλι. Το Discord όμως εφαρμόζει αυτά τα δικαιώματα μόνο στις εντολές Slash.

Μια επιλογή του RaidProtect τα επεκτείνει στις εντολές με μήνυμα και στις κυρώσεις του μενού «**Επιβολή κύρωσης**» (δεξί κλικ σε ένα μέλος):

<SettingsPath to={['Γενικά', 'Δικαιώματα']} />

Πατήστε «**Επεξεργασία**» και ενεργοποιήστε το «**Εφαρμογή των δικαιωμάτων των ενσωματώσεων**».

<SettingsModal name="permissions" />

Ένα μέλος που έχει άδεια να χρησιμοποιεί το `/ban` θα μπορεί τότε να αποκλείει από το μενού «**Επιβολή κύρωσης**» και ένα μέλος στο οποίο απαγορεύεται το `/ban` δεν θα μπορεί πια να χρησιμοποιεί το `?ban`. Η επιλογή είναι απενεργοποιημένη από προεπιλογή.

:::warning
Το μενού **Ενσωματώσεις** του Discord είναι διαθέσιμο μόνο στην εφαρμογή για υπολογιστή και στο Web, όχι στο κινητό.
:::

## Συχνές ερωτήσεις {#faq}

### Πώς γράφω μια εντολή με πρόθεμα στο Discord;

Γράψτε το πρόθεμα, το όνομα της εντολής και μετά τις επιλογές της με τη σειρά, χωρίς το όνομά τους. Για παράδειγμα, `?warn @μέλος ξαναπαραβίασες τον κανόνα 3 του διακομιστή`: ό,τι ακολουθεί το μέλος γίνεται ο λόγος.

### Ποια είναι η διαφορά ανάμεσα σε εντολή Slash και εντολή με πρόθεμα;

Με μια εντολή Slash, το Discord σας προτείνει κάθε επιλογή σε μια διεπαφή: δεν χρειάζεται να θυμάστε τίποτα. Μια εντολή με πρόθεμα γράφεται σε ένα κανονικό μήνυμα: πρέπει να ξέρετε τη σύνταξη, αλλά είναι πιο γρήγορη από το πληκτρολόγιο.

### Λειτουργούν όλες οι εντολές του RaidProtect με πρόθεμα;

Όχι, μόνο αυτές του [παραπάνω πίνακα](#activated). Οι άλλες, όπως `/sanctions`, `/modview`, `/snipe` ή `/audit`, χρησιμοποιούνται μόνο ως Slash.
