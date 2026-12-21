---
title: Penguncian kanal
description: "Perintah /lock dari RaidProtect mengunci kanal seketika untuk mencegah pengiriman pesan, sementara atau sampai kuncinya dibuka."
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : disembunyikan untuk sementara */}

Kadang kamu perlu mengunci kanal untuk sementara agar pengguna tidak bisa mengirim pesan di dalamnya. Dengan perintah penguncian, semuanya jadi mudah!

## 🔒 Mengunci kanal {#lock}

Gunakan perintah: ```/lock [#channel] [duration] [reason] [--silent]```

Perintah ini mencabut izin mengirim pesan dan mengirim pesan di utas dari peran **@everyone** di kanal yang dituju, sehingga semua pengguna tidak bisa memposting di sana.

- Ganti `[#channel]` dengan sebutan atau [ID](../guides/id.mdx) kanal yang ingin dikunci. Tanpa kanal, kami mengunci kanal tempat kamu menjalankan perintah. Kanal teks, pengumuman, suara, forum, media, stage, dan kategori diterima; utas tidak.
- Ganti `[reason]` untuk menjelaskan kenapa kanal dikunci (misalnya *bersih-bersih chat*, *pengumuman penting*, dll.).
- Tambahkan `--silent` agar tidak ada yang diumumkan di kanal: hanya kamu yang menerima konfirmasi.

:::info
Satu kanal yang sama hanya bisa dikunci sekali setiap 10 menit.
:::

### Mengunci kategori {#lock-category}

Mengunci sebuah kategori juga mengunci semua kanalnya yang terlihat (kecuali utas) sekaligus, dan `/unlock` pada kategori membuka kuncinya bersamaan. Kanal yang sudah tertutup untuk menulis (aturan, pengumuman) dibiarkan apa adanya, baik saat dikunci maupun saat dibuka. Saat penguncian kategori sementara berakhir, satu baris log menyebutkan kategori dan jumlah kanal yang dibuka kuncinya.

### Penguncian sementara {#lock-duration}

Parameter `[duration]` memungkinkan **kanal dibuka kuncinya secara otomatis** setelah durasi yang ditentukan (misalnya `15m`, `1h`, `2d`). Berguna untuk menenangkan suasana dengan cepat tanpa perlu ingat membuka kunci kanal secara manual. Durasinya dibatasi sampai durasi maksimum sebuah sanksi.

## 🔓 Membuka kunci kanal {#unlock}

Gunakan perintah: ```/unlock [#channel] [reason] [--silent]```

Perintah ini mengembalikan izin mengirim pesan untuk peran **@everyone** seperti sebelum penguncian, sehingga pengguna bisa memposting lagi. Ganti `[reason]` untuk menjelaskan kenapa kunci kanal dibuka (misalnya *diskusi dibuka kembali*, *pengumuman selesai*, dll.). Dengan `--silent`, tidak ada yang diumumkan di kanal.

:::warning
Agar penguncian berfungsi dengan benar, tidak boleh ada peran yang terbuka untuk semua orang dengan izin eksplisit untuk menulis di kanal itu. Jika ada, anggota dengan peran tersebut tetap bisa mengobrol. Sebaliknya, izin khusus yang kamu atur untuk peran timmu berguna: izin itu membuat staf tetap bisa bicara saat `/lock`, dan [audit](./audit.md) tidak lagi menandainya sebagai berlebihan.
:::
:::info
Perintah `lock` dan `unlock` [bisa dipakai lewat awalan](../guides/prefix.md). Keduanya membutuhkan izin “**Kelola Pesan**”. RaidProtect membutuhkan izin “**Kelola Kanal**” dan “**Kelola Peran**” untuk mengubah izin kanal.
:::

## ✏️ Pengaturan gembok {#config}

Kamu bisa memilih apakah kanal yang dikunci diganti namanya dengan gembok: `/lock` lalu mengganti nama kanal menjadi `🔒-nama-kanal`, dan `/unlock` menghapus awalannya. Dengan begitu status kanal terlihat langsung di daftar kanal. Opsi ini **nonaktif secara default**.

Untuk mengaktifkan atau menonaktifkan gembok:
1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Utilitas**”.
3. Klik “**Aktifkan**” (atau “**Nonaktifkan**”) di samping “**Penguncian kanal**”. Tombolnya berfungsi seperti sakelar, satu klik sudah cukup.

<Settings start="home:utilities" />

:::info
Penggantian nama membutuhkan izin “**Kelola Kanal**”.
:::

## Pertanyaan umum {#faq}

### Bisakah mengunci kanal selain kanal tempat kita berada?

Bisa, tulis kanalnya sebagai argumen pertama: `/lock #umum 30m Raid sedang berlangsung`.

### Kenapa sebagian anggota masih bisa menulis di kanal yang terkunci?

Penguncian hanya mencabut hak bicara dari peran @everyone. Peran yang punya izin eksplisit untuk menulis di kanal itu tetap memilikinya.

### Bagaimana menambahkan gembok pada nama kanal yang terkunci?

Di `/settings`, tab Utilitas, aktifkan “Penguncian kanal”. Opsi ini nonaktif secara default.
