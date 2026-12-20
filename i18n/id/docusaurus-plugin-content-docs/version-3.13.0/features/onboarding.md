---
title: Kedatangan dan sambutan
description: "Sambutan RaidProtect menyapa anggota baru server Discord-mu, memberi mereka peran, dan menyaring akun yang terlalu baru."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Sambutan** RaidProtect mengurus anggota baru server Discord-mu sejak mereka tiba: sebuah **pesan selamat datang** dengan kartu atas nama mereka, **peran otomatis**, dan **usia minimum akun** yang menahan akun-akun yang dibuat dadakan, yang sering dipakai dalam [raid](/id/learn/discord-raid). Ketiga pengaturan ini ada di tab "**Kedatangan**" pada `/settings`, di samping [captcha](./captcha.md) dan [Auto RaidMode](./raid-mode.md).

## ❓ Bagaimana cara kerjanya? {#working}

Saat seorang pengguna bergabung ke servermu, [mode raid](./raid-mode.md#action), [usia minimum akun](#minage), lalu [captcha](./captcha.md) berlaku sebelum ia diterima. Setelah diterima, ia mendapatkan [peran otomatis](#autorole) dan [pesan selamat datang](#welcome-message).

## 👋 Pesan selamat datang {#welcome-message}

Pesan selamat datang dikirim ke kanal pilihanmu saat seorang anggota diterima di server. Pesan ini berisi **kartu selamat datang** yang dibuat untuk setiap anggota (avatarnya, "Selamat datang di" diikuti nama server, dan nomor anggotanya, tanpa menghitung bot), didahului teksmu jika kamu menulisnya. Untuk mengenali bot, RaidProtect membutuhkan izin **Kelola Server**: tanpanya, layar pesan selamat datang memberi peringatan, dan nomor pada kartu serta `{server.human_count}` juga ikut menghitung bot.

<Settings start="welcome" />

### Mengaktifkan pesan selamat datang {#welcome-config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Pesan selamat datang**".
4. Di "**Kanal selamat datang**", pilih kanal teks tempat pesan akan dikirim. Memilih kanal berarti mengaktifkan pesan.

Tombol "**Lepas kanal**", yang tampil di bawah pemilih saat sebuah kanal dipilih, melepas kanal itu: pesan tidak lagi dikirim secara publik, hanya kartu selamat datang dari [Activity captcha](./captcha.md#activity) yang tetap aktif.

Sakelar di kanan atas layar mengaktifkan atau menonaktifkan pesan selamat datang. Pratinjau pesan tampil di bawah layar dan diperbarui setiap kali ada perubahan.

:::info
Kanal selamat datang tidak boleh sama dengan kanal captcha, jail, HoneyPot, atau DISCON. Jika kanalnya dihapus, pengaturannya dikosongkan.
:::

### Teks dan variabel {#welcome-text}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Pesan selamat datang**".
4. Di "**Isi pesan**", klik "**Teks**".
5. Tulis pesanmu di "**Pesan 1**" (maksimal 400 karakter per pesan), lalu konfirmasi. Biarkan semua kolom kosong jika hanya ingin mengirim kartu: pesan lalu dikirim tanpa teks, dan kartu serta [tombol](#welcome-buttons) tampil sendiri, tanpa garis warna.

<SettingsModal name="welcomeText" />

**Beberapa pesan yang dipilih secara acak:** isi juga "**Pesan 2**" agar sambutan lebih bervariasi. Setiap anggota yang tiba menerima salah satu pesan yang terisi, dipilih secara acak, dan pratinjau di layar menampilkan yang pertama. Kamu punya 2 pesan di versi gratis, 4 dengan [Premium](/id/premium) ("**Pesan 3 (Premium)**" dan "**Pesan 4 (Premium)**").

Selama kamu belum pernah mengatur teks, pesan memakai teks default, "Selamat datang `{user.mention}` di **`{server.name}`**! 🎉", dalam bahasa server. Kamu bisa memakai variabel berikut:

| Variabel | Diganti dengan |
|---|---|
| `{user.mention}` | Sebutan anggota |
| `{user.name}` | Nama penggunanya |
| `{user.displayname}` | Nama tampilannya |
| `{user.id}` | [ID](../guides/id.mdx)-nya |
| `{user.created}` | Tanggal pembuatan akunnya, dalam bentuk relatif (misalnya "3 tahun lalu") |
| `{server.name}` | Nama server |
| `{server.member_count}` | Jumlah anggota server |
| `{server.human_count}` | Jumlah anggota server, tanpa bot |
| `{server.id}` | ID server |

:::tip
`{user.created}` membantu timmu mengenali sekilas akun yang dibuat hari itu juga, misalnya: "Selamat datang `{user.mention}`, akun dibuat `{user.created}`."
:::

### Tampilan {#welcome-look}

Tombol "**Tampilan**", di dalam "**Isi pesan**", membuka jendela dengan dua pengaturan:

<SettingsModal name="welcomeLook" />

| Pengaturan | Pilihan |
|---|---|
| "**Format pesan**" | "**Embed**" *(default)*: format klasik, teks dan kartu dalam sebuah embed. "**Komponen V2**": teks, kartu, dan tombol dalam satu blok, dengan tata letak baru dari Discord. |
| "**Latar kartu**" | "**RaidProtect**" *(default)*: gradasi RaidProtect. "**Polos terang**" atau "**Polos gelap**": latar polos, tanpa gradasi. "**Warna kustom**" (**Premium**): warna pilihanmu, dengan pemilih warna "**Warna latar (premium)**". |

Tanpa Premium, warna kustom tidak disimpan, tetapi pilihanmu yang lain tetap disimpan.

### Opsi {#welcome-mention}

Baris "**Opsi**" meringkas opsi pesan. Klik "**Atur**" untuk mengubahnya di sebuah jendela:

<SettingsModal name="welcomeOptions" />

- "**Sebut anggota**", dicentang secara default: sebutannya memberi notifikasi kepadanya saat pesan selamat datangnya dikirim. Yang disebut hanya anggota yang baru tiba, tidak pernah @everyone atau peran.
- "**Hapus sambutan jika anggota cepat pergi**", tidak dicentang secara default: jika anggota meninggalkan server dalam 30 menit (24 jam dengan [Premium](/id/premium)), pesan selamat datangnya dihapus. Kepergian beramai-ramai, misalnya setelah raid, diproses sekaligus.

### Tombol {#welcome-buttons}

Kamu bisa menambahkan tombol di bawah pesan yang mengarah ke sebuah kanal server, misalnya "Baca aturan".

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Pesan selamat datang**".
4. Di "**Kelola tombol**", pilih "**Tambah tombol**".
5. Beri nama pada tombol, pilih kanal yang akan ditautkan dan, jika mau, sebuah **emoji**: emoji standar, atau emoji server ini (`<:nom:id>`, `:nom:`, atau ID-nya). Emoji yang tidak valid tidak menghalangi penyimpanan: tombol dibuat tanpa emoji.

Untuk mengubah atau menghapus sebuah tombol, pilih tombol itu di daftar yang sama.

Jika servermu punya panduan server (Server Guide) dengan aksi, "**Kelola tombol**" juga menawarkan "**Tambah dari panduan server**" ("Memakai aksi dari panduan server kamu"). Sebuah jendela "**Tombol panduan server**" menampilkan daftar aksi panduan: setiap aksi yang dicentang menjadi tombol menuju kanalnya, dengan judul dan emojinya. Tombol yang sudah ada untuk kanal yang sama diganti. Totalnya tetap dalam batas di bawah ini: jika melebihinya, tidak ada yang disimpan dan sebuah pesan menyebutkan jumlah maksimumnya.

**Batas:** 2 tombol di versi gratis, 4 tombol di versi [premium](/id/premium). Jika Premium berakhir, hanya 2 tombol pertama yang tetap ditampilkan.

### Warna <span className="badge-premium">Premium</span> {#welcome-color}

Dengan [Premium](/id/premium), klik "**Warna**" di "**Isi pesan**" untuk memilih warna garis di sisi kiri pesan: warna RaidProtect dari daftar, atau warna apa pun dengan pemilih warna "**Warna kustom**". Jika kamu mengubahnya, warna ini menggantikan warna dari daftar. Jika tidak memilih, pesan memakai warna nama panggilan bot jika kamu sudah [menyesuaikannya](/id/premium), jika tidak memakai warna default. Kartu selamat datang diberi rona warna yang sama.

### Lonjakan kedatangan dan raid {#welcome-raid}

- **Pengelompokan:** saat banyak anggota tiba bersamaan, kedatangan dikelompokkan agar kanal tidak kebanjiran.
- **Jeda selama raid:** selama [mode raid](./raid-mode.md) RaidProtect atau [Join Lock](./join-lock.mdx) aktif, tidak ada pesan selamat datang yang dikirim.

## 🏷️ Peran otomatis {#autorole}

Peran otomatis diberikan kepada setiap anggota baru begitu ia tiba, atau setelah ia lolos [captcha](./captcha.md) jika captcha aktif. Peran ini menggantikan peran otomatis captcha yang lama, yang pengaturannya sudah diambil alih secara otomatis.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Peran otomatis**".
4. Pilih satu peran atau lebih.

Untuk melepas semua peran otomatis, klik "**Setel ulang**".

<Settings start="autorole" />

**Batas:** 3 peran di versi gratis, 10 peran di versi [premium](/id/premium).

:::warning
Pilih peran tanpa izin: peran yang diberikan saat kedatangan tidak boleh memberi kekuasaan apa pun. RaidProtect menolak peran yang dikelola oleh sebuah integrasi, peran yang berada di atas perannya atau di atas peranmu, peran yang memberi izin moderasi, dan peran belum terverifikasi milik captcha. RaidProtect memperingatkanmu jika peran yang dipilih kelak mendapat izin tambahan. Jika peran yang dipilih memiliki izin yang ditolak, kotak kesalahan menampilkan tombol "**Cabut izin ini**" ("**Perbaiki @peran**" jika ada beberapa peran) yang mencabutnya untukmu, dengan syarat yang sama seperti untuk [Peran Tag](./tag-role.md): izin **Kelola Peran**, peran yang berada lebih tinggi, dan bukan izin yang tidak kamu miliki sendiri.
:::
:::info
Jika servermu memakai bot lain untuk peran otomatisnya, bot itu mungkin memberikan peran sebelum captcha. Gantilah dengan peran otomatis RaidProtect.
:::

## 🤖 Kedatangan bot {#bots}

Inilah **antibot** RaidProtect: ia mengendalikan bot yang bergabung ke servermu.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Bot**".

- **Peran bot**: diberikan kepada setiap bot begitu ia tiba, **sebagai pengganti** [peran otomatis](#autorole). Tanpa peran yang dipilih, bot menerima peran otomatis. **Batas:** 1 peran di versi gratis, 15 dengan [Premium](/id/premium).
- **Kick bot yang tidak diizinkan**: setiap bot yang ditambahkan di-kick, kecuali jika sudah [diizinkan](#bypass-bot) sebelumnya. Nonaktif secara default.
- **Pengelolaan kedatangan bot**: siapa yang bisa mengaktifkan atau menonaktifkan kick dan mengizinkan bot dengan `/bypass bot`: “**Hanya pemilik**”, “**Administrator terautentikasi**” (izin Administrator dan sesi [Authentication Manager](./authentication-manager.mdx) yang terbuka di server) atau “**Administrator**” (izin Administrator sudah cukup). Pemilik server selalu bisa, dan hanya dia yang mengubah pengaturan ini. Secara default: hanya pemilik di server yang sudah memiliki RaidProtect, administrator terautentikasi di server baru.

RaidProtect menolak peran yang dikelola oleh sebuah integrasi, peran yang berada di atas perannya atau di atas peranmu, dan peran yang memberi izin **Administrator**. Peran dengan izin moderasi diterima, disertai peringatan: sediakan hanya untuk bot tepercaya.

### Mengizinkan bot {#bypass-bot}

Gunakan perintah: ```/bypass bot [bot]```

Ganti `[bot]` dengan bot yang akan diizinkan: bot itu bisa bergabung ke server **satu kali**, dalam 10 menit berikutnya, tanpa di-kick. Tanpa bot, perintah ini menampilkan daftar bot yang saat ini diizinkan. Setiap izin dicatat di log-mu.

:::info
RaidProtect membutuhkan izin "**Kick Anggota**" dan peran yang berada di atas peran bot untuk meng-kick-nya. Jika tidak, log akan menyebutkannya dan bot tetap ada.
:::

## 🎂 Usia minimum akun {#minage}

Untuk memperkuat keamanan, kamu bisa mewajibkan usia minimum untuk akun Discord anggota baru. Akun yang dibuat tepat sebelum raid tidak lolos. Filter ini berlaku pada setiap kedatangan.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Usia minimum akun**".
4. Di "**Usia minimum akun**", pilih 2 jam, 12 jam, 1 hari, atau 2 hari, atau sebuah "**Nilai kustom**" (misalnya `0y 3d 1h`, maksimal 10 tahun).
5. Di "**Tindakan**", pilih apa yang terjadi pada akun yang terlalu baru.

Untuk menonaktifkan filter, klik "**Setel ulang**". RaidProtect membutuhkan izin `KICK_MEMBERS`.

<Settings start="minage" />

### Tindakan {#minage-action}

| Tindakan | Efek pada akun yang terlalu baru |
|---|---|
| "**Kick**" (default) | Akun di-kick pada setiap percobaan selama akunnya masih terlalu baru. |
| "**Karantina sampai usia terpenuhi**" | Akun masuk tanpa melihat apa pun di server (lewat [peran Jail](./sanctions.mdx#jail)), dan keluar dari karantina begitu usianya terpenuhi, pada tanggal yang ditunjukkan. |
| "**Tahan di pintu masuk**" | Akun tertahan di [captcha](./captcha.md) yang baru bisa diselesaikannya setelah usianya tercapai. |

Akun menerima pesan langsung (DM) berisi tanggal ia akan bisa mengakses server. Kick, karantina, dan ban dicatat di kanal log.

:::info
- "**Karantina sampai usia terpenuhi**" membutuhkan Peran Jail, yang diatur di tab "**Moderasi**" > "**Sanksi**". Tanpanya, RaidProtect menawarkan untuk mengaturnya atau beralih ke "**Ban sampai usia terpenuhi**": akun keluar dari server dan ban-nya dicabut otomatis pada tanggal yang tepat.
- "**Tahan di pintu masuk**" membutuhkan [captcha](./captcha.md) yang aktif.
:::

### 🎫 Bypass usia minimum {#bypass-minage}

Gunakan perintah: ```/bypass minage [user]```

Ganti `[user]` dengan [ID](../guides/id.mdx) yang diinginkan, dan pengguna itu punya waktu 10 menit untuk bergabung ke server tanpa terhalang usia yang disyaratkan. Kamu juga bisa memakai perintah ini tanpa menyebutkan pengguna untuk melihat daftar pengguna bypass saat ini. Perintah ini juga mencabut karantina akun yang terlalu baru. `/unjail` tidak mencabutnya: ia menunjukkan perintah yang harus dipakai.

## Pertanyaan yang sering diajukan {#faq}

### Kapan pesan selamat datang dikirim?

Saat anggota diterima: begitu ia tiba jika captcha tidak berlaku, jika tidak setelah ia lolos captcha. Pesan tidak dikirim selama raid atau Join Lock.

### Bisakah kartu selamat datang dihilangkan?

Tidak, kartu selamat datang dilampirkan pada setiap pesan selamat datang. Namun kamu bisa mengganti latarnya di [Tampilan](#welcome-look): gradasi RaidProtect, latar polos terang atau gelap, atau warna pilihanmu dengan Premium.

### Berapa banyak peran otomatis yang bisa diberikan?

3 peran di versi gratis dan 10 dengan Premium. Peran yang memiliki izin moderasi ditolak.

### Apakah peran otomatis diberikan sebelum captcha?

Tidak. Saat captcha berlaku untuk anggota, peran otomatisnya diberikan setelah ia lolos captcha.

### Usia minimum berapa yang sebaiknya dipilih?

Nilai antara beberapa jam sampai 1 hari sudah cukup untuk menyingkirkan sebagian besar akun yang dibuat untuk raid, tanpa mengganggu anggota yang asli. [Perintah `/setup`](../setup.md) menetapkan 6 jam secara default.

### Apakah akun yang terlalu baru di-ban?

Tidak, bukan secara default: akun itu di-kick pada setiap percobaan. Kamu juga bisa mengarantinanya sampai usia yang disyaratkan atau menahannya di balik captcha. Ban sementara hanyalah pilihan cadangan jika peran Jail belum diatur.
