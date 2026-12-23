---
title: Instalasi
description: "Pasang dan atur RaidProtect di server Discord kamu hanya dalam beberapa menit, dengan wizard /setup lalu dasbor /settings."
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Mengatur RaidProtect di server Discord","description":"Memasang dan mengatur bot perlindungan RaidProtect dengan perintah /setup dan /settings.","step":[{"@type":"HowToStep","position":1,"name":"Jalankan /setup","text":"Ketik /setup di kanal tempat bot aktif untuk membuka wizard instalasi."},{"@type":"HowToStep","position":2,"name":"Pilih modul","text":"Pilih fitur yang ingin dipasang di menu \"Pilih modul yang akan dipasang\", lalu klik \"Aktifkan\"."},{"@type":"HowToStep","position":3,"name":"Periksa ringkasan","text":"Bot menampilkan ringkasan apa saja yang akan dibuat dan diaktifkan. Klik \"Aktifkan\" sekali lagi untuk menerapkannya."},{"@type":"HowToStep","position":4,"name":"Sesuaikan dengan /settings","text":"Gunakan /settings kapan saja: dasbor mengelompokkan pengaturan dalam lima tab, Umum, Kedatangan, Perlindungan, Moderasi, dan Utilitas."}]}).replace(/</g, '\\u003c')}</script>
</Head>

