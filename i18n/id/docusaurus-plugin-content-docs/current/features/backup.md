---
title: "Cadangan server Discord: buat dan pulihkan"
heading: "Cadangan: pulihkan server kamu setelah masalah"
sidebar_label: Cadangan
description: "Cadangkan kanal, peran, izin, dan pengaturan server Discord kamu dengan RaidProtect, pulihkan setelah raid, dan urungkan perubahan seorang anggota."
keywords: ["backup", "cadangan server", "pulihkan server", "balikin channel yang dihapus", "channel terhapus", "nuke", "server dihancurkan", "mod khianat", "salin server"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import BackupMockup from '@site/src/components/DiscordMessage/mockups/backup';

Raid, [akun staf yang diretas](/learn/hacked-account), atau salah klik? Dengan cadangan RaidProtect, kamu mengembalikan server Discord seperti semula, tanpa mengulang semuanya dengan tangan.

<BackupMockup />

<InBrief>

- <BotIcon name="Backup" />**Fungsinya:** mengembalikan kanal, peran, dan izinnya setelah raid atau kesalahan.
- <BotIcon name="Time" />**Secara default:** satu cadangan otomatis memungkinkan kamu mundur sampai 2 hari. Cadangan ini mulai berjalan sejak `/backup` pertamamu.
- <BotIcon name="Settings" />**Di mana menemukannya:** `/backup`, atau <SettingsPath to={['Utilitas', 'Cadangan']} />

</InBrief>

| Situasimu | Yang perlu dilakukan |
| --- | --- |
| Seorang anggota [merusak semuanya](/learn/discord-nuke), atau sebuah kanal terhapus karena salah | [Urungkan perubahan](#undo): hanya perubahan yang kamu pilih yang dibatalkan. |
| Seluruh server terdampak | [Pulihkan cadangan](#restore): server kembali ke keadaan pada hari tertentu. |
| Kamu akan membuat perubahan besar | [Buat cadangan](#create) sebelum mulai. |

## <BotIcon name="Info" />Bagaimana cara kerjanya? {#working}

RaidProtect menyimpan dua hal untukmu:

- **Keadaan server** 2 hari lalu: itulah [cadangan otomatis](#automatic). Cadangan ini mulai berjalan sejak `/backup` pertamamu.
- **Setiap perubahan sejak itu**, beserta pelaku dan tanggalnya: inilah yang memungkinkan [mengurungkan perubahan](#undo). Tidak ada yang perlu diaktifkan.

Kamu bisa menambahkan cadanganmu sendiri. RaidProtect tidak pernah memulihkan apa pun sendiri: sebuah **pratinjau** menunjukkan apa yang akan berubah, dan tidak ada yang bergerak sebelum kamu mengonfirmasi.

<Command name="/backup" />

Semuanya berlangsung di perintah ini. Klik tombolnya untuk mencoba:

<Settings start="backup" />

## <BotIcon name="Backup" />Membuat cadangan {#create}

1. Di `/backup`, klik "**Buat**".
2. Beri nama, lalu kirim.

Cadangan disimpan sampai kamu menghapusnya. Kamu berhak atas **1 cadangan**, atau **5** dengan <PremiumTag />.

| Disimpan | Tidak disimpan |
| --- | --- |
| Kategori, kanal, dan izinnya | Pesan |
| Peran, izinnya, dan urutannya | Anggota dan perannya |
| Pengaturan server | |
| Emoji, stiker, dan suara | |

### Detail sebuah cadangan {#card}

Klik "**Buka**" untuk melihat isi sebuah cadangan, dan apa yang berubah di server sejak saat itu. Menu "**…**" memungkinkanmu mengganti nama atau menghapusnya.

## <BotIcon name="Time" />Cadangan otomatis {#automatic}

Ada satu per server. Cadangan ini maju setiap hari, supaya kamu selalu punya keadaan terbaru, bahkan jika belum pernah membuat cadangan.

**Buka `/backup` satu kali sekarang juga**: itulah yang memulai cadangan ini.

| | Tanpa Premium | <PremiumTag /> |
| --- | --- | --- |
| Kamu bisa mundur sampai | 2 hari | 30 hari |

- Cadangan ini tidak dihitung dalam batas cadanganmu.
- Jika RaidProtect dikeluarkan saat raid, kamu menemukannya kembali saat mengundangnya lagi. Ini hanya berlaku jika `/backup` sudah pernah dibuka sebelumnya.
- Meski baru pertama kali dibuka setelah raid, cadangan ini tetap menampilkan server sebelum perubahan 2 hari terakhir (30 dengan Premium).

<details>
<summary>Kenapa menu menampilkan "Sedang disiapkan"?</summary>

RaidProtect sedang membaca servermu, tepat setelah `/backup` dibuka untuk pertama kalinya. Tunggu beberapa saat, lalu buka menunya lagi.

</details>

## <BotIcon name="Rollback" />Mengurungkan perubahan {#undo}

Urungkan perubahan hanya membatalkan **perubahan yang kamu pilih**. Sisa server tidak bergerak.

1. Di `/backup`, buka "**Cadangan otomatis**".
2. Filter jika perlu menurut anggota, periode, atau jenis, lalu klik "**Lihat perubahan**".
3. Centang perubahan yang ingin diurungkan. Dengan filter, perubahan itu sudah tercentang.
4. Klik "**Lihat pratinjau**" untuk memeriksa apa yang akan berubah.
5. Klik "**Urungkan perubahan**".

<Settings start="backupAuto" />

### Setelah akun diretas {#undo-member}

1. **Cabut izin anggota itu, atau blokir dia.** Kalau tidak, dia bisa mengulanginya selagi RaidProtect memperbaiki.
2. Di "**Filter menurut anggota**", pilih akunnya.
3. Di "**Filter menurut periode**", tentukan kapan semuanya dimulai.

Semua yang ia ubah sejak itu sudah tercentang: tinggal memeriksa pratinjau.

### Filter {#undo-filters}

Ketiga filter bisa digabungkan. Untuk periode tertentu, klik "**Pilih tanggal…**" dan tulis misalnya `14/12 18:00`, atau `2026-12-14 18:00`.

Satu kali pengurungan membatalkan **paling banyak 500 perubahan**. Jika lebih, jalankan yang kedua, atau [pulihkan sebuah cadangan](#restore).

### Yang bisa diurungkan {#undo-kinds}

| Bisa diurungkan | Tidak bisa diurungkan |
| --- | --- |
| Kanal, kategori, dan peran yang dibuat, dihapus, atau diubah | Pesan yang dihapus |
| Pengaturan server | Anggota yang dikeluarkan atau diblokir |
| Emoji, stiker, suara, webhook, dan acara | Bot dan integrasi yang dicabut |
| Peran yang diberikan atau dicabut dari anggota, nama panggilan | Undangan, utas, dan aturan AutoMod yang dihapus |
| Bot, undangan, utas, dan aturan AutoMod yang ditambahkan | |

:::warning
Kanal yang dibuat ulang kembali **tanpa pesannya**. [Webhook](/learn/discord-webhook) yang dibuat ulang berganti alamat: ganti yang lama di mana pun kamu memakainya.
:::

<details>
<summary>Perubahan yang dicentang tidak ada di pratinjau?</summary>

Pratinjau menyebutkan berapa perubahan yang dilewati, dan alasannya:

- server sudah seperti sebelumnya;
- kanal atau peran yang diubah sudah tidak ada: centang juga penghapusannya untuk mendapatkannya kembali;
- peran berada di atas peran RaidProtect: naikkan peran RaidProtect, lalu klik "**Segarkan**";
- ada informasi yang kurang untuk mengurungkannya.

</details>

<details>
<summary>Daftar perubahan kosong?</summary>

RaidProtect membaca perubahan dari log audit Discord: bot butuh izin "**Lihat Log Audit**". Kamu tidak perlu mengaktifkan [log](./logs.md).

</details>

## <BotIcon name="Refresh" />Memulihkan cadangan {#restore}

1. Di `/backup`, klik "**Buka**" di samping sebuah cadangan, lalu "**Pulihkan**".
2. Pilih sebuah [mode](#modes).
3. Baca pratinjau, lalu konfirmasi.

<Settings start="backupRestore" />

### Mode mana yang dipilih? {#modes}

| Mode | Membuat ulang yang hilang | Mengembalikan yang berubah | Menghapus yang baru |
| --- | :---: | :---: | :---: |
| **Buat ulang yang hilang** | Ya | Tidak | Tidak |
| **Buat ulang dan kembalikan** | Ya | Ya | Tidak |
| **Ganti server** | Ya | Ya | Ya |

Jika ragu, pilih "**Buat ulang dan kembalikan**": tidak ada yang dihapus.

:::danger
"**Ganti server**" tidak bisa diurungkan. Kanal yang dihapus kehilangan pesannya, dan peran yang dihapus dicabut dari anggotanya. Karena itu RaidProtect meminta kamu mengetik ulang nama server sebelum mulai.
:::

### Memulihkan sebagian saja {#partial}

Di pratinjau, menu "**Elemen**" memungkinkanmu memilih hanya peran, kanal, atau kategori tertentu. Emoji, stiker, suara, dan gambar server hanya kembali lewat pemulihan penuh.

<details>
<summary>Pratinjau bilang sebuah elemen tidak bisa dipulihkan?</summary>

| Penyebabnya | Yang perlu dilakukan |
| --- | --- |
| Peran berada di atas peran RaidProtect | Naikkan peran RaidProtect, lalu klik "**Segarkan**". |
| Peran berada di atas peranmu | Minta pemilik server, atau anggota yang posisinya lebih tinggi. |
| RaidProtect tidak punya izin yang harus dikembalikan | Berikan izin itu ke peran RaidProtect. |
| Sebuah kanal mengatur "**Kelola Izin**" | Berikan izin "**Administrator**" ke RaidProtect: Discord mewajibkannya. |
| Peran milik bot atau boost | Tidak ada: hanya Discord yang bisa membuatnya ulang. |

RaidProtect tidak pernah menghapus perannya sendiri, ataupun kanal aturan dan kanal pembaruan milik server komunitas.

</details>

<details>
<summary>Pratinjau menyebut izin berbahaya?</summary>

Sebuah peran akan menerima izin sensitif, kadang bahkan **semua anggota server** (`@everyone`). Lanjutkan hanya jika kamu tahu dari mana izin itu berasal.

</details>

<details>
<summary>Sebuah emoji atau gambar tidak kembali?</summary>

RaidProtect tidak menyalin gambar. Gambar kembali selama Discord masih menyimpan file aslinya. Jika tidak, hasilnya akan menyebutkannya.

</details>

## <BotIcon name="Activity" />Selama proses berjalan {#progress}

RaidProtect membuat perubahan satu per satu. Kamu boleh menutup pesannya: semuanya tetap berjalan, dan ringkasannya tiba di [log RaidProtect](./moderation.mdx#logs). Kamu juga bisa membatalkan, tetapi yang sudah selesai tetap berlaku.

<details>
<summary>Kenapa tidak langsung mulai?</summary>

Hanya satu proses berjalan sekaligus per server, dan antrean dipakai bersama oleh semua server. Server yang sudah banyak membuat perubahan dalam satu jam juga menunggu sebentar: layar menampilkan jam mulainya, dan semuanya berjalan tanpa kamu. Server [Premium](/premium) didahulukan dan lebih cepat.

</details>

<details>
<summary>Ada kegagalan di hasilnya?</summary>

Hasilnya menyebutkan alasan setiap kegagalan. Perbaiki yang menghambat, lalu jalankan pratinjau lagi: ia hanya menampilkan yang masih tersisa.

</details>

### Pengaturan RaidProtect ikut berpindah {#rewire}

Kanal log atau peran jail dihapus, lalu dibuat ulang? RaidProtect memakai versi barunya, tanpa pengaturan apa pun. Satu-satunya pengecualian: jika kanal [captcha](./captcha.md) sudah hilang, aktifkan kembali captcha di `/settings`.

## <BotIcon name="Key" />Siapa yang bisa memulihkan? {#access}

Secara default, **hanya pemilik server** yang bisa memulihkan, mengurungkan perubahan, atau menghapus cadangan. Dia bisa mengizinkannya untuk semua administrator di `/backup` > "**Siapa yang dapat memulihkan**".

Administrator tetap bisa membuat cadangan dan melihat daftar perubahan.

:::warning
Akun administrator yang diretas bisa mengganti seluruh server. Buka pemulihan hanya jika kamu percaya pada setiap administrator.
:::

## <BotIcon name="AuditLogs" />Riwayat {#history}

Tombol "**Riwayat**" di `/backup` menampilkan 10 pemulihan dan pengurungan terakhir: siapa, kapan, dan hasilnya. [Log server](./logs.md) juga mencatat setiap cadangan yang dibuat atau dihapus.

## Pertanyaan umum {#faq}

### Bagaimana cara memulihkan kanal Discord yang terhapus?

Jalankan `/backup` dan buka "**Cadangan otomatis**". Klik "**Lihat perubahan**", centang penghapusan kanalnya, periksa pratinjau, lalu klik "**Urungkan perubahan**". Kanal dibuat ulang dengan izinnya, tetapi tanpa pesannya. Kamu bisa mundur sampai 2 hari, 30 hari dengan [Premium](/premium). Secara default, [hanya pemilik server](#access) yang bisa melakukannya.

### Bisakah pesan di kanal Discord yang terhapus dipulihkan?

Tidak. Cadangan berisi kanal, peran, izin, dan pengaturan server, tidak pernah pesan. Kanal yang dibuat ulang kembali kosong.

### Bagaimana cara membuat cadangan server Discord?

Jalankan `/backup`, klik "**Buat**", beri nama cadangan, lalu kirim. Cadangan disimpan sampai kamu menghapusnya. Selain itu, RaidProtect memperbarui cadangan otomatis setiap hari, begitu kamu sudah membuka `/backup` satu kali.

### Apa yang harus dilakukan jika akun staf diretas?

Cabut dulu izin anggota itu, atau ban dia. Di `/backup`, buka "**Cadangan otomatis**" lalu filter perubahan pada anggota itu: kamu bisa [membatalkan semua yang ia ubah](#undo-member) tanpa menyentuh bagian server lainnya.

### Apakah cadangan server gratis?

Ya. Kamu berhak atas 1 cadangan buatanmu sendiri, di samping cadangan otomatis yang mundur sampai 2 hari. Dengan [Premium](/premium), jumlahnya menjadi 5 cadangan dan 30 hari, dan prosesmu didahulukan dalam antrean.
