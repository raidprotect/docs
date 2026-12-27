---
title: "Bot AutoMod Discord: blokir tautan, kata, dan gambar"
heading: "AutoMod: saring tautan, kata, dan gambar"
sidebar_label: Automod
description: "Blokir tautan, kata terlarang, undangan, dan gambar penipuan di server Discord kamu lewat AutoMod yang diatur dari RaidProtect."
keywords: ["kata kasar", "toxic", "kata terlarang", "filter", "blokir kata", "blokir link", "promosi", "link invite Discord", "anti link"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Tautan penipuan](/learn/discord-scams), hinaan, atau undangan ke server lain bisa diposting kapan saja, bahkan saat tidak ada moderator yang berjaga. **Automod** RaidProtect menghapus konten seperti itu secara otomatis, lewat filternya sendiri dan filter **AutoMod Discord**, semuanya di satu layar. Setiap filter punya sanksi sendiri untuk pengirim pesan.

<InBrief>

- <BotIcon name="Filter" />**Gunanya:** memblokir tautan, file, kata, undangan, dan nama panggilan yang tidak kamu inginkan.
- <BotIcon name="ScamLens" />**Awalnya:** filter [Gambar](#images) sudah aktif. Filter lain kamu aktifkan sesuai kebutuhan.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Perlindungan', 'Automod']} />

</InBrief>

## <BotIcon name="Filter" />Bagaimana cara kerja Automod? {#working}

Ada dua alat dengan nama yang hampir sama:

- **AutoMod Discord** adalah fitur bawaan Discord. Ia memblokir pesan **sebelum terkirim**, jadi tidak ada yang melihatnya. RaidProtect membuat dan mengatur aturannya untukmu.
- **Automod RaidProtect** adalah layar yang menyatukan semua filter. Untuk filter yang tidak disediakan Discord, RaidProtect membaca pesan lalu menghapusnya **tepat setelah terkirim**.

Berikut filternya, sesuai urutan di layar:

| Filter | Sasarannya | Yang menerapkan |
| --- | --- | --- |
| [Gambar](#images) | Gambar penipuan yang sudah dikenal | RaidProtect |
| [File](#files) | Ekstensi yang ditolak, seperti `.exe` | RaidProtect |
| [Tautan](#links) | Semua tautan, atau hanya yang berbahaya | Discord untuk pemblokiran, RaidProtect untuk pemindaian |
| [Pesan](#rules) | Kata, regex, dan aturan siap pakai | Discord, dan RaidProtect dengan <PremiumTag /> |
| [Server lain](#servers) | Undangan, pesan terusan, dan tag server | RaidProtect, atau Discord jika semua undangan ditolak |
| [Profil anggota](#profile) | Nama panggilan yang bermasalah | Discord, dan RaidProtect dengan <PremiumTag /> |
| [Filter Discord](#discord) | Spam, spam mention, dan kata yang ditandai | Discord |

## <BotIcon name="Settings" />Mengatur Automod {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**Automod**".
4. Klik “**Atur**” di samping filter yang ingin kamu atur.

<Settings start="automod" />

Selama sebuah filter nonaktif, bagian bawah layarnya mengingatkan: “**Filter nonaktif**: aturan di atas tidak berlaku”, dengan tombol “**Aktifkan**”. Kalau kamu meninggalkan layar filter yang sudah diubah tanpa mengaktifkannya, RaidProtect menawarkan untuk mengaktifkannya dulu (“**Biarkan nonaktif**” sudah terpilih).

## <BotIcon name="ScamLens" />Gambar penipuan {#images}

Filter **Gambar** **aktif secara default**, tanpa perlu mengatur apa pun.

<FeatureCard icon="ScamLens" to="/docs/features/scam-images">

ScamLens menghapus gambar penipuan yang sudah dikenal (penipuan kripto, giveaway palsu, promosi kasino palsu) dan menyanksi pengirimnya. Pelajari cara kerjanya, pilihan sanksi, dan katalog gambarnya.

</FeatureCard>

## <BotIcon name="Rules" />Ekstensi file {#files}

Filter **Ekstensi file** menghapus file yang ekstensinya ditolak. Kamu bisa memblokir ekstensi tertentu (daftar hitam) atau hanya mengizinkan yang tertentu (daftar putih), untuk seluruh server atau kanal per kanal.

- Timmu (izin **Kelola Server** atau **Kelola Pesan**) tidak pernah menjadi sasaran.
- File dalam pesan terusan juga dihitung.
- Utas mengikuti aturan kanalnya.

### Konfigurasi {#files-config}

<SettingsPath to={['Perlindungan', 'Automod', 'File']} />

1. Aktifkan filter dengan sakelar di kanan atas.
2. Di bawah “**Seluruh server**”, pilih mode: “**Nonaktif**”, “**Daftar hitam**”, atau “**Daftar putih**”.
3. Centang **grup**: Executable, Gambar, Video, Audio, Arsip, Dokumen.
4. Jika perlu, ketik ekstensi lain yang dipisah koma, misalnya `exe, msi`. Titiknya boleh dilewatkan.

Satu aturan menerima paling banyak 50 ekstensi bebas, selain grup.

<Settings start="files" />

:::warning
Daftar putih tanpa ekstensi tidak menerima file apa pun: setiap file yang dikirim akan dihapus.
:::

### Aturan per kanal dan per kategori {#files-channels}

Pemilih “**Tambah, ubah, atau lepas kanal**” dipakai untuk semuanya:

- **Menambah aturan**: pilih “**Tambah kanal**”, lalu sebuah kanal, utas, atau kategori. Aturan kategori berlaku untuk semua kanalnya.
- **Mengubah aturan**: pilih kanal yang sudah diatur.
- **Menghapus aturan**: pilih mode “**Hapus**”.

Aturan saling menambah: ekstensi yang tidak disebut aturan mana pun lolos dari semua aturan. Jika beberapa aturan menyebut ekstensi yang sama, **aturan yang paling spesifik** yang menentukan: kanal, lalu kategori, lalu server. Misalnya, `.exe` yang diizinkan di sebuah kanal tetap lolos meski ada di daftar hitam server.

| | Gratis | <PremiumTag /> |
|---|---|---|
| **Aturan per kanal** | 1 (kanal pertama yang diatur) | 20 kanal atau kategori |
| **Aturan kategori** | Tidak | Ya |

Tanpa Premium, aturan yang melebihi batas tetap tersimpan tetapi tidak aktif.

### File rusak {#files-disguised}

File yang diganti namanya agar tampak seperti gambar atau video (`.exe` yang diubah menjadi `.png`) tetap dikenali: Discord tidak bisa membukanya sebagai gambar sungguhan.

Daftar putih selalu menolaknya. Opsi “**Selalu tolak file yang rusak**” juga menghapusnya di semua kanal, bahkan tanpa daftar putih.

### Sanksi {#files-sanction}

Setiap file yang ditolak dihapus bersama pesannya. Di "**Sanksi untuk pesan yang dihapus**", pilih juga sanksi untuk pengirimnya, atau "**Hanya hapus pesan**". Sanksi diterapkan paling banyak sekali per menit per anggota.

Setiap pesan yang dihapus dicatat di [log moderasi](./moderation.mdx#logs) kamu, lengkap dengan file, kanal, dan ekstensi yang bersangkutan. Sanksinya muncul di [riwayat sanksi](./sanctions.mdx) dengan alasan “File dengan ekstensi yang ditolak”.

### Pengecualian {#files-ignored}

Di bagian bawah layar, klik "**Ubah**" di samping "**Pengecualian**" untuk memilih peran dan anggota yang filenya selalu lolos, maksimal 25 untuk setiap pemilih. Untuk sebuah kanal, lebih baik beri [aturan tersendiri](#files-channels).

## <BotIcon name="Search" />Tautan {#links}

Layar **Tautan** menyatukan semua hal tentang tautan yang diposting di pesan. Ada dua cara:

- **[Blokir tautan](#links-block)**: semua tautan ditolak, kecuali yang kamu izinkan.
- **[Pindai tautan](#links-scan)**: tautan lolos, dan RaidProtect hanya menghapus yang bermasalah.

Kamu bisa mengaktifkan keduanya: pemindaian lalu memeriksa apa yang lolos dari pemblokiran (peran dan kanal yang dikecualikan, domain yang diizinkan). Satu daftar [domain yang diizinkan](#links-domains) berlaku untuk keduanya.

<SettingsPath to={['Perlindungan', 'Automod', 'Tautan']} />

<Settings start="links" />

### Blokir tautan {#links-block}

Discord menolak setiap pesan yang berisi tautan, sebelum terkirim, kecuali ke [domain yang diizinkan](#links-domains) dan [situs GIF](#links-gifs).

Ini adalah [aturan siap pakai](#rules-catalog) “**Tautan**” di Pesan: pengaturannya sama (pengecualian, pesan untuk pengirim, sanksi) dan dikirim ke Discord saat kamu klik “**Simpan**”.

#### GIF {#links-gifs}

GIF yang dipilih di Discord sebenarnya adalah tautan. Karena itu aturan ini meloloskan **Tenor**, **Klipy**, **Giphy**, dan **Imgur**. Untuk memblokir salah satu situs ini, hapus centangnya di "**Situs GIF dan gambar yang diizinkan**", lalu simpan.

### Pemindaian tautan {#links-scan}

RaidProtect mengikuti setiap tautan yang diposting sampai tujuannya, bahkan yang dipersingkat atau ditulis tanpa `https://`, lalu membandingkannya dengan daftar situs berbahaya. Pesan yang diedit juga diperiksa. Pemindaian nonaktif secara default.

<SettingsPath to={['Perlindungan', 'Automod', 'Tautan', 'Pemindaian tautan']} />

1. Aktifkan pemindaian dengan sakelar di kanan atas.
2. Di “**Tautan yang dihapus**”, centang apa yang dihapus RaidProtect.
3. Di “**Tindakan**”, pilih apa yang terjadi selanjutnya.

<Settings start="linkScan" />

| Jenis tautan | Isinya | Awalnya |
| --- | --- | --- |
| **Tautan berbahaya** | Phishing, penipuan, virus, atau IP logger, yang mencatat alamat IP anggota. | Dihapus |
| **Tautan mencurigakan** | Meniru situs terkenal atau mengalihkan secara tidak wajar. Tanpa bukti: situsnya bisa saja jujur. | Ditandai |
| **Situs dewasa** | Pornografi dan konten erotis. | Lolos |
| **Situs mengerikan (gore)** | Kekerasan nyata dan luka. | Lolos |
| **Judi** <PremiumTag /> | Kasino dan taruhan online. | Lolos |
| **Situs kencan** <PremiumTag /> | Tinder, Badoo, Meetic, dan situs kencan lainnya. | Lolos |
| **Pembajakan** <PremiumTag /> | Film, serial, game, dan perangkat lunak yang dibagikan secara ilegal. | Lolos |
| **Tautan dipersingkat dan pengalihan** <PremiumTag /> | bit.ly dan sejenisnya, atau tautan yang mengarah ke situs lain. | Lolos |

- Tautan berbahaya atau mencurigakan yang **tidak kamu centang** tetap dilaporkan ke timmu.
- Situs dewasa dan situs mengerikan tetap diizinkan di **kanal 18+**.
- **Tautan yang dipersingkat** selalu diikuti: kalau mengarah ke situs berbahaya, ia diperlakukan sebagai tautan berbahaya, tanpa Premium.

### Tindakan {#links-action}

Tindakan berlaku untuk semua tautan yang dicentang:

- “**Hanya hapus pesan**”: pesan hilang, tanpa sanksi.
- “**Hapus dan kirim peringatan**”: pesan hilang, dan timmu memilih sanksi dari [peringatan](#links-alerts).
- **Sebuah sanksi**: pesan hilang dan pengirimnya otomatis disanksi, dengan durasi pilihanmu. Seorang anggota menerima paling banyak satu sanksi per menit.

Pengirim pesan yang dihapus diberi tahu di kanal lewat pesan singkat, yang dihapus setelah 8 detik. Kamu bisa mematikannya di "**Peringatan**".

### Peringatan {#links-alerts}

Setiap peringatan adalah sebuah [laporan](./reports.md): ia menampilkan tautan, alamat tujuannya, dan alasannya. Timmu menanganinya, lalu bisa:

- memilih sanksi;
- menghapus pesan dengan “**Hapus pesan**” (izin **Kelola Pesan**);
- meloloskan situs itu di kemudian hari dengan “**Izinkan domain ini**” (izin **Kelola Server**).

Peringatan masuk ke [kanal laporan](./reports.md#config-channel), atau ke log moderasi jika kamu tidak punya kanal itu. Klik "**Ubah**" di samping "**Peringatan**" untuk memilih kanal lain, peran yang di-mention, atau tidak me-mention siapa pun. Mention dikirim paling sering setiap 5 menit.

### Domain yang diizinkan {#links-domains}

Daftar yang sama berlaku untuk pemblokiran dan pemindaian, termasuk subdomain. Tulis domain seperti `contoh.id`, satu per baris atau dipisah koma. Setiap perubahan langsung berlaku.

Pemindaian tidak pernah menghapus domain yang diizinkan, tetapi tetap waspada:

- jika domain itu ada di daftar situs berbahaya, kamu menerima peringatan;
- jika mengalihkan ke situs lain, tujuannyalah yang diperiksa.

**Batas:** 25 domain, 100 dengan <PremiumTag />.

### Undangan {#links-invites}

Undangan Discord diatur di [Server lain](#servers), dan layar Tautan menjelaskan apa yang terjadi padanya. Saat “**Blokir tautan**” aktif:

- jika Server lain menyaringnya dengan daftar, pemblokiran meloloskannya dan daftarmu yang menentukan;
- jika tidak, undangan diblokir seperti tautan lain.

Opsi "**Blokir juga undangan**", di aturan Tautan, menolak semua undangan, termasuk yang diterima oleh daftarmu.

### Uji tautan {#links-test}

Di bagian bawah layar pemindaian, klik “**Uji tautan**” lalu tempel alamatnya: RaidProtect mengikutinya dan memberi tahu apa yang akan dilakukannya, tanpa menghapus apa pun.

### Pengecualian {#links-ignored}

Secara default, pemindaian tidak memeriksa timmu (izin **Kelola Server** atau **Kelola Pesan**) maupun bot. Di “**Pengecualian**”, kamu bisa:

- menyertakan mereka, kecuali pemilik server;
- memilih kanal, peran, dan anggota yang tautannya selalu lolos.

Bot tidak pernah disanksi, hanya pesannya yang dihapus.

### Pengaturan lanjutan <span className="badge-premium">Premium</span> {#links-advanced}

Dengan <PremiumTag />, setiap jenis tautan punya tindakannya sendiri: menandai, menghapus, menghapus dan memberi peringatan, atau menghapus dan menyanksi. Kamu juga memilih tema yang diizinkan di kanal 18+.

## <BotIcon name="Custom" />Pesan {#rules}

Aturan **Pesan** memblokir kata, regex (pola teks), atau [aturan siap pakai](#rules-catalog) dari RaidProtect. Seperti [Filter Discord](#discord), aturan ini lewat AutoMod Discord: pesan diblokir sebelum terkirim.

Discord hanya menerima **6 aturan kata per server**. RaidProtect menaruh semua aturanmu di sana, sampai **25 aturan**. “**Slot di Discord**” menunjukkan berapa dari 6 slot yang terpakai, termasuk oleh administrator atau bot lain. Dengan <PremiumTag />, RaidProtect [menerapkan sendiri](#rules-raidprotect) aturan yang tidak muat di sana.

<SettingsPath to={['Perlindungan', 'Automod', 'Pesan']} />

<Settings start="contentRules" />

### Menambahkan aturan {#rules-add}

Pilih jenis aturan di menu “**Tambah aturan…**”:

| Jenis | Yang diblokir aturan |
| --- | --- |
| **Daftar kata** | Pesan yang berisi salah satu kata atau ungkapan, satu per baris. |
| **Regex** | Pesan yang di dalamnya salah satu regex menemukan kecocokan, satu regex per baris. Khusus yang berpengalaman: regex yang salah tulis memblokir pesan biasa. |
| **Mention** | Mention anggota dan peran yang ditulis di pesan: semua kecuali yang dipilih, atau hanya yang dipilih. |
| **Aturan siap pakai** | Lihat [Aturan siap pakai](#rules-catalog). |

- **Wildcard:** `kata*` memblokir yang diawali “kata”, `*kata*` semua yang mengandungnya.
- **Kata dan regex bersamaan:** aturan kata juga bisa menerima regex, dan sebaliknya. Layarnya punya baris “**Kata yang diblokir**” dan baris “**Regex**”, dan aturan memblokir pesan begitu salah satunya menemukan sesuatu.
- **Mention:** ping dari balasan selalu lolos, dan `@everyone` serta `@here` tidak termasuk.
- **Contoh:** sebaiknya isi satu pesan yang harus diblokir, untuk [pemeriksaan](#rules-checks).

Jika sudah ada 25 aturan pesan, hapus satu aturan untuk menambah yang lain.

<details>
<summary>Batas aturan dan sintaks regex</summary>

| Elemen | Batas |
| --- | --- |
| **Kata yang diblokir** | 1.000 per aturan, paling banyak 60 karakter per kata |
| **Regex** | 10 per aturan, paling banyak 260 karakter per regex |
| **Anggota dan peran dalam aturan Mention** | 25 anggota dan 25 peran |
| **Kata yang diizinkan** | 100 per aturan, paling banyak 60 karakter per kata |
| **Pengecualian** | 25 peran dan 25 kanal atau kategori |
| **Contoh** | 10 pesan yang harus diblokir dan 10 yang harus lolos |

Regex ditulis dalam dialek Discord (Rust): tanpa lookahead, lookbehind, atau backreference. Coba dulu di [regex101](https://regex101.com/?flavor=rust). Regex yang akan ditolak Discord ditandai sebelum disimpan, beserta bagian yang bermasalah.

</details>

### Aturan siap pakai {#rules-catalog}

RaidProtect menulis dan merawat aturan ini untukmu:

| Aturan | Yang diblokir |
| --- | --- |
| **Emoji bawaan** | Emoji Unicode (😀, 🎉…), termasuk bendera. Emoji kustom server tetap lolos, begitu juga emoji yang kamu tambahkan di "**Emoji yang diizinkan**". |
| **Aksara yang diizinkan** | Pesan yang ditulis dengan aksara selain yang dipilih (Latin, Sirilik, Yunani, Ibrani, Arab, Korea, Jepang, Tionghoa, Thai, India). Angka, tanda baca, dan emoji selalu lolos. |
| **Zalgo** | Teks yang dipenuhi tanda aksen bertumpuk, yang meluber ke pesan di sekitarnya. |
| **Karakter tak terlihat** | Spasi tak terlihat yang dipakai untuk mengakali filter atau mengirim pesan kosong. |
| **Tautan** | Pesan yang berisi tautan, termasuk tautan tersembunyi dan tautan tanpa `https://` ke ekstensi domain yang paling sering dipakai penipuan (`.top`, `.cfd`, `.sbs`, `.xin`…). |
| **Undangan** | Semua undangan Discord, kecuali alamat kustom servermu. |
| **Format teks** | Format yang dipilih: judul besar, teks kecil, kutipan, daftar, blok kode, spoiler, tautan tersembunyi. |

Dua dari aturan ini juga bisa diaktifkan di tempat lain dalam Automod:

- **Tautan**, dari layar [Tautan](#links-block). Ia mengikuti [domain yang diizinkan](#links-domains) dan meloloskan [GIF](#links-gifs), kecuali kamu menghapus centang situsnya.
- **Undangan**, dengan mode “**Semua ditolak**” di [Server lain](#servers-working).

Saat sebuah aturan punya versi baru, barisnya “**Versi**” memberi tahu. Tanpa Premium, klik “**Perbarui**”. Dengan <PremiumTag />, aturan otomatis beralih ke versi terbaru.

### Pengaturan aturan {#rules-settings}

Klik sebuah aturan di “**Ubah sebuah aturan…**” untuk mengatur:

| Pengaturan | Efek |
| --- | --- |
| “**Kata yang diizinkan & Pengecualian**” | Kata, peran, dan kanal yang diloloskan aturan. |
| “**Nama, pesan, dan alasan**” | Nama aturan, pesan yang ditampilkan kepada pengirim pesan yang diblokir sebagai ganti pesan Discord, dan alasan yang menyertai sanksi. |
| “**Sanksi**” | Sanksi RaidProtect yang dijatuhkan saat aturan memblokir pesan. Aturan baru dimulai dengan timeout 10 menit. “**Tidak ada, hanya pesan diblokir**” tidak menjatuhkan sanksi. |
| “**Contoh**” | Pesan yang harus diblokir aturan, dan pesan lain yang mirip yang harus diloloskan. Saat pesan yang harus lolos malah diblokir, layar menyebut kata atau regex penyebabnya. |

- **Kata yang diizinkan:** tidak pernah memicu aturan, bahkan jika mengandung kata yang diblokir. Wildcard `*` diterima. Aturan Zalgo, Karakter tak terlihat, dan Format teks tidak memilikinya.
- **Pengecualian:** pilih peran serta kanal atau kategori, paling banyak 25 untuk masing-masing. Satu kategori mencakup semua kanalnya. Satu anggota saja tidak bisa dikecualikan. Discord menerima 20 peran per aturan: lebih dari itu, aturan harus [diterapkan RaidProtect](#rules-raidprotect).
- **Pesan khusus untuk satu aturan:** memakan satu dari 6 aturan Discord, dan hanya dipakai bersama aturan yang pesannya sama.
- **Beberapa aturan pada pesan yang sama:** sanksi terberat yang diterapkan.

### Mengetahui di mana aturan diterapkan {#rules-placement}

Di bawah deskripsi aturan, ada satu baris yang menjelaskannya:

- “**Discord, aturan “Pesan”**”: Discord yang menerapkannya.
- “**RaidProtect**”: RaidProtect yang menerapkannya, dengan <PremiumTag />.
- “**Tidak diterapkan**”, beserta alasannya: 6 aturan Discord sudah penuh, terlalu banyak pengecualian, atau pola yang tidak bisa dibaca Discord.

Saat 6 aturan Discord penuh, slot diberikan ke aturan yang paling lama. Tanpa Premium, daftar memberi tahu: nonaktifkan aturan yang bisa menunggu, dan slotnya pindah ke aturan berikutnya saat disimpan.

### Aturan yang diterapkan RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

<PremiumCard only compact>

Aturan yang tidak muat di Discord diterapkan RaidProtect, dengan kata, pengecualian, dan sanksi yang sama. Ini terjadi saat:

- 6 aturan kata Discord sudah penuh;
- aturan mengecualikan lebih dari 20 peran;
- Discord tidak bisa membaca polanya;
- sebuah [aturan profil](#profile-raidprotect) punya pengecualian sendiri, atau aturan profil server milik seorang administrator atau bot lain.

Discord memblokir pesan sebelum terkirim. RaidProtect menghapusnya tepat setelah terkirim, dan juga memeriksa pesan yang diubah. Anggota yang memiliki izin **Administrator** atau **Kelola Server** tidak pernah menjadi sasaran, sama seperti di Discord.

“**Anggaran eksekusi**”, di bagian atas daftar, menunjukkan bagian yang sudah dipakai aturan-aturan ini. Aturan yang akan melampauinya ditolak: ringankan, atau nonaktifkan aturan lain. Jika sebuah aturan jadi terlalu berat untuk diperiksa, RaidProtect mematikannya dan layarnya menyebutkannya: ubah polanya untuk menyalakannya lagi.

Kalau server kehilangan Premium, aturan-aturan ini tetap disimpan tetapi tidak lagi diterapkan.

</PremiumCard>

### Pemeriksaan sebelum menyimpan {#rules-checks}

Sebelum menyimpan, RaidProtect menguji setiap aturan:

- **Pada contohmu**, di setiap perubahan: aturan harus memblokir pesan yang harus diblokir dan meloloskan yang lain.
- **Pada pesan dan nama panggilan biasa**, dalam beberapa bahasa. Jika aturan akan memblokir bagian yang cukup besar, RaidProtect memperingatkanmu dengan contoh, dan menolak menyimpannya jika melewati batas.
- **Terhadap aturan lain**: aturan yang akan memblokir semua pesan, atau yang sudah ada duplikatnya, ditolak.

Aturan yang harus diperbaiki menghalangi penyimpanan: layar menyebut aturan mana dan alasannya.

### Menyimpan {#rules-save}

Perubahanmu tertahan sampai kamu klik “**Simpan**”: setelah itu semuanya dikirim ke Discord sekaligus. “**Buang perubahan**” kembali ke versi tersimpan terakhir. Layar Automod mengingatkan perubahan yang belum disimpan, beserta siapa yang membuatnya.

:::warning
RaidProtect membutuhkan izin **Kelola Server** untuk membuat aturan AutoMod-nya, dan **Timeout Anggota** untuk menjatuhkan timeout.
:::

### Aturan dari administrator lain {#rules-adopt}

RaidProtect tidak mengubah aturan kata yang dibuat oleh administrator atau bot lain. Aturan itu tercantum di "**Aturan dari administrator lain**".

Pilih salah satu di “**Ambil alih aturan…**” untuk mengelolanya dari RaidProtect: ia menjadi satu aturan, lengkap dengan kata, regex, pengecualian, dan pesannya, dan aslinya dihapus setelah aturan RaidProtect dibuat.

Jika aturan yang diambil alih tidak mendapat tempat di Discord, layar memberi tahu bahwa aslinya akan dihapus tanpa pengganti: beri ia tempat, atau lepaskan agar aslinya tetap ada.

## <BotIcon name="Invite" />Server lain {#servers}

Filter **Server lain** mengontrol semua yang mengarah ke server Discord lain: **undangan**, **pesan terusan**, **tautan kanal**, dan **tautan acara**, serta **tag server** yang ditampilkan anggotamu. Filter ini memblokir promosi sembarangan dan server pesaing atau berbahaya, tanpa mengganggu partnermu.

### Bagaimana cara kerjanya? {#servers-working}

Tiga perilaku diatur secara terpisah:

| Perilaku | Yang terjadi jika ditolak |
|---|---|
| **Undangan** | Pesan yang berisi undangan dihapus. |
| **Pesan terusan atau tautan kanal** | Pesan yang diteruskan dari server itu, atau berisi tautan ke salah satu kanal atau acaranya, dihapus. |
| **Tag server yang ditampilkan** | Anggota dikenai **karantina** dengan [peran Jail](./sanctions.mdx#jail). Karantina berakhir begitu ia melepas tag. |

Masing-masing mengikuti salah satu mode ini:

| Mode | Efek |
|---|---|
| “**Nonaktif**” | Tidak ada yang disaring. |
| “**Daftar hitam**” | Server dalam daftar ditolak, yang lain lolos. |
| “**Daftar putih**” | Hanya server dalam daftar yang lolos, semua yang lain ditolak. |
| “**Semua ditolak**”, khusus undangan | Discord menolak setiap undangan sebelum terkirim, tanpa memperhatikan daftarmu. Ini adalah [aturan siap pakai](#rules-catalog) “**Undangan**”. |

**Yang dibaca.** Tautan undangan `ptb.` dan `canary.` juga dihitung. Undangan yang tersembunyi di embed, komponen, atau pesan terusan ikut dibaca, begitu juga pesan yang diedit belakangan.

**Yang selalu lolos.** Servermu sendiri, lewat undangan apa pun miliknya, serta undangan dan tag server RaidProtect. Timmu (izin **Kelola Server** atau **Kelola Pesan**) tidak pernah menjadi sasaran.

### Konfigurasi {#servers-config}

<SettingsPath to={['Perlindungan', 'Automod', 'Server lain']} />

Aktifkan filter dengan sakelar di kanan atas, lalu pilih mode untuk setiap perilaku.

<Settings start="serverRefs" />

:::tip
Untuk hanya mengizinkan undangan dari partnermu, setel "**Undangan**" ke "**Daftar putih**" dan tambahkan partnermu ke daftar putih. Daftar putih yang kosong menolak semua undangan ke server lain.
:::

### Daftar server {#servers-lists}

<SettingsPath to={['Perlindungan', 'Automod', 'Server lain', 'Daftar']} />

Layar ini menyatukan, dari atas ke bawah, daftar hitam beserta dua [sakelarnya](#servers-switches), daftar putih beserta dua sakelarnya, lalu [undangan teman dan grup](#servers-private). Setiap daftar punya pemilihnya, “**Daftar hitam**” dan “**Daftar putih**”, dengan jumlah server di dalamnya.

1. Di pemilih daftar, pilih "**Tambah server**".
2. Tempel satu atau beberapa undangan yang masih berlaku (misalnya `discord.gg/contoh`), dipisah koma, spasi, atau baris baru.

RaidProtect membaca nama dan ID setiap server dari sana. ID saja tidak diterima. Undangan yang tidak valid atau kedaluwarsa ditandai tanpa menghalangi yang lain. Server yang sudah ada di daftar lain akan pindah daftar.

Untuk menghapus server, pilih di pemilih daftarnya.

**Batas:** 25 server per daftar, 50 per daftar dengan <PremiumTag />. Pemilih kedua menampilkan lanjutan daftar setelah 25 server. Tanpa Premium, pemilih itu abu-abu dan menyebut 25 slot tambahan. Server yang kembali ke gratis tetap menyimpan entrinya.

#### Sakelar daftar {#servers-switches}

Empat sakelar melengkapi daftar tanpa memakai tempat di dalamnya. Masing-masing dibaca seperti entri di daftarnya: “**Sertakan**” menambahkannya, “**Lepas**” menghapusnya.

| Sakelar | Daftar | Efek pada undangan |
|---|---|---|
| “**Server 18+**” | Hitam | Menolak undangan ke server yang ditandai 18+ oleh Discord. |
| “**Server dengan anggota kurang dari 1.000**” | Hitam | Menolak undangan ke server kecil. |
| “**Server terverifikasi**” | Putih | Menerima undangan ke server yang diverifikasi Discord (merek, penerbit, kreator) dan server resmi Discord, seperti Discord Town Hall dan Discord Developers. |
| “**Server dengan anggota lebih dari 10.000**” | Putih | Menerima undangan ke server besar. |

Sakelar daftar hitam hanya berguna jika “**Undangan**” memakai daftar hitam, dan sakelar daftar putih hanya jika memakai daftar putih. Sakelar yang tidak berefek ditandai di bawah namanya.

Pesan terusan, tautan kanal, dan tag hanya membawa ID server: ambang jumlah anggota dan 18+ tidak berlaku untuknya. Server terverifikasi, sebaliknya, juga berlaku untuk perilaku lain yang memakai daftar putih.

Dengan <PremiumTag />, kedua ambang jumlah anggota bisa disesuaikan: tombol “**Atur**” menggantikan “**Sertakan**” dan membuka jendela tempat kamu mencentang sakelar dan mengetik jumlah anggota (sampai 1.000.000). Jika dikosongkan, ambang memakai nilai default, 1.000 untuk server kecil dan 10.000 untuk server besar.

#### Undangan teman dan grup <span className="badge-premium">Premium</span> {#servers-private}

Undangan teman atau grup privat tidak mengarah ke server mana pun. Di bagian bawah layar daftar, pemilih “**Undangan teman dan grup**” mengatur nasibnya secara terpisah, selama mode “**Undangan**” tidak “**Nonaktif**”:

- "**Ikuti daftar**" *(default)*: undangan lolos pada daftar hitam, dan dihapus pada daftar putih.
- "**Selalu diizinkan**": diterima, apa pun daftarnya.
- "**Selalu dihapus**": dihapus, apa pun daftarnya.

Tanpa Premium, undangan ini selalu mengikuti daftar.

### Sanksi {#servers-sanction}

Setiap pesan yang ditolak dihapus. Di "**Sanksi untuk pesan yang dihapus**", pilih juga sanksi untuk pengirimnya, atau "**Hanya hapus pesan**". Untuk timeout, jail, atau ban, pilih juga durasinya.

Sanksi diterapkan paling banyak sekali per menit per anggota: anggota yang menempelkan beberapa undangan berturut-turut hanya dikenai sanksi satu kali.

Jika [AutoMod Discord](./anti-spam.mdx#automod) sudah memblokir pesan itu, tidak ada lagi yang perlu dihapus: kami hanya menerapkan sanksi kami jika lebih berat daripada sanksi Discord.

### Pengecualian {#servers-ignored}

Layar “**Pengecualian**” memuat apa yang selalu diloloskan filter, paling banyak 25 untuk setiap pemilih. Pesan yang bersangkutan tidak dihapus dan tidak disanksi:

- “**Kanal dan kategori yang diabaikan**”: semua pesan di kanal itu, di utasnya, dan di kanal dalam kategori itu. Misalnya, kanal partnership-mu. Kanal pengumuman dan forum juga bisa dipilih.
- “**Peran yang diabaikan**”: semua pesan anggota yang memiliki salah satu peran itu.
- “**Anggota yang diabaikan**”: semua pesan anggota itu. Berguna untuk anggota timmu yang memposting undangan partner tanpa izin Kelola Pesan.

Pemeriksaan **tag server** yang ditampilkan tetap aktif di kanal yang diabaikan: pemeriksaan ini menyasar anggotanya, bukan kanal tempat ia menulis.

### Log {#servers-logs}

Setiap sanksi dan karantina dicatat di [log moderasi](./moderation.mdx#logs) kamu, beserta server dan kanal yang bersangkutan. Pesan yang dihapus tanpa sanksi (“**Hanya hapus pesan**”) juga dicatat.

Sanksinya muncul di [riwayat sanksi](./sanctions.mdx), dengan salah satu alasan berikut:

- “Undangan ke server yang ditolak”;
- “Undangan teman atau grup yang ditolak” <PremiumTag />;
- “Pesan terusan atau tautan kanal dari server yang ditolak”;
- “Tag server yang ditolak”.

## <BotIcon name="User" />Profil anggota {#profile}

Aturan **Profil anggota** mendeteksi nama yang bermasalah: simbol agar naik ke puncak daftar anggota, huruf bergaya, aksara lain, atau kata dan regex pilihanmu.

Anggota **dikarantina oleh Discord**: selama namanya cocok, ia tidak bisa menulis, bereaksi, atau bergabung ke kanal suara. Karantina dicabut begitu ia mengganti nama.

Discord hanya menerima **satu aturan profil per server**, paling banyak 10 regex dan 1.000 kata. RaidProtect menaruh semua aturan profilmu di sana, sampai **10 aturan**: “**Aturan profil Discord**” menunjukkan tempat yang terpakai. Dengan <PremiumTag />, RaidProtect [menerapkan sendiri](#profile-raidprotect) aturan yang tidak muat di sana.

<SettingsPath to={['Perlindungan', 'Automod', 'Profil anggota']} />

<Settings start="profileRules" />

### Tambah aturan {#profile-add}

Pilih jenis aturan di menu “**Tambah aturan…**”:

| Jenis | Yang dideteksi aturan |
| --- | --- |
| **Daftar kata** | Nama yang berisi salah satu kata. Batas dan wildcard yang sama seperti untuk [pesan](#rules-add). |
| **Regex** | Nama yang di dalamnya salah satu regex menemukan kecocokan. Paling banyak 10, dalam dialek Discord. |
| **Hoisting** | Nama yang diawali simbol (`!`, `.`, `(`…) agar naik ke puncak daftar anggota. |
| **Karakter khusus dalam nama** | Nama dengan huruf bergaya (𝓐, Ⓐ, Ａ, ᴀ), yang lolos dari pencarian dan filter. |
| **Aksara yang diizinkan dalam nama** | Nama yang ditulis dengan aksara selain yang dipilih (Latin, Sirilik, Yunani, Ibrani, Arab, Korea, Jepang, Tionghoa, Thai, India). Angka, tanda baca, dan emoji selalu lolos. |

Tiga yang terakhir adalah aturan siap pakai, yang dirawat RaidProtect seperti yang untuk [pesan](#rules-catalog).

### Peran yang dikecualikan dan peran penggantian nama {#profile-common}

Dua pengaturan berlaku untuk semua aturan profilmu. Keduanya dipilih di bagian atas layar “**Profil anggota**”:

| Pengaturan | Efek |
| --- | --- |
| "**Peran yang dikecualikan**" | Anggotanya tidak pernah dikarantina karena nama. Paling banyak 20 peran. |
| "**Peran penggantian nama**" | Diberikan kepada anggota yang dikarantina, dan dicabut begitu namanya diperbaiki. Dengan izin **Ubah Nama Panggilan**, mereka bisa memperbaiki nama sendiri. "**Buatkan satu untuk saya**" membuat peran yang hanya punya izin ini. |

:::warning
Untuk memberikan peran penggantian nama, RaidProtect membutuhkan izin **Kelola Peran**, dan perannya harus berada di atas peran penggantian nama. Peran yang memiliki izin moderasi, atau yang dikelola sebuah integrasi, tidak pernah diberikan. Layar memberi tahu kalau ada masalah.
:::

### Pengaturan sebuah aturan {#profile-settings}

Klik sebuah aturan di “**Ubah sebuah aturan…**” untuk mengatur nama, alasan, kata yang diizinkan, dan, untuk aturan kata atau regex, contohnya.

Aturan kata atau regex juga bisa menambahkan “**Sanksi tambahan**” di luar karantina, dengan alasan sebagai keterangannya. “**Tidak ada, hanya karantina**” tidak menyanksi. Aturan siap pakai hanya mengarantina, tanpa sanksi.

Aturan profil melewati [pemeriksaan](#rules-checks) yang sama dan [penyimpanan](#rules-save) yang sama seperti aturan pesan.

### Penggantian nama otomatis <span className="badge-premium">Premium</span> {#profile-rename}

Dengan <PremiumTag />, RaidProtect bisa memperbaiki sendiri nama panggilan anggota yang dikarantina, sehingga karantinanya berakhir. Sakelar “**Penggantian nama otomatis**” ada di layar masing-masing dari tiga aturan siap pakai:

| Aturan | Yang dilakukan RaidProtect |
| --- | --- |
| **Hoisting** | Menghapus simbol di awal nama panggilan. |
| **Karakter khusus dalam nama** | Mengganti huruf bergaya dengan huruf biasa. |
| **Aksara yang diizinkan dalam nama** | Menghapus huruf dari aksara lain, atau memakai nama lain milik anggota (nama tampilan atau nama penggunanya). |

Anggota baru diganti namanya setelah dikarantina oleh aturan. Kalau tidak ada nama yang sesuai, dia menerima [peran penggantian nama](#profile-common) sebagai gantinya.

:::warning
RaidProtect membutuhkan izin **Kelola Nama Panggilan** untuk mengganti nama anggota. Tanpa izin itu, penggantian nama dijeda dan layar memberitahukannya.
:::

### Aturan profil yang diterapkan RaidProtect <span className="badge-premium">Premium</span> {#profile-raidprotect}

Dengan <PremiumTag />, sebuah aturan profil bisa punya peran yang dikecualikan sendiri, selain peran milik semua aturan: klik “**Ubah**” di samping “**Kata yang diizinkan & Pengecualian**”, di layar aturannya. Discord tidak bisa melakukannya, jadi RaidProtect menerapkan aturan ini sendiri, seperti aturan yang tidak muat di aturan profil Discord.

Nama anggota diperiksa saat mereka bergabung dan setiap kali berubah. Nama yang ditolak membuat anggota dikarantina dengan [peran Jail](./sanctions.mdx#jail), dan karantina dicabut begitu namanya tidak bermasalah lagi. Tanpa peran Jail yang diatur, aturan ini tidak mengarantina siapa pun: layar memberi tahu.

### Aturan profil milik administrator {#profile-adopt}

Jika administrator atau bot lain sudah membuat aturan profil server, aturan itu mengambil satu-satunya tempat: aturanmu tidak muat selama aturan itu ada. Dengan <PremiumTag />, [RaidProtect tetap menerapkannya](#profile-raidprotect).

Untuk mengambil alihnya, pilih di “**Ambil alih aturan…**”:

- kata dan regex-nya menjadi aturanmu;
- peran yang dikecualikannya menjadi milik semua aturan profilmu;
- aslinya dihapus saat menyimpan, tepat sebelum aturan RaidProtect dibuat.

## <BotIcon name="Discord" />Filter Discord {#discord}

**Filter Discord** adalah tiga filter AutoMod Discord, diatur dari RaidProtect. Discord menerapkannya sendiri: pesan diblokir sebelum terkirim, dan tidak ada yang melihatnya.

- **Spam mention**: memblokir pesan yang me-mention terlalu banyak anggota dan peran sekaligus.
- **Spam**: memblokir pesan yang dikenali Discord sebagai spam. Discord menentukan sendiri apa yang termasuk spam.
- **Kata ditandai**: memblokir kata dari daftar yang dikelola Discord.

<SettingsPath to={['Perlindungan', 'Automod', 'Filter Discord']} />

Pilih sebuah filter, lalu aktifkan dengan sakelarnya. Filter yang belum pernah diatur dimulai dalam keadaan nonaktif. RaidProtect membutuhkan izin **Kelola Server** untuk membuat dan mengubah aturan AutoMod Discord.

### Spam mention {#discord-mentions}

- "**Mention per pesan**": pilih maksimal 5, 10, 15, 20, 30, atau 50 mention per pesan (20 secara default), atau klik "**Kustom**" untuk angka apa pun dari 1 sampai 50. Setiap anggota dan setiap peran dihitung satu kali.
- "**Deteksi raid mention**": Discord juga mendeteksi mention yang dikirim beruntun lewat beberapa pesan. Fitur ini aktif secara default.

### Kata ditandai {#discord-words}

- "**Daftar Discord**": centang daftar yang akan diblokir, "**Kata kasar**", "**Konten seksual**", dan "**Hinaan dan makian**". Dua yang terakhir dicentang secara default.
- "**Kata yang diizinkan**": kata yang tidak pernah diblokir, meski ada di sebuah daftar. Satu kata per baris atau dipisah koma, maksimal 60 karakter per kata dan 1.000 kata. Wildcard `*` Discord diterima.
- “**Kata paling sering diblokir**” <PremiumTag />: 20 kata dari daftar Discord yang paling banyak memblokir pesan dalam 30 hari terakhir. Pilih di “**Izinkan**” untuk menambahkannya ke kata yang kamu izinkan. RaidProtect hanya menyimpan katanya, tidak pernah pesannya.

#### Kata yang diizinkan RaidProtect {#discord-allowed-words}

Daftar Discord keliru memblokir sebagian kata dalam bahasa server. Opsi “**Kata yang diizinkan RaidProtect**” meloloskannya: dalam bahasa Prancis, satu daftar mengizinkan “retard” dan semua bentuknya. Centang di jendela kata yang diizinkan.

RaidProtect menjaga daftar ini tetap terbaru: daftar mengikuti versi terakhir dengan <PremiumTag />, atau saat kamu klik “**Perbarui aturan**” tanpa Premium.

### Pengaturan bersama {#discord-common}

Setiap filter punya pengaturannya sendiri:

| Pengaturan | Efek |
|---|---|
| "**Pengecualian**" | Peran (maksimal 20) serta kanal atau kategori (maksimal 25) yang dilewatkan filter. Satu kategori mencakup semua kanalnya. Discord tidak memungkinkan satu anggota saja dikecualikan. |
| "**Pesan untuk pengirim**" | Pesan yang ditampilkan Discord kepada pengirim pesan yang diblokir. Kosongkan agar tidak ada pesan yang ditampilkan. |
| "**Kanal peringatan**" | Kanal tempat Discord memposting peringatan beserta pesan yang diblokir. Tanpa kanal, tidak ada peringatan. |
| "**Sanksi**" | Sanksi RaidProtect yang dijatuhkan saat Discord memblokir pesan: peringatan, timeout (10 menit secara default), jail, kick, softban, atau ban. "**Tidak ada, hanya pesan diblokir**" tidak menjatuhkan sanksi. |

Perubahan dikirim ke Discord saat kamu menyimpan.

### Aturan yang sudah dibuat di Discord {#discord-existing}

Discord hanya menerima satu filter per jenis di setiap server. Jika kamu sudah mengatur salah satunya di pengaturan server, RaidProtect mengambilnya beserta pengaturan dan namanya: ia mengubahnya, tidak pernah menggantinya.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara memblokir tautan di server Discord?

Di `/settings` > Perlindungan > Automod > Tautan, aktifkan "**Blokir tautan**", tambahkan [domain yang diizinkan](#links-domains), lalu simpan. Untuk meloloskan tautan dan hanya menghapus yang berbahaya, aktifkan [pemindaian tautan](#links-scan) sebagai gantinya.

### Bagaimana cara melarang kata tertentu di Discord?

Di `/settings` > Perlindungan > Automod > Pesan, tambahkan aturan “**Daftar kata**”, tulis satu kata per baris, lalu simpan. Discord kemudian memblokir pesan sebelum terkirim. Untuk hinaan dan konten seksual, kamu juga bisa mengaktifkan daftar siap pakai Discord di [Kata ditandai](#discord-words).

### Bagaimana cara memblokir undangan ke server Discord lain?

Aktifkan filter [Server lain](#servers) dan setel “**Undangan**” ke “**Semua ditolak**”: Discord lalu menolak setiap undangan sebelum terkirim. Untuk meloloskan server tertentu, pilih “**Daftar putih**” dan tambahkan ke daftar.

### Apa bedanya AutoMod Discord dengan Automod RaidProtect?

AutoMod Discord adalah fitur bawaan Discord dan memblokir pesan sebelum terkirim. Automod RaidProtect mengatur filter itu untukmu dan menambahkan filternya sendiri: gambar penipuan, ekstensi file, pemindaian tautan, dan penyaringan undangan. RaidProtect lalu menghapus pesan tepat setelah terkirim.

### Kenapa AutoMod tidak memblokir sebuah pesan?

Discord tidak pernah menyasar anggota yang memiliki izin Administrator atau Kelola Server: uji dengan akun tanpa izin itu. Lalu pastikan kamu sudah klik “**Simpan**”, peran atau kanalnya tidak ada di pengecualian, dan aturannya tidak bertanda “[**Tidak diterapkan**](#rules-placement)”.

### Apakah Automod RaidProtect gratis?

Ya, semua filter bisa dipakai gratis. [Premium](/premium) terutama menambah batas yang lebih tinggi (domain, server, aturan per kanal), jenis tautan lain yang bisa dihapus, penggantian nama otomatis, dan aturan yang tidak muat di Discord.

### Apakah partnerku tetap bisa membagikan undangannya?

Bisa. Tambahkan mereka ke daftar putih filter Server lain, atau biarkan mereka di luar daftar hitam. Kamu juga bisa [mengabaikan kanal](#servers-ignored) tempat kamu memposting partnership.

### Apa yang terjadi saat anggota melepas tag yang ditolak?

Karantinanya berakhir secara otomatis.

### Apakah moderator ikut disaring?

Tidak. Anggota yang memiliki izin Kelola Server atau Kelola Pesan tidak pernah menjadi sasaran filter Server lain.
