---
title: Anti-raid
description: "Mode raid RaidProtect langsung memblokir kedatangan massal di server Discord kamu, otomatis begitu gelombang mencurigakan terdeteksi."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

{/* <RaidModeMockup /> : usang sejak 3.5.0 (menampilkan kick sebagai satu-satunya tindakan mode raid) */}

## Mode raid {#raid-mode}

**Mode raid** RaidProtect adalah fitur darurat yang menangani pengguna baru yang mencoba bergabung ke servermu selama [gelombang kedatangan yang mencurigakan](/id/learn/discord-raid), paling lama 24 jam. Bot perlindungan kami mengaktifkannya sendiri begitu mendeteksi gelombang, dan kamu juga bisa memicunya secara manual. Kamu memilih apa yang kami lakukan pada para pendatang: memblokir undangan, meng-kick mereka, atau mengirim mereka ke [captcha](./captcha.md). Untuk menutup server bagi anggota baru dalam jangka panjang, gunakan [perintah `/joinlock`](./join-lock.mdx).

### ❓ Bagaimana mode raid bekerja? {#working}

- **Deteksi:** **Auto RaidMode** mengaktifkan mode raid saat terlalu banyak pengguna bergabung ke servermu bersamaan. Secara default, ia terpicu pada 10 kedatangan dalam 10 detik.
- **Reaksi:** selama mode raid, para pendatang ditangani sesuai [tindakan saat raid](#action) yang kamu pilih. Akun dari gelombang yang memicu mode ini juga ditangani: di-kick, atau dikembalikan ke balik captcha dengan tindakan captcha.
- **Akhir:** mode raid mati sendiri setelah [durasi yang diatur](#duration), 5 menit secara default.
- **Log:** sebuah pesan diposting di kanal log setiap kali mode diaktifkan dan dinonaktifkan.
- **Sambutan:** [pesan selamat datang](./onboarding.md#welcome-message) diam selama gelombang, agar kanal sambutan tidak kebanjiran.

:::warning
Dengan tindakan "**Blokir undangan**" (default), fitur komunitas Discord wajib ada agar mode raid berfungsi. [Ikuti panduan kami untuk memeriksa apakah komunitas aktif di servermu.](../guides/community.md) Tindakan lain berfungsi tanpa komunitas.
:::

#### Aktivasi {#enable}

Pengguna dengan izin kick bisa mengaktifkan mode raid secara manual.

Gunakan perintah: ```/raidmode [status] [duration]```

- Tanpa opsi, perintah menampilkan status mode raid beserta tombol untuk mengaktifkan atau menonaktifkannya.
- Ganti `[status]` dengan **True** untuk mengaktifkan, **False** untuk menonaktifkan.
- Ganti `[duration]` dengan durasi yang diinginkan (misalnya `30m` atau `2h`, maksimal 24 jam). Tanpa durasi, kami memakai durasi Auto RaidMode.

Sebuah pesan otomatis diposting di kanal log untuk menandai aktivasi. Mode raid manual menerapkan [tindakan](#action) yang sama dengan Auto RaidMode.

#### Deaktivasi {#disable}

Mode raid mati sendiri di akhir durasinya. Kamu juga bisa menghentikannya lebih awal dengan perintah `/raidmode`, setelah ancaman berlalu. 😇

:::info
Perintah `raidmode` [bisa dipakai dengan prefiks](../guides/prefix.md).
:::

### 🚨 Pengaturan mode raid otomatis {#config}

Kalau servermu sering menerima banyak anggota baru sekaligus, sebaiknya ubah ambangnya untuk menghindari positif palsu. Semua pengaturan ada di satu layar.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".

Sakelar di kanan atas layar mengaktifkan atau menonaktifkan Auto RaidMode. RaidProtect membutuhkan izin `MANAGE_GUILD`.

<Settings start="antiraid" />

#### Ambang jumlah anggota {#threshold}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".
4. Di "**Jumlah anggota / 10 detik**", pilih 10, 15, 20, atau 30 anggota, atau "**Nilai kustom**".

Ambang dihitung pada jendela 10 detik. Nilai default-nya adalah 10 anggota.

:::note
Kami menyarankan nilai antara 10 dan 20 anggota dalam 10 detik agar sistem bekerja dengan baik.
:::

#### Durasi mode raid {#duration}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".
4. Di "**Durasi sebelum dinonaktifkan**", pilih 1, 2, 5, atau 10 menit, atau "**Nilai kustom**" dari 10 detik sampai 24 jam (misalnya `5m 30s`).

Durasi default-nya adalah 5 menit.

#### Tindakan saat raid {#action}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".
4. Di "**Tindakan saat raid**", pilih tindakan yang diterapkan pada para pendatang.

| Tindakan | Efek pada para pendatang | Ketersediaan |
|---|---|---|
| "**Blokir undangan**" (default) | Discord menutup undangan server, tidak ada yang baru masuk. | Gratis, butuh komunitas |
| "**Kick pendatang baru**" | Setiap pendatang di-kick dan menerima DM yang mengajaknya kembali setelah mode raid dinonaktifkan. | [Premium](/id/premium) |
| "**Kirim ke captcha**" | Para pendatang melewati captcha, bukan di-kick. | Gratis, butuh captcha aktif |
| "**Captcha dibekukan saat raid**" | Para pendatang menunggu di balik captcha dan menyelesaikannya setelah gelombang. | Gratis, butuh captcha aktif |

:::tip
Dengan tindakan captcha, atur [pemicu captcha](./captcha.md#trigger) ke **Otomatis**: captcha hanya diwajibkan saat raid, dan para pendatang langsung masuk di waktu lainnya.
:::

#### Mode kick <span className="badge-premium">Premium</span> {#kick-mode}

Sakelar lama "**Mode kick**" kini menjadi tindakan "**Kick pendatang baru**" di [tindakan saat raid](#action). Tindakan ini tetap khusus server [**Premium**](/id/premium) dan berfungsi tanpa komunitas Discord. Kalau Premium berakhir, tindakannya kembali ke "**Blokir undangan**". Begitu juga, tindakan captcha yang captcha-nya tidak bisa dipakai akan jatuh ke mode normal (gelombang di-kick, lalu undangan diblokir), tidak pernah ke kick.

#### Tutup DM otomatis {#close-dm}

Kamu bisa mengatur **Auto RaidMode** agar **menutup DM server secara otomatis** begitu mode ini aktif. Ini menambah satu lapisan perlindungan selama raid: akun-akun baru tidak bisa lagi menghubungi anggotamu secara pribadi untuk me-[phishing](/id/learn/token-grabber) atau menipu mereka.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".
4. Klik "**Aktifkan**" di samping "**Tutup DM**".

Saat mode raid berakhir, DM kembali ke pengaturan sebelumnya.

:::info
Opsi ini hanya berlaku dengan tindakan "**Blokir undangan**", yang memakai tindakan keamanan Discord. Opsi ini melengkapi [Penutupan DM permanen](./dm-lock.mdx): tanpa penutupan permanen, DM hanya ditutup selama raid aktif.
:::

### 🎫 Bypass mode raid {#bypass-raid}

Kamu menunggu anggota yang sah saat raid sedang berlangsung? Izinkan ia bergabung meski mode raid aktif:

Gunakan perintah: ```/bypass raid [user]```

Ganti `[user]` dengan [ID](../guides/id.mdx) yang diinginkan. Pengguna itu punya 10 menit untuk bergabung ke server tanpa di-kick oleh mode raid. Kamu juga bisa memakai perintah ini tanpa menyebut pengguna untuk melihat daftar pengguna bypass saat ini (maksimal 7 pengguna sekaligus).

:::warning
Bypass mode raid hanya berlaku dengan tindakan "**Kick pendatang baru**": pengguna yang diblokir di level undangan tidak bisa di-bypass. Dengan tindakan captcha, gunakan [bypass captcha](./captcha.md#bypass).
:::

## Usia minimum {#minage}

Usia minimum akun punya bagiannya sendiri di halaman [Kedatangan dan sambutan](./onboarding.md#minage): pengaturan usia akun, pilihan tindakan (kick, jail sampai usia yang disyaratkan, penahanan saat masuk), dan bypass.

### 🎂 Bypass usia minimum akun {#bypass-minage}

Gunakan perintah ```/bypass minage [user]```, yang dijelaskan di [bypass usia minimum](./onboarding.md#bypass-minage).

## Pertanyaan yang sering diajukan {#faq}

### Apakah mode raid aktif otomatis?

Ya. Secara default, kami mengaktifkan mode raid begitu 10 pengguna bergabung ke servermu dalam 10 detik. Ambang ini bisa diatur di pengaturan Auto RaidMode.

### Apa yang dilakukan mode raid pada pendatang baru?

Itu tergantung tindakan yang dipilih: memblokir undangan (default), meng-kick pendatang ([Premium](/id/premium)), mengirim mereka ke captcha, atau membuat mereka menunggu di balik captcha yang dibekukan sampai gelombang berakhir.

### Bagaimana cara mengaktifkan mode raid secara manual?

Pengguna dengan izin kick menjalankan perintah `/raidmode`. Sebuah pesan lalu diposting di kanal log untuk menandai aktivasi, dan tindakan yang dipilih diterapkan pada para pendatang.

### Apakah mode raid mati sendiri?

Ya. Ia mati setelah durasi yang dipilih di `/raidmode`, atau kalau tidak ada, setelah durasi Auto RaidMode (5 menit secara default, maksimal 24 jam). Kamu bisa menghentikannya lebih awal dengan perintah yang sama.

### Apakah komunitas Discord harus diaktifkan?

Hanya untuk tindakan "**Blokir undangan**", yang memakai penutupan undangan Discord. Tindakan "**Kick pendatang baru**", "**Kirim ke captcha**", dan "**Captcha dibekukan saat raid**" berfungsi tanpanya.

### Bisakah anggota yang sah dibiarkan bergabung saat raid?

Bisa, dengan perintah `/bypass raid [user]` saat tindakannya "**Kick pendatang baru**": anggota itu punya 10 menit untuk bergabung tanpa di-kick (maksimal 7 pengguna bypass sekaligus). Dengan tindakan captcha, gunakan `/bypass captcha [user]`.
