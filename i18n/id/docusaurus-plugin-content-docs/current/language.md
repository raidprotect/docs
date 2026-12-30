---
title: "Ganti bahasa RaidProtect di server Discord"
sidebar_label: Bahasa
description: "Ganti bahasa RaidProtect di server Discord kamu: 30 bahasa, atau ikuti bahasa server kamu secara otomatis."
keywords: ["terjemahan", "bahasa Inggris", "bahasa Prancis", "ganti bahasa", "bahasa Indonesia"]
---

import { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect berbicara semua bahasa Discord. Kamu memilih bahasa yang dilihat anggotamu di pesan publiknya, atau membiarkannya mengikuti bahasa server.

- **Pesan publik** (log, captcha, laporan…): tampil dalam bahasa yang dipilih untuk server.
- **Pesan pribadi atau sementara**: tampil dalam bahasa orang yang memakai bot, yang bisa [memilihnya sendiri](#me).

## <BotIcon name="Settings" />Mengganti bahasa bot {#change}

1. Jalankan [perintah `/settings`](./setup.md#settings).
2. Di tab “**Umum**”, klik “**Ubah**” di samping “**Bahasa**”.
3. Pilih bahasa yang kamu inginkan, lalu konfirmasi. Bahasa beraksara Latin ada di daftar pertama, sisanya di daftar kedua, “**Bahasa lain**”.

<SettingsModal name="lang" />

Perubahan berlaku seketika dan muncul di log server.

### Mengikuti bahasa server {#follow}

Opsi pertama, “**Ikuti bahasa server**”, memakai bahasa utama yang ditetapkan di pengaturan Komunitas Discord. Ini adalah pengaturan default.

## <BotIcon name="User" />Memilih bahasa balasanmu {#me}

<Command name="/me" />

Secara default, RaidProtect membalasmu dalam bahasa aplikasi Discord-mu. Untuk menggantinya, jalankan `/me` lalu pilih bahasa dari daftar. Pilihan ini berlaku untuk balasanmu di semua server dan tidak mengubah apa pun bagi anggota lain.

Untuk kembali ke pengaturan awal, pilih “**Ikuti bahasa Discord**”.

## <BotIcon name="Language" />Bahasa yang tersedia {#supported}

| Daftar | Bahasa |
|---|---|
| **Aksara Latin** | Prancis, Inggris, Spanyol, Jerman, Portugis Brasil, Italia, Turki, Vietnam, Indonesia, Ceko, Denmark, Kroasia, Lituania, Hungaria, Belanda, Norwegia, Polandia, Rumania, Finlandia, Swedia |
| “**Bahasa lain**” | Jepang, Mandarin Sederhana, Mandarin Tradisional, Korea, Rusia, Ukraina, Bulgaria, Yunani, Hindi, Thai |

Anggota yang memakai bahasa Inggris Britania atau Spanyol Amerika Latin menerima bahasa Inggris atau Spanyol.

Ada bahasa yang belum tersedia? [Usulkan atau beri suara](https://suggestions.raidprotect.bot) untuk bahasa yang sudah diusulkan.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara mengganti RaidProtect ke bahasa Indonesia?

Di `/settings`, tab “**Umum**”, klik “**Ubah**” di samping “**Bahasa**”, lalu pilih bahasa Indonesia. Kamu juga bisa memilih bahasa saat instalasi, dengan `/setup`.

### Kenapa bot membalas saya dalam bahasa yang berbeda dari bahasa server?

Balasan pribadi atau sementara tampil dalam bahasa orang yang memakai bot, bukan bahasa server. Hanya pesan publik yang mengikuti bahasa yang dipilih di `/settings`. Untuk memilih bahasamu sendiri, jalankan [`/me`](#me).
