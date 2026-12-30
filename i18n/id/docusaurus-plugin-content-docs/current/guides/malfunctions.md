---
title: "RaidProtect tidak berfungsi: apa yang harus dilakukan?"
sidebar_label: Malfungsi
description: "Galat perintah, anti-spam yang tidak bereaksi, captcha terlewati: solusi untuk masalah RaidProtect yang paling sering muncul di Discord."
keywords: ["bot tidak merespons", "bot tidak jalan", "bot error", "bug", "bot offline", "masalah", "permission kurang"]
---

RaidProtect menampilkan galat, tidak menyanksi spammer, atau membiarkan anggota masuk tanpa captcha? Halaman ini merangkum masalah yang paling sering terjadi di server Discord dan cara mengatasinya.

Periksa dulu dua hal ini, yang berguna di sebagian besar kasus di bawah:
- RaidProtect memiliki izin **Administrator**;
- perannya diletakkan sejajar dengan peran administrator. Layar [“**Hierarki**”](../setup.md#hierarchy) di `/settings` menampilkan peran yang berada di atasnya.

Jika masalahmu tidak ada di halaman ini, atau solusinya belum cukup, [hubungi tim dukungan kami](https://raidprotect.bot/discord).

## Bot menampilkan galat saat saya menjalankan perintah {#commands}

Pesan galat sering menunjukkan apa yang salah, tetapi bisa juga bersifat umum. Coba berurutan:

1. **Ikuti petunjuk yang diberikan.** Jika bot memintamu melakukan sesuatu, lakukan.
2. **Periksa parameter perintah.** Lihat [daftar perintah](../commands.mdx) untuk cara menulisnya. Tanda kurung siku (`[]`) tidak perlu diketik.
3. **Periksa izin bot**: izin **Administrator**, dan peran yang sejajar dengan peran administrator.
4. **Coba jalankan perintah lagi.** Masalahnya mungkin hanya sementara.

Galat masih muncul? [Hubungi tim dukungan kami](https://raidprotect.bot/discord).

## Kanal log bot tidak terbuat sendiri {#logs}

RaidProtect memberi tahu tindakannya di sebuah kanal log. Kanal itu dibuat saat bot pertama kali bergabung ke servermu. Jika kanalnya tidak ada:

1. **Berikan izin Administrator kepada bot.** Buka pengaturan peran servermu dan berikan izin itu ke peran RaidProtect.
2. **Ulangi pemasangan** dengan [perintah `/setup`](../setup.md#install): kanal log ikut dibuat.
3. **Pilih kanal sendiri** jika cara lain tidak berhasil: <SettingsPath to={['Utilitas', 'Log RaidProtect']} />, tombol “**Atur**”.

Di layar ini, kamu memilih kanal umum dan, jika mau, satu kanal untuk moderasi dan satu lagi untuk captcha. Jika dikosongkan, keduanya memakai kanal umum.

## Pengguna melakukan spam, tetapi bot tidak menyanksinya {#anti-spam}

Mulailah dengan simulasi. Di layar “**Pesan**” pada [anti-spam](../features/anti-spam.mdx), klik “**Simulasi**”. Untuk anggota, kanal, dan jenis spam tertentu, RaidProtect memberi tahu apakah anti-spam akan aktif, dan jika tidak, kenapa (modul dimatikan, kanal atau peran diabaikan, anggota berada di atas bot…). [Perintah `/feedback`](../features/utilities.mdx#feedback) juga menawarkan diagnosis ini saat kamu melaporkan bug anti-spam.

Berikut kemungkinan penyebabnya:

- **Bot meminta spam dihentikan, tetapi tidak menyanksi.** Kemungkinan besar ada izin yang kurang: bot harus Administrator, dengan peran sejajar dengan peran administrator. Layar [“**Hierarki**”](../setup.md#hierarchy) di `/settings` menampilkan peran yang berada di atasnya.
- **Kanalnya diabaikan.** Periksa kanal yang diabaikan di konfigurasi anti-spam. Kanal yang namanya mengandung “spam” juga diabaikan selama sakelar “**Abaikan kanal “spam”**” [aktif](../features/anti-spam.mdx#ignore).
- **Spammer adalah staf.** Anggota yang memiliki Administrator, Kelola Server, atau Kelola Pesan diabaikan selama kamu belum mengabaikan peran atau anggota apa pun sendiri. Jika kamu menguji anti-spam di servermu sendiri, kamu mungkin tidak terdeteksi.
- **Spamnya terlalu pendek.** Anti-spam bereaksi terhadap volume pesan, bukan satu pesan tunggal.
- **Sanksinya dinonaktifkan.** Periksa sanksi pada [pemicu](../features/anti-spam.mdx#triggers) yang bersangkutan.

Jika spam masih belum terdeteksi, [hubungi kami di server dukungan](https://raidprotect.bot/discord) dengan **tangkapan layar masalahnya**.

## Pengguna masuk ke server tanpa melewati captcha {#captcha}

Penyebabnya paling sering ada di **konfigurasi servermu**:

- **Apakah captcha aktif?** Ini fitur opsional. Aktifkan di <SettingsPath to={['Kedatangan', 'Captcha']} />, dengan mengikuti [halaman captcha](../features/captcha.md#config).
- **Apa pemicunya?** Pada “**Otomatis**”, captcha hanya berlaku saat raid atau saat level [DISCON](../features/discon.md) tinggi: di waktu lain, anggota baru langsung masuk. Pilih “**Selalu**” agar setiap anggota baru melewati captcha.
- **Apakah bot lain memberi peran saat anggota tiba?** Peran itu bisa membuka kanalmu sebelum captcha. Gantilah dengan [peran otomatis RaidProtect](../features/onboarding.md#autorole), yang diberikan setelah captcha berhasil.
- **Apakah ada peran atau kanal yang melewatinya?** Layar captcha menandai kanal yang masih terlihat oleh peran verifikasi dan peran yang memberi akses ke server tanpa melewati captcha, lengkap dengan tombol untuk memperbaikinya.

Kanal verifikasi tidak muncul untuk anggota baru? Ikuti panduan [Onboarding Discord dan captcha](./onboarding.md).

## Perintah /snipe tidak menemukan pesan apa pun {#snipe}

[Perintah `/snipe`](../features/moderation.mdx#snipe) membaca pesan yang disimpan RaidProtect di memori selama 30 menit (24 jam di [Premium](/premium)). Tanpa anti-spam atau laporan yang aktif, tidak ada pesan yang disimpan secara default.

Aktifkan “**Cache pesan**” di <SettingsPath to={['Utilitas', 'Cache pesan']} />. Hanya pesan yang dihapus setelah fitur ini diaktifkan yang bisa ditemukan.

## Pengguna masih bisa berbicara saat saya mengunci kanal {#lock}

[Perintah `/lock`](../features/channel-lock.md#lock) **hanya berlaku untuk peran `@everyone`**. Jika peran lain punya izin eksplisit untuk menulis di kanal itu, anggotanya tetap bisa berbicara.

Di izin kanal, kembalikan “**Kirim Pesan**” ke garis miring (/) untuk peran tersebut, bukan tanda centang hijau:

![Tangkapan layar konfigurasi penguncian kanal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
