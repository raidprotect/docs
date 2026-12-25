---
title: "Cara memasang RaidProtect di server Discord"
sidebar_label: Instalasi
description: "Pasang RaidProtect di server Discord kamu dalam hitungan menit: wizard /setup mengaktifkan perlindungan yang disarankan, /settings mengatur sisanya."
keywords: ["cara pasang bot", "invite bot", "tambah bot", "setting bot", "mulai", "pertama kali pakai"]
---

import Head from '@docusaurus/Head';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<Head>
  <script type="application/ld+json">{JSON.stringify({"@context":"https://schema.org","@type":"HowTo","name":"Cara memasang RaidProtect di server Discord","description":"Memasang dan mengatur bot perlindungan RaidProtect dengan perintah /setup dan /settings.","step":[{"@type":"HowToStep","position":1,"name":"Jalankan /setup","text":"Ketik /setup di kanal tempat bot aktif untuk membuka wizard instalasi."},{"@type":"HowToStep","position":2,"name":"Pilih perlindungan","text":"Telusuri bagian Umum, Anggota baru, Perlindungan, dan Moderasi. Perlindungan yang disarankan untuk servermu sudah dicentang: sesuaikan sesuai kebutuhan."},{"@type":"HowToStep","position":3,"name":"Konfirmasi ringkasan","text":"Bot menampilkan ringkasan apa yang akan dibuat, diubah, dan diatur. Klik “Pasang” untuk menerapkannya."},{"@type":"HowToStep","position":4,"name":"Sesuaikan dengan /settings","text":"Gunakan /settings kapan saja: dasbor mengelompokkan pengaturan dalam lima tab, Umum, Kedatangan, Perlindungan, Moderasi, dan Utilitas."}]}).replace(/</g, '\\u003c')}</script>
</Head>

