---
title: "Transparansi moderasi di Discord"
heading: "Transparansi: tunjukkan moderasimu kepada anggota"
sidebar_label: Transparansi
description: "Tunjukkan ke anggota cara server Discord kamu dimoderasi: rekap berkala, sanksi yang dipublikasikan di sebuah kanal, dan perintah /transparency."
keywords: ["hukuman publik", "umumkan ban", "channel hukuman", "tampilkan hukuman"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import TransparencyMockup from '@site/src/components/DiscordMessage/mockups/transparency';

Di server Discord, anggota tidak melihat apa yang dilakukan tim moderasi kamu. **Transparansi** RaidProtect menunjukkannya kepada mereka, tanpa kamu perlu menulis laporan.

<TransparencyMockup />

<InBrief>

- <BotIcon name="Search" />**Fungsinya:** menunjukkan ke anggota berapa banyak sanksi yang dijatuhkan, apa saja, dan oleh siapa jika kamu mau.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Moderasi', 'Transparansi']} />

</InBrief>

## <BotIcon name="Info" />Bagaimana cara kerja Transparansi? {#working}

Transparansi punya tiga bagian, yang bisa kamu gabungkan:

| Bagian | Yang dilihat anggota kamu |
|---|---|
| [Rekap berkala](#recaps) | Ringkasan berupa angka dari moderasi, dipublikasikan secara berkala di sebuah kanal. |
| [Modlog publik](#modlog) | Setiap tindakan moderasi, satu per satu, di sebuah kanal. |
| [Perintah `/transparency`](#command) | Laporan terakhir, ditampilkan sesuai permintaan. |

## <BotIcon name="Settings" />Mengatur Transparansi {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Transparansi**".

Layar ini memberimu akses ke "**Rekap berkala**", "**Modlog publik**", dan sakelar "**Perintah /transparency**".

<Settings start="transparency" />

## <BotIcon name="Calendar" />Rekap berkala {#recaps}

Rekap adalah ringkasan berupa angka dari tindakan moderasi, dipublikasikan otomatis di sebuah kanal dengan frekuensi yang dipilih. Isinya:

- **jumlah total tindakan moderasi** pada periode itu;
- rincian menurut jenis sanksi (ban, softban, kick, timeout, mute, jail, peringatan, dan tindakan lain);
- jumlah **penipuan yang diblokir oleh [ScamLens](./scam-images.md)**;
- pembagian antara tindakan **otomatis** dan tindakan **tim**.

### Membuat rekap {#create-recap}

<SettingsPath to={['Moderasi', 'Transparansi', 'Rekap berkala']} />

1. Klik "**Tambah**" di samping slot kosong.
2. Layar rekap baru terbuka: atur **frekuensi**, **kanal** publikasi, dan jika perlu peran yang akan **disebut**, lalu klik "**Aktifkan**" di sebelah kanan judul.

Untuk kembali ke sebuah rekap nanti, klik "**Ubah**" di sampingnya pada daftar.

<Settings start="recaps" />

Rekap baru dibuat dalam keadaan nonaktif. Secara default, rekap berlangsung mingguan dan dipublikasikan sekitar 08:00 di kanal modlog publik.

Frekuensi yang tersedia: **Mingguan**, **Dua minggu sekali**, **Bulanan**, **Per kuartal**, dan **Tahunan**. Dua rekap dengan frekuensi sama tidak bisa dipublikasikan di kanal yang sama.

Dari layar sebuah rekap, kamu juga bisa:

- "**Ganti nama**" rekap (biarkan kolom kosong untuk memakai nama frekuensinya);
- mengatur "**Waktu**" publikasinya (lihat di bawah);
- mengklik "**Isi /transparency**" untuk menjadikannya sumber [perintah `/transparency`](#command);
- "**Hapus**" rekap.

Kamu berhak atas **1 rekap**, atau **5** dengan <PremiumTag /> (misalnya rekap mingguan untuk tim dan rekap bulanan yang publik).

### Waktu publikasi {#recap-schedule}

1. Di layar sebuah rekap, klik "**Waktu**".
2. Di jendela yang muncul, pilih "**Jam publikasi**" (waktu lokal, dari `00:00` sampai `23:00`).

<SettingsModal name="recapSchedule" />

| Versi | Waktu publikasi |
|---|---|
| Gratis | Dalam rentang 12 jam mulai jam yang dipilih |
| <PremiumTag /> | Mendekati jam yang dipilih, dengan selisih 1 jam |

Jam yang dipilih mengikuti **zona waktu server**, yang diingatkan di bawah baris "**Waktu**". Zona waktu diatur sekali untuk seluruh server:

<SettingsPath to={['Umum', 'Zona waktu']} />

Klik "**Ubah**", lalu pilih selisih waktumu di "**Zona (UTC)**", atau isi "**Zona waktu kustom**" seperti `Europe/Paris`, yang diutamakan dan menangani jam musim panas secara otomatis.

<SettingsModal name="timezone" />

## <BotIcon name="Logs" />Modlog publik {#modlog}

Modlog publik memposting **setiap tindakan moderasi** di sebuah kanal yang terlihat oleh anggotamu, hanya dengan informasi yang kamu pilih untuk ditampilkan.

<SettingsPath to={['Moderasi', 'Transparansi', 'Modlog publik']} />

1. Pilih sebuah kanal, atau klik "**Buatkan satu untuk saya**" (RaidProtect membuat kanal `public-modlog`, hanya-baca untuk `@everyone`).
2. Di "**Informasi yang ditampilkan**", pilih: "**Alasan**", "**Moderator**", "**Durasi**", "**Anggota yang disanksi**" (default: Alasan dan Durasi).
3. Di "**Sanksi yang dipublikasikan**", pilih: "**Manual (tim)**" dan/atau "**Otomatis (RaidProtect)**" (default: keduanya).
4. Klik "**Aktifkan**" di sebelah kanan judul layar.

<Settings start="modlog" />

Jika tindakannya otomatis dan tampilan moderator aktif, modlog menulis "RaidProtect" sebagai ganti nama moderator.

Pesan modlog tidak memberi notifikasi kepada siapa pun: baik anggota yang disanksi maupun moderator tidak menerima sebutan.

## <BotIcon name="Search" />Perintah `/transparency` {#command}

<Command name="/transparency" />

Anggota mana pun bisa memakainya untuk melihat **laporan transparansi terakhir**, yaitu laporan periode terakhir yang sudah selesai. Hanya dia yang melihat balasannya.

- Perintah ini harus diaktifkan dengan sakelar "**Perintah /transparency**" di layar Transparansi.
- Kalau kamu punya beberapa rekap, tombol "**Isi /transparency**" pada sebuah rekap menetapkannya sebagai sumber yang dipakai perintah ini. Rekap itu ditandai ⭐ di daftar.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara menunjukkan sanksi kepada anggota di Discord?

Aktifkan [modlog publik](#modlog): RaidProtect memublikasikan setiap tindakan moderasi di kanal pilihan kamu, dengan informasi yang kamu centang. Untuk menampilkan angka saja, jadwalkan [rekap berkala](#recaps).

### Apakah Transparansi gratis?

Ya. Versi gratis mencakup 1 rekap, dipublikasikan dalam rentang 12 jam. [Premium](/premium) memungkinkan menjadwalkan 5, dipublikasikan dengan selisih satu jam.

### Apakah anggota yang disanksi menerima notifikasi dari modlog publik?

Tidak. Pesan modlog tidak menyebut anggota yang disanksi maupun moderator.

### Berapa banyak rekap yang bisa saya jadwalkan?

Hanya satu di versi gratis, hingga lima dengan [Premium](/premium).

### Pukul berapa rekap dipublikasikan?

Pada jam yang kamu pilih, dalam zona waktu server yang diatur di tab "**Umum**" pada `/settings`. Di versi gratis, publikasi terjadi dalam rentang 12 jam mulai jam itu; dengan Premium, dengan selisih maksimal satu jam.

### Apakah anggota saya bisa melihat siapa yang menyanksi mereka?

Hanya kalau kamu mencentang "**Moderator**" di informasi yang ditampilkan modlog publik. Untuk tindakan otomatis, modlog lalu menulis RaidProtect.
