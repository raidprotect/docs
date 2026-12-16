---
title: Gambar penipuan
description: "ScamLens, anti-penipuan RaidProtect, mendeteksi dan menghapus otomatis gambar penipuan di server Discord kamu. Aktif secara default, tanpa konfigurasi."
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

RaidProtect otomatis melindungi servermu dari **gambar penipuan** (penipuan kripto, giveaway palsu, promosi kasino palsu). Perlindungan ini bernama **ScamLens**: ia menganalisis gambar yang diposting, menghapus yang termasuk penipuan yang sudah dikenal, dan menyanksi akun di balik pesan itu (sering kali [akun yang diretas](/id/learn/token-grabber)).

<AntiScamMockup />

:::tip Tidak perlu konfigurasi
ScamLens **aktif secara default begitu RaidProtect masuk ke servermu**. Kamu langsung terlindungi, tanpa mengatur apa pun.
:::

## ❓ Bagaimana cara kerjanya? {#working}

ScamLens membandingkan setiap gambar yang diposting dengan penipuan yang sudah dikenal, termasuk gambar yang ditambahkan ke pesan lewat pengeditan: gambar itu dianalisis seperti gambar pada pesan baru. Teks pesan tidak dipakai untuk mengenali penipuan. Teks hanya dipakai untuk menemukan salinan pesan penipuan yang sudah diedit: teks yang sama yang diposting oleh penulis yang sama di kanal lain dihapus bersamanya.

Tergantung kecocokan yang ditemukan:

- **Kecocokan pasti:** pesan **dihapus** seketika dan penulisnya **disanksi**. Log sanksi menyebutkan kanal yang terkena.
- **Kecocokan belum pasti:** pesan dihapus **sebagai pencegahan**, tanpa sanksi. Pesan yang dihapus dengan cara ini dari anggota yang sama membentuk satu **insiden**, yang dijelaskan dalam satu log moderasi: log dikirim satu menit setelah pesan pertama, kecuali anggota sudah disanksi sebelumnya, lalu dilengkapi setiap ada pesan baru (kanal yang terdampak, gambar yang disembunyikan sebagai spoiler). Tombol “**Beri sanksi**” dan “**Abaikan**” membiarkan timmu memutuskan, dengan izin `Timeout Anggota`. Jika ScamLens mengonfirmasi penipuan dalam 15 menit setelah pesan terakhir, sanksi diterapkan sendiri dan dicatat di log.
- **Penipuan dikonfirmasi belakangan:** RaidProtect menghapus pesan tetapi tidak menyanksi sendiri. Sebuah kartu di log moderasimu menunjukkan sanksi yang direncanakan, dengan tombol “**Beri sanksi**” dan “**Abaikan**”. Izin `Timeout Anggota` diperlukan untuk memutuskan. Lewat 24 jam setelah pengiriman, tidak ada kartu yang dikirim.

Alasan sanksinya adalah "Penipuan (gambar kripto) terdeteksi". Di server [Premium](/id/premium), anggota yang disanksi juga menerima DM.

ScamLens hanya menangani **gambar**. Jenis spam lain ditangani oleh [Anti-spam](./anti-spam.mdx) dan [HoneyPot](./honeypot.md).

## 🔧 Mengatur ScamLens {#config}

ScamLens diatur di modul **Automod** pada tab "**Perlindungan**", di layar "**Filter gambar**".

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**Automod**".
4. Klik "**Atur**" di samping "**Gambar**".

<Settings start="imageFilter" />

### Mengaktifkan atau menonaktifkan ScamLens {#toggle}

Di layar "**Filter gambar**", klik "**Nonaktifkan**" (atau "**Aktifkan**") di kanan atas. Setiap perubahan dicatat di log-mu.

### Memilih sanksi dan durasinya {#sanction}

