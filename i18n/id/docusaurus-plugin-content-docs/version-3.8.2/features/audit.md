---
title: Audit keamanan
description: "Perintah /audit RaidProtect menganalisis keamanan server Discord kamu, menemukan celah konfigurasi, dan menawarkan perbaikan dengan satu klik."
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

<AuditMockup />

Perintah `/audit` menganalisis konfigurasi server Discord kamu dan mengidentifikasi celah keamanan: izin yang terlalu longgar, tingkat verifikasi yang kurang, [peran administrator yang tidak terlindungi](/id/learn/least-privilege), dan sebagainya. Perintah ini lalu menawarkan perbaikan untuk sebagian besar masalah dengan satu klik.

Gunakan perintah: ```/audit```

:::info
Perintah ini khusus anggota dengan izin `Administrator`. Laporannya hanya terlihat olehmu (balasan ephemeral).
:::

## ❓ Cara kerja audit {#working}

RaidProtect memberi servermu **skor keseluruhan dari 100**, disertai grade (dari **S** sampai **E**) dan penilaian: **Sangat baik** (90 ke atas), **Baik** (70 ke atas), **Perlu ditingkatkan** (40 ke atas), atau **Kritis** (di bawah 40).

Laporan dibagi menjadi tiga kategori, masing-masing dengan skornya sendiri:

- **Konfigurasi server**
- **Peran**
- **Kanal**

Klik tombol "**Detail**" pada sebuah kategori untuk melihat hasil setiap pemeriksaan, lalu "**Kembali**" untuk kembali ke laporan. Tombol "**Segarkan**" menjalankan ulang analisis setelah kamu membuat perubahan.

### Pemeriksaan yang dilakukan {#checks}

| Kategori | Pemeriksaan |
|---|---|
| Konfigurasi server | **Tingkat verifikasi** |
| Konfigurasi server | **Filter konten eksplisit** |
| Konfigurasi server | **Autentikasi dua faktor (2FA) untuk moderasi** |
| Konfigurasi server | **Notifikasi default** |
| Konfigurasi server | **Peringatan raid** |
| Konfigurasi server | **DM Lock (server publik)** * |
| Konfigurasi server | **Jumlah bot** * |
| Peran | **Izin @everyone** |
| Peran | **Peran yang bisa didapat sendiri** |
| Peran | **Peran yang diberikan lewat undangan** |
| Peran | **Peran administrator** |
| Peran | **Bot administrator** * |
| Kanal | **Izin kanal untuk @everyone** |
| Kanal | **Izin kanal berlebihan** |
| Kanal | **Izin bicara peran tim** * |
| Kanal | **Webhook lama** * |

Pemeriksaan yang ditandai `*` bersifat **indikatif**: muncul di laporan tetapi tidak memengaruhi skor. **DM Lock (server publik)** hanya muncul di server komunitas atau publik.

Beberapa penjelasan tentang pemeriksaan ini:

