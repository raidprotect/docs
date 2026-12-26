---
title: "Slowmode otomatis Discord: perlambat kanal"
heading: "Slowmode preventif: perlambat kanal yang ramai"
sidebar_label: Slowmode preventif
description: "Slowmode preventif mengatur sendiri mode lambat kanal Discord kamu: naik saat pesan datang terlalu cepat, turun lagi saat suasana tenang."
keywords: ["slowmode", "mode lambat", "perlambat chat", "kebanyakan pesan", "chat terlalu cepat"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Pengumuman, live, lonjakan anggota baru, atau awal sebuah [raid](/learn/discord-raid), dan kanal bergulir terlalu cepat untuk dibaca. **Slowmode preventif** RaidProtect lalu menyesuaikan [mode lambat](./moderation.mdx#slowmode) kanal Discord kamu secara otomatis: naik saat kanal ramai dan turun saat kembali tenang. Moderator tidak perlu lagi mengaturnya secara manual.

<PremiumCard only />

<InBrief>

- <BotIcon name="Time" />**Fungsinya:** menjaga kanal tetap terbaca saat banyak pesan masuk, tanpa menyanksi siapa pun.
- <BotIcon name="Filter" />**Default:** 30 pesan per menit, dengan mode lambat antara 0 detik dan 2 menit.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Perlindungan', 'Slowmode preventif']} />

</InBrief>

## <BotIcon name="Time" />Bagaimana cara kerja slowmode preventif? {#working}

Mode lambat yang tetap mengganggu semua orang saat kanal tenang, dan bisa tidak cukup saat kanal ramai. Karena itu RaidProtect menyesuaikannya dengan jumlah pesan yang benar-benar dikirim.

1. **Kamu menetapkan laju.** Untuk setiap kanal yang diatur, kamu memilih berapa pesan per menit yang boleh masuk (default 30).
2. **Mode lambat naik.** Begitu kanal melewati laju itu, kami langsung menaikkan jeda antara dua pesan dari anggota yang sama.
3. **Mode lambat turun.** Saat kanal kembali tenang, mode lambat perlahan turun ke nilai minimum.

Mode lambat selalu berada di antara **slowmode minimum** dan **slowmode maksimum** yang kamu tetapkan untuk kanal. Di log audit Discord, setiap perubahan memakai alasan "Slowmode otomatis".

## <BotIcon name="Settings" />Mengatur slowmode preventif {#config}

### Menambahkan kanal yang diatur {#add}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Perlindungan**”.
3. Klik “**Atur**” di samping “**Slowmode preventif**”.
4. Klik “**Tambah**” di samping slot yang kosong.
5. Pilih kanalnya: teks, pengumuman, suara, atau panggung.

<Settings start="slowmode" />

Kamu bisa mengatur **6 kanal** per server. Untuk kanal suara, mode lambat berlaku pada kanal teks bawaannya.

:::warning Izin yang diperlukan
RaidProtect harus memiliki izin `Kelola Kanal` di setiap kanal yang diatur.
:::

### Mengatur sebuah kanal {#channel}

<SettingsPath to={['Perlindungan', 'Slowmode preventif']} />

Klik “**Ubah**” di samping kanal, lalu pilih “**Laju pesan**”, “**Slowmode minimum**”, dan “**Slowmode maksimum**”.

<Settings start="slowmodeChannel" />

| Pengaturan | Nilai yang tersedia | Default |
|---|---|---|
| **Laju pesan** | 5 sampai 120 pesan per menit | 30 pesan / mnt |
| **Slowmode minimum** | 0 sampai 10 detik | 0 detik (tanpa minimum) |
| **Slowmode maksimum** | 5 detik sampai 10 menit | 2 menit |

Untuk nilai yang tidak ada di daftar, klik “**Kustomisasi**” dan masukkan nilaimu sendiri (misalnya `40` pesan per menit, minimum `0s`, maksimum `2m 30s`). Mode lambat tidak bisa melebihi 6 jam, batas dari Discord.

<SettingsModal name="slowmodeCustom" />

Dari layar sebuah kanal, kamu juga bisa:

- **menghentikan atau melanjutkan pengaturan** dengan sakelar di kanan atas. Menghentikannya mengembalikan mode lambat kanal ke 0;
- **menyalin pengaturan ini** ke semua kanal yang diatur dengan “**Terapkan ke semua kanal yang diatur**”;
- **mengosongkan slot** dengan “**Hapus**”.

## <BotIcon name="ChannelText" />Mengatur mode lambat manual dengan /slowmode {#manual}

Jika moderator memakai [perintah `/slowmode`](./moderation.mdx#slowmode) pada kanal yang diatur, nilainya diterapkan dan **pengaturan otomatis dinonaktifkan** untuk kanal itu. Sebuah pesan memberi tahunya. Untuk melanjutkannya, aktifkan lagi dari layar kanal di `/settings`.

## Pertanyaan umum {#faq}

### Bagaimana cara memasang slowmode otomatis di Discord?

Dengan server [Premium](/premium), buka `/settings`, tab “**Perlindungan**”, lalu “**Slowmode preventif**”, dan [tambahkan kanal](#add). RaidProtect lalu menyesuaikan mode lambat sesuai jumlah pesan per menit.

### Apakah slowmode preventif gratis?

Tidak, khusus untuk server [Premium](/premium). [Perintah `/slowmode`](./moderation.mdx#slowmode), yang mengatur mode lambat kanal secara manual, tidak termasuk.

### Berapa durasi maksimum slowmode di Discord?

6 jam antara dua pesan: itu batas dari Discord. Dengan slowmode preventif, kamu memilih maksimum setiap kanal, default 2 menit.

### Apa bedanya slowmode preventif dengan anti-spam?

[Anti-spam](./anti-spam.mdx) menyanksi anggota yang melakukan spam. Slowmode preventif tidak menyanksi siapa pun: ia memperlambat seluruh kanal saat laju pesan keseluruhan terlalu tinggi, agar diskusi tetap terbaca.

### Berapa banyak kanal yang bisa diatur?

Hingga 6 kanal per server, masing-masing dengan laju pesan, minimum, dan maksimumnya sendiri.

### Apa yang terjadi jika saya mengatur mode lambat secara manual?

Perintah `/slowmode` menerapkan nilaimu dan menonaktifkan pengaturan otomatis kanal itu. Kamu bisa mengaktifkannya lagi di `/settings`, tab “**Perlindungan**”, “**Slowmode preventif**”.
