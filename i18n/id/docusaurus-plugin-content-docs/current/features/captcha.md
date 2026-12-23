---
title: Captcha (Verifikasi)
description: "Captcha RaidProtect memblokir selfbot dan raid: setiap anggota baru harus membuktikan bahwa dirinya manusia sebelum masuk ke server Discord kamu."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import CaptchaMockup from '@site/src/components/DiscordMessage/mockups/captcha';

<CaptchaMockup />

**Captcha** RaidProtect meminta setiap anggota baru menyelesaikan puzzle kecil sebelum masuk ke server Discord kamu. Dengan menyaring akun yang bukan manusia, captcha memblokir [selfbot](/id/learn/self-bot) dan [raid](/id/learn/discord-raid).

Ini salah satu fitur RaidProtect yang paling populer, dan tetap sepenuhnya opsional. Kamu yang menentukan kapan captcha diwajibkan: setiap ada anggota baru, hanya saat raid, atau juga untuk akun yang mencurigakan.

:::tip Mengapa perlu captcha?
Raid hampir selalu memakai akun sekali pakai yang dibuat secara massal dan bergabung bersamaan dalam hitungan detik. Manusia menyelesaikan puzzle kecil tanpa kesulitan, sedangkan skrip tidak sanggup atau akan ketahuan. Captcha menghentikan akun-akun itu **sebelum** mereka sempat mengirim satu pesan pun.
:::

## ❓ Cara kerja captcha {#working}

