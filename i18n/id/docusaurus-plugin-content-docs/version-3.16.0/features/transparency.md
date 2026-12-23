---
title: Transparansi
description: "Transparansi RaidProtect menunjukkan kepada anggotamu bagaimana server dimoderasi: rekap berkala, modlog publik, dan perintah /transparency."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

<TransparencyMockup />

Transparansi memungkinkanmu menunjukkan kepada anggota bagaimana server dimoderasi. Fitur ini terdiri dari tiga elemen yang saling melengkapi: **rekap moderasi berkala**, **modlog publik**, dan **perintah `/transparency`**.

## 🛠️ Pengaturan Transparansi {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Transparansi**".

Layar ini memberimu akses ke "**Rekap berkala**", "**Modlog publik**", dan sakelar "**Perintah /transparency**".

<Settings start="transparency" />

## 📊 Rekap berkala {#recaps}

Rekap adalah ringkasan agregat tindakan moderasi, yang diposting otomatis di sebuah kanal sesuai frekuensi yang dipilih.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Transparansi**".
4. Klik "**Atur**" di samping "**Rekap berkala**".
5. Klik "**Tambah**" di samping slot yang kosong.
6. Layar rekap baru terbuka: atur **frekuensi**, **kanal** publikasi, dan kalau mau, peran yang akan **disebut**, lalu klik "**Aktifkan**" di sebelah kanan judul.

Untuk kembali ke sebuah rekap nanti, klik "**Ubah**" di sampingnya pada daftar.

<Settings start="recaps" />

Rekap baru dibuat dalam keadaan nonaktif, mingguan, dipublikasikan sekitar pukul 08:00, di kanal modlog publik. Frekuensi yang tersedia: **Mingguan** (default), **Dua minggu sekali**, **Bulanan**, **Per kuartal**, dan **Tahunan**. Dua rekap dengan frekuensi yang sama tidak bisa dipublikasikan di kanal yang sama.

Dari layar sebuah rekap, kamu juga bisa:

- "**Ganti nama**" rekap (biarkan kolom kosong untuk memakai nama frekuensinya);
- mengatur "**Waktu**" publikasinya (lihat di bawah);
- mengklik "**Isi /transparency**" untuk menjadikannya sumber [perintah `/transparency`](#command);
- "**Hapus**" rekap.

Isi rekap:
- **jumlah total tindakan moderasi** pada periode itu;
- rincian per jenis sanksi (ban, softban, kick, timeout, mute, jail, peringatan, dan tindakan lain);
- jumlah **penipuan yang diblokir oleh [ScamLens](./scam-images.md)**;
- pembagian antara tindakan **otomatis** dan tindakan **tim**.

**Batas:** 1 rekap di versi gratis, 5 rekap di versi [Premium](/id/premium) (misalnya rekap mingguan untuk tim dan rekap bulanan yang publik).

### Waktu publikasi {#recap-schedule}

1. Di layar sebuah rekap, klik "**Waktu**".
2. Di jendela yang muncul, pilih "**Jam publikasi**" (waktu lokal, dari `00:00` sampai `23:00`).

<SettingsModal name="recapSchedule" />

| Versi | Waktu publikasi |
|---|---|
| Gratis | Dalam rentang 12 jam mulai jam yang dipilih |
| [Premium](/id/premium) | Sekitar jam yang dipilih, dengan selisih maksimal 1 jam |

Jam yang dipilih mengikuti **zona waktu server**, yang disebutkan di bawah baris "**Waktu**". Zona waktu ini diatur sekali untuk seluruh server, di tab "**Umum**":

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Umum**".
3. Klik "**Ubah**" di samping "**Zona waktu**".
4. Pilih selisihmu di "**Zona (UTC)**", atau masukkan "**Timezone kustom**" seperti `Europe/Paris`, yang diprioritaskan dan menangani waktu musim panas secara otomatis.

<SettingsModal name="timezone" />

## 📢 Modlog publik {#modlog}

Modlog publik memposting **setiap tindakan moderasi** di sebuah kanal yang terlihat oleh anggotamu, hanya dengan informasi yang kamu pilih untuk ditampilkan.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Transparansi**".
4. Klik "**Atur**" di samping "**Modlog publik**".
5. Pilih sebuah kanal, atau klik "**Buatkan satu untuk saya**" (RaidProtect membuat kanal `public-modlog`, hanya bisa dibaca oleh @everyone).
6. Di "**Informasi yang ditampilkan**", pilih: "**Alasan**", "**Moderator**", "**Durasi**", "**Anggota yang disanksi**" (default: Alasan dan Durasi).
7. Di "**Sanksi yang dipublikasikan**", pilih: "**Manual (tim)**" dan/atau "**Otomatis (RaidProtect)**" (default: keduanya).
8. Klik "**Aktifkan**" di sebelah kanan judul layar.

<Settings start="modlog" />

Saat tindakannya otomatis dan tampilan moderator diaktifkan, modlog menulis "RaidProtect" sebagai ganti nama moderator.

Pesan modlog tidak memberi notifikasi kepada siapa pun: baik anggota yang disanksi maupun moderator tidak menerima sebutan.

## 📜 Perintah `/transparency` {#command}

Gunakan perintah: ```/transparency```

Perintah ini memungkinkan anggota mana pun melihat **laporan transparansi terakhir** dari periode yang sudah berakhir (balasan ephemeral, hanya terlihat oleh anggota itu).

- Perintah ini harus diaktifkan dengan sakelar "**Perintah /transparency**" di layar Transparansi.
- Kalau kamu punya beberapa rekap, tombol "**Isi /transparency**" pada sebuah rekap menetapkannya sebagai sumber yang dipakai perintah ini. Rekap itu ditandai ⭐ di daftar.

## Pertanyaan yang sering diajukan {#faq}

### Berapa banyak rekap yang bisa saya jadwalkan?

Hanya satu di versi gratis, hingga lima dengan [Premium](/id/premium).

### Pukul berapa rekap dipublikasikan?

Pada jam yang kamu pilih, dalam zona waktu server yang diatur di tab "**Umum**" pada `/settings`. Di versi gratis, publikasi terjadi dalam rentang 12 jam mulai jam itu; dengan Premium, dengan selisih maksimal satu jam.

### Apakah anggota saya bisa melihat siapa yang menyanksi mereka?

Hanya kalau kamu mencentang "**Moderator**" di informasi yang ditampilkan modlog publik. Untuk tindakan otomatis, modlog lalu menulis RaidProtect.