Di pemilih "**Sanksi yang diterapkan**", pilih:
- "**Default**": sanksi [HoneyPot](./honeypot.md#sanction)-mu kalau aktif, kalau tidak, timeout;
- atau sanksi tertentu: Ban, Softban, Jail, Kick, Mute, Timeout, atau Peringatan.

Di pemilih "**Durasi sanksi**", pilih 5 menit, 1 jam, 1 hari, atau "**Nilai kustom**" (misalnya `30m`, `2h`, `7d`). Opsi "**Default**" mengikuti durasi HoneyPot-mu kalau aktif, kalau tidak, **1 hari**. Durasi yang dipilih di sini khusus ScamLens, terpisah dari Anti-spam dan HoneyPot. Durasi ini juga berlaku untuk sanksi yang datang belakangan.

:::info
- **Jail** atau **Mute** tanpa peran yang diatur menjadi **Timeout**.
- Pesan publik yang mengumumkan sanksi mengikuti pengaturan "**Pesan sanksi publik**" dari [Anti-spam](./anti-spam.mdx#public-message), yang bisa dinonaktifkan di Premium.
:::

## 🗂️ Katalog gambar <span className="badge-premium">Premium</span> {#catalog}

Selain katalog global "Crypto Scam" yang kami kelola dan berlaku di semua server, server [Premium](/id/premium) bisa memblokir **gambar mereka sendiri**, apa pun isinya: tangkapan layar Nitro palsu, visual penipuan yang menargetkan komunitasmu, gambar yang dilarang di servermu...

**Batas:** 2 daftar per server, 10 gambar per pengiriman.

### Membuat daftar {#lists}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**Automod**".
4. Klik "**Atur**" di samping "**Gambar**".
5. Di "**Katalog gambar**", klik "**Buat daftar**" dan beri nama.
6. Pilih "**Kanal verifikasi**" untuk daftar itu.
7. Klik "**Tambah gambar**" dan kirim hingga 10 gambar. Hasilnya menunjukkan gambar yang ditambahkan, varian yang dikaitkan, duplikat yang diabaikan, dan gambar yang ditolak.

Gambar dalam daftar dihapus begitu muncul lagi di servermu, dan penulisnya menerima sanksi yang dipilih di atas, atau sanksi daftar kalau kamu memberinya satu (lihat di bawah). Alasan sanksi menyebut nama daftarnya ("Gambar dari daftar “_nama_”"). Tanpa sanksi, penghapusan dicatat di log moderasimu, beserta kanal dan daftarnya.

### Sanksi sebuah daftar {#list-sanction}

Setiap daftar punya layarnya sendiri. Klik "**Atur**" di samping daftar, lalu pilih "**Sanksi daftar ini**" dan, kalau perlu, durasinya. "**Sama seperti filter**" (default) mempertahankan sanksi filter Gambar.

### Menghapus daftar {#delete-list}

Di layar daftar, "**Hapus daftar**" menghapusnya setelah konfirmasi: gambar referensinya tidak lagi terdeteksi dan sanksi khususnya hilang. Sanksi yang sudah dijatuhkan tetap ada. Tindakan ini permanen. Daftar yang dibuat saat Premium tetap bisa dihapus meski langganan sudah berakhir.

### Kanal verifikasi {#review}

Saat sebuah gambar mirip dengan gambar di daftarmu tanpa kecocokan pasti, kami menandainya di **kanal verifikasi** daftar itu ("Verifikasi diperlukan: daftar ..."), dengan dua tombol:
- "**Konfirmasi, ini dilarang**": gambar masuk ke katalog, pesan dihapus, dan penulisnya disanksi;
- "**Tolak, ini aman**": gambar ini tidak akan memicu verifikasi lagi.

Untuk memutuskan, dibutuhkan izin `Kelola Server`. Tanpa kanal verifikasi, kecocokan yang belum pasti tetap diam.

## 📊 Transparansi {#reports}

Setiap penipuan yang diblokir ScamLens:

- muncul di [rekap Transparansi](./transparency.md#recaps) servermu ("X penipuan diblokir oleh ScamLens");
- dihitung di penghitung akun yang ditandai milik [HoneyPot](./honeypot.md);
- ikut memperkuat perlindungan **semua server** yang memakai RaidProtect.

### Laporan bulanan kami {#recaps}

Setiap bulan, kami menerbitkan **[Cuaca Ancaman](/blog/tags/threats)**, tinjauan publik atas aktivitas ScamLens. Angka kumulatif sejak [peluncuran pada 14 Februari 2026](/blog/scamlens-early-activation), di seluruh server yang dilindungi RaidProtect:

| Laporan | Gambar penipuan yang dihapus | Akun yang diretas teridentifikasi |
|---|---|---|
| [Rekap 1 bulan](/blog/scamlens-1-month-recap) *(Maret 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mei 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Pertanyaan yang sering diajukan {#faq}

### Apakah ScamLens perlu diatur?

Tidak. ScamLens aktif secara default begitu RaidProtect masuk ke servermu. Kamu langsung terlindungi, tanpa mengatur apa pun.

### Apakah ScamLens memblokir hal lain selain gambar?

Tidak, ScamLens hanya menangani gambar. Secara default, ia memblokir gambar penipuan yang sudah dikenal. Server Premium juga bisa menambahkan gambar mereka sendiri lewat katalog gambar. Jenis spam lain ditangani oleh [Anti-spam](./anti-spam.mdx) dan [HoneyPot](./honeypot.md).

### Sanksi apa yang diterapkan pada gambar penipuan?

Secara default, ScamLens menerapkan sanksi dan durasi [HoneyPot](./honeypot.md#sanction)-mu, atau Timeout selama satu hari kalau HoneyPot tidak diaktifkan. Kamu bisa memilih sanksi dan durasi lain di /settings, tab Perlindungan, modul Automod, layar Filter gambar.

### Bagaimana cara menonaktifkan ScamLens?

Di /settings, tab Perlindungan, klik "Atur" di samping Automod, lalu di samping Gambar, dan gunakan sakelar di kanan atas layar Filter gambar.