- **Peran yang bisa didapat sendiri:** yang dimaksud adalah peran yang diperoleh anggota tanpa moderator, beserta sumbernya: penyambutan Discord, [peran otomatis](./onboarding.md#autorole) RaidProtect, boost, langganan, integrasi, atau peran terhubung.
- **Izin bicara peran tim:** peran yang memiliki izin moderasi dan, di beberapa kanal, punya izin bicara (menulis, berbicara...) yang sudah tercakup di tempat lain. Kami mempertahankannya, karena izin itu membiarkan tim tetap bisa bicara saat [`/lock`](./channel-lock.md) atau di level 1 [DISCON](./discon.md). Cukup pastikan setiap peran yang tercantum memang peran tim: kalau bukan, ia lolos dari penguncian.

Kalau RaidProtect kekurangan izin untuk berfungsi dengan benar, sebuah peringatan khusus ditampilkan di samping skor. Pemeriksaan yang membutuhkan izin yang tidak ada (misalnya Kelola Webhook) ditandai sebagai tidak dinilai.

:::info
Kalau RaidProtect tidak bisa melihat sebagian kanal servermu, laporan menampilkan kotak "**Analisis tidak lengkap**": kanal-kanal itu tidak dianalisis dan skor hanya mencakup sisanya.
:::

## 🔧 Memperbaiki celah dengan satu klik {#fix}

Pemeriksaan yang bisa diperbaiki otomatis menampilkan tombol "**Perbaiki**":

| Pemeriksaan | Perbaikan yang diterapkan |
|---|---|
| Tingkat verifikasi | Mengubah tingkat verifikasi server ke **Sedang** ("Sedang" atau lebih dianggap lolos, "Rendah" memberi peringatan, "Tidak ada" dianggap gagal) |
| Filter konten eksplisit | Mengaktifkan filter untuk **semua anggota** |
| Notifikasi default | Mengubah notifikasi default ke **Hanya @sebutan** |
| Izin @everyone | Mencabut izin sensitif dari peran @everyone |
| Izin kanal berlebihan | Membuka daftar kanal yang perlu dibersihkan, lalu "**Perbaiki semua**" |

Untuk **peran administrator**, tidak ada perbaikan otomatis: audit menawarkan untuk melindunginya dengan tombol "**Masukkan**" atau "**Masukkan semua**", yang menambahkannya ke [Authentication Manager](./authentication-manager.mdx).

:::warning
Untuk menerapkan perbaikan, RaidProtect harus memiliki izin `Kelola Server` dan `Kelola Peran`.
:::

### Izin kanal berlebihan {#redundant}

Izin kanal **berlebihan** kalau tidak mengubah apa pun: izin itu sudah diberikan di tingkat server, sudah diberikan oleh izin @everyone di kanal, atau berupa penolakan tanpa efek. Izin itu lalu harus diubah di beberapa tempat agar benar-benar berlaku, yang menciptakan titik buta.

Daftarnya merinci, kanal demi kanal, setiap izin dan alasan mengapa izin itu berlebihan:

- Tombol "**Abaikan**" pada sebuah kanal mengeluarkannya dari daftar, dari skor, dan dari "**Perbaiki semua**". Kamu bisa memulihkannya dari "**Item yang diabaikan**".
- Memperbaiki sebuah kategori juga memperbaiki kanal yang disinkronkan dengannya.
- Izin sebuah peran **Administrator** dicantumkan terpisah, di "**Tanpa efek pada peran Administrator**": Discord mengabaikannya, dan kami tidak pernah mencabutnya, karena izin itu akan berlaku kalau peran tersebut kehilangan Administrator.

Analisis memperhitungkan penguncian yang sedang berlangsung, lewat [`/lock`](./channel-lock.md) atau lewat [DISCON](./discon.md).

## ✅ Mengabaikan peringatan yang disengaja {#ignore}

Beberapa peringatan sesuai dengan pilihan yang disengaja: peran administrator tepercaya, izin yang sengaja dibiarkan di `@everyone`, dan sebagainya. Tombol "**Tandai sebagai OK**", tersedia di detail sebuah kategori, memungkinkanmu memilih sebuah item lalu "**Abaikan**".

Peringatan yang diabaikan hilang dari laporan dan tidak lagi memengaruhi skormu. Kamu bisa melihat daftar item yang diabaikan kapan saja (tombol "**Item yang diabaikan**") dan memulihkan salah satunya dengan "**Pulihkan**" atau "**Pulihkan semua**".

## Pertanyaan yang sering diajukan {#faq}

### Mengapa tingkat verifikasi "Sedang" sudah cukup?

Tingkat "Sedang" sudah menyaring akun yang dibuat kurang dari 5 menit lalu, yang memblokir sebagian besar akun sekali pakai. Karena itu, tingkat inilah yang diterapkan tombol "**Perbaiki**".

### Mengapa audit tidak mencabut izin kanal dari peran administrator saya?

Discord mengabaikan izin kanal dari peran yang memiliki Administrator. Kami mencantumkannya terpisah tanpa mencabutnya: izin itu akan berlaku lagi kalau peran tersebut kehilangan Administrator.

### Bisakah saya mengecualikan sebuah kanal dari analisis izin berlebihan?

Bisa: klik "**Abaikan**" di samping kanal pada daftar izin berlebihan. Kanal itu tidak lagi dihitung dalam skor dan kamu bisa memulihkannya dari item yang diabaikan.
