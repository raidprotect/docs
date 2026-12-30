---
title: "Log Discord: pantau semua yang terjadi di server"
heading: "Log: lihat siapa melakukan apa di server kamu"
sidebar_label: Log server
description: "Cari tahu siapa yang menghapus pesan, membuat kanal, atau mengubah peran di server Discord kamu: log RaidProtect mencatat setiap tindakan beserta pelakunya."
keywords: ["riwayat pesan", "pesan dihapus", "pesan diedit", "log", "siapa yang hapus", "pantau", "voice channel"]
---

import LogsMockup from '@site/src/components/DiscordMessage/mockups/logs';

Sebuah pesan hilang, nama kanal berubah, seorang anggota kehilangan perannya: siapa yang melakukannya? **Log server** RaidProtect menyimpan jejak apa yang terjadi di server Discord kamu: siapa yang membuat kanal, mengubah peran, menghapus pesan, atau memutus anggota dari kanal suara. Setiap log diawali dengan pelakunya (« @modo membuat kanal #umum. ») dan menunjukkan kondisi sebelum dan sesudah sebuah perubahan.

<LogsMockup count={2} />

<InBrief>

- <BotIcon name="Logs" />**Fungsinya:** mengetahui siapa melakukan apa, dan kapan, di servermu.
- <BotIcon name="ChannelText" />**Cara pengelompokannya:** log dibagi dalam 5 keluarga, dan kamu memilih satu kanal untuk tiap keluarga.
- <BotIcon name="Settings" />**Pengaturannya di:** <SettingsPath to={['Moderasi', 'Log server']} />

</InBrief>

## <BotIcon name="Settings" />Mengatur log {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Moderasi**”.
3. Klik “**Atur**” di samping “**Log server**”.
4. Pilih kanal untuk setiap keluarga. [Format log](#format) diatur di bagian atas layar yang sama.

Setiap keluarga mencakup beberapa jenis log. Buka sebuah keluarga untuk mengaturnya satu per satu, dengan dua daftar:

- **Jenis yang dikirim**: hilangkan centang sebuah jenis agar tidak dikirim ke mana pun.
- **Jenis di kanal lain**: beri kanal tersendiri untuk sebuah jenis. Jenis tanpa kanal tersendiri mengikuti kanal keluarganya.

Kamu bisa memakai **3 kanal log berbeda**, atau **15** dengan <PremiumTag />. Tanpa Premium, hanya 3 kanal pertama yang menerima log: kanal lainnya dijeda dan pengaturannya tetap disimpan.

Log RaidProtect sendiri (kanal “**Umum**”, “**Moderasi**”, dan “**Captcha**”) diatur terpisah, di <SettingsPath to={['Utilitas', 'Log RaidProtect']} />. Penjelasannya ada di [log moderasi](./moderation.mdx#logs).

## <BotIcon name="Filter" />Keluarga log {#families}

| Keluarga | Yang dicatat |
| --- | --- |
| **Teknis (server, kanal, dan peran)** | **Server:** perubahannya.<br />**Kanal:** kategori, kanal, kanal suara, dan thread yang dibuat, diubah, atau dihapus, termasuk izinnya. Thread yang diikuti, ditinggalkan, atau yang anggotanya dikeluarkan. Urutan kanal yang baru, beserta kanal yang dipindahkan (maksimal 15).<br />**Peran dan webhook:** perubahannya, dan urutan peran yang baru.<br />**Bot dan integrasi:** bot yang ditambahkan atau dicabut beserta perannya, integrasi.<br />**AutoMod Discord:** aturannya, beserta kata dan ekspresi yang ditambahkan atau dihapus.<br />**Acara terjadwal:** perubahannya, dan anggota yang tertarik <PremiumTag />. |
| **Anggota** | Kedatangan (dengan usia akun) dan kepergian (dengan tanggal bergabung dan peran), undangan yang dibuat atau dihapus, aturan yang disetujui, peran yang ditambahkan atau dicabut, nama panggilan, avatar, anggota tidak aktif yang dikeluarkan, dan boost. |
| **Pesan** | Pesan yang dihapus, beserta siapa yang menghapusnya, pesan yang diedit, penghapusan massal, pesan yang disematkan atau dilepas sematannya. |
| **Suara** <PremiumTag /> | Kedatangan, kepergian dengan durasi sesi, perpindahan kanal, mikrofon, suara, kamera, dan berbagi layar. Tindakan staf (mute, deafen, memindahkan, memutus) dicatat terpisah, beserta pelakunya. Konferensi yang dimulai, diubah, atau berakhir, dan anggota yang berbicara atau mengangkat tangan. |
| **Emoji dan reaksi** | Emoji, stiker, dan suara soundboard yang dibuat, diubah, atau dihapus. Gambar emoji tampil di samping log saat dibuat atau diubah. Reaksi yang ditambahkan atau dihapus <PremiumTag /> tidak dicentang secara default. |

### Apa yang ditampilkan sebuah log {#content}

Pesan yang diedit menampilkan kondisi sebelum dan sesudah. Untuk pesan yang panjang, hanya baris yang berubah yang ditampilkan.

Anggota yang di-mention dalam log ditampilkan dengan namanya, bahkan jika mereka tidak bisa melihat kanal log atau baru saja keluar dari server. Mereka tidak pernah menerima notifikasi. Undangan ditampilkan sebagai kode, bukan tautan yang bisa diklik.

Jika pelaku sebuah tindakan memberikan **alasan** (terlihat di log audit Discord), alasan itu muncul di log.

### Pesan yang dihapus oleh RaidProtect {#raidprotect-deletions}

Pesan yang dihapus oleh RaidProtect sendiri (anti-spam, HoneyPot, anti-penipuan, `/clear`) tetap berada di log modul yang bersangkutan, tanpa duplikat. Saat RaidProtect menghapus pesan tanpa sanksi, misalnya selama [jeda sebelum sanksi HoneyPot](./honeypot.md#grace), log pesan yang dihapus diakhiri dengan penyebabnya: `Honeypot (tenggang waktu sebelum sanksi)`.

## <BotIcon name="Custom" />Format log {#format}

Pilih format di “**Format log**”, di bagian atas layar log server.

| Format | Tampilan |
| --- | --- |
| **Default** | Waktu, ikon, sebutan beserta namanya, lalu detail. |
| **Embed** | Satu kotak berwarna per log, dengan judul dan detailnya. |
| **Compact** <PremiumTag /> | Satu baris per log: waktu, ikon, dan sebutan. |

<LogsMockup format="default" count={1} />

<LogsMockup format="compact" />

Server yang kehilangan Premium kembali ke format Default. Pilihannya tetap disimpan untuk saat Premium kembali.

## <BotIcon name="Search" />Tombol log {#buttons}

Tergantung jenis log, tombol tertentu tampil di bawahnya:

| Tombol | Fungsinya |
| --- | --- |
| “**Lihat kanal**”, “**Lihat pesan**”, “**Lihat acara**”, “**Lihat emoji**” | Tautan ke elemen yang bersangkutan. |
| “**Peran**” | Membuka profil [`/roleinfo`](./utilities.mdx#roleinfo) peran tersebut. |
| “**Kanal**” | Membuka profil [`/channel info`](./utilities.mdx#channel-info) kanal atau thread. |
| “**Emoji**” | Membuka profil [`/emojis info`](./utilities.mdx#emojis-info) emoji tersebut. |
| “**Info anggota**” | Membuka profil moderasi anggota ([`/modview`](./moderation.mdx)) di sebuah jendela. Kamu harus punya akses ke perintah `/modview`. |

Jendela “**Info anggota**” memuat teks dari profil tersebut. Untuk menerima seluruh profil di chat, lengkap dengan tombolnya, centang “**Kirimkan lembar lengkap beserta aksinya kepadaku**” di bagian bawah jendela.

## <BotIcon name="Time" />Pesan di memori {#cache}

Agar isi pesan yang dihapus bisa ditemukan kembali, RaidProtect menyimpan pesan terbaru di memori: **30 menit** di versi gratis, **24 jam** dengan [Premium](/premium). Untuk itu, aktifkan [cache pesan](./utilities.mdx#message-cache) di tab “**Utilitas**”. Cache sudah aktif jika [anti-spam](./anti-spam.mdx) atau [laporan](./reports.md) aktif. Di luar batas itu, log menyebutkan bahwa isinya tidak disimpan. Durasi yang sama berlaku untuk [`/snipe`](./moderation.mdx#snipe), bagian snipe di `/modview`, dan kotak “**Pesan di server**” pada [laporan](./reports.md).

Dengan <PremiumTag />, lampiran pesan yang dihapus juga disalin ke log: 10 MB per file, 100 MB per server. Yang paling lama diganti lebih dulu.

## Pertanyaan umum {#faq}

### Bagaimana cara tahu siapa yang menghapus pesan di Discord?

Di [log server](#config), pilih sebuah kanal untuk keluarga “**Pesan**”. Setiap pesan yang dihapus dicatat di sana, beserta orang yang menghapusnya. Isinya ditampilkan jika [cache pesan](#cache) aktif dan pesannya berumur kurang dari 30 menit, atau kurang dari 24 jam dengan [Premium](/premium).

### Bagaimana cara mengaktifkan log di server Discord?

Jalankan `/settings`, buka tab “**Moderasi**”, lalu klik “**Atur**” di samping “**Log server**”. Setelah itu pilih sebuah kanal untuk setiap keluarga log.

### Kenapa isi pesan yang dihapus tidak muncul di log?

Entah [cache pesan](#cache) nonaktif, entah pesannya terlalu lama: RaidProtect menyimpannya 30 menit, atau 24 jam dengan [Premium](/premium). Log lalu menyebutkan bahwa isinya tidak disimpan.

### Bagaimana cara tahu siapa yang memutus anggota dari kanal suara?

Keluarga “**Suara**”, khusus [Premium](/premium), mencatat tindakan staf beserta pelakunya: mute, deafen, memindahkan, atau memutus anggota.

### Apakah log Discord RaidProtect gratis?

Ya, dengan 3 kanal log berbeda dan 30 menit pesan di memori. [Premium](/premium) menaikkannya menjadi 15 kanal dan 24 jam, serta menambahkan log suara, reaksi, format Compact, dan salinan lampiran yang dihapus.
