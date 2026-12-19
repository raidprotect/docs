---
title: Cadangan
description: "Cadangan RaidProtect menyimpan struktur server Discord kamu (kanal, peran, izin, pengaturan, emoji) dan memulihkannya dalam beberapa klik setelah raid atau kesalahan."
---

Sebuah **cadangan** menyimpan struktur servermu pada suatu saat: kategori, kanal, peran, izin kanal, pengaturan server, emoji, stiker, dan suara. Setelah raid, akun staf yang diretas, atau salah klik, kamu memulihkannya dari Discord: RaidProtect membuat ulang apa yang hilang, atau mengembalikan seluruh server seperti semula.

## ⚙️ Membuka cadangan {#open}

1. Jalankan perintah `/backup`, atau [perintah `/settings`](../setup.md#settings) lalu tab “**Utilitas**”.
2. Di `/settings`, klik “**Atur**” di samping “**Cadangan**”.

Menu ini menampilkan daftar cadangan server, dengan nama, tanggal, jumlah kanal dan peran, ID (seperti `b_4J3`), dan siapa yang membuatnya untuk setiap cadangan. Sebuah ikon muncul setelah nama cadangan jika server sudah berubah sejak saat itu. Menu ini juga menunjukkan [siapa yang bisa memulihkan](#access) dan [riwayat pemulihan](#history).

Membuat dan mengganti nama cadangan memerlukan izin “**Administrator**”. Menghapusnya hanya bisa dilakukan oleh mereka yang bisa [memulihkannya](#access).

## 💾 Membuat cadangan {#create}

1. Di `/backup`, klik “**Buat**”.
2. Beri nama, atau kosongkan kolomnya agar bernama “Cadangan”: tanggalnya selalu ditampilkan di sampingnya.

Sebuah cadangan disimpan sampai kamu menghapusnya.

**Batas:** 1 cadangan tanpa Premium, 5 dengan [Premium](/id/premium). Setelah batas tercapai, hapus sebuah cadangan untuk membuat yang lain.

| Disimpan dalam cadangan | Tidak disimpan |
| --- | --- |
| Kategori dan kanal, dengan izinnya (override) | Pesan |
| Peran, dengan izin dan urutannya | Anggota dan perannya |
| Pengaturan server (nama, notifikasi, kanal sistem…) | Kepemilikan server |
| Emoji, stiker, dan suara | File yang sudah tidak disimpan Discord |

RaidProtect tidak menyalin gambar: emoji, stiker, suara, atau ikon server kembali selama Discord masih menyimpan file aslinya. Jika tidak, hasil pemulihan akan menyebutkannya.

## 🔎 Detail sebuah cadangan {#card}

Klik “**Buka**” di samping sebuah cadangan untuk melihat tanggalnya, siapa yang membuatnya, dan isinya (kategori, kanal, peran).

Bagian “**Sejak cadangan ini**” menghitung apa yang berubah di server sejak itu: kanal dan peran yang dibuat, dihapus, atau diubah, pengaturan server yang diubah, urutan kanal atau peran yang berubah, emoji, stiker, dan suara yang diubah.

Tiga tombol:

- “**Pulihkan**” membuka [pratinjau pemulihan](#restore), dalam mode “**Buat ulang dan kembalikan**”. Anggota yang tidak bisa memulihkan melihat alasannya di atas cadangan, dan tombolnya nonaktif.
- “**Ubah nama**” mengganti namanya.
- “**Hapus**” menghapusnya, setelah konfirmasi. Cadangan yang dihapus tidak bisa dikembalikan. Hanya mereka yang bisa memulihkan yang memiliki tombol ini.

## ♻️ Memulihkan cadangan {#restore}

Pemulihan selalu dimulai dengan **pratinjau**: RaidProtect membandingkan server dengan cadangan dan mendaftar apa yang akan dilakukannya, tanpa mengubah apa pun.

### Tiga mode {#modes}

Pilih mode di menu “**Mode**” pada pratinjau:

| Mode | Yang dilakukan RaidProtect |
| --- | --- |
| **Buat ulang yang hilang** | Membuat ulang kategori, kanal, peran, emoji, stiker, dan suara yang dihapus. Tidak ada yang dihapus atau diganti namanya: apa yang dibuat setelah cadangan tetap ada. |
| **Buat ulang dan kembalikan** | Membuat ulang yang hilang dan mengembalikan yang ada seperti di cadangan: nama, izin, urutan kanal dan peran, pengaturan server. Tidak ada yang dihapus. |
| **Ganti server** | Menyamakan server dengan cadangan: membuat ulang yang hilang, mengembalikan yang diubah seperti semula, menghapus yang dibuat setelahnya, dan memulihkan urutan kanal dan peran. Ikon, banner, dan gambar server juga kembali. |

Untuk mengganti server, ketik ulang namanya, lalu klik “**Konfirmasi**”, atau “**Biarkan server apa adanya**” untuk membatalkan.

:::danger
Penggantian tidak bisa dibatalkan. Kanal yang dihapus kehilangan pesannya, dan peran yang dihapus dicabut dari anggotanya.
:::

### Memulihkan sebagian saja {#partial}

Di pratinjau, menu “**Elemen**” membatasi pemulihan pada peran, kanal, dan kategori yang kamu pilih. Sebuah kanal membawa kategorinya. Bagian server lainnya tidak disentuh.

Emoji, stiker, suara, dan gambar server hanya kembali dengan pemulihan penuh.

### Yang ditandai pratinjau {#blocked}

Sebelum menjalankan apa pun, pratinjau memberi tahu apa yang tidak bisa dilakukan:

- peran yang berada di atas peran RaidProtect tidak bisa dibuat ulang, diubah, atau dihapus. Naikkan peran RaidProtect, lalu klik “**Segarkan**”;
- peran yang berada di atas peran tertinggi Anda tidak bisa Anda buat ulang, ubah, atau hapus. Pemilik server, atau anggota yang posisinya lebih tinggi, bisa melakukannya;
- peran RaidProtect mempertahankan izinnya saat ini dan tidak pernah dihapus;
- peran bot, integrasi, atau boost tidak bisa dibuat ulang: hanya Discord yang membuatnya;
- server komunitas selalu mempertahankan kanal aturan dan kanal pembaruannya;
- RaidProtect tidak memberikan izin yang tidak dimilikinya sendiri, dan tidak mencabut izin yang tidak dimilikinya;
- jika ada kanal yang mengatur “**Kelola Izin**” di override-nya, RaidProtect memerlukan izin “**Administrator**”: Discord hanya mengizinkan administrator melakukannya. Berikan izin itu ke peran RaidProtect di Pengaturan Server > Peran, lalu jalankan ulang pratinjau.

Pratinjau juga memperingatkan saat peran yang dibuat ulang atau diubah akan menerima izin berbahaya, terutama jika **semua anggota server** (@everyone) yang menerimanya. Lanjutkan hanya jika Anda tahu dari mana izin-izin itu berasal.

Pratinjau juga memberi tahu kalau kanal yang dibuat ulang akan kosong, dan pengaturan RaidProtect mana yang akan mengikuti apa yang dibuat ulang.

### Pengaturan RaidProtect ikut berpindah {#rewire}

Saat kanal atau peran yang dipakai RaidProtect dibuat ulang, pengaturan yang menunjuk padanya pindah ke versi yang baru: peran jail atau peran mute dari [sanksi](./sanctions.mdx), kanal [log](./logs.md), kanal dan peran [captcha](./captcha.md), peran dan kanal yang diabaikan oleh [anti-spam](./anti-spam.mdx) dan [automod](./automod.md), dan lainnya. Hasilnya menyebutkan berapa pengaturan yang ikut berpindah.

Jika kanal captcha sudah hilang, captcha dinonaktifkan: aktifkan lagi di `/settings`.

### Selama pemulihan {#progress}

RaidProtect melakukan sekitar satu perubahan per detik, langkah demi langkah: peran, kategori dan kanal, izin kanal, urutan, pengaturan server, lalu emoji, stiker, dan suara. Pemulihan terus berjalan kalau kamu menutup pesannya. Ringkasannya tiba di pesan (paling lama 14 menit) dan di kanal [log RaidProtect](./moderation.mdx#logs), dengan rincian apa yang dilakukan: peran dan kanal yang dibuat ulang, dikembalikan seperti semula, atau dihapus, urutan yang dipulihkan…

- “**Batalkan pemulihan**” menghentikannya. Yang sudah dilakukan tetap berlaku.
- Hanya satu pemulihan sekaligus per server.
- Pemulihan masuk ke antrean bersama, dan server Premium didahulukan.
- Tanpa Premium, satu pemulihan setiap 10 menit. Dengan [Premium](/id/premium), tanpa jeda.

Jika Discord menolak beberapa perubahan berturut-turut (misalnya izin RaidProtect dicabut), pemulihan berhenti. Hasilnya mendaftar kegagalan dan alasannya: perbaiki yang menghalangi, lalu jalankan pratinjau lagi untuk menemukan sisanya.

## 🔐 Siapa yang bisa memulihkan {#access}

Pemulihan membuat ulang, mengubah, atau menghapus kanal dan peran. Secara default, **hanya pemilik server** yang bisa menjalankannya.

Pemilik bisa membukanya untuk administrator lewat “**Siapa yang bisa memulihkan**”, di `/backup`:

| Pilihan | Siapa yang memulihkan |
| --- | --- |
| **Hanya pemilik** | Tidak ada selain pemilik. Ini pengaturan default. |
| **Administrator** | Pemilik dan semua administrator server. |

:::warning
Akun administrator yang diretas bisa mengganti server dengan sebuah cadangan. Buka pemulihan hanya untuk administrator yang kamu percaya.
:::

Mereka yang bisa memulihkan cadangan juga satu-satunya yang bisa menghapusnya.

## 📜 Riwayat pemulihan {#history}

Tombol “**Riwayat**” di `/backup` menampilkan 10 pemulihan terakhir server, dari yang terbaru ke yang terlama: cadangan dan mode yang dipakai, jumlah perubahan yang dilakukan dan kegagalan, siapa yang menjalankannya, dan kapan.

Setiap pemulihan punya ID (seperti `r_8KQ2ZD`), yang dicantumkan di alasan perubahan pada log audit Discord.

[Log server](./logs.md) mencatat setiap cadangan yang dibuat atau dihapus. Pemulihan masuk ke kanal [log RaidProtect](./moderation.mdx#logs).
