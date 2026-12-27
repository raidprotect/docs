---
title: "Audit keamanan Discord: cek keamanan server"
heading: "Audit keamanan: temukan celah di server kamu"
sidebar_label: Audit keamanan
description: "Periksa keamanan server Discord kamu dengan /audit: skor dari 100, daftar celah, dan tombol untuk memperbaiki sebagian besarnya."
keywords: ["keamanan server", "cek keamanan", "permission berbahaya", "celah keamanan", "diagnosa server"]
---

import AuditMockup from '@site/src/components/DiscordMessage/mockups/audit';

Satu izin berlebih pada `@everyone` atau [peran administrator yang tidak terlindungi](/learn/least-privilege) cukup untuk membahayakan server Discord, dan celah seperti ini mudah luput dari perhatian. **Audit keamanan** RaidProtect menganalisis konfigurasi servermu, mendaftar celahnya, dan menawarkan perbaikan sebagian besarnya hanya dengan satu klik.

<AuditMockup />

<InBrief>

- <BotIcon name="Search" />**Gunanya:** menemukan pengaturan berbahaya di servermu lalu memperbaikinya.
- <BotIcon name="TrendingUp" />**Hasil:** skor dari 100 dan grade, dari S sampai E.
- <BotIcon name="SupportsCommand" />**Perintah:** `/audit`

</InBrief>

## <BotIcon name="Search" />Menjalankan audit keamanan {#working}

<Command name="/audit" />

Hanya kamu yang melihat laporannya (balasan ephemeral). RaidProtect memberi servermu **skor keseluruhan dari 100**, lengkap dengan grade (dari **S** sampai **E**) dan penilaian:

| Skor | Penilaian |
|---|---|
| 90 ke atas | **Sangat baik** |
| 70 ke atas | **Baik** |
| 40 ke atas | **Perlu ditingkatkan** |
| Di bawah 40 | **Kritis** |

Laporan dibagi menjadi tiga kategori, masing-masing dengan skornya sendiri: **Konfigurasi server**, **Peran**, dan **Kanal**.

- “**Detail**” menampilkan hasil setiap pemeriksaan dalam sebuah kategori.
- “**Kembali**” kembali ke laporan.
- “**Segarkan**” menjalankan ulang analisis setelah kamu mengubah sesuatu.

### Pemeriksaan yang dilakukan {#checks}

Pemeriksaan **indikatif** muncul di laporan, tetapi tidak memengaruhi skor.

| Kategori | Dihitung dalam skor | Indikatif |
|---|---|---|
| **Konfigurasi server** | Tingkat verifikasi, filter konten eksplisit, autentikasi dua faktor (2FA) untuk moderasi, notifikasi default, peringatan raid | DM Lock (server publik), jumlah bot |
| **Peran** | Izin `@everyone`, peran yang bisa diambil sendiri, peran yang diberikan lewat undangan, peran administrator | Bot administrator |
| **Kanal** | Izin kanal untuk `@everyone`, izin kanal yang berlebihan | Izin bicara peran tim, [webhook](/learn/discord-webhook) lama |

Beberapa penjelasan tentang pemeriksaan ini:

