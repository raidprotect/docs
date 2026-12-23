---
title: Slowmode preventif
description: "Slowmode preventif dari RaidProtect menyesuaikan mode lambat kanal-kanal di server Discord kamu secara otomatis agar laju pesan tetap terbaca."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Slowmode preventif** dari RaidProtect, khusus untuk server [Premium](/id/premium), menyesuaikan [mode lambat](./moderation.mdx#slowmode) kanal-kanalmu secara otomatis untuk menjaga **laju pesan** per menit. Saat sebuah kanal mendadak ramai (pengumuman, siaran langsung, lonjakan anggota baru, awal [raid](/id/learn/discord-raid)), kami menaikkan mode lambat; saat kanal tenang, kami menurunkannya lagi. Moderatormu tidak perlu lagi memantau chat untuk mengaturnya secara manual.

<PremiumCard only />

## ❓ Bagaimana cara kerjanya? {#working}

- **Laju pesan**: untuk setiap kanal yang diatur, kamu memilih berapa pesan per menit yang boleh masuk (30 secara default). Jika melebihinya, mode lambat naik dengan sendirinya.
- **Batas**: mode lambat selalu berada di antara **slowmode minimum** dan **slowmode maksimum** yang kamu tetapkan untuk kanal itu.
- **Penyesuaian berkelanjutan**: kami menyesuaikan mode lambat dengan laju yang sebenarnya, dan langsung menaikkannya saat kanal mendadak ramai.
- **Penurunan bertahap**: saat kanal tenang, mode lambat turun sedikit demi sedikit menuju batas minimum.
- **Log audit**: setiap perubahan mencantumkan alasan “Slowmode otomatis”.

## 🛠️ Pengaturan slowmode preventif {#config}

### Menambahkan kanal yang diatur {#add}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Perlindungan**”.
3. Klik “**Atur**” di samping “**Slowmode preventif**”.
4. Klik “**Tambah**” di samping slot yang kosong.
5. Pilih kanalnya (kanal teks, pengumuman, suara, atau stage: mode lambat kanal suara mengatur kanal teks bawaannya).

<Settings start="slowmode" />

**Batas:** 6 kanal yang diatur per server.

:::warning Izin yang dibutuhkan
RaidProtect harus memiliki izin `Kelola Kanal` di setiap kanal yang diatur.
:::

### Mengatur sebuah kanal {#channel}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Perlindungan**”.
3. Klik “**Atur**” di samping “**Slowmode preventif**”.
4. Klik “**Ubah**” di samping kanal.
5. Pilih “**Laju pesan**”, “**Slowmode minimum**”, dan “**Slowmode maksimum**”.

<Settings start="slowmodeChannel" />

| Pengaturan | Nilai yang tersedia | Default |
|---|---|---|
| **Laju pesan** | 5 sampai 120 pesan per menit | 30 pesan / menit |
| **Slowmode minimum** | 0 sampai 10 detik | 0 detik (tanpa minimum) |
| **Slowmode maksimum** | 5 detik sampai 10 menit | 2 menit |

Untuk nilai yang tidak ada di daftar, klik “**Kustomisasi**” dan masukkan nilaimu sendiri (misalnya `40` pesan per menit, minimum `0s`, maksimum `2m 30s`). Mode lambat tidak bisa melebihi 6 jam, batas dari Discord.

<SettingsModal name="slowmodeCustom" />

Dari layar sebuah kanal, kamu juga bisa:
- menghentikan atau menjalankan kembali pengaturan otomatis dengan sakelar di kanan atas. Menghentikan pengaturan otomatis mengembalikan mode lambat kanal ke 0;
- mengklik “**Terapkan ke semua kanal yang diatur**” untuk menyalin pengaturan ini ke semua kanalmu yang diatur;
- mengklik “**Hapus**” untuk mengosongkan slot.

## 🕒 Slowmode preventif dan perintah /slowmode {#manual}

Jika seorang moderator memakai [perintah `/slowmode`](./moderation.mdx#slowmode) pada kanal yang diatur, nilai manualnya diterapkan dan **pengaturan otomatis dinonaktifkan** untuk kanal itu. Sebuah pesan menandainya. Untuk menjalankan kembali pengaturan otomatis, aktifkan lagi dari layar kanal di `/settings`.

## Pertanyaan umum {#faq}

### Apa bedanya slowmode preventif dengan anti-spam?

[Anti-spam](./anti-spam.mdx) menyanksi anggota yang melakukan spam. Slowmode preventif tidak menyanksi siapa pun: ia memperlambat seluruh kanal saat laju pesan keseluruhan terlalu tinggi, agar diskusi tetap terbaca.

### Berapa banyak kanal yang bisa diatur?

Hingga 6 kanal per server, masing-masing dengan laju pesan dan batasnya sendiri.

### Apakah slowmode preventif gratis?

Tidak, fitur ini khusus untuk server Premium.

### Apa yang terjadi jika aku mengatur mode lambat secara manual?

Perintah /slowmode menerapkan nilaimu dan menonaktifkan pengaturan otomatis kanal itu. Kamu bisa mengaktifkannya kembali di /settings, tab Perlindungan, Slowmode preventif.