Baru saja menambahkan RaidProtect ke server Discord kamu? Dua perintah sudah cukup untuk mengaturnya: [`/setup`](#install) memasang perlindungan yang disarankan sekaligus, dan [`/settings`](#settings) memungkinkan kamu mengatur semuanya kapan pun. Bot belum ada di servermu? [Undang bot](https://raidprotect.bot/invite) dulu.

## <BotIcon name="Info" />Mulai dari mana {#etapes}

Untuk server yang baru dimulai, ikuti urutan ini:

1. **Periksa posisi bot.** RaidProtect butuh izin **Administrator** dan peran sejajar dengan peran administrator: ia tidak bisa memberi sanksi kepada anggota yang [posisinya di atasnya](#hierarchy).
2. **Jalankan [`/setup`](#install)** dan pilih perlindungan yang akan dipasang. RaidProtect membuat kanal log, kanal, dan peran yang dibutuhkan, setelah menunjukkan ringkasan kepadamu.
3. **Atur kedatangan** di tab “**Kedatangan**” pada [`/settings`](#settings): [captcha](./features/captcha.md), [Auto RaidMode](./features/raid-mode.md), dan [penyambutan anggota baru](./features/onboarding.md).
4. **Atur sanksi** di tab “**Moderasi**”: [peran jail dan mute](./features/sanctions.mdx). [Kanal log](./features/moderation.mdx#logs) RaidProtect diperiksa di tab “**Utilitas**”.
5. **Atur [anti-spam](./features/anti-spam.mdx)** di tab “**Perlindungan**”: satu preset sudah cukup untuk memulai.

:::info Komunitas Discord
Hanya beberapa pengaturan yang butuh [mode Komunitas](./guides/community.md) Discord, seperti pemblokiran undangan Auto RaidMode dan [penutupan DM](./features/dm-lock.mdx). Captcha berfungsi tanpanya.
:::

## <BotIcon name="Succeed" />Memasang perlindungan dengan /setup {#install}

<Command name="/setup" />

Wizard memandu kamu bagian demi bagian. Tidak ada yang dibuat atau diubah sebelum ringkasan akhir, kecuali bahasa, yang langsung berlaku begitu kamu memilihnya.

### Mengikuti wizard {#recommended}

<Settings start="setup:0" />

1. <Anchor id="wizard" />Jalankan perintah `/setup`. Jika RaidProtect kekurangan izin, atau ada peran yang berada di atas perannya, wizard akan memberi tahu. Saat tombol “**Periksa ulang**” muncul, perbaiki lalu klik tombol itu.
2. Telusuri bagian **Umum**, **Anggota baru**, **Perlindungan**, dan **Moderasi** dengan “**Berikutnya**”. Di tiap bagian, centang perlindungan yang kamu inginkan. Untuk melihat semuanya di satu layar, klik “**Tampilan ringkas**”.
3. Klik “**Lanjutkan**” untuk menampilkan ringkasan apa yang akan dibuat, diubah, atau diatur.
4. Klik “**Pasang**” untuk menerapkannya.

Wizard sudah mencentang perlindungan yang disarankan untuk servermu, sesuai ukurannya, apakah publik, komunitas, atau punya tag, dan menjelaskan alasannya. Berikut isi tiap bagian, beserta pengaturan awalnya:

| Bagian | Perlindungan | Pengaturan awal |
|---|---|---|
| **Umum** | [Bahasa](./language.md) server | Bahasa server Discord kamu |
| | [Perintah lewat pesan](./guides/prefix.md) | Prefiks `?` |
| **Anggota baru** | [Auto RaidMode](./features/raid-mode.md) | 10 anggota dalam 10 detik |
| | [Captcha](./features/captcha.md) | Kanal `#verifikasi` dan peran `@Belum terverifikasi` |
| | [Usia minimum akun](./features/onboarding.md#minage) | 6 jam |
| | [Pesan sambutan](./features/onboarding.md#welcome-message) | Di kanal pilihanmu |
| **Perlindungan** | [Anti-spam](./features/anti-spam.mdx) | Aktif |
| | [Server lain](./features/automod.md#servers) | Menghapus undangan ke server lain |
| | [HoneyPot](./features/honeypot.md) | Satu kanal jebakan |
| | [Slowmode preventif](./features/slowmode.md) <PremiumTag /> | Di kanal pilihanmu |
| | [Penutupan DM](./features/dm-lock.mdx) | Aktif |
| **Moderasi** | [Laporan](./features/reports.md) | Aktif |
| | [Peran Tag](./features/tag-role.md) | Peran `@Tag` |

[DISCON](./features/discon.md) juga dijelaskan di wizard: ia selalu aktif, tidak ada yang perlu dipasang. [Peran otomatis](./features/onboarding.md#autorole) tidak ada di sana: atur di tab “**Kedatangan**” pada `/settings`.

### Apa yang diubah RaidProtect di servermu {#changes}

Selain perlindungan yang dipilih, instalasi ini:

- **membuat kanal `#raidprotect-logs`** jika belum ada, yang terlihat oleh administrator dan orang yang menambahkan bot;
- **mencabut izin berbahaya dari `@everyone`**: Administrator, Ban, Kick, Kelola Server, kanal, peran, pesan, webhook, dan thread, Mention `@everyone`, Timeout.

Di akhir, pratinjau [audit keamanan](./features/audit.md) menunjukkan apa lagi yang bisa ditingkatkan. Pintasan memungkinkan kamu menguji captcha, menyesuaikan pesan sambutan, atau membuka semua pengaturan.

### Menjalankan /setup lagi nanti {#rerun}

Kamu bisa menjalankan `/setup` lagi di server yang sudah diatur, atau untuk melanjutkan langkah yang gagal. Perlindungan yang aktif sudah tercentang dan tidak dibuat ulang: panel captcha yang ada dan penutupan DM yang sudah aktif tetap dipertahankan.

:::warning Menonaktifkan perlindungan
Menghapus centang perlindungan di `/setup` tidak menonaktifkannya. Untuk mematikannya, gunakan [`/settings`](#settings).
:::

## <BotIcon name="Settings" />Mengubah konfigurasi dengan /settings {#settings}

<Command name="/settings" />

Perintah ini membuka dasbor RaidProtect, dalam pesan sementara yang hanya terlihat olehmu.

### Dasbor {#menu}

Coba di bawah ini, tombolnya bisa diklik:

<Settings start="home:arrivals" />

Setiap baris menampilkan nilai pengaturan saat ini dan sebuah tombol: "**Atur**" membuka layar khusus, "**Ubah**" membuka jendela isian. Setiap perubahan langsung berlaku.

| Tab | Yang kamu atur di sana |
|---|---|
| **Umum** | [Bahasa](./language.md), [perintah lewat pesan](./guides/prefix.md), [izin](./guides/prefix.md#permissions), [zona waktu](#timezone) server, dan [hierarki peran](#hierarchy) |
| **Kedatangan** | [Auto RaidMode](./features/raid-mode.md), [captcha](./features/captcha.md), [usia minimum akun](./features/onboarding.md#minage), [peran otomatis](./features/onboarding.md#autorole), dan [pesan sambutan](./features/onboarding.md#welcome-message) |
| **Perlindungan** | [DISCON](./features/discon.md), [anti-spam](./features/anti-spam.mdx), [AutoMod](./features/automod.md) ([filter gambar](./features/scam-images.md), [tautan](./features/automod.md#links), [server lain](./features/automod.md#servers), dan [ekstensi file](./features/automod.md#files)), [HoneyPot](./features/honeypot.md), [slowmode preventif](./features/slowmode.md), [Authentication Manager](./features/authentication-manager.mdx), dan [penutupan DM](./features/dm-lock.mdx) |
| **Moderasi** | [Sanksi](./features/sanctions.mdx), [kebijakan moderasi](./features/sanctions.mdx#escalation), [akun ganda](./features/alt-accounts.md) (Identity Update, eksperimen khusus server Premium), [log server](./features/logs.md), [laporan](./features/reports.md), dan [transparansi](./features/transparency.md) |
| **Utilitas** | [Backup](./features/backup.md), [peran tag](./features/tag-role.md), [penguncian kanal](./features/channel-lock.md), [peran bertugas](./features/moderation.mdx#onduty), [log RaidProtect](./features/moderation.mdx#logs), dan cache pesan |

Layar yang khusus [Premium](/premium) tetap bisa dilihat. Setelah pembaruan, lencana **Baru** menandai pengaturan yang baru datang selama dua minggu, begitu juga tabnya selama belum kamu buka.

<details>
<summary>Tombol abu-abu atau tindakan ditolak</summary>

`/settings` tetap terbuka meski RaidProtect tidak punya izin **Kelola Kanal** atau **Kelola Peran**. Setiap tindakan yang membutuhkannya (“**Buatkan satu untuk saya**”, mengaktifkan captcha atau memilih kanalnya, kanal HoneyPot, jail, laporan) akan ditolak dengan menyebut izin yang kurang.

Di layar captcha, pemilih kanal serta tombol “**Buat**” dan “**Aktifkan**” berwarna abu-abu selama RaidProtect belum punya **Kick Anggota** dan **Kelola Peran**.

</details>

### Hierarki peran {#hierarchy}

Discord hanya mengizinkan bot mengelola peran yang berada di bawah peran tertingginya. Jika sebuah peran ada di atas RaidProtect, bot tidak bisa memberikan atau mencabutnya, ataupun memberi sanksi kepada anggota yang memilikinya. Layar “**Hierarki**” menunjukkan peran yang bermasalah:

<SettingsPath to={['Umum', 'Hierarki']} />

Klik “**Periksa**”.

<Settings start="hierarchy" />

Layar ini menunjukkan posisi peran tertinggi RaidProtect, lalu:

- **Pengaturan yang tidak bisa berfungsi**: peran di atas RaidProtect yang justru harus diberikan atau dicabutnya, seperti peran jail atau peran otomatis, beserta pengaturan yang memakainya.
- **Peran di atas RaidProtect**: masing-masing dengan jumlah anggotanya. RaidProtect tidak bisa memberi sanksi kepada anggota ini.
- **Peran yang dikelola integrasi**: peran milik bot, boost, atau langganan. Tidak ada yang memberikannya secara manual; jika berada di atas RaidProtect, peran ini hanya mencegahnya memberi sanksi kepada anggota yang memilikinya.

**Untuk memperbaiki**, buka Pengaturan Server > Peran, lalu seret peran RaidProtect ke atas peran yang harus dikelolanya. Setelah itu klik “**Periksa ulang**”. “**Cara menaikkan RaidProtect**” mengingatkan langkah-langkah ini.

:::info
Kamu hanya bisa memindahkan peran ke posisi di bawah peran tertinggimu sendiri, kecuali kamu pemilik server.
:::

### Zona waktu {#timezone}

<SettingsPath to={['Umum', 'Zona waktu']} />

Zona waktu dipakai untuk semua yang dipublikasikan RaidProtect pada jam tertentu, seperti [rekap transparansi](./features/transparency.md#recaps). Klik “**Ubah**”, lalu pilih selisih UTC kamu, atau masukkan pengenal zona waktu seperti `Europe/Paris` agar waktu musim panas diatur otomatis. Tanpa pengaturan, server memakai UTC.

### Mengatur ulang pengaturan {#reset}

Buka pengaturan di `/settings`, lalu klik “**Setel ulang**”. Pengaturan langsung diatur ulang, tanpa konfirmasi. Hanya tindakan yang merusak, seperti menghapus captcha, yang meminta konfirmasi.

### Menyesuaikan bot <span className="badge-premium">Premium</span> {#customize}

<PremiumCard only compact>

Tombol "**Kustomisasi**" di bagian bawah dasbor mengubah tampilan RaidProtect di servermu: nama panggilan, avatar, banner, font, serta efek dan warna nama panggilan.

Gambar yang diterima berformat PNG, JPEG, GIF, atau WebP, hingga 10 MB. Jika Premium berakhir, avatar, banner, dan gaya nama panggilan kembali ke bawaan RaidProtect; nama panggilannya dipertahankan.

</PremiumCard>

<Settings start="customize" />

## <BotIcon name="Search" />Konfigurasi apa untuk servermu? {#quelle-config}

Wizard `/setup` sudah mencakup yang utama. Untuk melangkah lebih jauh, atau menyiapkan instalasi dengan bantuan AI, mulailah dari apa yang kamu khawatirkan:

| Masalahmu | Yang perlu diatur |
|---|---|
| [Raid](/learn/discord-raid): gelombang akun yang masuk sekaligus | [Auto RaidMode](./features/raid-mode.md) memblokir atau menyaring kedatangan selama serangan. [DISCON](./features/discon.md) memungkinkan kamu memperketat seluruh server dengan satu klik. |
| [Spam](/learn/spam-discord), iklan, tautan penipuan | [Anti-spam](./features/anti-spam.mdx) memberi sanksi otomatis. [HoneyPot](./features/honeypot.md) menjebak akun spam. |
| [Bot](/learn/self-bot) yang bergabung secara massal | [Captcha](./features/captcha.md) membuat setiap pendatang membuktikan bahwa ia manusia. [Usia minimum akun](./features/onboarding.md#minage) menyingkirkan akun yang baru dibuat kemarin. |
| Penipuan berbentuk gambar (giveaway palsu, phishing) | [Filter gambar](./features/scam-images.md) mendeteksi dan menghapusnya. |
| Risiko [nuke](/learn/discord-nuke) atau akun staf yang diretas | Terapkan [hak akses minimum](/learn/least-privilege) dan gunakan [Authentication Manager](./features/authentication-manager.mdx). |
| Komunitas yang bisa membantu kamu memoderasi | Aktifkan [laporan](./features/reports.md). |

Setelah itu, sesuaikan [sanksi](./features/sanctions.mdx) (kick, timeout, ban, jail) dengan servermu.

Ada masalah konfigurasi? Lihat [kendala](./guides/malfunctions.md) atau bergabunglah ke [server dukungan](https://raidprotect.bot/discord) kami.

## Pertanyaan umum {#faq}

### Bagaimana cara menambahkan RaidProtect ke server Discord?

[Undang RaidProtect](https://raidprotect.bot/invite) dari situs resmi kami, beri izin Administrator, lalu jalankan `/setup`. Ada salinan bot yang beredar dengan nama yang sama: jangan lewat tautan lain.

### Siapa yang bisa memakai /setup dan /settings?

Kedua perintah ini hanya untuk administrator server.

### Kenapa RaidProtect butuh izin Administrator?

Izin ini memungkinkannya memoderasi semua kanalmu secara otomatis. Letakkan juga perannya sejajar dengan peran administrator: Discord tidak mengizinkannya memberi sanksi kepada anggota yang perannya berada di atas perannya.

### Bagaimana cara menonaktifkan fitur RaidProtect?

Buka `/settings`, masuk ke tab fitur tersebut, lalu nonaktifkan. Menjalankan `/setup` lagi dan menghapus centang perlindungan tidak cukup.