- **DM Lock (server publik)**: hanya muncul di server komunitas atau publik.
- **Peran yang bisa diambil sendiri**: peran yang didapat anggota tanpa moderator. Laporan menyebut sumbernya: sambutan Discord, [peran otomatis](./onboarding.md#autorole) RaidProtect, boost, langganan, integrasi, atau peran terkait.
- **Izin bicara peran tim**: peran yang punya izin moderasi dan, di beberapa kanal, izin bicara (menulis, berbicara…) yang sudah dicakup di tempat lain. Kami membiarkannya, karena izin itu menjaga tim tetap bisa bicara saat [`/lock`](./channel-lock.md) atau di level 1 [DISCON](./discon.md). Pastikan setiap peran dalam daftar memang peran tim: kalau tidak, ia lolos dari penguncian.

### Saat audit tidak melihat semuanya {#incomplete}

- **Izin kurang:** jika RaidProtect kekurangan izin untuk bekerja dengan benar, sebuah peringatan muncul di samping skor. Pemeriksaan yang membutuhkan izin yang tidak ada (misalnya Kelola Webhook) ditandai sebagai tidak dievaluasi.
- **Kanal tidak terlihat:** jika RaidProtect tidak melihat beberapa kanal, laporan menampilkan kotak “**Analisis tidak lengkap**”. Kanal itu tidak dianalisis dan skor hanya mencakup sisanya.

## <BotIcon name="Custom" />Memperbaiki celah dengan satu klik {#fix}

Pemeriksaan yang bisa diperbaiki otomatis menampilkan tombol "**Perbaiki**":

| Pemeriksaan | Perbaikan yang diterapkan |
|---|---|
| Tingkat verifikasi | Mengubah tingkat verifikasi server ke **Sedang** ("Sedang" atau lebih dianggap lolos, "Rendah" memberi peringatan, "Tidak ada" dianggap gagal) |
| Filter konten eksplisit | Mengaktifkan filter untuk **semua anggota** |
| Notifikasi default | Mengubah notifikasi default ke **Hanya @sebutan** |
| Izin `@everyone` | Mencabut izin sensitif dari peran `@everyone` |
| Izin kanal berlebihan | Membuka daftar kanal yang perlu dibersihkan, lalu "**Perbaiki semua**" |

Untuk **peran administrator**, tidak ada perbaikan otomatis: audit menawarkan untuk melindunginya dengan tombol "**Masukkan**" atau "**Masukkan semua**", yang menambahkannya ke [Authentication Manager](./authentication-manager.mdx).

:::warning
Untuk menerapkan perbaikan, RaidProtect harus memiliki izin `Kelola Server` dan `Kelola Peran`.
:::

### Izin kanal berlebihan {#redundant}

Izin kanal **berlebihan** jika tidak mengubah apa pun: izin itu sudah diberikan di tingkat server, sudah diberikan lewat izin `@everyone` milik kanal, atau berupa penolakan yang tidak berefek. Saat kamu ingin mengubahnya, kamu harus mengubahnya di beberapa tempat agar benar-benar berlaku, dan satu tempat mudah terlewat.

Daftarnya merinci, kanal demi kanal, setiap izin dan alasan mengapa izin itu berlebihan:

- Tombol "**Abaikan**" pada sebuah kanal mengeluarkannya dari daftar, dari skor, dan dari "**Perbaiki semua**". Kamu bisa memulihkannya dari "**Item yang diabaikan**".
- Memperbaiki sebuah kategori juga memperbaiki kanal yang disinkronkan dengannya.
- Izin sebuah peran **Administrator** dicantumkan terpisah, di "**Tanpa efek pada peran Administrator**": Discord mengabaikannya, dan kami tidak pernah mencabutnya, karena izin itu akan berlaku kalau peran tersebut kehilangan Administrator.

Analisis memperhitungkan penguncian yang sedang berlangsung, lewat [`/lock`](./channel-lock.md) atau lewat [DISCON](./discon.md).

## <BotIcon name="Success" />Mengesampingkan peringatan yang disengaja {#ignore}

Beberapa peringatan memang pilihan yang disengaja: peran administrator tepercaya, izin yang sengaja dibiarkan di `@everyone`, dan sebagainya.

1. Buka “**Detail**” kategori itu.
2. Klik “**Tandai sebagai OK**”.
3. Pilih itemnya, lalu “**Abaikan**”.

Peringatan yang diabaikan hilang dari laporan dan tidak lagi memengaruhi skormu. Tombol “**Item yang diabaikan**” menampilkan daftarnya kapan saja: “**Pulihkan**” mengembalikan satu item ke analisis, “**Pulihkan semua**” mengembalikan semuanya.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara mengetahui server Discord saya sudah aman?

Jalankan perintah `/audit` RaidProtect. Perintah ini memeriksa konfigurasi server, peran, dan kanal, lalu memberi skor dari 100: dari 90 ke atas sangat baik, di bawah 40 kritis. Izin `Administrator` diperlukan.

### Bagaimana cara mengamankan server Discord?

Mulailah dari [pengaturan terpenting](/learn/secure-discord-server) yang sebagian diperiksa audit: tingkat verifikasi “**Sedang**” atau lebih tinggi, filter konten eksplisit aktif untuk semua anggota, autentikasi dua faktor diwajibkan untuk moderasi, dan tidak ada izin sensitif pada `@everyone`. Lalu lindungi peran administratormu dengan [Authentication Manager](./authentication-manager.mdx).

### Izin apa saja yang perlu dicabut dari `@everyone` di Discord?

Semua izin untuk mengelola atau memoderasi, karena setiap anggota server ikut memilikinya: Administrator, Kelola Server, Kelola Peran, Kelola Kanal, Kelola Webhook, Kelola Pesan, Kelola Utas, Kelola Nama Panggilan, Kelola Ekspresi, Kelola Acara, Ban Anggota, Kick Anggota, Timeout Anggota, Lihat Log Audit, dan Mention `@everyone`. Inilah prinsip [hak akses minimum](/learn/least-privilege). Audit menemukannya lewat pemeriksaan “**Izin `@everyone`**”, dan tombol “**Perbaiki**” mencabutnya. Audit juga memeriksa izin yang diberikan ke `@everyone` kanal demi kanal.

### Kenapa audit menampilkan “Analisis tidak lengkap”?

RaidProtect tidak melihat beberapa kanal di servermu. Kanal itu tidak dianalisis dan skor hanya mencakup sisanya. Beri RaidProtect akses ke kanal itu, lalu klik “**Segarkan**”.

### Kenapa tingkat verifikasi “Sedang” sudah cukup?

Tingkat "Sedang" sudah menyaring akun yang dibuat kurang dari 5 menit lalu, yang memblokir sebagian besar akun sekali pakai. Karena itu, tingkat inilah yang diterapkan tombol "**Perbaiki**".

### Kenapa audit tidak mencabut izin kanal dari peran administratorku?

Discord mengabaikan izin kanal dari peran yang memiliki Administrator. Kami mencantumkannya terpisah tanpa mencabutnya: izin itu akan berlaku lagi kalau peran tersebut kehilangan Administrator.

### Bisakah saya mengecualikan sebuah kanal dari analisis izin berlebihan?

Bisa: klik "**Abaikan**" di samping kanal pada daftar izin berlebihan. Kanal itu tidak lagi dihitung dalam skor dan kamu bisa memulihkannya dari item yang diabaikan.
