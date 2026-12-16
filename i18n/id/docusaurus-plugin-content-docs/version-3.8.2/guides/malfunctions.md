---
title: Gangguan
description: "Ada masalah dengan RaidProtect? Temukan di sini solusi untuk gangguan yang paling umum agar botmu kembali berjalan normal."
---

Ada masalah dengan RaidProtect? Solusinya kemungkinan ada di sini.

Kadang, tidak semuanya berjalan sesuai harapan. Berikut **masalah paling umum** yang bisa kamu temui, dan cara mengatasinya. 🤗 

Kalau halaman ini tidak menjawab masalah yang kamu hadapi, [**jangan ragu menghubungi dukungan kami**](https://raidprotect.bot/discord) yang dengan senang hati akan membantumu!

## Bot menampilkan galat saat saya menjalankan perintah {#commands}

Kalau perintah tidak berhasil dijalankan, **RaidProtect bisa menampilkan galat** sebagai ganti hasil yang diharapkan. Pada umumnya, ada petunjuk di dalam pesannya, tetapi bisa juga berupa pesan yang lebih umum. Berikut cara mengatasi masalah ini dalam kebanyakan kasus. 🧐 

- **Lakukan yang diminta.** Beberapa galat menjelaskan masalahnya dengan jelas. Kalau bot memintamu melakukan sesuatu, lakukan saja.

- **Periksa parameter perintah.** Bisa jadi perintahnya hanya salah ditulis, lihat di bantuan cara memakainya. Ingat bahwa tanda kurung siku ([]) tidak perlu ditulis.

- **Periksa izin bot.** Bot harus memiliki izin **Administrator** dan berada di level yang sama dengan para administrator dalam urutan peran.

- **Coba jalankan perintahnya lagi.** Kadang masalahnya hilang sendiri tanpa kita tahu sebabnya.

Kalau kamu masih mendapat galat setelah mengikuti saran ini, [hubungi dukungan kami](https://raidprotect.bot/discord) agar kami bisa membantumu. 🤝 

## Kanal log bot tidak terbuat sendiri {#logs}

Untuk memberi tahu tindakan yang diambilnya, RaidProtect membutuhkan kanal log. Kanal ini dibuat otomatis saat bot pertama kali bergabung, tetapi kadang tidak ada kanal yang terbuat. Berikut cara mengatasinya. ⚙️ 

- **Pastikan bot berstatus Administrator.** Agar bot berfungsi dengan baik, ia perlu diberi izin Administrator. Kalau belum, buka pengaturan peran dan berikan izin ini ke peran RaidProtect. Setelah itu tinggal menginisialisasi bot secara manual agar semuanya berfungsi (lihat tepat di bawah)!

- **Periksa apakah bot sudah diinisialisasi dengan benar.** Biasanya ini dilakukan otomatis, tetapi kamu bisa memaksa inisialisasi dengan [perintah `/setup`](../setup.md#install). Kanal log seharusnya terbuat otomatis.

- **Tentukan kanal secara manual.** Kalau tidak ada yang berhasil, tenang saja, kamu bisa memilih sendiri kanal lognya! Jalankan [perintah `/settings`](../setup.md#settings), buka tab "**Utilitas**", lalu klik "**Atur**" di samping "**Log RaidProtect**". Di sana kamu bisa memilih kanal umum, dan kalau mau, kanal khusus untuk moderasi dan satu lagi untuk captcha: kalau dikosongkan, kedua kanal itu kembali ke kanal umum.

## Pengguna melakukan spam, tetapi bot tidak menyanksinya {#anti-spam}

[Anti-spam](../features/anti-spam.mdx) adalah salah satu fitur utama RaidProtect, dan bisa menjengkelkan kalau tidak berfungsi. Tapi tenang, biasanya bukan masalah serius. 😇 

- **Kalau anti-spam meminta spam dihentikan**, tetapi tidak menyanksi, kemungkinan besar penyebabnya kurangnya izin. Ingat, bot harus memiliki izin Administrator dan berada di level yang sama dengan para administrator dalam urutan peran. Layar ["**Hierarki**"](../setup.md#hierarchy) di `/settings` menampilkan peran-peran yang berada di atasnya.

- **Periksa konfigurasi anti-spam.** Sepele sekali, tetapi sebagian orang lupa bahwa mereka sudah mengabaikan sebuah kanal. Kanal yang namanya mengandung "spam" juga selalu diabaikan.

- **Jalankan simulasi.** Di layar "**Pesan**" pada anti-spam, tombol "**Simulasi**" memberi tahu, untuk anggota, kanal, dan jenis spam tertentu, apakah anti-spam akan terpicu dan kalau tidak, mengapa (modul dimatikan, kanal atau peran diabaikan, anggota berada di atas bot...). [Perintah `/feedback`](../features/utilities.mdx#feedback) juga menawarkan diagnosis ini saat kamu melaporkan bug anti-spam.

- **Periksa izin pelaku spam.** Anggota staf (Administrator, Kelola Server, Kelola Pesan) diabaikan selama kamu sendiri belum mengabaikan peran atau anggota mana pun. Kalau kamu menguji anti-spam di servermu sendiri, ia mungkin tidak mendeteksimu.

- **Apakah spamnya cukup panjang?** Anti-spam bereaksi terhadap volume pesan, bukan satu pesan tunggal. Jangan terlalu terburu-buru, dan pastikan sanksi untuk [pemicu](../features/anti-spam.mdx#triggers) yang bersangkutan tidak dinonaktifkan.

Kalau spam tetap tidak terdeteksi meski sudah begitu, [hubungi kami di server dukungan](https://raidprotect.bot/discord) dengan melampirkan **tangkapan layar masalahnya**.

## Pengguna masuk ke server tanpa melewati captcha {#captcha}

Masalah ini cukup umum, tetapi bergantung pada **konfigurasi servermu**. Mari kita atasi. 🏥 

- **Apakah kamu punya peran otomatis?** Kalau kamu mengatur bot lain (selain RaidProtect) untuk memberi peran ke pendatang baru di servermu, hal ini bisa mengganggu captcha. Gantilah dengan [peran otomatis RaidProtect](../features/onboarding.md#autorole), yang diberikan setelah captcha berhasil dilewati.

- **Apakah kamu sudah mengaktifkan captcha?** Ini fitur opsional: aktifkan di tab "**Kedatangan**" pada [`/settings`](../setup.md#settings). Lihat [halaman khusus captcha](../features/captcha.md#config) untuk mengetahui lebih lanjut.

- **Bagaimana pemicunya?** Pada "**Otomatis**", captcha hanya berlaku saat raid atau saat level [DISCON](../features/discon.md) tinggi: di waktu lain, para pendatang langsung masuk. Pilih "**Selalu**" agar setiap pendatang melewati captcha.

- **Apakah ada peran atau kanal yang melewatinya?** Layar captcha menandai kanal yang masih terlihat oleh peran verifikasi dan peran yang memberi akses ke server tanpa melewatinya, dengan tombol untuk memperbaikinya.

## Perintah /snipe tidak menemukan pesan apa pun {#snipe}

[Perintah `/snipe`](../features/moderation.mdx#snipe) membaca pesan yang disimpan RaidProtect di memori selama 30 menit (24 jam di [Premium](/id/premium)). Tanpa anti-spam atau laporan yang aktif, cache ini dimatikan secara default: aktifkan "**Cache pesan**" di tab "**Utilitas**" pada [`/settings`](../setup.md#settings). Hanya pesan yang dihapus setelah cache diaktifkan yang bisa ditemukan.

## Pengguna masih bisa berbicara saat saya mengunci kanal {#lock}

Perintah penguncian tampak seperti sihir, tetapi juga punya kelemahan. Seperti [dicatat di dokumentasi ini](../features/channel-lock.md#lock), perintah ini **hanya bekerja pada peran @everyone**. Artinya, kalau di kanal yang ingin kamu kunci ada peran yang secara eksplisit memiliki izin berbicara, peran itu tetap bisa berbicara. Sebuah gambar lebih berbicara daripada seribu kata, jadi inilah wujud nyatanya. 🔍 

![Tangkapan layar konfigurasi penguncian kanal](../../../../en/docusaurus-plugin-content-docs/current/assets/lock-channel-messages-raidprotect.png)
