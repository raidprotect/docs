---
title: Log server
description: "Log RaidProtect mencatat semua yang terjadi di server Discord kamu: kanal, peran, anggota, pesan, suara, emoji, dan reaksi, lengkap dengan pelaku setiap tindakan."
---

**Log server** menyimpan jejak apa yang terjadi di servermu: siapa yang membuat kanal, mengubah peran, menghapus pesan, atau memutus anggota dari kanal suara. Setiap log diawali dengan pelakunya (“@mod membuat kanal #umum.”) dan menampilkan kondisi sebelum dan sesudah perubahan.

## ⚙️ Mengatur log {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Moderasi**”.
3. Klik “**Atur**” di samping “**Log server**”.
4. Pilih kanal untuk setiap keluarga. [Format log](#format) diatur di bagian atas layar yang sama.

Buka sebuah keluarga untuk mengatur jenisnya, dengan dua daftar:

- **Jenis yang dikirim**: hilangkan centang sebuah jenis agar tidak dikirim ke mana pun.
- **Jenis di kanal lain**: beri kanal tersendiri untuk sebuah jenis. Jenis tanpa kanal tersendiri mengikuti kanal keluarganya.

**Batas:** 3 kanal log berbeda di versi gratis, 15 dengan [Premium](/id/premium). Tanpa Premium, hanya 3 kanal pertama yang menerima log: kanal lainnya dijeda dan pengaturannya tetap disimpan.

Log RaidProtect sendiri (kanal “**Umum**”, “**Moderasi**”, dan “**Captcha**”) diatur terpisah, di tab “**Utilitas**” > “**Log RaidProtect**”: lihat [log moderasi](./moderation.mdx#logs).

## 📚 Keluarga log {#families}

| Keluarga | Yang dicatat |
| --- | --- |
| **Teknis (server, kanal, dan peran)** | Perubahan server. Kategori, kanal, kanal suara, dan utas yang dibuat, diubah, dihapus, diikuti, ditinggalkan, atau yang anggotanya dikeluarkan, termasuk izin, serta urutan baru kanal (beserta kanal yang dipindahkan, paling banyak 15). Peran (dan urutan barunya) dan webhook. Bot yang ditambahkan atau dicabut beserta perannya, integrasi, aturan AutoMod Discord (dengan kata dan ekspresi yang ditambahkan atau dihapus), dan acara terjadwal. Anggota yang tertarik pada sebuah acara hanya tersedia untuk [Premium](/id/premium). |
| **Anggota** | Kedatangan (dengan usia akun) dan kepergian (dengan tanggal bergabung dan peran), undangan yang dibuat atau dihapus, aturan yang disetujui, peran yang ditambahkan atau dicabut, nama panggilan, avatar, anggota tidak aktif yang dikeluarkan, dan boost. |
| **Pesan** | Pesan yang dihapus, beserta siapa yang menghapusnya, pesan yang diedit, penghapusan massal, pesan yang disematkan atau dilepas sematannya. |
| **Suara** <span className="badge-premium">Premium</span> | Kedatangan, kepergian dengan durasi sesi, perpindahan kanal, mikrofon, suara, kamera, dan berbagi layar. Tindakan staf (membisukan, menulikan, memindahkan, memutus) dicatat terpisah, lengkap dengan pelakunya. Stage yang dimulai, diubah, atau diakhiri, serta anggota yang mulai berbicara atau mengangkat tangan. |
| **Emoji dan reaksi** | Emoji, stiker, dan suara soundboard yang dibuat, diubah, atau dihapus. Gambar emoji ditampilkan di samping log saat emoji dibuat atau diubah. Reaksi yang ditambahkan atau dicabut hanya tersedia untuk [Premium](/id/premium) dan tidak dicentang secara default. |

Pesan yang diedit menampilkan kondisi sebelum dan sesudah. Untuk pesan yang panjang, hanya baris yang berubah yang ditampilkan.

Anggota yang di-mention dalam log ditampilkan dengan namanya, bahkan jika mereka tidak bisa melihat kanal log atau baru saja keluar dari server. Mereka tidak pernah menerima notifikasi. Undangan ditampilkan sebagai kode, bukan tautan yang bisa diklik.

Jika pelaku tindakan memberikan **alasan** (terlihat di log audit Discord), alasan itu muncul di log. Log yang berkaitan dengan peran memiliki tombol “**Peran**” yang membuka lembar [`/roleinfo`](./utilities.mdx#roleinfo)-nya, log yang berkaitan dengan kanal atau utas memiliki tombol “**Kanal**” menuju [`/channel info`](./utilities.mdx#channel-info), dan log yang berkaitan dengan emoji memiliki tombol “**Emoji**” menuju [`/emojis info`](./utilities.mdx#emojis-info).

Pesan yang dihapus oleh RaidProtect sendiri (anti-spam, HoneyPot, anti-penipuan, `/clear`) tetap berada di log modul yang bersangkutan, tanpa duplikat. Saat RaidProtect menghapus pesan tanpa sanksi, misalnya selama [jeda sebelum sanksi HoneyPot](./honeypot.md#grace), log pesan yang dihapus diakhiri dengan penyebabnya: `Honeypot (tenggang waktu sebelum sanksi)`.

## 🎨 Format log {#format}

Pilih format di “**Format log**”, di bagian atas layar log server.

| Format | Tampilan |
| --- | --- |
| **Default** | Waktu, ikon, sebutan beserta namanya, lalu detail. |
| **Embed** | Satu kotak berwarna per log, dengan judul dan detailnya. |
| **Ringkas** <span className="badge-premium">Premium</span> | Satu baris per log: waktu, ikon, dan sebutan. |

Server yang kehilangan Premium kembali ke format Default. Pilihannya tetap disimpan untuk saat Premium kembali.

## 🔘 Tombol log {#buttons}

Tergantung jenis log, tombol akan dilampirkan: “**Lihat kanal**”, “**Lihat pesan**”, “**Lihat acara**”, “**Lihat emoji**” (tautan), dan “**Info anggota**”. “**Info anggota**” membuka lembar moderasi anggota ([`/modview`](./moderation.mdx)) di jendela yang memakai teks lembar itu; kotak centang “**Kirimkan lembar lengkap beserta aksinya kepadaku**” di bagian bawah jendela mengirim kembali seluruh lembar ke chat, lengkap dengan tombolnya. Kamu harus punya akses ke perintah `/modview`.

## 💾 Pesan dalam memori {#cache}

Untuk menemukan isi pesan yang dihapus, RaidProtect menyimpan pesan terbaru di memori: **30 menit** di versi gratis, **24 jam** dengan [Premium](/id/premium). Setelah itu, log menyatakan bahwa isinya tidak tersimpan. Jangka waktu yang sama berlaku untuk [`/snipe`](./moderation.mdx#snipe), bagian snipe di `/modview`, dan kotak centang “**Pesan di server**” pada [laporan](./reports.md).

Dengan Premium, lampiran pesan yang dihapus juga disalin ke log (10 MB per file, 100 MB per server, yang terlama diganti lebih dulu).
