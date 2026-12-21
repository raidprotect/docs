---
title: Perintah lewat pesan
description: "Aktifkan perintah lewat pesan RaidProtect sebagai pelengkap Perintah Garis Miring, pilih awalannya, dan terapkan izin dari Discord pada perintah itu."
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

## Awalan nonaktif (default) {#disabled}

Secara default, RaidProtect hanya memakai Perintah Garis Miring (`/`). Ini menjamin penggunaan yang intuitif dan konsisten dengan standar Discord.

## Perintah lewat pesan (opsional) {#activated}

Jika kamu lebih suka mengetik beberapa perintah di dalam pesan, pilih sebuah awalan, misalnya `?`. Perintah-perintah ini lalu bisa dipakai dengan awalan tersebut:

- [`?raidmode`](../features/raid-mode.md) dan [`?joinlock`](../features/join-lock.mdx)
- [`?ban`](../features/moderation.mdx#ban), [`?tempban`](../features/moderation.mdx#tempban), [`?softban`](../features/moderation.mdx#softban), dan [`?unban`](../features/moderation.mdx#unban)
- [`?kick`](../features/moderation.mdx#kick)
- [`?mute` | `?timeout` | `?tempmute`](../features/moderation.mdx#timeout) dan [`?unmute` | `?untimeout` | `?untempmute`](../features/moderation.mdx#untimeout)
- [`?jail`](../features/moderation.mdx#jail), [`?tempjail`](../features/moderation.mdx#tempjail), dan [`?unjail`](../features/moderation.mdx#unjail)
- [`?warn`](../features/moderation.mdx#warn)
- [`?slowmode` | `?slow`](../features/moderation.mdx#slowmode)
- [`?lock`](../features/channel-lock.md#lock) dan [`?unlock`](../features/channel-lock.md#unlock)
- [`?clear` | `?clean`](../features/moderation.mdx#clear)
- [`?nick` | `?nickname` | `?rename` | `?setnick`](../features/moderation.mdx#nick)
- [`?userinfo` | `?ui`](../features/utilities.mdx#userinfo), [`?serverinfo` | `?ginfo`](../features/utilities.mdx#serverinfo), dan [`?inviteinfo` | `?ii`](../features/utilities.mdx#inviteinfo)

## 💬 Memilih awalan {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Di tab “**Umum**”, klik “**Ubah**” di samping “**Perintah lewat pesan**”.
3. Pilih awalan dari daftar (`?`, `!`, `>`, atau `$`), atau ketik awalanmu sendiri di “**Awalan kustom**” (maksimal tiga karakter, diutamakan di atas daftar). Pilih “**Nonaktif**” untuk mematikan perintah lewat pesan.
4. Centang “**Hapus saat dipanggil**” jika kamu ingin RaidProtect menghapus pesan berisi perintah begitu selesai membacanya.

<SettingsModal name="prefix" />

:::note
Perintah Garis Miring (`/`) tetap tersedia meski ada awalan.
Hindari awalan yang sudah dipakai bot lain agar perintah tidak bentrok.
:::

## 🔒 Menerapkan izin perintah {#permissions}

Izin perintah RaidProtect diatur di Discord: **Pengaturan Server → Integrasi → RaidProtect**. Di sana kamu bisa mengizinkan atau melarang setiap perintah per peran, anggota, atau kanal. Discord hanya menerapkannya pada Perintah Garis Miring.

Agar izin itu juga berlaku untuk perintah lewat pesan dan sanksi yang ditawarkan menu “**Beri sanksi**” (klik kanan pada anggota):

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Di tab “**Umum**”, klik “**Ubah**” di samping “**Izin**”.
3. Centang “**Terapkan izin integrasi**”.

<SettingsModal name="permissions" />

Anggota yang diizinkan memakai `/ban` lalu bisa mem-ban lewat menu “**Beri sanksi**”, dan anggota yang dilarang memakai `/ban` tidak akan lagi bisa memakai `?ban`. Opsi ini nonaktif secara default.

:::warning
Menu **Integrasi** di Discord hanya tersedia di aplikasi PC dan Web, tidak di ponsel.
:::
