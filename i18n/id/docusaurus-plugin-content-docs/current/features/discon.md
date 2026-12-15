---
title: DISCON
description: "DISCON RaidProtect mengatur tingkat bahaya server Discord kamu dengan satu klik: 5 level yang memperketat perlindungan selama raid."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**DISCON** adalah tingkat bahaya servermu, dengan model DEFCON. Saat [raid](/id/learn/discord-raid), timmu tidak perlu lagi membuka `/settings` untuk mengubah verifikasi Discord, mengaktifkan captcha, dan menutup DM satu per satu: satu klik di panel DISCON, dan kami langsung menerapkan semua perlindungan pada level yang dipilih. Satu klik lagi, dan kami membatalkan apa yang tadi kami aktifkan.

## ❓ Bagaimana cara kerjanya? {#working}

- **Lima level**: dari level 5 (tenang) sampai level 1 (bencana). Semakin rendah levelnya, semakin ketat perlindungannya.
- **Satu panel untuk tim**: pesan yang diposting di kanal khusus staf, dengan satu tombol per level. Satu klik cukup untuk mengganti level.
- **Efek yang dihitung untuk servermu**: apa yang dilakukan sebuah level bergantung pada konfigurasimu (captcha sudah diatur atau belum, mode Komunitas, tindakan Auto RaidMode). Skala yang ditampilkan di konfigurasi dan di panel menjelaskan persis apa yang akan terjadi di servermu.
- **Kembali dengan rapi**: saat level diturunkan, kami hanya mematikan apa yang diaktifkan sendiri oleh DISCON. Captcha, Penutupan DM, atau mode raid yang sudah kamu aktifkan secara manual tetap berjalan.
- **Perubahan manual**: level tidak pernah berubah sendiri, timmulah yang memutuskan.

## 🚦 Lima level {#levels}

| Level | Nama | Yang kami terapkan |
|---|---|---|
| 🔵 **DISCON 5** | Semua aman | Verifikasi Discord sedang, tidak ada yang lain. Ini level default. |
| 🟢 **DISCON 4** | Waspada | [Captcha](./captcha.md) diaktifkan jika sudah diatur (kanal dan peran). Tanpa captcha, verifikasi Discord dinaikkan menjadi tinggi sebagai gantinya. |
| 🟡 **DISCON 3** | Siaga | Verifikasi Discord maksimum, captcha diaktifkan jika sudah diatur, [Penutupan DM](./dm-lock.mdx). Captcha berlaku untuk **semua** anggota baru. |
| 🔴 **DISCON 2** | Kritis | Semua yang ada di level 3, ditambah **captcha dibekukan**: tidak ada yang bisa masuk. Tanpa captcha, kami mengaktifkan [mode raid](./raid-mode.md) sebagai gantinya. |
| ⚪ **DISCON 1** | Bencana | Semua yang ada di level 2, ditambah **penguncian**: @everyone tidak bisa lagi menulis, bereaksi, berbicara di kanal suara, atau memakai perintah. |

### Verifikasi Discord {#verification}

Setiap level menetapkan tingkat verifikasi Discord servermu: sedang pada level 5 dan 4 (tinggi pada level 4 jika captcha belum diatur), maksimum dari level 3 sampai level 1.

### Captcha saat masuk dan captcha dibekukan {#captcha}

