---
title: "Perintah prefiks di Discord: ?ban, ?mute dan lainnya"
sidebar_label: Perintah lewat pesan
description: "Ketik ?ban atau ?mute di kanal Discord: aktifkan perintah prefiks RaidProtect, pilih prefiksnya, dan atur izinnya."
keywords: ["tanda seru", "tanpa slash", "command lama", "prefix", "awalan"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Lebih suka mengetik `?ban` di kanal daripada mengisi perintah garis miring? RaidProtect juga mendukung perintah prefiks di Discord, yang disebut **Perintah lewat pesan** di pengaturannya.

<Anchor id="disabled" />Secara default, perintah ini nonaktif dan hanya perintah garis miring (`/`) yang berfungsi. Perintah garis miring tetap tersedia meski prefiks diaktifkan.

## <BotIcon name="Settings" />Memilih prefiks {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Di tab “**Umum**”, klik “**Ubah**” di samping “**Perintah lewat pesan**”.
3. Pilih prefiks dari daftar (`?`, `!`, `>`, atau `$`), atau ketik prefiksmu sendiri di “**Awalan kustom**” (maksimal tiga karakter, diutamakan daripada daftar).
4. Centang “**Hapus saat dipanggil**” jika kamu ingin RaidProtect menghapus pesan berisi perintah begitu selesai membacanya.

Untuk mematikan perintah lewat pesan, pilih “**Nonaktif**” di daftar yang sama.

<SettingsModal name="prefix" />

:::tip
Hindari prefiks yang sudah dipakai bot lain di servermu: perintah mereka akan bentrok.
:::

## <BotIcon name="SupportsCommand" />Perintah yang tersedia dengan prefiks {#activated}

Tabel memakai prefiks `?`: ganti dengan prefiksmu. [Aturan penulisan](../commands.mdx#prefix) (urutan opsi, durasi, alasan) ada di daftar perintah.

| Perintah | Nama lain |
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

## <BotIcon name="Key" />Menerapkan izin perintah {#permissions}

Di Discord, **Pengaturan Server → Integrasi → RaidProtect** memungkinkanmu mengizinkan atau melarang setiap perintah per peran, anggota, atau kanal. Namun Discord hanya menerapkan izin ini pada perintah garis miring.

Satu opsi RaidProtect memperluasnya ke perintah lewat pesan dan ke sanksi di menu “**Beri sanksi**” (klik kanan pada anggota):

<SettingsPath to={['Umum', 'Izin']} />

Klik “**Ubah**”, lalu centang “**Terapkan izin integrasi**”.

<SettingsModal name="permissions" />

Anggota yang diizinkan memakai `/ban` lalu bisa mem-ban lewat menu “**Beri sanksi**”, dan anggota yang dilarang memakai `/ban` tidak akan lagi bisa memakai `?ban`. Opsi ini nonaktif secara default.

:::warning
Menu **Integrasi** di Discord hanya tersedia di aplikasi PC dan Web, tidak di ponsel.
:::

## Pertanyaan umum {#faq}

### Bagaimana cara menulis perintah dengan prefiks di Discord?

Ketik prefiks, nama perintah, lalu opsinya secara berurutan tanpa menyebut namanya. Contohnya `?warn @anggota kamu melanggar aturan 3 server lagi`: semua yang ada setelah anggota menjadi alasan.

### Apa bedanya perintah garis miring dan perintah prefiks?

Pada perintah garis miring, Discord menampilkan setiap opsi di sebuah antarmuka sehingga kamu tidak perlu menghafal apa pun. Perintah prefiks ditulis di pesan biasa: kamu perlu tahu sintaksnya, tetapi lebih cepat diketik.

### Apakah semua perintah RaidProtect bisa dipakai dengan prefiks?

Tidak, hanya yang ada di [tabel di atas](#activated). Perintah lain, seperti `/sanctions`, `/modview`, `/snipe`, atau `/audit`, hanya bisa dipakai lewat garis miring.
