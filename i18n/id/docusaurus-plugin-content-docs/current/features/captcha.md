---
title: "Captcha Discord: verifikasi anggota baru"
heading: "Captcha: verifikasi anggota baru"
sidebar_label: Captcha (Verifikasi)
description: "Pasang captcha di pintu masuk server Discord-mu: setiap anggota baru membuktikan dirinya manusia, sehingga raid dan selfbot tertahan di luar."
keywords: ["verifikasi", "captcha", "manusia atau robot", "bot masuk", "verif member", "selfbot"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

[Raid](/learn/discord-raid) dan [selfbot](/learn/self-bot) memasukkan akun otomatis ke server Discord-mu. **Captcha** RaidProtect menahannya di pintu masuk: setiap anggota baru harus menyelesaikan puzzle kecil sebelum mengakses kanalmu. Fitur ini opsional, dan kamu yang memilih kapan memberlakukannya: setiap kali ada anggota baru, hanya saat raid, atau juga untuk akun yang mencurigakan.

<CaptchaMockup />

<InBrief>

- <BotIcon name="CaptchaWhite" />**Kegunaan:** membiarkan manusia masuk dan memblokir akun otomatis sebelum pesan pertamanya.
- <BotIcon name="Time" />**Default:** setelah diaktifkan, berlaku untuk setiap anggota baru, dengan 3 percobaan dan 30 detik untuk menyelesaikan puzzle.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Kedatangan', 'Captcha']} />

</InBrief>

## <BotIcon name="CaptchaWhite" />Bagaimana cara kerja captcha? {#working}

Raid hampir selalu memakai akun sekali pakai, dibuat massal, dan bergabung semuanya dalam beberapa detik. Manusia menyelesaikan puzzle kecil tanpa susah; skrip tidak bisa, atau ketahuan. Jadi captcha menahan akun-akun ini **sebelum** mereka sempat menulis satu pesan pun.

Captcha bertumpu pada peran **@Belum terverifikasi** dan kanal **#verifikasi**. Saat pengguna bergabung ke servermu:

1. **Ia menunggu di pintu masuk.** Kami memberinya peran **@Belum terverifikasi**, yang membatasi aksesnya hanya ke kanal **#verifikasi**. Ia disebut di sana, lalu sebutannya dihapus: dengan begitu kanal itu muncul untuknya.
2. **Ia menjalani tantangan.** Ia mengklik tombol “**Verifikasi**” di pesan “**Sistem verifikasi**” dan menyelesaikan puzzle di [Activity RaidProtect](#activity), tanpa meninggalkan Discord. Jika kamu memilih [keypad di Discord](#keypad), ia mengetik kode yang tampil dalam gambar.
3. **Jika berhasil, ia masuk.** Peran **@Belum terverifikasi** dicabut dan anggota mendapat akses ke server. Saat itu juga ia menerima [peran otomatis](./onboarding.md#autorole) dan [pesan selamat datang](./onboarding.md#welcome-message)-nya.
4. **Jika percobaannya habis, ia disanksi.** Sesuai [pengaturanmu](#difficulty), ia di-kick, di-jail, atau diblokir beberapa menit sebelum bisa mencoba lagi. [Kegagalan kedua dalam 24 jam](#lock) mengunci captcha selama 24 jam.

**Anggota yang tidak mencoba captcha tidak di-kick secara default.** Ia tetap berada di server, tanpa akses, sampai terverifikasi. Kamu bisa mengatur [batas waktu sebelum kick](#timeout).

**Pesan “Sistem verifikasi”** sama untuk semua pendatang, dan tidak ada yang bisa menulis di **#verifikasi**. Tombol “**Terjemahkan**”-nya menerjemahkannya ke bahasa anggota. Jika pesan dihapus, RaidProtect memostingnya lagi saat pendatang berikutnya, saat layar Captcha dibuka, atau dengan `/display`.

**Di log**, setiap kedatangan dicatat beserta tanggal pembuatan akun, serta keberhasilan, kegagalan, dan batas waktu yang lewat. Log keberhasilan menyebutkan tantangan yang dilewati (“**Teka-teki Activity**”, “**Keypad di Discord**” atau “**Kode yang diketik**”) dan waktu yang dipakai.

:::warning
RaidProtect mengatur sendiri izin peran **@Belum terverifikasi**. Kamu boleh mengganti nama peran dan kanalnya, tetapi jangan menghapusnya. RaidProtect membutuhkan izin `KICK_MEMBERS` dan `MANAGE_ROLES`, dan harus diletakkan di atas peran **@Belum terverifikasi**.
:::

### Puzzle di Activity {#activity}

Tombol “**Verifikasi**” membuka **Activity RaidProtect**: anggota menyelesaikan puzzle kecil langsung di Discord, di komputer maupun di ponsel, dengan warna server kamu dan tautan kanal dari [Onboarding](../guides/onboarding.md) kamu. Di server [Premium](/premium) yang punya ikon, ikon itu ditampilkan menggantikan logo RaidProtect. Setelah terverifikasi, anggota melihat [kartu selamat datang](./onboarding.md#welcome-message) di sana.

Activity memilih secara acak salah satu dari dua tantangannya, di antara yang dicentang di [Tingkat kesulitan](#difficulty):

- **Geser kepingan:** anggota menggeser logo (atau ikon server kamu) sampai ke tempatnya.
- **Hubungkan titik:** anggota menarik garis yang menghubungkan titik-titik secara berurutan (dari 1 sampai 4, misalnya), tanpa mengangkat jari.

Saat raid, atau untuk anggota yang baru saja gagal, Activity bisa menyajikan tantangan yang lebih sulit. Setiap tantangan juga memeriksa gerakan anggota: jejak yang terlalu sempurna, diputar ulang, atau dihasilkan skrip akan terdeteksi, bahkan jika kepingannya sampai di tempat yang benar.

<details>
<summary>Semua kasus: puzzle gagal, robot, ditinjau tim, persetujuan ditolak</summary>

- **Puzzle gagal:** setiap kegagalan memakai satu percobaan, dan sanksi yang ditetapkan dijatuhkan saat percobaan habis. Activity lebih dulu memberi tahu hasilnya kepada anggota, baru kemudian sanksi diterapkan.
- **Berhasil:** anggota terverifikasi saat dia keluar dari layar keberhasilan. Jika dia mengklik “**Verifikasi**” sebelum itu, verifikasinya langsung berlaku, tanpa membuka Activity lagi.
- **Robot:** captcha yang diselesaikan oleh otomatisasi langsung dikenai sanksi, seperti saat percobaan habis: kick, jail, atau blokir sesuai pengaturanmu.
- **Ditinjau tim kamu:** jika ada keraguan, anggota tetap tertahan di pintu masuk, tanpa hitung mundur, dan tim kamu menerima laporan captcha otomatis. Laporan itu masuk ke kanal [laporan](./reports.md), atau jika tidak ada, ke [log captcha](#logs), atau jika tidak ada juga, ke log server. Setelah laporan ditangani, tersedia “**Izinkan masuk**”, “**Tautkan ke anggota lain**” (dengan [Identity Update](#activity-alts)), dan “**Tolak**”, yang menerapkan tindakan gagal captcha kamu (kick, jail, atau blokir): menu sanksi tidak ditampilkan di sana.
- **Jail setelah percobaan habis:** jail ini tidak punya durasi dan juga membuka laporan tinjauan. “**Izinkan masuk**” mencabut jail dan memverifikasi anggota; jika tidak, jatuhkan sanksi kepadanya.
- **Persetujuan ditolak:** jika langkah [persetujuan](#consent) ditampilkan dan anggota menolak perangkatnya diperiksa, dia dikenai tindakan gagal seperti setelah percobaan habis (kick, jail, atau blokir).

</details>

### Jika Activity tidak terbuka {#fallback}

Di beberapa perangkat, Activity tidak bisa dijalankan. Setelah beberapa detik, anggota menerima tombol “**Verifikasi di browser**”: verifikasi yang sama dibuka di browsernya, tempat dia masuk dengan Discord. Tautannya melewati proxy Discord, sehingga RaidProtect tetap tidak melihat alamat IP-nya. Jika halamannya juga tidak terbuka, klik “**Verifikasi**” sekali lagi akan mengirim tautan yang sama.

### Keypad di Discord {#keypad}

Sebagian anggota ragu membuka Activity karena mengira itu penipuan. Sebagai gantinya, kamu bisa menawarkan kode yang diketik di keypad, dalam pesan Discord: di pemilih “**[Status](#display-mode)**”, pilih “**Keypad di Discord (tidak disarankan)**”.

- Tombol “**Verifikasi**” mengirimkan kepada anggota, sebagai pesan ephemeral, gambar berisi kode 5 karakter (angka dan huruf A sampai F) serta keypad 16 tombol yang diacak untuk setiap captcha. “**Hapus**” mengulang pengetikan.
- Kode dinilai setelah lengkap. Kode yang salah memakai satu percobaan, dengan [percobaan dan tindakan gagal](#difficulty) yang sama seperti puzzle.
- Jika berhasil, anggota melihat berapa lama lagi dia mendapat akses ke server (sekitar lima belas detik) dan bisa mengklik “**Terima notifikasi sanksi**” untuk menambahkan RaidProtect ke akunnya: dia akan diberi tahu jika terkena sanksi, bahkan setelah keluar dari server.
- Pesan “**Sistem verifikasi**” tetap sama, dan [uji coba tim](#test-mode) menyajikan keypad: hanya hasilnya yang ditampilkan, tidak ada yang diterapkan.

:::warning Mengapa tidak disarankan?
Keypad tidak mendeteksi akun ganda, dan robot lebih mudah menyelesaikannya daripada Activity. Layar Captcha mengingatkan hal ini di bawah status. Tetaplah memakai Activity, kecuali anggotamu benar-benar menolaknya.
:::

Beralih dari Activity ke keypad, atau sebaliknya, membuat pesan captcha tetap di tempatnya. [Persetujuan Activity](#consent) tidak berlaku untuk keypad: pemilihnya hilang dari layar.

### Privasi: tanpa alamat IP {#privacy}

RaidProtect tidak mengambil alamat IP anggota yang menjalani captcha, dan Activity sendiri menampilkan hal itu kepada anggota.

Untuk mendeteksi otomatisasi dan akun ganda, Activity memeriksa perangkat anggota. Yang kami baca hanya untuk mengenali perangkat yang pernah terlihat, bukan untuk mengetahui siapa yang memakainya. Langkah yang memberi tahu anggota dan meminta persetujuannya diatur lewat [persetujuan](#consent).

<details>
<summary>Apa yang dibaca RaidProtect, dan apa yang tidak</summary>

- **Di dalam Discord, tanpa situs eksternal:** Activity terbuka di dalam Discord, dan pertukaran datanya melewati proxy Discord, yang tidak meneruskan alamat IP anggota kepada kami. Kami tidak pernah melihatnya, jadi kami tidak bisa menyimpan atau membandingkannya. Hal ini berlaku juga untuk [verifikasi di browser](#fallback). Bot sendiri juga tidak menerimanya: Discord tidak memberikannya kepada bot mana pun.
- **Tim kamu hanya melihat hasilnya:** berhasil, gagal, ditinjau, atau tautan akun ganda, tidak pernah ciri-ciri perangkat.

</details>

Anggota bisa meminta penghapusan data verifikasinya ke [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Ia lalu menjalani captcha lagi, dan sanksinya tetap berlaku.

Untuk memahami berbagai cara memverifikasi anggota, baca artikel kami tentang [captcha dan verifikasi di Discord](/learn/captcha-discord).

### Akun ganda yang terdeteksi captcha <span className="badge-experiment">Eksperimen</span> {#activity-alts}

Dengan [Identity Update](./alt-accounts.md), Activity juga mendeteksi pendatang yang kemungkinan dipegang orang yang sama dengan salah satu anggota server kamu:

<details>
<summary>Tautan pasti, tautan kemungkinan, tautan tidak diterapkan: apa yang terjadi di tiap kasus</summary>

- **Tautan pasti:** akun-akun ditautkan otomatis di [`/alt`](./alt-accounts.md#alt). Log captcha menandainya, dengan “**Lepas tautan**” dan “**Tetap tertaut**” di menu “...” akun itu. Jika grup itu dikenai sanksi, atau jika [Satu akun per orang](./alt-accounts.md#single-account) menahan akun sekundernya, pendatang menerima sanksi grup atau masuk karantina.
- **Tautan kemungkinan:** jika [Satu akun per orang](./alt-accounts.md#single-account) aktif, anggota masuk tinjauan. “**Tautkan ke anggota lain**” menautkan mereka di `/alt` dan mengizinkannya masuk; jika tidak ada akun yang terdeteksi, sebuah jendela meminta kamu memilih anggotanya (“**Akun yang sudah ada di server**”). Jika tidak aktif, anggota masuk, dan tim kamu menerima [peringatan akun ganda](./alt-accounts.md#alerts): setiap akun yang mungkin punya barisnya sendiri, dengan “**Tautkan**” dan “**Tetap tidak tertaut**” di menu “...”-nya. Satu pilihan memutuskan baris itu dan menyebutkan siapa yang melakukannya; peringatan dianggap tertangani saat semua barisnya sudah diputuskan.
- **Tautan pasti yang tidak diterapkan:** tidak ada yang ditautkan otomatis jika salah satu akun dalam grup adalah bagian dari tim server, jika pendatang tertaut ke beberapa grup `/alt`, atau jika kedua akun sudah punya grup masing-masing (dua grup tidak pernah digabung otomatis). Tautannya lalu ditawarkan kepada kamu dengan cara yang sama.

</details>

Hanya akun di server kamu yang ditampilkan: tidak ada yang diungkapkan tentang server lain. Tingkat keyakinan yang memicu peringatan ke tim, dan yang membuat captcha menautkan sendiri, diatur di [peringatan akun ganda](./alt-accounts.md#alerts).

<ExperimentCard title="Identity Update">

**Identity Update** adalah eksperimen khusus server <PremiumTag />.

</ExperimentCard>

## <BotIcon name="Settings" />Bagaimana cara mengatur captcha? {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Captcha**”.
4. Pilih kanal tempat captcha akan dijalankan, atau pakai tombol “**Buatkan satu untuk saya**”.
5. Klik “**Aktifkan**”. Peran **@Belum terverifikasi** dibuat dan izinnya dipasang di semua kanal.

Captcha dimulai dengan pemicu **Selalu**, 3 percobaan, 30 detik untuk menyelesaikan puzzle, dan tanpa batas waktu sebelum kick. Setelah itu kamu mengubah setiap pengaturan di layar yang sama. Bagian-bagian di bawah mengikutinya dari atas ke bawah.

<Settings start="captcha" />

### Status {#display-mode}

<SettingsPath to={['Kedatangan', 'Captcha', 'Status']} />

Pemilih “**Status**” menyalakan atau mematikan captcha:

| Pilihan | Efek |
|---|---|
| “**Aktif**” | Pesan “**Sistem verifikasi**” diposting di kanal, dan pendatang menjalani captcha sesuai [pemicunya](#trigger). |
| “**Keypad di Discord (tidak disarankan)**” | Sama seperti “**Aktif**”, tetapi tantangannya berupa kode yang diketik di [keypad di Discord](#keypad), tanpa Activity. |
| “**Nonaktif**” | Tidak ada verifikasi lagi: pendatang langsung masuk ke server. Konfigurasi kamu tetap disimpan. |
| “**Hapus**” | Menghapus konfigurasi dan peran verifikasi. RaidProtect meminta konfirmasi. |

:::tip
Agar captcha tidak terasa mengganggu di luar masa raid, atur [pemicunya](#trigger) ke **Otomatis** daripada menonaktifkannya.
:::

### Pemicu {#trigger}

<SettingsPath to={['Kedatangan', 'Captcha', 'Pemicu']} />

Pemilih “**Pemicu**” menentukan kapan pendatang menjalani captcha:

| Pemicu | Kapan captcha berlaku |
|---|---|
| **Selalu**, default | Setiap ada anggota baru, tanpa syarat. |
| **Otomatis** | Hanya saat raid atau tingkat DISCON tinggi. Pendatang lainnya langsung masuk. |
| **Cerdas** | Seperti Otomatis, ditambah akun yang tampak mencurigakan. |

Dengan **Otomatis**, captcha diwajibkan saat raid hanya jika [Auto RaidMode](./raid-mode.md#action) diatur ke “**Kirim ke captcha**” atau “**Captcha dibekukan saat raid**”, dan saat peringatan [DISCON](./discon.md) mulai dari tingkat 3.

Pemicu **Cerdas** menilai profil setiap pendatang. Anggota yang disetujui secara manual oleh tim kamu tidak pernah dianggap mencurigakan.

### Kanal dan peran {#channel}

- **Kanal verifikasi:** tombol “**Ubah**” mengganti kanal tempat pesan “**Sistem verifikasi**” diposting. Ikon peringatan muncul di sana saat kanal bermasalah, lihat [peringatan layar](#alerts). Layar yang sama juga memilih kanal [log captcha](#logs).
- **Peran anggota yang sedang diverifikasi:** peran **@Belum terverifikasi**, dibuat saat aktivasi. Peran ini tidak bisa diganti dari layar, tetapi kamu bisa mengganti namanya di pengaturan server.

### Tingkat kesulitan {#difficulty}

<SettingsPath to={['Kedatangan', 'Captcha', 'Tingkat kesulitan']} />

Klik “**Ubah**” di samping baris “**Tingkat kesulitan**”, yang merangkum pengaturan ini, untuk mengubahnya di sebuah jendela.

<SettingsModal name="captchaDifficulty" />

| Pengaturan | Nilai | Default |
|---|---|---|
| “**Percobaan**” | 1 sampai 10 percobaan | 3 percobaan |
| “**Percobaan habis**” | “**Percobaan habis: Kick**”, “**Percobaan habis: Jail**”, atau “**Percobaan habis: Blokir 10 mnt**” | Kick |
| “**Waktu penyelesaian**” | Nonaktif, 15, 30, atau 45 detik, 1, 2, 3, atau 5 menit: waktu yang diberikan untuk menyelesaikan puzzle, dihitung sejak tantangan pertama | 30 detik |
| “**Tantangan yang ditawarkan**” | “**Puzzle**” (geser kepingan ke tempatnya) dan “**Hubungkan titik**”, minimal satu: setiap tantangan baru dipilih secara acak di antara yang dicentang. Hanya dengan Activity | Keduanya |

Saat percobaan habis:

- “**Percobaan habis: Kick**” mengeluarkan anggota dari server.
- “**Percobaan habis: Jail**” menaruh anggota di [jail](./sanctions.mdx#jail). Untuk itu dibutuhkan Peran Jail, yang diatur di tab “**Moderasi**” > “**Sanksi**”.
- “**Percobaan habis: Blokir 10 mnt**” membiarkan anggota tetap di server: ia menunggu 10 menit, lalu mulai lagi dengan percobaan baru.

Dalam ketiga kasus, siklus percobaan kedua yang habis dalam 24 jam memicu [kunci 24 jam](#lock).

:::tip Contoh pengaturan
Untuk server komunitas yang terbuka bagi semua orang, pertahankan pemicu **Selalu**, 3 percobaan, dan 30 detik, dengan “**Percobaan habis: Blokir 10 mnt**”: anggota asli yang salah bisa segera mencoba lagi, sedangkan skrip hanya membuang waktu. Untuk server yang lebih tertutup, tempat orang terutama masuk lewat undangan, pilih pemicu **Otomatis**: captcha hanya diwajibkan saat raid atau peringatan DISCON tinggi, sesuai [Auto RaidMode](./raid-mode.md#action).
:::

### Pengingat untuk yang belum terverifikasi <span className="badge-premium">Premium</span> {#reminder}

<PremiumCard only compact>

Anggota yang belum menyelesaikan captcha sering melupakannya. RaidProtect mengingatkannya: pada hari-hari yang dipilih, bot menyebut peran **@Belum terverifikasi** di kanal captcha, lalu menghapus pesannya satu sampai dua detik kemudian. Setiap anggota yang belum menyelesaikannya menerima notifikasi yang membawanya kembali ke captcha, tanpa meninggalkan jejak di kanal.

Di <SettingsPath to={['Kedatangan', 'Captcha', 'Pengingat untuk yang belum terverifikasi']} />, klik “**Pengingat**” untuk mengaturnya di sebuah jendela:

| Pengaturan | Nilai |
|---|---|
| “**Frekuensi**” | “**Setiap hari**”, atau setiap 2 sampai 7 hari |
| “**Rentang waktu, dalam zona waktu server**” | rentang 3 jam, dari “**Antara pukul 0 dan 3**” sampai “**Antara pukul 21 dan 0**” |
| “**Kecuali hari berikut**” | hari-hari dalam seminggu saat pengingat tidak dikirim, misalnya akhir pekan |

Jam pengiriman berubah setiap hari di dalam rentang waktu itu, sesuai [zona waktu server](./transparency.md#recap-schedule). Tidak ada yang dikirim jika tidak ada anggota yang memiliki peran **@Belum terverifikasi**. Jika RaidProtect tidak bisa menulis di kanal captcha, baris “**Pengingat untuk yang belum terverifikasi**” menampilkan peringatan dan menyebutkan izin yang kurang.

</PremiumCard>

### Kunci 24 jam pada kegagalan kedua {#lock}

Setiap siklus percobaan yang habis dicatat pada anggota, bahkan jika ia keluar dari server setelahnya; anggota yang pergi setelah satu percobaan gagal juga dihitung. **Kegagalan kedua dalam 24 jam** mengunci captcha selama 24 jam: anggota tidak bisa mencoba lagi, bahkan jika keluar lalu kembali ke server.

- Dengan tindakan “**Blokir**”, pemblokiran diperpanjang sampai kunci berakhir, dan log kegagalan menyebutkannya.
- Lulus captcha menghapus kunci.
- Tidak ada yang perlu diatur: kunci berlaku di setiap server yang memakai captcha, dan hanya untuk server itu.

### Batas waktu sebelum kick {#timeout}

<SettingsPath to={['Kedatangan', 'Captcha', 'Batas waktu sebelum kick']} />

Batas waktu ini dihitung sejak anggota tiba: jika tidak terverifikasi tepat waktu, ia dikenai tindakan gagal kamu (kick, jail, atau blokir). Tenggat tetap dipertahankan meski bot dimulai ulang.

Pilih “**Nonaktif**” (default), 5, 15, atau 30 menit, 1 jam, atau “**Nilai kustom**” dari 30 detik sampai 1 jam, hingga 24 jam dengan <PremiumTag />. Batas 15 sampai 30 menit memberi waktu bagi anggota asli untuk kembali ke Discord dan menyelesaikan captcha, dan mengeluarkan akun yang tidak akan pernah kembali.

:::warning
Jika batas waktu dinonaktifkan, akun yang belum terverifikasi tetap berada di server dan bisa mengirim DM ke anggota kamu. Atur batas waktu, atau tutup DM dengan [Penutupan DM](./dm-lock.mdx). Jika lebih dari 15 menit, layar juga meminta kamu mengaktifkan Penutupan DM: selama batas waktu itu, akun yang belum terverifikasi tetap berada di server.
:::

### Persetujuan Activity {#consent}

<SettingsPath to={['Kedatangan', 'Captcha', 'Persetujuan Activity']} />

Sebelum puzzle, Activity bisa menampilkan sebuah langkah yang memberi tahu anggota tentang data yang dibaca dan meminta persetujuannya. Pemilih “**Persetujuan Activity**” menentukan kepada siapa langkah itu ditampilkan:

| Pilihan | Kepada siapa langkah ditampilkan |
|---|---|
| “**Anggota EEA**”, default | Kepada anggota Wilayah Ekonomi Eropa, dan yang negaranya tidak diketahui, yang diperlakukan sebagai anggota EEA. |
| “**Semua orang**” | Kepada semua anggota, apa pun negaranya. |

Anggota yang menolak dikenai tindakan gagal kamu, seperti setelah percobaan habis.

### Log {#logs}

Jika servermu populer, log captcha bisa memenuhi kanal log utamamu. Untuk mengirimnya ke kanal lain, buka <SettingsPath to={['Kedatangan', 'Captcha', 'Kanal verifikasi']} />, klik “**Ubah**”, lalu pilih satu di “**Log captcha**”, di bawah kanal verifikasi. Tanpa kanal yang dipilih, log masuk ke kanal log server. Pengaturan ini juga ada di tab “**Utilitas**” > “**Log RaidProtect**”, di baris “**Captcha**”.

Kanal captcha tidak bisa menerima log, karena anggota yang belum terverifikasi punya akses ke sana: RaidProtect menolak memilihnya sebagai kanal log, dan menolak kanal yang menerima log sebagai kanal captcha.

### Peringatan layar Captcha {#alerts}

RaidProtect mendeteksi sendiri masalah izin, kanal verifikasi yang tidak terlihat di [Onboarding](../guides/onboarding.md) Discord, dan kebocoran peran **@Belum terverifikasi**. Layar Captcha menampilkannya dalam kotak info dan menawarkan perbaikannya:

<details>
<summary>Empat peringatan yang mungkin muncul dan cara mengatasinya</summary>

- **Kanal tidak terlihat saat anggota tiba:** kanal verifikasi tidak termasuk dalam kanal default mana pun di Onboarding Discord. Klik “**Pindahkan ke** _kategori_” atau “**Buat kategori baru**” agar kami memperbaikinya, atau ikuti [panduan Onboarding](../guides/onboarding.md).
- **Kebocoran peran @Belum terverifikasi:** peran yang diberikan Onboarding Discord bersamaan dengan **@Belum terverifikasi** melewati verifikasi, peran **@Belum terverifikasi** memiliki izin, `@everyone` memiliki izin `ADMINISTRATOR`, atau ada kanal yang masih terlihat oleh anggota yang sedang diverifikasi (atau yang di jail). Tombol “**Perbaiki**” menutup kanal yang bersangkutan. Jika memang disengaja, “**Tandai sebagai OK**” membuat peringatan tetap mati, seperti pengecualian pada [audit](./audit.md#ignore).
- **Tingkat verifikasi Tinggi:** tingkat Discord ini membuat anggota menunggu 10 menit sebelum bisa menulis. Captcha sudah menyaring pintu masuk: tingkat yang disarankan bersama captcha adalah **Sedang**.
- **Izin kurang:** RaidProtect membutuhkan `KICK_MEMBERS` dan `MANAGE_ROLES`.

</details>

Setelah masalahnya teratasi, klik “**Segarkan**”.

### Menguji captcha {#test-mode}

Tidak ada yang perlu diaktifkan: anggota tim kamu yang sudah terverifikasi (pemilik, atau anggota dengan izin **Administrator** atau **Kelola Server**) selalu bisa mengklik “**Verifikasi**” untuk mengulang captcha. Percobaan dan waktu penyelesaian berlaku seperti untuk pendatang. Tidak ada yang diterapkan: log captcha (“**Tes tim**”) menyebutkan apa yang seharusnya dilakukan.

Tombol “**Uji captcha**”, di bagian atas layar Captcha, juga membuka Activity dengan cara yang sama (izin yang diperlukan sama), termasuk sebelum kanal verifikasi dipilih.

## <BotIcon name="Role" />Memberi peran setelah captcha {#autorole}

<Anchor id="additional-features" />Saat captcha aktif, [peran otomatis](./onboarding.md#autorole) diberikan setelah captcha berhasil. Peran ini diatur di <SettingsPath to={['Kedatangan', 'Peran otomatis']} />, bukan lagi di captcha. Kamu bisa memilih beberapa peran, dan pengaturan lamamu sudah dipindahkan ke sana secara otomatis.

Taruh di sana peran yang membuka kanalmu. Jika kanalmu hanya terbuka untuk peran itu, akun yang belum terverifikasi tidak melihatnya.

## <BotIcon name="User" />Mengirim anggota kembali ke captcha {#reverify}

Sebuah akun tampak mencurigakan setelah masuk, atau sudah masuk sebelum kamu mengaktifkan captcha? Kirim ia kembali ke captcha:

<Command name="/reverify (member) [reason]" />

Kamu juga bisa mengklik kanan anggota: **Aplikasi** → **Kirim ke captcha**.

Anggota kehilangan perannya, mendapat **@Belum terverifikasi**, dan menjalani verifikasi seperti pendatang baru. Jika berhasil, perannya dikembalikan. Jika gagal, aturan gagal kamu berlaku (kick, jail, atau blokir), begitu juga [batas waktu sebelum kick](#timeout). Pengiriman kembali ini dicatat di catatan sanksinya sebagai sanksi “**Dikirim kembali ke captcha**”.

RaidProtect membutuhkan izin **Kelola Peran** dan **Kick Anggota**. Pengiriman kembali ditolak untuk:

- pemilik server;
- anggota yang peran tertingginya sejajar dengan perananmu atau di atasnya;
- anggota yang sedang menjalani verifikasi;
- anggota yang di-jail: cabut dulu jail-nya, jika tidak, lulus captcha akan mengembalikan akses yang dicabut oleh jail.

## <BotIcon name="Key" />Membiarkan anggota masuk tanpa captcha {#bypass}

Mitra, tamu, atau moderator yang baru direkrut harus masuk tanpa menunggu? Bebaskan ia dari captcha:

<Command name="/bypass captcha [user]" />

Ganti `[user]` dengan [ID](../guides/id.mdx)-nya. Ia punya 10 menit untuk bergabung ke server tanpa menyelesaikan captcha: beri tahu dia. Jika ia sudah ada di server, captcha diselesaikan otomatis. Tanpa pengguna, perintah menampilkan daftar pengguna yang saat ini dibebaskan.

## <BotIcon name="AntiraidWhite" />Memakai captcha bersama anti-raid {#raid}

Captcha bekerja bersama perlindungan lain untuk anggota baru:
- **[Auto RaidMode](./raid-mode.md#action):** dengan tindakan “**Kirim ke captcha**”, pendatang dalam satu gelombang menjalani captcha alih-alih di-kick. Dengan “**Captcha dibekukan saat raid**”, mereka menunggu di balik captcha dan menyelesaikannya setelah gelombang berlalu.
- **[Usia minimum akun](./onboarding.md#minage):** tindakan “**Tahan di pintu masuk**” menahan akun yang terlalu baru pada captcha yang baru bisa diselesaikannya setelah usianya terpenuhi.
- **[DISCON](./discon.md#captcha):** mulai tingkat 4, captcha diaktifkan jika sudah dikonfigurasi, meskipun sebelumnya kamu nonaktifkan. Mulai tingkat 3, captcha diwajibkan untuk semua pendatang, apa pun pemicunya.

## Pertanyaan umum {#faq}

### Bagaimana cara memasang captcha di server Discord?

Tambahkan RaidProtect ke servermu, lalu jalankan `/settings`, buka tab “**Kedatangan**” dan klik “**Atur**” di samping “**Captcha**”. Pilih kanal verifikasi, atau biarkan RaidProtect membuatnya, lalu klik “**Aktifkan**”. Peran **@Belum terverifikasi** dan izinnya dibuat untukmu.

### Apakah captcha RaidProtect gratis?

Ya. [Premium](/premium) menambahkan opsi: [pengingat untuk yang belum terverifikasi](#reminder), [batas waktu sebelum kick](#timeout) hingga 24 jam, dan ikon servermu di Activity.

### Mengapa anggota baru tidak melihat kanal verifikasi?

Pastikan kanal itu termasuk kanal default di Onboarding Discord. Jika tidak, layar Captcha menampilkan [peringatan](#alerts) dan menawarkan untuk memindahkannya ke sebuah kategori atau membuat kategori baru. Kamu juga bisa mengikuti [panduan Onboarding](../guides/onboarding.md).

### Apakah captcha mengambil alamat IP anggota?

Tidak. Activity terbuka di dalam Discord dan melewati proksinya, yang tidak meneruskan alamat IP kepada kami. Hal yang sama berlaku untuk verifikasi di browser. Lihat [Privasi](#privacy).

### Bagaimana cara menyuruh anggota yang sudah ada menjalani captcha?

Pakai `/reverify (member)`, atau klik kanan anggota lalu **Aplikasi** → **Kirim ke captcha**. Ia kehilangan perannya selama verifikasi dan mendapatkannya kembali jika berhasil.

### Berapa lama waktu untuk menyelesaikan captcha?

Anggota mendapat 3 percobaan secara default (1 sampai 10) dan 30 detik secara default untuk menyelesaikan puzzle (bisa dinonaktifkan, hingga 5 menit), dihitung sejak tantangan pertama. Tidak ada batas waktu kick secara default, tetapi kamu bisa mengaturnya hingga 1 jam (24 jam dengan [Premium](/premium)).

### Apa yang terjadi jika anggota gagal captcha?

Saat percobaannya habis, ia di-kick dari server, atau di-jail atau diblokir 10 menit sebelum bisa mencoba lagi jika kamu memilihnya. Jika ia gagal untuk kedua kalinya dalam 24 jam, captcha dikunci 24 jam dan ia tidak bisa mencoba lagi, bahkan jika keluar lalu kembali. Keberhasilan menghapus kunci. Lihat [kunci 24 jam](#lock).

### Apakah anggota yang belum terverifikasi di-kick otomatis?

Tidak pada captcha baru: batas waktu sebelum kick dinonaktifkan secara default. Anggota yang belum terverifikasi tetap berada di server tanpa akses ke kanal. Atur batas waktu sebelum kick, atau tutup DM server, agar mereka tidak mengirim pesan pribadi ke anggota kamu. Dengan Premium, [pengingat untuk yang belum terverifikasi](#reminder) mengingatkan mereka untuk memverifikasi diri.

### Bagaimana jika anggota tidak bisa membuka Activity?

Dia menerima tautan untuk melakukan verifikasi yang sama di browsernya, dengan masuk memakai Discord. Lihat [Jika Activity tidak terbuka](#fallback).

### Anggota saya menolak membuka Activity, apa yang harus dilakukan?

Ubah status captcha ke “**Keypad di Discord (tidak disarankan)**”: tantangannya menjadi kode yang diketik di keypad, tanpa meninggalkan Discord. Keypad kurang aman dibandingkan Activity dan tidak mendeteksi akun ganda. Lihat [Keypad di Discord](#keypad).

### Bisakah captcha diaktifkan hanya saat raid?

Bisa. Atur pemicunya ke **Otomatis** dan tindakan Auto RaidMode ke “**Kirim ke captcha**” atau “**Captcha dibekukan saat raid**”. Di luar itu, pendatang langsung masuk.

### Apakah komunitas Discord harus diaktifkan untuk memakai captcha?

Tidak, captcha berfungsi tanpa Komunitas. Jika Komunitas diaktifkan, pastikan kanal verifikasi termasuk kanal default di [Onboarding](../guides/onboarding.md).

### Bisakah seorang anggota dikecualikan dari captcha?

Bisa, dengan perintah `/bypass captcha [user]`. Anggota punya waktu 10 menit untuk bergabung tanpa menyelesaikan captcha, dan jika dia sudah ada di server, captcha diselesaikan otomatis.

### Bisakah peran @Belum terverifikasi dan kanal #verifikasi diganti namanya?

Bisa, kamu bebas mengganti namanya. Jangan menghapusnya, karena RaidProtect membutuhkannya agar captcha berfungsi dan mengatur izinnya secara otomatis.