- **Level 4**: kami mengaktifkan captcha jika sudah diatur, bahkan jika sebelumnya kamu menonaktifkannya, tanpa mengubah kanal maupun perannya. Captcha lalu mengikuti pengaturan [pemicu](./captcha.md#trigger)-mu: pada **Otomatis**, captcha belum diwajibkan untuk siapa pun di luar raid.
- **Level 3**: captcha berlaku untuk semua anggota baru, apa pun pemicunya (lihat [prioritas atas pemicu](#priority)).
- **Level 2 dan 1**: kami mengaktifkan captcha dan **membekukannya**. Anggota baru menerima peran verifikasi dan menunggu di balik pintu: mereka tidak bisa menyelesaikan tantangan selama level itu bertahan. Setelah level dinaikkan kembali, mereka melewati captcha seperti biasa, tanpa perlu bergabung lagi. Saat level turun, kami mengembalikan captcha ke keadaan sebelumnya.

### Penutupan DM {#dm-lock}

Mulai level 3, kami mengaktifkan [Penutupan DM](./dm-lock.mdx): penipuan lewat DM justru meningkat saat server ditutup. Fitur ini membutuhkan [mode Komunitas](../guides/community.md) dan izin "**Kelola Server**" untuk RaidProtect. Tanpa syarat ini, level tetap diterapkan dan sebuah peringatan memberi tahu bahwa pemblokiran DM tidak bisa diaktifkan.

### Penguncian level 1 {#lockdown}

Pada level 1, kami mencabut izin berbicara dari peran **@everyone**: mengirim pesan (termasuk di utas), menambahkan reaksi, membuat utas, mengirim pesan suara, melampirkan file, berbicara di kanal suara, dan memakai perintah aplikasi. Izin-izin itu dikembalikan persis seperti semula saat level diturunkan.

## 🧩 Prasyarat level 2 dan 1 {#requirements}

Agar level 2 dan 1 benar-benar menahan anggota baru di pintu masuk, salah satu dari dua syarat ini harus dipenuhi:

- **Captcha yang sudah diatur** (kanal dan peran verifikasi): ini solusi yang disarankan. Captcha yang dibekukan menahan semua orang, lalu mengizinkan anggota yang sah masuk setelah keadaan tenang. [Atur captcha](./captcha.md#config).
- **Jika tidak, tindakan Auto RaidMode disetel ke "Kick pendatang baru"**: tanpa captcha, kami mengaktifkan mode raid, dan tindakannyalah yang menentukan nasib anggota baru. Dengan tindakan "**Blokir undangan**" (pengaturan default), mode raid yang dibuka oleh DISCON tidak men-kick siapa pun. Atur di [konfigurasi Auto RaidMode](./raid-mode.md#config).

Penguncian level 1 juga membutuhkan RaidProtect bisa mengubah peran @everyone (izin "**Kelola Peran**"). Jika tidak bisa, sebuah peringatan akan memberitahumu.

## 🔓 Yang tidak dikunci oleh level 1 {#lockdown-leaks}

Penguncian hanya menyentuh peran **@everyone**. Jadi anggota tetap bisa berbicara jika ada sumber lain yang memberinya izin:

- **Peran yang diperoleh tanpa moderator** dan yang sendiri memiliki izin-izin ini: peran dari pertanyaan Onboarding Discord, [peran otomatis](./onboarding.md#autorole) RaidProtect.
- **Izin kanal** yang diberikan untuk salah satu peran tersebut.
- **Izin @everyone yang diberikan pada sebuah kanal** (misalnya "Kirim Pesan" diizinkan di `#umum`).

Konfigurasi DISCON mendaftar akses-akses ini dalam kotak oranye. Untuk menetralkannya, cabut izin-izin ini dari peran yang bersangkutan dan biarkan izin itu ada pada @everyone di tingkat server: izin server sudah cukup, sehingga izin pada kanal tidak diperlukan lagi.

:::tip
Peran timmu boleh tetap memiliki izin kanalnya sendiri: itulah yang memungkinkan mereka terus memoderasi selama penguncian.
:::

## ⚖️ Prioritas atas pemicu otomatis {#priority}

[Captcha](./captcha.md#trigger) punya pengaturan pemicu (Otomatis, Cerdas, Selalu). Mulai **level 3**, DISCON didahulukan daripada pengaturan itu: captcha berlaku untuk **semua** anggota baru, tanpa penilaian kasus per kasus. DISCON adalah keputusan timmu, dan pemicu otomatis tidak mempersoalkannya.

Untuk itu, captcha harus sudah [diatur](./captcha.md#config), lengkap dengan kanal dan perannya. Jika captcha hanya dinonaktifkan, kami mengaktifkannya selama peringatan berlangsung. Jika captcha belum pernah diatur, DISCON tidak bisa memberlakukannya: verifikasi Discord diperketat dan, pada level 2 dan 1, [mode raid](./raid-mode.md) mengambil alih.

## 🛠️ Konfigurasi DISCON {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**DISCON**".
4. Pilih kanal panel (teks atau suara) di pemilih, atau klik "**Buat kanal panel**".
5. Opsional ([Premium](/id/premium)), pilih kanal suara status, atau klik "**Buat kanal status**".

Di bawah konfigurasi, kamu melihat level saat ini, lima tombol level, dan **skala level**, yang menjelaskan apa yang akan dilakukan setiap level di servermu.

<Settings start="discon" />

### Kanal panel {#panel-channel}

Tombol-tombol panel tidak meminta izin apa pun: **akses ke kanal itulah yang berfungsi sebagai kontrol**. Karena itu, pilih kanal yang khusus untuk timmu.

- Kanal yang terlihat oleh seluruh server ditolak: anggota mana pun bisa mengubah level di sana.
- Kanal suara juga bisa dipakai: panel lalu diposting di kanal teks bawaannya.
- "**Buat kanal panel**" membuat kanal `#discon` yang tidak terlihat oleh @everyone. Setelah itu, buka aksesnya untuk peran timmu.

### Kanal suara status <span className="badge-premium">Premium</span> {#voice}

Kanal suara yang namanya menampilkan level yang sedang berlaku, terlihat sekilas di daftar kanal: `🔵 DISCON 5`, `🟢 DISCON 4`, `🟡 DISCON 3`, `🔴 DISCON 2`, `⚪ DISCON 1`. Tidak ada yang bisa terhubung ke kanal ini. "**Buat kanal status**" membuatnya di samping kanal panel, dengan izin yang sama.

:::info
Discord membatasi penggantian nama kanal sekitar 2 kali setiap 10 menit. Jika kamu mengganti level lebih cepat, nama kanal suara bisa tertinggal: panel tetap menjadi acuan.
:::

## 📟 Panel DISCON {#panel}

Panel adalah pesan yang diposting di kanal yang dipilih. Panel menampilkan level saat ini, legenda lima level beserta efeknya di servermu, dan lima tombol level. Warnanya mengikuti level yang sedang berlaku.

Untuk mengganti level, cukup klik tombol yang sesuai. Jika level hanya bisa diterapkan sebagian (captcha belum diatur, mode Komunitas tidak ada, izin kurang), sebuah peringatan sementara akan memberitahumu.

Panel DISCON juga merupakan [tempat khusus untuk `/display staff`](./display.mdx#staff): kamu bisa menambahkan blok di sana dari `/display staff`, tetapi kanalnya hanya diatur dari konfigurasi DISCON.

## 📑 Log DISCON {#logs}

Setiap perubahan level dicatat di [log server](./moderation.mdx#logs) kamu, beserta anggota yang melakukannya:

- "**Level bahaya** dinaikkan dari 5 ke 3 oleh @Moderator."
- "**Level bahaya** diturunkan dari 3 ke 5 oleh @Moderator."

## Pertanyaan yang sering diajukan {#faq}

### Siapa yang bisa mengganti level DISCON?

Siapa pun yang bisa melihat kanal panel. Tombol-tombolnya tidak memeriksa izin apa pun: kanal yang dikhususkan untuk tim itulah yang menjadi penyaringnya. Administrator juga bisa mengganti level dari `/settings`.

### Apakah level DISCON berubah otomatis saat raid?

Tidak. DISCON selalu dikendalikan oleh timmu. [Auto RaidMode](./raid-mode.md) tetap menjadi perlindungan otomatis terhadap gelombang anggota baru.

### Apa yang terjadi saat level diturunkan ke 5?

Kami mengembalikan verifikasi ke sedang dan membatalkan apa yang diaktifkan DISCON: captcha, mode captcha, Penutupan DM, mode raid, dan penguncian. Apa yang sudah kamu aktifkan sendiri sebelum menaikkan level tetap berjalan.

### Apakah level 2 berfungsi tanpa captcha?

Ya, tetapi level ini lalu mengaktifkan mode raid, yang hanya men-kick anggota baru jika tindakan Auto RaidMode adalah "Kick pendatang baru". Agar level 2 menahan semua orang, atur captcha.

### Mengapa sebagian anggota masih bisa menulis di level 1?

Penguncian hanya mencabut izin berbicara dari peran @everyone. Peran saat bergabung atau izin kanal yang memberi izin menulis tetap membuatnya bisa menulis. Konfigurasi DISCON mendaftar akses ini agar kamu bisa mencabutnya.

### Apakah kanal suara status wajib?

Tidak, kanal ini opsional dan khusus Premium. Panel sudah cukup untuk mengendalikan dan menampilkan level.