RaidProtect diatur dengan dua perintah: [`/setup`](#install), wizard yang memasang perlindungan penting sekaligus, dan [`/settings`](#settings), dasbor tempat kamu mengatur semua yang lain kapan saja. Panduan ini menjelaskan cara menggunakannya.

## Mulai dari mana {#etapes}

Untuk server yang baru dimulai dari nol, ini urutan yang disarankan:

1. **Jalankan [`/setup`](#install)** dan pilih modul yang akan dipasang. RaidProtect membuat kanal log, kanal, dan peran yang diperlukan, lalu menerapkan perubahan setelah menampilkan ringkasan.
2. **Buka tab "Kedatangan" di [`/settings`](#settings)**: atur [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md), dan [sambutan anggota baru](./features/onboarding.md).
3. **Buka tab "Moderasi"**: periksa kanal log dan [sanksi](./features/sanctions.mdx) (peran jail dan mute).
4. **Atur [anti-spam](./features/anti-spam.mdx)** di tab "Perlindungan": satu preset sudah cukup untuk memulai.

:::info Komunitas Discord
[Mode Komunitas](./guides/community.md) Discord hanya diperlukan oleh beberapa pengaturan, seperti pemblokiran undangan di Auto RaidMode dan [penutupan DM](./features/dm-lock.mdx). Captcha tetap berfungsi tanpanya.
:::

## Instalasi terpandu {#install}

Perintah `/setup` hanya untuk administrator. Perintah ini memasang modul yang kamu pilih sekaligus, dengan nilai default yang sudah teruji dan bisa kamu sesuaikan nanti di `/settings`.

### 🔧 Memilih modul {#recommended}

1. Jalankan perintah `/setup`.
2. Di menu "**Pilih modul yang akan dipasang**", pilih fitur yang kamu inginkan: Perintah lewat pesan, Auto RaidMode, Captcha, Usia minimum akun, Anti-spam, Laporan, Peran Tag, Penutupan DM, dan HoneyPot. Modul yang sudah aktif sudah tercentang.
3. Klik "**Aktifkan**".
4. Bot merangkum apa yang akan dibuat atau dipakai ulang. Klik "**Aktifkan**" sekali lagi untuk menerapkan, atau "**Kembali**" untuk mengubah pilihan.

<Settings start="setup" />

Setelah dikonfirmasi, RaidProtect akan:

- membuat kanal `#raidprotect-logs` jika belum ada, yang terlihat oleh administrator dan orang yang menambahkan bot;
- mencabut izin berbahaya dari `@everyone` (Administrator, Ban Anggota, Kick Anggota, Kelola Server, Kelola Kanal, Kelola Peran, Kelola Pesan, Kelola Webhook, Kelola Utas, Sebut @everyone, @here, dan Semua Peran, Timeout Anggota);
- mengaktifkan setiap modul yang dipilih dengan nilai defaultnya: prefiks `?`, Auto RaidMode pada 10 anggota dalam 10 detik, captcha dengan kanal `#verifikasi` dan peran `@Belum terverifikasi`, usia minimum 6 jam, anti-spam dan laporan aktif, peran `@Tag`, penutupan DM, serta kanal jebakan [HoneyPot](./features/honeypot.md).

:::tip Menonaktifkan modul
Menghapus centang modul di `/setup` tidak menonaktifkannya. Untuk mematikan sebuah fitur, gunakan [`/settings`](#settings).
:::

[Peran otomatis dan pesan selamat datang](./features/onboarding.md) tidak termasuk dalam wizard: atur keduanya di tab "**Kedatangan**" pada `/settings`.

### 🧭 Wizard instalasi baru {#wizard}

Wizard `/setup` yang baru menggantikan daftar modul dengan alur terpandu:

- **Bagian demi bagian**: Umum (dengan bahasa server), Anggota baru, Perlindungan, dan Moderasi, satu langkah dalam satu waktu. **Tampilan ringkas** menyatukan semuanya di satu layar, cukup satu klik.
- **Saran yang disesuaikan**: berdasarkan ukuran server, apakah server publik, berkomunitas, atau punya tag, wizard mencentang perlindungan yang disarankan dan menjelaskan alasannya.
- **Lebih banyak modul**: [pesan selamat datang](./features/onboarding.md#welcome-message) (beserta kanalnya), filter [Server lain](./features/automod.md#servers) yang menghapus undangan ke server lain, dan [slowmode preventif](./features/slowmode.md) ([Premium](/id/premium)) di kanal pilihanmu. [DISCON](./features/discon.md) dijelaskan di sana: fitur ini selalu aktif, tanpa perlu memasang apa pun.
- **Pemeriksaan sebelum mulai**: wizard menunjukkan izin yang belum dimiliki RaidProtect dan peran yang berada di atas perannya, lengkap dengan tombol "**Periksa ulang**".
- **Ringkasan** dari apa yang akan dibuat, diubah, atau diatur. Tidak ada yang diterapkan sebelum kamu menekan "**Pasang**".
- **Server yang sudah diatur diperiksa, bukan diulang**: panel captcha yang sudah ada dan penutupan DM yang sudah aktif tetap dipertahankan.
- **Setelah itu**: pratinjau [audit keamanan](./features/audit.md) menutup instalasi, dengan pintasan untuk mencoba captcha, mengkustomisasi pesan selamat datang, atau membuka semua pengaturan. Langkah yang gagal bisa diulang dengan menjalankan `/setup` lagi.

## Mengubah konfigurasi {#settings}

Perintah `/settings` membuka dasbor RaidProtect. Perintah ini hanya untuk administrator dan muncul sebagai pesan pribadi sementara yang hanya terlihat olehmu.

### 🔍 Dasbor {#menu}

Pengaturan dikelompokkan dalam lima tab:

- **Umum**: [bahasa](./language.md), [perintah lewat pesan](./guides/prefix.md), [izin](./guides/prefix.md#permissions), zona waktu server, dan [hierarki peran](#hierarchy).
- **Kedatangan**: [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [usia minimum akun](./features/onboarding.md#minage), [peran otomatis](./features/onboarding.md#autorole), dan [pesan selamat datang](./features/onboarding.md#welcome-message).
- **Perlindungan**: [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([filter gambar](./features/scam-images.md), [tautan](./features/automod.md#links), [server lain](./features/automod.md#servers), dan [ekstensi file](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventif](./features/slowmode.md), [Authentification Manager](./features/authentication-manager.mdx), dan [penutupan DM](./features/dm-lock.mdx).
- **Moderasi**: [sanksi](./features/sanctions.mdx), [akun ganda](./features/alt-accounts.md)\*, log, [laporan](./features/reports.md), dan [transparansi](./features/transparency.md).
- **Utilitas**: [peran tag](./features/tag-role.md), [kunci kanal](./features/channel-lock.md), [peran bertugas](./features/moderation.mdx#onduty), dan penyimpanan pesan dalam cache.

\* Bagian dari Identity Update, masih dalam uji coba dan sudah tersedia di beta.

Setiap baris menampilkan nilai pengaturan saat ini dan sebuah tombol: "**Atur**" membuka layar khusus, "**Ubah**" membuka jendela isian. Setiap perubahan langsung berlaku.

`/settings` tetap terbuka meskipun RaidProtect tidak memiliki izin **Kelola Kanal** atau **Kelola Peran**. Setiap tindakan yang membutuhkannya ("**Buatkan satu untuk saya**", mengaktifkan captcha atau memilih kanalnya, kanal HoneyPot, jail, dan laporan) akan ditolak dengan menyebutkan izin yang kurang. Di layar captcha, pemilih kanal serta tombol "**Buat**" dan "**Aktifkan**" nonaktif selama RaidProtect belum memiliki **Kick Anggota** dan **Kelola Peran**.

Setelah pembaruan, lencana **Baru** menandai pengaturan yang baru hadir selama dua minggu, begitu juga tab-nya selama belum kamu buka.

Jelajahi dasbor di bawah ini, tombolnya bisa diklik:

<Settings start="home:arrivals" />

:::info Fitur Premium
Layar yang khusus [Premium](/id/premium) tetap bisa dilihat.
:::

### 🕒 Zona waktu {#timezone}

Zona waktu dipakai untuk semua yang diposting RaidProtect pada jam tertentu, seperti [rekap transparansi](./features/transparency.md#recaps).

1. Jalankan perintah `/settings`.
2. Di tab "**Umum**", klik "**Ubah**" di samping "**Zona waktu**".
3. Pilih selisih UTC kamu, atau masukkan pengenal zona waktu seperti `Europe/Paris` agar waktu musim panas diatur otomatis.

Tanpa pengaturan, server memakai UTC.

### 🪜 Hierarki peran {#hierarchy}

Discord hanya mengizinkan bot mengelola peran yang berada di bawah peran tertingginya. Untuk peran yang berada di atas RaidProtect, bot tidak bisa memberikannya, mencabutnya, atau memberi sanksi kepada anggota yang memilikinya. Layar "**Hierarki**" menunjukkan keadaannya:

1. Jalankan perintah `/settings`.
2. Di tab "**Umum**", klik "**Periksa**" di samping "**Hierarki**".

<Settings start="hierarchy" />

Layar ini menunjukkan posisi peran tertinggi RaidProtect, lalu:

- **Pengaturan yang tidak bisa berfungsi**: peran di atas RaidProtect yang justru harus diberikan atau dicabutnya, seperti peran jail atau peran otomatis, beserta pengaturan yang memakainya.
- **Peran di atas RaidProtect**: masing-masing dengan jumlah anggotanya. RaidProtect tidak bisa memberi sanksi kepada anggota ini.
- **Peran yang dikelola oleh integrasi**: peran milik bot, boost, atau langganan. Tidak ada yang memberikannya secara manual; jika berada di atas RaidProtect, peran ini hanya menghalanginya memberi sanksi kepada anggota yang memilikinya.

Untuk memperbaikinya, buka Pengaturan Server > Peran, seret peran RaidProtect ke atas peran yang harus dikelolanya, lalu klik "**Periksa ulang**". "**Cara menaikkan RaidProtect**" mengingatkan langkah-langkah ini.

:::info
Kamu hanya bisa memindahkan peran ke posisi di bawah peran tertinggimu sendiri, kecuali kamu pemilik server.
:::

### 🔄 Mereset pengaturan {#reset}

1. Buka pengaturan yang kamu inginkan.
2. Klik "**Setel ulang**".

Reset langsung berlaku, tanpa konfirmasi. Hanya tindakan yang merusak, seperti menghapus captcha, yang meminta konfirmasi.

### 🎨 Mengkustomisasi bot <span className="badge-premium">Premium</span> {#customize}

Tombol "**Kustomisasi**" di bagian bawah dasbor mengubah tampilan RaidProtect di servermu: nama panggilan, avatar, banner, font, serta efek dan warna nama panggilan.

<Settings start="customize" />

Gambar yang diterima berformat PNG, JPEG, GIF, atau WebP, hingga 10 MB. Jika Premium berakhir, avatar, banner, dan gaya nama panggilan kembali seperti milik RaidProtect; nama panggilan tetap dipertahankan.

## Konfigurasi apa untuk servermu? {#quelle-config}

Wizard `/setup` sudah mencakup hal-hal penting. Jika kamu mulai dari nol, atau menyiapkan instalasi dengan bantuan AI, cari yang sesuai dengan servermu: setiap kebutuhan menunjuk ke fitur yang menjawabnya.

- **[Raid](/id/learn/discord-raid), gelombang akun yang masuk sekaligus**: [Auto RaidMode](./features/raid-mode.md) memblokir atau menyaring anggota baru selama serangan berlangsung, dan [DISCON](./features/discon.md) memungkinkanmu memperketat seluruh server dengan satu klik.
- **[Spam](/id/learn/spam-discord), iklan, tautan penipuan**: [anti-spam](./features/anti-spam.mdx) memberi sanksi secara otomatis, dan [HoneyPot](./features/honeypot.md) menjebak akun spam.
- **[Bot](/id/learn/self-bot) yang bergabung secara massal**: [captcha](./features/captcha.md) membuat setiap anggota baru membuktikan bahwa dirinya manusia, dan [usia minimum akun](./features/onboarding.md#minage) menyingkirkan akun yang baru dibuat kemarin.
- **Penipuan berbentuk gambar** (giveaway palsu, phishing): [filter gambar](./features/scam-images.md) mendeteksi dan menghapusnya.
- **Risiko [nuke](/id/learn/discord-nuke) atau akun staf yang diretas**: terapkan [hak akses minimum](/id/learn/least-privilege) dan [Authentification Manager](./features/authentication-manager.mdx).
- **Komunitas yang bisa membantumu memoderasi**: aktifkan [laporan](./features/reports.md).

Setelah itu, sesuaikan [sanksi](./features/sanctions.mdx) (kick, timeout, ban, jail) dengan servermu.

:::info Ada masalah konfigurasi?
Jika kamu mengalami masalah, lihat bagian [Gangguan](./guides/malfunctions.md) atau bergabunglah dengan [server dukungan](https://raidprotect.bot/discord) kami untuk mendapatkan bantuan.
:::