Captcha memakai peran **@Belum terverifikasi** dan kanal **#verifikasi**. Saat seorang pengguna bergabung ke server kamu:
- **Ditahan:** kami memberinya peran **@Belum terverifikasi**, yang membatasi aksesnya hanya ke kanal **#verifikasi**. Dia disebut di sana, lalu sebutannya dihapus, sehingga kanal itu langsung muncul untuknya.
- **Tantangan:** di kanal tersebut, dia mengklik tombol “**Verifikasi**” pada pesan “**Sistem verifikasi**” lalu menyelesaikan puzzle di [Activity RaidProtect](#activity) tanpa meninggalkan Discord. Jika kamu memilih [keypad di Discord](#keypad), dia mengetik kode yang tampil di dalam gambar.
- **Berhasil:** peran **@Belum terverifikasi** dicabut dan anggota mendapat akses ke server. [Peran otomatis](./onboarding.md#autorole) dan [pesan selamat datang](./onboarding.md#welcome-message) dikirim pada saat itu.
- **Gagal:** saat percobaannya habis, dia di-kick, dimasukkan ke jail, atau diblokir beberapa menit sebelum boleh mencoba lagi, sesuai pengaturanmu. Setiap siklus percobaan yang habis dicatat pada anggota, bahkan jika dia meninggalkan server (termasuk setelah satu percobaan yang gagal): [kegagalan kedua dalam 24 jam](#lock) mengunci captcha selama 24 jam.
- **Log:** setiap kedatangan dicatat di kanal log beserta tanggal pembuatan akun, begitu juga keberhasilan, kegagalan, dan batas waktu yang terlewat. Log keberhasilan menyebutkan tantangan yang diselesaikan (“**Teka-teki Activity**”, “**Tombol angka di Discord**”, atau “**Kode yang diketik**”) dan waktu yang dipakai.
- **Diagnosis:** RaidProtect mendeteksi sendiri masalah izin, masalah visibilitas kanal di [Onboarding](../guides/onboarding.md) Discord, dan kebocoran peran **@Belum terverifikasi**, lalu menawarkan perbaikannya.

Pesan “**Sistem verifikasi**” tetap terpasang untuk semua pendatang baru: hanya satu pesan, selalu sama, dan tidak ada yang bisa menulis di **#verifikasi**. Tombol “**Terjemahkan**” pada pesan itu menerjemahkannya ke bahasa anggota. Jika pesan dihapus, RaidProtect memostingnya ulang sendiri saat ada anggota baru berikutnya, saat layar Captcha dibuka, atau lewat `/display`.

:::info
**Tidak ada kick secara default.** Captcha baru tidak mengeluarkan anggota yang tidak menyelesaikannya: mereka tetap di server, tanpa akses, sampai terverifikasi. Kamu bisa mengatur [batas waktu sebelum kick](#timeout).
:::
:::warning
**Pengelolaan izin:** izin peran **@Belum terverifikasi** diatur otomatis oleh RaidProtect. Kamu boleh mengganti nama peran dan kanalnya, tetapi jangan menghapusnya. RaidProtect membutuhkan izin `KICK_MEMBERS` dan `MANAGE_ROLES`, dan harus berada di atas peran **@Belum terverifikasi**.
:::

### Puzzle di Activity {#activity}

Tombol “**Verifikasi**” membuka **Activity RaidProtect**: anggota menyelesaikan puzzle kecil langsung di Discord, di komputer maupun di ponsel, dengan warna server kamu dan tautan kanal dari [Onboarding](../guides/onboarding.md) kamu. Di server [Premium](/id/premium) yang punya ikon, ikon itu ditampilkan menggantikan logo RaidProtect. Setelah terverifikasi, anggota melihat [kartu selamat datang](./onboarding.md#welcome-message) di sana.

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
- **Penghapusan data:** anggota dapat meminta penghapusan data verifikasinya ke [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Setelah itu dia mengulang captcha, dan sanksinya tetap ada.

</details>

### Jika Activity tidak terbuka {#fallback}

Di beberapa perangkat, Activity tidak bisa dijalankan. Setelah beberapa detik, anggota menerima tombol “**Verifikasi di browser**”: verifikasi yang sama dibuka di browsernya, tempat dia masuk dengan Discord. Tautannya melewati proxy Discord, sehingga RaidProtect tetap tidak melihat alamat IP-nya. Jika halamannya juga tidak terbuka, klik “**Verifikasi**” sekali lagi akan mengirim tautan yang sama.

### Keypad di Discord {#keypad}

Sebagian anggota ragu membuka Activity karena mengira itu penipuan. Kamu bisa menawarkan captcha yang sepenuhnya tetap berada di Discord: di pemilih “**Status**”, pilih “**Keypad di Discord (tidak disarankan)**”.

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

- **Pemeriksaan perangkat:** untuk mendeteksi otomatisasi dan akun ganda, Activity memeriksa perangkat anggota. Data yang kami baca dipakai untuk mengenali perangkat yang pernah terlihat, bukan untuk mengetahui siapa penggunanya. Langkah yang memberi tahu anggota dan meminta persetujuannya diatur lewat [persetujuan](#consent).

<details>
<summary>Apa yang dibaca RaidProtect, dan apa yang tidak</summary>

- **Di dalam Discord, tanpa situs eksternal:** Activity terbuka di dalam Discord, dan pertukaran datanya melewati proxy Discord, yang tidak meneruskan alamat IP anggota kepada kami. Kami tidak pernah melihatnya, jadi kami tidak bisa menyimpan atau membandingkannya. Hal ini berlaku juga untuk [verifikasi di browser](#fallback). Bot sendiri juga tidak menerimanya: Discord tidak memberikannya kepada bot mana pun.
- **Tim kamu hanya melihat hasilnya:** berhasil, gagal, ditinjau, atau tautan akun ganda, tidak pernah ciri-ciri perangkat.

</details>

Anggota dapat meminta penghapusan data verifikasinya ke [privacy@raidprotect.bot](mailto:privacy@raidprotect.bot). Untuk memahami berbagai cara memverifikasi anggota, baca artikel kami tentang [captcha dan verifikasi di Discord](/id/learn/captcha-discord).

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

Deteksi akun ganda adalah bagian dari **Identity Update**, yang masih dalam eksperimen: belum tersedia di semua server.

</ExperimentCard>

## 🚪 Cara mengatur captcha {#config}

Mengatur captcha itu mudah dan cepat.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Captcha**”.
4. Pilih kanal tempat captcha akan dijalankan, atau pakai tombol “**Buatkan satu untuk saya**”.
5. Klik “**Aktifkan**”. Peran **@Belum terverifikasi** dibuat dan izinnya dipasang di semua kanal.

Captcha mulai dengan pemicu **Selalu**, 3 percobaan, 30 detik untuk menyelesaikan puzzle, dan tanpa batas waktu sebelum kick. Setelah itu kamu menyesuaikan tiap pengaturan dari layar Captcha, dan bagian-bagian berikut mengikuti urutannya dari atas ke bawah.

<Settings start="captcha" />

### Status {#display-mode}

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

Baris “**Tingkat kesulitan**” meringkas pengaturan berikut. Klik “**Ubah**” di sampingnya untuk mengubahnya di sebuah jendela.

<SettingsModal name="captchaDifficulty" />

| Pengaturan | Nilai | Default |
|---|---|---|
| “**Percobaan**” | 1 sampai 10 percobaan | 3 percobaan |
| “**Percobaan habis**” | “**Percobaan habis: Kick**”, “**Percobaan habis: Jail**”, atau “**Percobaan habis: Blokir 10 mnt**” | Kick |
| “**Waktu penyelesaian**” | Nonaktif, 15, 30, atau 45 detik, 1, 2, 3, atau 5 menit: waktu yang diberikan untuk menyelesaikan puzzle, dihitung sejak tantangan pertama | 30 detik |
| “**Tantangan yang ditawarkan**” | “**Puzzle**” (geser kepingan ke tempatnya) dan “**Hubungkan titik**”, minimal satu: setiap tantangan baru dipilih secara acak di antara yang dicentang. Hanya dengan Activity | Keduanya |

:::info
Pilihan “**Percobaan habis: Jail**” memasukkan anggota ke [jail](./sanctions.mdx#jail) alih-alih mengeluarkannya. Untuk itu, Peran Jail harus sudah diatur di tab “**Moderasi**” > “**Sanksi**”. Pilihan “**Percobaan habis: Blokir 10 mnt**” membiarkan anggota tetap di server: dia menunggu 10 menit, lalu mulai lagi dengan percobaan baru.
:::

:::note
Apa pun tindakan yang dipilih, siklus percobaan habis yang kedua dalam 24 jam mengunci captcha selama 24 jam: lihat [kunci 24 jam](#lock).
:::

:::tip Contoh pengaturan
Untuk server komunitas yang terbuka bagi semua orang, pertahankan pemicu **Selalu**, 3 percobaan, dan 30 detik, dengan “**Percobaan habis: Blokir 10 mnt**”: anggota asli yang salah bisa segera mencoba lagi, sedangkan skrip hanya membuang waktu. Untuk server yang lebih tertutup, tempat orang terutama masuk lewat undangan, pilih pemicu **Otomatis**: captcha hanya diwajibkan saat raid atau peringatan DISCON tinggi, sesuai [Auto RaidMode](./raid-mode.md#action).
:::

### Pengingat untuk yang belum terverifikasi <span className="badge-premium">Premium</span> {#reminder}

Anggota yang belum menyelesaikan captcha sering melupakannya. Dengan [Premium](/id/premium), RaidProtect mengingatkannya: pada hari yang kamu pilih, bot menyebut peran **@Belum terverifikasi** di kanal captcha, lalu menghapus pesannya satu sampai dua detik kemudian. Setiap anggota yang belum menyelesaikannya menerima notifikasi yang membawanya kembali ke captcha, tanpa meninggalkan jejak di kanal.

Klik “**Pengingat**”, di samping baris “**Pengingat untuk yang belum terverifikasi**”, untuk mengaturnya di sebuah jendela:

| Pengaturan | Nilai |
|---|---|
| “**Frekuensi**” | “**Setiap hari**”, atau setiap 2 sampai 7 hari |
| “**Rentang waktu, dalam zona waktu server**” | rentang 3 jam, dari “**Antara pukul 0 dan 3**” sampai “**Antara pukul 21 dan 0**” |
| “**Kecuali hari berikut**” | hari-hari dalam seminggu saat pengingat tidak dikirim, misalnya akhir pekan |

Jam pengiriman berubah setiap hari di dalam rentang waktu itu, sesuai [zona waktu server](./transparency.md#recap-schedule). Tidak ada yang dikirim jika tidak ada anggota yang memiliki peran **@Belum terverifikasi**. Jika RaidProtect tidak bisa menulis di kanal captcha, baris “**Pengingat untuk yang belum terverifikasi**” menampilkan peringatan dan menyebutkan izin yang kurang.

### Kunci 24 jam pada kegagalan kedua {#lock}

Setiap siklus percobaan yang habis dicatat pada anggota, bahkan jika dia meninggalkan server setelahnya; anggota yang pergi setelah satu percobaan yang gagal juga dihitung. **Kegagalan kedua dalam 24 jam** mengunci captcha selama 24 jam: anggota tidak bisa mencoba lagi, bahkan dengan keluar lalu masuk kembali ke server.

- Dengan tindakan “**Blokir**”, pemblokiran diperpanjang sampai kunci berakhir, dan log kegagalan menyebutkannya.
- Lulus captcha menghapus kunci.
- Tidak ada yang perlu diatur: kunci berlaku di setiap server yang memakai captcha, dan hanya untuk server itu.

### Batas waktu sebelum kick {#timeout}

Pemilih “**Batas waktu sebelum kick**” menawarkan “**Nonaktif**” (default), 5, 15, atau 30 menit, 1 jam, atau “**Nilai kustom**” dari 30 detik sampai 1 jam, hingga 24 jam dengan [Premium](/id/premium). Batas waktu ini dihitung sejak anggota bergabung: jika dia tidak terverifikasi tepat waktu, dia dikenai tindakan gagal kamu (kick, jail, atau blokir). Tenggat ini tetap berlaku setelah bot dimulai ulang.

:::warning
Jika batas waktu dinonaktifkan, akun yang belum terverifikasi tetap berada di server dan bisa mengirim DM ke anggota kamu. Atur batas waktu, atau tutup DM dengan [Penutupan DM](./dm-lock.mdx). Jika lebih dari 15 menit, layar juga meminta kamu mengaktifkan Penutupan DM: selama batas waktu itu, akun yang belum terverifikasi tetap berada di server.
:::

:::tip Batas waktu mana yang sebaiknya dipilih?
Batas waktu 15 sampai 30 menit memberi anggota asli waktu untuk kembali ke Discord dan menyelesaikan captcha, sekaligus menyingkirkan akun yang tidak akan pernah kembali.
:::

### Persetujuan Activity {#consent}

Sebelum puzzle, Activity bisa menampilkan sebuah langkah yang memberi tahu anggota tentang data yang dibaca dan meminta persetujuannya. Pemilih “**Persetujuan Activity**” menentukan kepada siapa langkah itu ditampilkan:

| Pilihan | Kepada siapa langkah ditampilkan |
|---|---|
| “**Anggota EEA**”, default | Kepada anggota Wilayah Ekonomi Eropa, dan yang negaranya tidak diketahui, yang diperlakukan sebagai anggota EEA. |
| “**Semua orang**” | Kepada semua anggota, apa pun negaranya. |

Anggota yang menolak dikenai tindakan gagal kamu, seperti setelah percobaan habis.

### Log {#logs}

Jika server kamu populer, log terkait captcha bisa memenuhi kanal log utama. Untuk mengirimnya ke kanal lain, klik “**Ubah**” di samping kanal verifikasi, lalu pilih satu di “**Log captcha**”, di bawah kanal itu. Tanpa kanal yang dipilih, log masuk ke kanal log server. Pengaturan ini juga ada di tab “**Utilitas**” > “**Log RaidProtect**”, pada baris “**Captcha**”.

Kanal captcha tidak bisa menerima log, karena anggota yang belum terverifikasi punya akses ke sana: RaidProtect menolak memilihnya sebagai kanal log, dan menolak kanal yang menerima log sebagai kanal captcha.

### Peringatan layar Captcha {#alerts}

Layar Captcha menampilkan kotak peringatan saat ada sesuatu yang menghalangi verifikasi berjalan dengan baik:

<details>
<summary>Empat peringatan yang mungkin muncul dan cara mengatasinya</summary>

- **Kanal tidak terlihat saat anggota tiba:** kanal verifikasi tidak termasuk dalam kanal default mana pun di Onboarding Discord. Klik “**Pindahkan ke** _kategori_” atau “**Buat kategori baru**” agar kami memperbaikinya, atau ikuti [panduan Onboarding](../guides/onboarding.md).
- **Kebocoran peran @Belum terverifikasi:** peran yang diberikan Onboarding Discord bersamaan dengan **@Belum terverifikasi** melewati verifikasi, peran **@Belum terverifikasi** memiliki izin, **@everyone** memiliki izin `ADMINISTRATOR`, atau ada kanal yang masih terlihat oleh anggota yang sedang diverifikasi (atau yang di jail). Tombol “**Perbaiki**” menutup kanal yang bersangkutan. Jika memang disengaja, “**Tandai sebagai OK**” membuat peringatan tetap mati, seperti pengecualian pada [audit](./audit.md#ignore).
- **Tingkat verifikasi Tinggi:** tingkat Discord ini membuat anggota menunggu 10 menit sebelum bisa menulis. Captcha sudah menyaring pintu masuk: tingkat yang disarankan bersama captcha adalah **Sedang**.
- **Izin kurang:** RaidProtect membutuhkan `KICK_MEMBERS` dan `MANAGE_ROLES`.

</details>

Setelah masalahnya teratasi, klik “**Segarkan**”.

### Menguji captcha {#test-mode}

Tidak ada yang perlu diaktifkan: anggota tim kamu yang sudah terverifikasi (pemilik, atau anggota dengan izin **Administrator** atau **Kelola Server**) selalu bisa mengklik “**Verifikasi**” untuk mengulang captcha. Percobaan dan waktu penyelesaian berlaku seperti untuk pendatang. Tidak ada yang diterapkan: log captcha (“**Tes tim**”) menyebutkan apa yang seharusnya dilakukan.

Tombol “**Uji captcha**”, di bagian atas layar Captcha, juga membuka Activity dengan cara yang sama (izin yang diperlukan sama), termasuk sebelum kanal verifikasi dipilih.

## ✨ Fitur tambahan {#additional-features}

### Peran otomatis {#autorole}

Peran otomatis tidak lagi diatur di captcha: peran ini sudah bergabung dengan [Peran otomatis](./onboarding.md#autorole) di tab “**Kedatangan**”, yang menerima beberapa peran. Pengaturan lamamu sudah dipindahkan ke sana secara otomatis. Saat captcha aktif, peran-peran ini diberikan setelah captcha berhasil.

:::tip Berikan peran anggota setelah verifikasi
Masukkan peran yang membuka kanal-kanal kamu ke dalam peran otomatis: peran itu baru diberikan setelah captcha berhasil, sehingga akun yang belum terverifikasi tidak melihat kanal kamu, jika kanal itu dikhususkan untuk peran tersebut.
:::

### Mengirim anggota kembali ke captcha {#reverify}

Sebuah akun tampak mencurigakan setelah bergabung, atau sudah terverifikasi sebelum kamu mengaktifkan captcha? Kirim akun itu kembali ke captcha:

- dengan perintah ```/reverify (member) [reason]```;
- atau dengan klik kanan pada anggota: **Aplikasi** → **Kirim ke captcha**.

Anggota kehilangan perannya, mendapat **@Belum terverifikasi**, dan menjalani verifikasi seperti pendatang baru. Jika berhasil, perannya dikembalikan. Jika gagal, aturan gagal kamu berlaku (kick, jail, atau blokir), begitu juga [batas waktu sebelum kick](#timeout). Pengiriman kembali ini dicatat di catatan sanksinya sebagai sanksi “**Dikirim kembali ke captcha**”.

Izin **Timeout Anggota** diperlukan, dan RaidProtect membutuhkan **Kelola Peran** dan **Kick Anggota**. Pengiriman kembali ditolak untuk pemilik server, untuk anggota yang peran tertingginya setara atau di atas peranmu, untuk anggota yang sedang diverifikasi, dan untuk anggota yang di jail: cabut dulu jail-nya, karena jika tidak, lulus captcha akan mengembalikan akses yang justru dicabut oleh jail.

### Bypass captcha {#bypass}

Gunakan perintah: ```/bypass captcha [user]```

Ganti `[user]` dengan [ID](../guides/id.mdx) yang diinginkan. Pengguna itu punya waktu 10 menit untuk bergabung ke server tanpa perlu menyelesaikan captcha. Jika pengguna sudah ada di server, captcha diselesaikan otomatis. Kamu juga bisa memakai perintah ini tanpa menentukan pengguna untuk melihat daftar pengguna bypass saat ini.

:::tip Untuk siapa fitur ini?
Untuk orang tepercaya yang harus masuk tanpa menunggu: mitra, tamu, atau moderator yang baru kamu rekrut. Beri tahu dia agar bergabung dalam 10 menit setelah perintah dijalankan.
:::

## 🤝 Captcha dan anti-raid, lebih baik bersama {#raid}

Captcha bekerja bersama perlindungan lain untuk anggota baru:
- **[Auto RaidMode](./raid-mode.md#action):** dengan tindakan “**Kirim ke captcha**”, pendatang dalam satu gelombang menjalani captcha alih-alih di-kick. Dengan “**Captcha dibekukan saat raid**”, mereka menunggu di balik captcha dan menyelesaikannya setelah gelombang berlalu.
- **[Usia minimum akun](./onboarding.md#minage):** tindakan “**Tahan di pintu masuk**” menahan akun yang terlalu baru pada captcha yang baru bisa diselesaikannya setelah usianya terpenuhi.
- **[DISCON](./discon.md#captcha):** mulai tingkat 4, captcha diaktifkan jika sudah dikonfigurasi, meskipun sebelumnya kamu nonaktifkan. Mulai tingkat 3, captcha diwajibkan untuk semua pendatang, apa pun pemicunya.

## Pertanyaan umum {#faq}

### Berapa lama waktu untuk menyelesaikan captcha?

Anggota mendapat 3 percobaan secara default (1 sampai 10) dan 30 detik secara default untuk menyelesaikan puzzle (bisa dinonaktifkan, hingga 5 menit), dihitung sejak tantangan pertama. Tidak ada batas waktu kick secara default, tetapi kamu bisa mengaturnya hingga 1 jam (24 jam dengan [Premium](/id/premium)).

### Apa yang terjadi jika anggota gagal captcha?

Saat percobaannya habis, dia di-kick dari server, atau dimasukkan ke jail atau diblokir 10 menit sebelum boleh mencoba lagi jika kamu memilih itu. Setiap siklus yang habis dicatat pada anggota, bahkan jika dia meninggalkan server, baik setelah satu percobaan yang gagal maupun saat percobaan habis: jika dia gagal untuk kedua kalinya dalam 24 jam, captcha dikunci 24 jam dan dia tidak bisa mencoba lagi, bahkan dengan keluar lalu masuk kembali. Lulus captcha menghapus kunci. Lihat [kunci 24 jam](#lock).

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
