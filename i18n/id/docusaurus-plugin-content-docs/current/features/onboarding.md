---
title: "Pesan selamat datang Discord dan peran otomatis"
heading: "Kedatangan: sambut dan saring anggota baru"
sidebar_label: Kedatangan dan sambutan
description: "Sambut anggota baru server Discord kamu dengan pesan dan kartu, beri mereka peran otomatis, dan saring akun yang terlalu baru."
keywords: ["welcome", "pesan selamat datang", "pesan keluar", "auto role", "autorole", "umur akun", "akun baru", "foto profil"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Anggota baru yang tiba di server Discord kamu seharusnya merasa disambut dan langsung mendapat peran yang tepat, tanpa perlu ditangani siapa pun dari tim. RaidProtect mengirim **pesan selamat datang** dengan kartu atas namanya dan memberinya **peran otomatis**. Ia juga mengawasi **bot** yang ditambahkan dan menahan **akun yang dibuat khusus untuk menyerang**, yang sering dipakai dalam [raid](/learn/discord-raid).

<InBrief>

- <BotIcon name="User" />**Gunanya:** menyambut setiap anggota baru, memberinya peran, dan menolak akun yang terlalu baru.
- <BotIcon name="Time" />**Awalnya:** tidak ada pesan selamat datang sampai kamu memilih kanal.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Kedatangan']} />, bersebelahan dengan [captcha](./captcha.md) dan [Auto RaidMode](./raid-mode.md).

</InBrief>

## <BotIcon name="User" />Apa yang terjadi saat anggota baru tiba? {#working}

RaidProtect memeriksa akun dulu, baru menyambutnya. Jadi akun yang ditolak tidak menerima peran otomatis maupun pesan selamat datang.

1. **Ia memeriksa kedatangan.** [Mode raid](./raid-mode.md#action), [usia minimum akun](#minage), lalu [captcha](./captcha.md) berlaku, jika aktif.
2. **Ia menyambut anggota.** Setelah diterima, anggota mendapat [peran otomatis](#autorole) dan [pesan selamat datang](#welcome-message).

## <BotIcon name="ChannelText" />Pesan selamat datang {#welcome-message}

Pesan selamat datang dikirim ke kanal pilihanmu saat anggota diterima di server. Isinya teks yang kamu tulis, jika ada, dan **kartu selamat datang** yang dibuat untuk setiap anggota: avatarnya, “Selamat datang di” diikuti nama server, dan nomor anggotanya, tanpa menghitung bot.

<Settings start="welcome" />

### Mengaktifkan pesan selamat datang {#welcome-config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Pesan selamat datang**".
4. Di "**Kanal selamat datang**", pilih kanal teks tempat pesan akan dikirim. Memilih kanal berarti mengaktifkan pesan.

Kanal selamat datang tidak boleh sama dengan kanal captcha, jail, HoneyPot, atau DISCON. Jika kanalnya dihapus, pengaturannya dikosongkan.

Sakelar di kanan atas layar mengaktifkan atau menonaktifkan pesan selamat datang. Pratinjau pesan tampil di bawah layar dan diperbarui setiap kali ada perubahan.

Tombol "**Lepas kanal**", yang tampil di bawah pemilih saat sebuah kanal dipilih, melepas kanal itu: pesan tidak lagi dikirim secara publik, hanya kartu selamat datang dari [Activity captcha](./captcha.md#activity) yang tetap aktif.

:::info
Untuk mengenali bot, RaidProtect membutuhkan izin **Kelola Server**. Tanpa izin itu, layar pesan selamat datang memberi tahu, dan nomor pada kartu serta `{server.human_count}` ikut menghitung bot.
:::

### Teks dan variabel {#welcome-text}

<SettingsPath to={['Kedatangan', 'Pesan selamat datang', 'Isi pesan', 'Teks']} />

Tulis pesanmu di “**Pesan 1**” (paling banyak 400 karakter per pesan), lalu konfirmasi. Biarkan semua kolom kosong agar hanya kartu yang dikirim: pesan terkirim tanpa teks, dan kartu serta [tombol](#welcome-buttons) tampil sendiri, tanpa garis warna.

<SettingsModal name="welcomeText" />

**Beberapa pesan yang dipilih secara acak:** isi juga "**Pesan 2**" agar sambutan lebih bervariasi. Setiap anggota yang tiba menerima salah satu pesan yang terisi, dipilih secara acak, dan pratinjau di layar menampilkan yang pertama. Kamu punya 2 pesan di versi gratis, 4 dengan [Premium](/premium) ("**Pesan 3 (Premium)**" dan "**Pesan 4 (Premium)**").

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

<SettingsPath to={['Kedatangan', 'Pesan selamat datang', 'Isi pesan', 'Tampilan']} />

Tombol “**Tampilan**” membuka jendela dengan dua pengaturan:

<SettingsModal name="welcomeLook" />

| Pengaturan | Pilihan |
|---|---|
| "**Format pesan**" | "**Embed**" *(default)*: format klasik, teks dan kartu dalam sebuah embed. "**Komponen V2**": teks, kartu, dan tombol dalam satu blok, dengan tata letak baru dari Discord. |
| “**Latar kartu**” | “**RaidProtect**” *(default)*: gradasi RaidProtect. “**Polos terang**” atau “**Polos gelap**”: latar polos, tanpa gradasi. “**Warna kustom**” (<PremiumTag />): warna pilihanmu, dengan pemilih warna “**Warna latar (premium)**”. |

Tanpa Premium, warna kustom tidak disimpan, tetapi pilihanmu yang lain tetap disimpan.

### Opsi {#welcome-mention}

<SettingsPath to={['Kedatangan', 'Pesan selamat datang', 'Opsi']} />

Baris "**Opsi**" meringkas opsi pesan. Klik "**Atur**" untuk mengubahnya di sebuah jendela:

<SettingsModal name="welcomeOptions" />

- "**Sebut anggota**", dicentang secara default: sebutannya memberi notifikasi kepadanya saat pesan selamat datangnya dikirim. Yang disebut hanya anggota yang baru tiba, tidak pernah `@everyone` atau peran.
- "**Hapus sambutan jika anggota cepat pergi**", tidak dicentang secara default: jika anggota meninggalkan server dalam 30 menit (24 jam dengan [Premium](/premium)), pesan selamat datangnya dihapus. Kepergian beramai-ramai, misalnya setelah raid, diproses sekaligus.

### Tombol {#welcome-buttons}

<SettingsPath to={['Kedatangan', 'Pesan selamat datang', 'Kelola tombol']} />

Kamu bisa menambahkan tombol di bawah pesan yang mengarah ke kanal server, misalnya “Baca peraturan”. Pilih “**Tambah tombol**”, beri nama, lalu pilih kanal yang ditautkan.

Kamu juga bisa memberinya **emoji**: emoji standar, atau emoji server ini (`<:nama:id>`, `:nama:`, atau ID-nya). Emoji yang tidak valid tidak menghalangi penyimpanan: tombol dibuat tanpa emoji.

Untuk mengubah atau menghapus sebuah tombol, pilih tombol itu di daftar yang sama.

Jika servermu punya panduan server (Server Guide) dengan aksi, "**Kelola tombol**" juga menawarkan "**Tambah dari panduan server**" ("Memakai aksi dari panduan server kamu"). Sebuah jendela "**Tombol panduan server**" menampilkan daftar aksi panduan: setiap aksi yang dicentang menjadi tombol menuju kanalnya, dengan judul dan emojinya. Tombol yang sudah ada untuk kanal yang sama diganti. Totalnya tetap dalam batas di bawah ini: jika melebihinya, tidak ada yang disimpan dan sebuah pesan menyebutkan jumlah maksimumnya.

**Batas:** 2 tombol di versi gratis, 4 tombol di versi [premium](/premium). Jika Premium berakhir, hanya 2 tombol pertama yang tetap ditampilkan.

### Warna <span className="badge-premium">Premium</span> {#welcome-color}

<PremiumCard only compact>

Beri pesan sambutan warnamu sendiri: garis di sisi kiri dan kartunya memakai rona yang sama.

Di "**Isi pesan**", klik "**Warna**", lalu ambil warna dari daftar atau pilih warnamu sendiri dengan "**Warna kustom**".

Jika tidak memilih, pesan memakai warna [bot yang kamu sesuaikan](/premium), atau warna bawaan jika tidak ada.

</PremiumCard>

### Lonjakan kedatangan dan raid {#welcome-raid}

- **Pengelompokan:** saat banyak anggota tiba bersamaan, kedatangan dikelompokkan agar kanal tidak kebanjiran.
- **Jeda selama raid:** selama [mode raid](./raid-mode.md) RaidProtect atau [Join Lock](./join-lock.mdx) aktif, tidak ada pesan selamat datang yang dikirim.

## <BotIcon name="Role" />Peran otomatis {#autorole}

Peran otomatis diberikan kepada setiap anggota baru begitu ia tiba, atau setelah ia lolos [captcha](./captcha.md) jika captcha aktif. Peran ini menggantikan peran otomatis captcha yang lama, yang pengaturannya sudah diambil alih secara otomatis.

<SettingsPath to={['Kedatangan', 'Peran otomatis']} />

Pilih satu peran atau lebih. Untuk melepas semua peran otomatis, klik “**Setel ulang**”.

<Settings start="autorole" />

**Batas:** 3 peran di versi gratis, 10 peran di versi [premium](/premium).

**Pilih peran tanpa izin:** peran yang diberikan saat kedatangan sebaiknya tidak memberi kekuasaan apa pun. RaidProtect menolak:

- peran yang dikelola sebuah integrasi;
- peran yang berada di atas perannya atau peranmu;
- peran yang memberi izin moderasi;
- peran belum terverifikasi dari captcha.

Ia memberi tahu jika peran yang dipilih mendapat izin baru di kemudian hari. Saat peran yang dipilih memiliki izin yang ditolak, kotak kesalahan menawarkan tombol “**Cabut izin ini**” (“**Perbaiki @peran**” jika ada beberapa peran) yang mencabutnya untukmu. Syaratnya sama dengan [Peran Tag](./tag-role.md): izin **Kelola Peran**, peran berada lebih tinggi, dan tidak ada izin yang kamu sendiri tidak punya.

:::warning
Jika servermu memakai bot lain untuk peran otomatisnya, bot itu mungkin memberikan peran sebelum captcha. Gantilah dengan peran otomatis RaidProtect.
:::

## <BotIcon name="Bots" />Kedatangan bot {#bots}

**Antibot** RaidProtect mengawasi bot yang bergabung ke servermu.

<SettingsPath to={['Kedatangan', 'Bot']} />

- **Peran bot:** diberikan ke setiap bot begitu tiba, **sebagai ganti** [peran otomatis](#autorole). Tanpa peran yang dipilih, bot menerima peran otomatis. **Batas:** 1 peran di versi gratis, 15 dengan [Premium](/premium).
- **Kick bot yang tidak diizinkan:** setiap bot yang ditambahkan akan di-kick, kecuali sudah [diizinkan](#bypass-bot) sebelumnya. Nonaktif secara default.
- **Pengelolaan kedatangan bot:** siapa yang bisa mengaktifkan atau menonaktifkan kick, dan mengizinkan bot dengan `/bypass bot`.

| Pengelolaan kedatangan bot | Siapa yang bisa melakukannya |
|---|---|
| “**Hanya pemilik**” | Pemilik server. |
| “**Administrator terautentikasi**” | Anggota dengan izin Administrator dan sesi [Authentication Manager](./authentication-manager.mdx) yang terbuka di server. |
| “**Administrator**” | Anggota dengan izin Administrator, tanpa sesi. |

Secara default, hanya pemilik di server yang sudah memakai RaidProtect, dan administrator terautentikasi di server baru. Pemilik server selalu bisa, dan hanya ia yang mengubah pengaturan ini.

Untuk peran bot, RaidProtect menolak peran yang dikelola sebuah integrasi, peran yang berada di atas perannya atau peranmu, dan peran yang memberi izin **Administrator**. Peran dengan izin moderasi diterima, disertai peringatan: sediakan hanya untuk bot tepercaya.

### Mengizinkan bot {#bypass-bot}

<Command name="/bypass bot [bot]" />

Perintah ini mengikuti [pengelolaan kedatangan bot](#bots): secara default, kamu harus pemilik server atau administrator terautentikasi. Ganti `[bot]` dengan bot yang akan diizinkan: ia bisa bergabung ke server **satu kali**, dalam 10 menit berikutnya, tanpa di-kick. Tanpa bot, perintah menampilkan daftar bot yang sedang diizinkan. Setiap izin dicatat di log kamu.

:::info
RaidProtect membutuhkan izin "**Kick Anggota**" dan peran yang berada di atas peran bot untuk meng-kick-nya. Jika tidak, log akan menyebutkannya dan bot tetap ada.
:::

## <BotIcon name="Calendar" />Usia minimum akun {#minage}

Raid sering memakai akun yang baru dibuat. Tetapkan usia minimum akun Discord anggota baru: akun yang terlalu baru di-kick atau ditahan. Filter ini berlaku di setiap kedatangan, tidak hanya saat raid.

<SettingsPath to={['Kedatangan', 'Usia minimum akun']} />

1. Di “**Usia minimum akun**”, pilih 2 jam, 12 jam, 1 hari, atau 2 hari, atau “**Nilai kustom**” (misalnya `0y 3d 1h`, maksimal 10 tahun).
2. Di “**Tindakan**”, pilih apa yang terjadi pada akun yang terlalu baru.

Untuk menonaktifkan filter, klik "**Setel ulang**". RaidProtect membutuhkan izin `KICK_MEMBERS`.

<Settings start="minage" />

### Tindakan {#minage-action}

| Tindakan | Efek pada akun yang terlalu baru |
|---|---|
| "**Kick**" (default) | Akun di-kick pada setiap percobaan selama akunnya masih terlalu baru. |
| "**Karantina sampai usia terpenuhi**" | Akun masuk tanpa melihat apa pun di server (lewat [peran Jail](./sanctions.mdx#jail)), dan keluar dari karantina begitu usianya terpenuhi, pada tanggal yang ditunjukkan. |
| "**Tahan di pintu masuk**" | Akun tertahan di [captcha](./captcha.md) yang baru bisa diselesaikannya setelah usianya tercapai. |

Akun menerima pesan langsung (DM) berisi tanggal ia akan bisa mengakses server. Kick, karantina, dan ban dicatat di kanal log.

Dua tindakan membutuhkan pengaturan lain:

- “**Karantina sampai usia terpenuhi**” membutuhkan Peran Jail, yang diatur di tab “**Moderasi**” > “**Sanksi**”. Tanpanya, RaidProtect menawarkan untuk mengaturnya atau memilih “**Ban sampai usia terpenuhi**” sebagai gantinya: akun keluar dari server dan ban-nya dicabut otomatis pada tanggal yang tepat.
- "**Tahan di pintu masuk**" membutuhkan [captcha](./captcha.md) yang aktif.

### Mengizinkan akun yang terlalu baru {#bypass-minage}

<Command name="/bypass minage [user]" />

Ganti `[user]` dengan [ID](../guides/id.mdx) anggota: ia punya 10 menit untuk bergabung ke server tanpa terhalang usia yang disyaratkan. Tanpa pengguna, perintah menampilkan daftar pengguna yang sedang diizinkan.

Perintah ini juga mencabut karantina akun yang terlalu baru. `/unjail` tidak mencabutnya: ia menunjukkan perintah yang harus dipakai.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara memasang pesan selamat datang di Discord?

Dengan RaidProtect, jalankan `/settings`, buka tab “**Kedatangan**”, lalu klik “**Atur**” di samping “**Pesan selamat datang**”. Pilih kanal: pesan langsung aktif, dengan teks default dan kartu atas nama anggota. Setelah itu kamu bisa mengubah [teks](#welcome-text), [tampilan](#welcome-look), dan [tombol](#welcome-buttons).

### Bagaimana cara memberi peran otomatis ke anggota baru di Discord?

Di `/settings`, buka tab “**Kedatangan**”, klik “**Atur**” di samping “**Peran otomatis**”, lalu pilih perannya. Setiap anggota baru menerimanya begitu tiba, atau setelah lolos [captcha](./captcha.md) jika aktif.

### Kenapa pesan selamat datang tidak terkirim?

Pastikan sakelarnya aktif dan kanal sudah dipilih: jika kanalnya dihapus, pengaturannya dikosongkan. Dengan captcha, pesan baru terkirim setelah captcha berhasil. Pesan juga dijeda selama raid atau [Join Lock](./join-lock.mdx).

### Bagaimana cara mencegah penambahan bot di server Discord?

Aktifkan “**Kick bot yang tidak diizinkan**” di pengaturan [kedatangan bot](#bots): setiap bot yang ditambahkan akan di-kick, kecuali kamu sudah mengizinkannya lebih dulu dengan `/bypass bot [bot]`.

### Apakah pesan selamat datang gratis?

Ya, lengkap dengan kartu, 2 pesan yang dipilih acak, dan 2 tombol. [Premium](/premium) menaikkannya ke 4 pesan dan 4 tombol, serta menambahkan warna pesan dan warna kustom untuk latar kartu.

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
