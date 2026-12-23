---
title: Automod
description: "Automod RaidProtect mengatur AutoMod Discord (spam mention, spam, kata ditandai, kata-katamu sendiri, regex, dan aturan siap pakai, nama anggota), memindai tautan, dan menghapus otomatis gambar penipuan, file dengan ekstensi yang ditolak, dan rujukan ke server Discord lain: undangan, pesan terusan, tautan kanal atau acara, dan tag server."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Automod** RaidProtect mengumpulkan filter yang menghapus otomatis konten yang tidak diinginkan begitu konten itu diposting. Setiap filter punya sanksi sendiri untuk pengirim pesan.

Filter ditampilkan dengan urutan Gambar, File, Tautan, Pesan, Server lain, Profil anggota, lalu Filter Discord.

Untuk membukanya:

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**Automod**".

<Settings start="automod" />

:::tip
Selama sebuah filter nonaktif, bagian bawah layarnya mengingatkan hal itu: "**Filter nonaktif**: aturan di atas tidak berlaku", dengan tombol "**Aktifkan**".
:::

## 🖼️ Gambar penipuan {#images}

Filter **Gambar** menghapus gambar penipuan yang sudah dikenal (penipuan kripto, giveaway palsu, promosi kasino palsu) dan memberi sanksi kepada pengirimnya. Filter ini **aktif secara default**, tanpa perlu mengatur apa pun.

Detail lengkap, sanksi, dan katalog gambar ada di halaman [Gambar penipuan](./scam-images.md).

## 📎 Ekstensi file {#files}

Filter **Ekstensi file** menghapus file yang ekstensinya ditolak. Kamu bisa memblokir ekstensi tertentu (daftar hitam) atau hanya mengizinkan ekstensi tertentu (daftar putih), untuk seluruh server atau per kanal. Timmu (izin **Kelola Server** atau **Kelola Pesan**) tidak pernah menjadi sasaran.

File dalam pesan terusan juga dihitung, dan utas mengikuti aturan kanalnya.

### Konfigurasi {#files-config}

1. Di Automod, klik "**Atur**" di samping "**File**" (filter Ekstensi file).
2. Aktifkan filter dengan sakelar di kanan atas.
3. Di bawah "**Seluruh server**", pilih mode: "**Nonaktif**", "**Daftar hitam**", atau "**Daftar putih**".
4. Centang **grup** (Executable, Gambar, Video, Audio, Arsip, Dokumen) dan/atau ketik ekstensi lain yang dipisah koma, misalnya `exe, msi`. Titik tidak wajib. Satu aturan menerima maksimal 50 ekstensi bebas, di luar grup.

<Settings start="files" />

:::warning
Daftar putih tanpa ekstensi tidak menerima file apa pun: setiap file yang dikirim akan dihapus.
:::

### Aturan per kanal dan per kategori {#files-channels}

Di pemilih "**Tambah, ubah, atau lepas kanal**", pilih "**Tambah kanal**" untuk memberi aturan pada kanal, utas, atau kategori, atau pilih kanal yang sudah diatur untuk mengubah aturannya. Untuk melepas aturan, pilih mode "**Hapus**". Aturan kategori berlaku untuk semua kanalnya.

Aturan-aturan saling bertambah, kecuali untuk ekstensi yang disebut oleh beberapa aturan: aturan **yang paling spesifik** yang menentukan (kanal, lalu kategori, lalu server). Misalnya, `.exe` yang diizinkan di satu kanal tetap lolos meski ada daftar hitam server. Ekstensi yang tidak disebut oleh aturan mana pun melewati semua aturan.

| | Gratis | <span className="badge-premium">Premium</span> |
|---|---|---|
| **Aturan per kanal** | 1 (kanal pertama yang diatur) | 20 kanal atau kategori |
| **Aturan kategori** | Tidak | Ya |

Tanpa Premium, aturan yang melebihi batas tetap tersimpan tetapi tidak aktif.

### File rusak {#files-disguised}

File yang diganti namanya agar tampak seperti gambar atau video (`.exe` yang diubah menjadi `.png`) akan dikenali: Discord tidak bisa membacanya sebagai gambar yang sebenarnya. Daftar putih selalu menolaknya. Opsi "**Selalu tolak file yang rusak**" juga menghapusnya di semua kanal, bahkan tanpa daftar putih.

### Sanksi {#files-sanction}

Setiap file yang ditolak dihapus bersama pesannya. Di "**Sanksi untuk pesan yang dihapus**", pilih juga sanksi untuk pengirimnya, atau "**Hanya hapus pesan**". Sanksi diterapkan paling banyak sekali per menit per anggota.

Setiap pesan yang dihapus dicatat di [log moderasi](./moderation.mdx#logs) kamu, beserta file, kanal, dan ekstensi yang bermasalah. Sanksi muncul di [riwayat sanksi](./sanctions.mdx) dengan alasan "File dengan ekstensi yang ditolak".

### Pengecualian {#files-ignored}

Di bagian bawah layar, klik "**Ubah**" di samping "**Pengecualian**" untuk memilih peran dan anggota yang filenya selalu lolos, maksimal 25 untuk setiap pemilih. Untuk sebuah kanal, lebih baik beri [aturan tersendiri](#files-channels).

## 🌐 Tautan {#links}

Layar **Tautan** mengumpulkan semua yang berkaitan dengan tautan yang dikirim di pesan: memblokirnya, memindainya, menyaring undangan, dan satu daftar domain yang diizinkan.

Ada dua cara:

- **[Blokir tautan](#links-block)**: semua tautan ditolak, kecuali yang kamu izinkan.
- **[Pindai tautan](#links-scan)**: tautan tetap lolos, dan RaidProtect hanya menghapus yang bermasalah.

Kamu bisa mengaktifkan keduanya: pemindaian lalu memeriksa apa yang diloloskan pemblokiran (peran dan kanal yang dikecualikan, domain yang diizinkan).

Untuk membukanya, klik "**Atur**" di samping "**Tautan**" di Automod.

<Settings start="links" />

### Blokir tautan {#links-block}

Discord menolak setiap pesan yang berisi tautan sebelum terkirim, kecuali tautan ke [domain yang diizinkan](#links-domains). Ini adalah [aturan siap pakai](#rules-catalog) "**Tautan**" di bagian Pesan: pengaturannya sama (pengecualian, pesan untuk pengirim, sanksi) dan aturan ini dikirim ke Discord saat kamu mengklik "**Simpan**".

GIF dari pemilih Discord dihitung sebagai tautan. Tambahkan `tenor.com` ke domain yang diizinkan agar GIF lolos.

### Pemindaian tautan {#links-scan}

RaidProtect mengikuti setiap tautan yang dikirim sampai ke tujuannya, bahkan jika dipendekkan atau ditulis tanpa `https://`, lalu mencocokkannya dengan daftar situs berbahaya. Pesan yang diedit juga diperiksa. Pemindaian nonaktif secara default:

1. Di layar Tautan, klik "**Atur**" di samping "**Pemindaian tautan**".
2. Aktifkan dengan sakelar di kanan atas.
3. Di "**Tautan yang dihapus**", centang apa yang dihapus RaidProtect.
4. Di "**Tindakan**", pilih apa yang terjadi selanjutnya.

<Settings start="linkScan" />

| Jenis tautan | Isinya | Awalnya |
| --- | --- | --- |
| **Tautan berbahaya** | Phishing, penipuan, virus, atau IP logger, yang mencatat alamat IP anggota. | Dihapus |
| **Tautan mencurigakan** | Meniru situs terkenal atau mengalihkan secara tidak wajar. Tanpa bukti: situsnya bisa saja jujur. | Dilaporkan |
| **Situs dewasa** | Pornografi dan konten erotis. | Lolos |
| **Situs mengerikan (gore)** | Kekerasan nyata dan luka. | Lolos |
| **Judi** <span className="badge-premium">Premium</span> | Kasino dan taruhan daring. | Lolos |
| **Situs kencan** <span className="badge-premium">Premium</span> | Tinder, Badoo, Meetic, dan situs kencan lainnya. | Lolos |
| **Pembajakan** <span className="badge-premium">Premium</span> | Film, serial, gim, dan perangkat lunak yang dibagikan secara ilegal. | Lolos |
| **Tautan pendek dan pengalihan** <span className="badge-premium">Premium</span> | bit.ly dan sejenisnya, atau tautan yang mengarah ke situs lain. | Lolos |

Tautan berbahaya atau mencurigakan yang tidak kamu centang tetap dilaporkan ke timmu. Situs dewasa dan situs mengerikan tetap diizinkan di kanal 18+. Tautan pendek selalu diikuti: jika mengarah ke situs berbahaya, tautan itu diperlakukan sebagai tautan berbahaya, tanpa Premium.

### Tindakan {#links-action}

Tindakan ini berlaku untuk semua tautan yang dicentang:

- "**Hanya hapus pesan**": pesan dihapus, tanpa sanksi.
- "**Hapus dan kirim peringatan**": pesan dihapus, dan timmu memilih sanksi dari [peringatan](#links-alerts).
- **Sebuah sanksi**: pesan dihapus dan pengirimnya otomatis dikenai sanksi, dengan durasi pilihanmu. Seorang anggota menerima paling banyak satu sanksi per menit.

Pengirim pesan yang dihapus diberi tahu di kanal lewat pesan singkat, yang dihapus setelah 8 detik. Kamu bisa mematikannya di "**Peringatan**".

### Peringatan {#links-alerts}

Setiap peringatan adalah sebuah [laporan](./reports.md): isinya tautan, alamat yang dituju, dan alasannya. Timmu menanganinya, memilih sanksi, menghapus pesan dengan "**Hapus pesan**", atau meloloskan situs itu untuk seterusnya dengan "**Izinkan domain ini**".

Menghapus pesan membutuhkan izin **Kelola Pesan**, mengizinkan domain membutuhkan **Kelola Server**.

Peringatan masuk ke [kanal laporan](./reports.md#config-channel), atau ke log moderasi jika kamu tidak punya kanal itu. Klik "**Ubah**" di samping "**Peringatan**" untuk memilih kanal lain, peran yang di-mention, atau tidak me-mention siapa pun. Mention dikirim paling sering setiap 5 menit.

### Domain yang diizinkan {#links-domains}

Satu daftar berlaku untuk pemblokiran dan pemindaian, termasuk subdomain. Tulis domain seperti `example.com`, satu per baris atau dipisah dengan koma. Setiap perubahan langsung berlaku.

Domain yang diizinkan tidak pernah dihapus oleh pemindaian. Jika domain itu ada di daftar situs berbahaya, kamu menerima peringatan. Jika domain itu mengalihkan ke situs lain, tujuannyalah yang diperiksa.

**Batas:** 25 domain, 100 dengan [Premium](/id/premium).

### Undangan {#links-invites}

Undangan Discord diatur di [Server lain](#servers), dan layar Tautan menunjukkan bagaimana undangan itu ditangani. Saat "**Blokir tautan**" aktif:

- jika Server lain menyaring undangan dengan sebuah daftar, pemblokiran meloloskannya dan daftarmu yang menentukan;
- jika tidak, undangan diblokir seperti tautan lain.

Opsi "**Blokir juga undangan**", di aturan Tautan, menolak semua undangan, termasuk yang diterima oleh daftarmu.

### Uji tautan {#links-test}

Di bagian bawah layar pemindaian, klik "**Uji tautan**" dan tempel alamatnya: RaidProtect mengikutinya dan memberi tahu apa yang akan dilakukannya, tanpa menghapus apa pun.

### Pengecualian {#links-ignored}

Secara default, pemindaian tidak memeriksa timmu (izin **Kelola Server** atau **Kelola Pesan**) maupun bot. Di "**Pengecualian**", kamu bisa menyertakan mereka, kecuali pemilik server, dan memilih kanal, peran, dan anggota yang tautannya selalu lolos. Bot tidak pernah dikenai sanksi, hanya pesannya yang dihapus.

### Pengaturan lanjutan <span className="badge-premium">Premium</span> {#links-advanced}

Dengan [Premium](/id/premium), setiap jenis tautan punya tindakannya sendiri: laporkan, hapus, hapus dan beri peringatan, atau hapus dan beri sanksi. Kamu juga memilih tema yang diizinkan di kanal 18+.

## ✉️ Pesan {#rules}

Aturan **Pesan** memblokir kata, regex, atau [aturan siap pakai](#rules-catalog) RaidProtect di dalam pesan. Seperti [Filter Discord](#discord), aturan ini berjalan lewat AutoMod Discord: pesan diblokir sebelum terkirim.

Discord hanya menerima 6 aturan kata per server. RaidProtect menaruh semua aturanmu di dalamnya, hingga **25 aturan**: "**Slot di Discord**" menunjukkan berapa dari 6 slot yang terpakai, termasuk aturan milik administrator lain atau bot lain. Dengan [Premium](/id/premium), RaidProtect [menerapkan sendiri](#rules-raidprotect) aturan yang tidak muat di sana.

Untuk membukanya, klik "**Atur**" di samping "**Pesan**" di Automod.

<Settings start="contentRules" />

### Menambahkan aturan {#rules-add}

Pilih jenis aturan di menu "**Tambah aturan…**":

| Jenis | Yang diblokir aturan |
| --- | --- |
| **Daftar kata** | Pesan yang berisi salah satu kata. Satu kata atau frasa per baris, masing-masing paling banyak 60 karakter, dan paling banyak 1000 kata. Wildcard Discord diterima: `kata*` memblokir yang diawali "kata", `*kata*` semua yang mengandungnya. |
| **Regex** | Pesan yang di dalamnya salah satu regex menemukan kecocokan. Satu regex per baris, paling banyak 10, masing-masing paling banyak 260 karakter, dalam dialek Discord (Rust): tanpa lookahead atau lookbehind dan tanpa backreference. Regex yang akan ditolak Discord ditandai sebelum disimpan, beserta bagian yang bermasalah. Khusus yang sudah terbiasa: regex yang salah tulis akan memblokir pesan biasa. Coba dulu di [regex101](https://regex101.com/?flavor=rust). |
| **Mention** | Mention anggota dan peran yang ditulis dalam pesan: semua kecuali yang dipilih, atau hanya yang dipilih (paling banyak 25 anggota dan 25 peran). Ping dari balasan selalu lolos, dan `@everyone` serta `@here` tidak terpengaruh. |
| **Aturan siap pakai** | Lihat [Aturan siap pakai](#rules-catalog). |

Aturan kata juga bisa menerima regex, dan sebaliknya: layarnya punya baris "**Kata yang diblokir**" dan baris "**Regex**", dan aturan itu memblokir pesan begitu salah satunya menemukan sesuatu. Sebaiknya sertakan satu **contoh** pesan yang harus diblokir: lihat [Pemeriksaan](#rules-checks).

Sebuah server punya paling banyak 25 aturan pesan. Untuk menambah aturan lagi, hapus aturan lain.

### Aturan siap pakai {#rules-catalog}

RaidProtect menulis dan merawat aturan ini untukmu:

| Aturan | Yang diblokir |
| --- | --- |
| **Emoji bawaan** | Emoji Unicode (😀, 🎉…), termasuk bendera. Emoji kustom server tetap lolos, begitu juga emoji yang kamu tambahkan di "**Emoji yang diizinkan**". |
| **Aksara yang diizinkan** | Pesan yang ditulis dengan aksara selain yang dipilih (Latin, Sirilik, Yunani, Ibrani, Arab, Korea, Jepang, Tionghoa, Thai, India). Angka, tanda baca, dan emoji selalu lolos. |
| **Zalgo** | Teks yang dipenuhi tanda aksen bertumpuk, yang meluber ke pesan di sekitarnya. |
| **Karakter tak terlihat** | Spasi tak terlihat yang dipakai untuk mengakali filter atau mengirim pesan kosong. |
| **Tautan** | Pesan yang berisi tautan, termasuk tautan tersamar dan tautan yang ditulis tanpa `https://` ke ekstensi domain yang paling sering dipakai penipuan (`.top`, `.cfd`, `.sbs`, `.xin`…). Aturan ini juga bisa diaktifkan dari layar [Tautan](#links-block) dan mengikuti [domain yang diizinkan](#links-domains). |
| **Undangan** | Semua undangan Discord, kecuali alamat khusus servermu. Aturan ini juga aktif lewat mode "**Semua ditolak**" di [Server lain](#servers-working). |
| **Format teks** | Format yang dipilih: judul besar, teks kecil, kutipan, daftar, blok kode, spoiler, tautan tersamar. |

Saat sebuah aturan punya versi baru, baris "**Versi**"-nya memberi tahu. Tanpa Premium, klik "**Perbarui**". Dengan [Premium](/id/premium), aturan itu beralih sendiri ke versi terbaru.

### Pengaturan aturan {#rules-settings}

Klik sebuah aturan di "**Ubah sebuah aturan…**" untuk mengatur:

| Pengaturan | Efek |
| --- | --- |
| "**Kata yang diizinkan & Pengecualian**" | Kata yang diizinkan tidak pernah memicu aturan, meskipun berisi kata yang diblokir: paling banyak 100, masing-masing paling banyak 60 karakter, wildcard `*` diterima. Aturan Zalgo, Karakter tak terlihat, dan Format teks tidak memilikinya. Pengecualian adalah peran serta kanal atau kategori (masing-masing paling banyak 25) yang pesannya lolos. Sebuah kategori mencakup semua kanalnya. Discord menerima 20 peran per aturan: lebih dari itu, aturan harus [diterapkan oleh RaidProtect](#rules-raidprotect). Satu anggota saja tidak bisa dikecualikan. |
| "**Nama, pesan, dan alasan**" | Nama aturan, pesan yang ditampilkan kepada pengirim pesan yang diblokir sebagai ganti pesan Discord, dan alasan yang disertakan pada sanksi. Pesan khusus untuk aturan memakan satu dari 6 aturan Discord, yang hanya dibagi dengan aturan yang memiliki pesan yang sama. |
| "**Sanksi**" | Sanksi RaidProtect yang dijatuhkan saat aturan memblokir pesan. Aturan baru dimulai dengan timeout 10 menit. "**Tidak ada, hanya pesan diblokir**" tidak menjatuhkan sanksi. Kalau beberapa aturan memblokir pesan yang sama, sanksi terberat yang diterapkan. |
| "**Contoh**" | Pesan yang harus diblokir aturan, dan pesan lain yang mirip yang harus diloloskan. Paling banyak 10 di setiap daftar. Saat pesan yang harus diloloskan malah diblokir, layar menyebutkan kata atau regex penyebabnya. |

Di bawah deskripsi aturan, sebuah baris menunjukkan tempat aturan berjalan: "**Discord, aturan "Pesan"**", "**RaidProtect**" dengan Premium, atau "**Tidak diterapkan**" beserta alasannya (6 aturan Discord sudah penuh, terlalu banyak pengecualian, pola yang tidak bisa dibaca Discord).

Kalau 6 aturan Discord sudah penuh, slot diberikan ke aturan yang paling lama. Tanpa Premium, daftar aturan memberi tahu hal itu: nonaktifkan aturan yang bisa menunggu, dan slotnya berpindah ke aturan berikutnya saat disimpan. Kalau aturan yang diambil alih tidak kebagian slot, layar memperingatkan bahwa aturan aslinya akan dihapus dari Discord tanpa pengganti: sediakan slot untuknya, atau lepaskan aturan itu agar aslinya tetap ada.

### Aturan yang diterapkan RaidProtect <span className="badge-premium">Premium</span> {#rules-raidprotect}

Dengan [Premium](/id/premium), aturan yang tidak muat di Discord diterapkan oleh RaidProtect, dengan kata, pengecualian, dan sanksi yang sama. Ini terjadi saat:

- 6 aturan kata Discord sudah penuh;
- aturan mengecualikan lebih dari 20 peran;
- Discord tidak bisa membaca polanya;
- sebuah [aturan profil](#profile-raidprotect) punya pengecualian sendiri, atau aturan profil server milik seorang administrator atau bot lain.

Discord memblokir pesan sebelum terkirim. RaidProtect menghapusnya tepat setelah terkirim, dan juga memeriksa pesan yang diubah. Anggota yang memiliki izin **Administrator** atau **Kelola Server** tidak pernah menjadi sasaran, sama seperti di Discord.

"**Anggaran eksekusi**", di bagian atas daftar, menunjukkan porsi yang sudah dipakai aturan-aturan ini. Aturan yang membuatnya melebihi batas akan ditolak: ringankan aturan itu, atau nonaktifkan aturan lain. Kalau sebuah aturan menjadi terlalu berat untuk diperiksa, RaidProtect menghentikannya dan layar aturan itu memberitahukannya: ubah polanya untuk mengaktifkannya kembali.

Kalau server kehilangan Premium, aturan-aturan ini tetap disimpan tetapi tidak lagi diterapkan.

### Pemeriksaan sebelum menyimpan {#rules-checks}

Sebelum menyimpan, RaidProtect menguji setiap aturan:

- contohnya dijalankan ulang di setiap perubahan: aturan harus memblokir pesan yang harus diblokir dan meloloskan yang lain;
- aturan dicoba pada pesan dan nickname biasa, dalam beberapa bahasa. Jika aturan akan memblokir sebagian besar di antaranya, RaidProtect memperingatkanmu dengan contoh, dan menolak menyimpannya di atas batas tertentu;
- aturan yang akan memblokir semua pesan, atau yang sudah ada dua kali, ditolak.

Aturan yang perlu diperbaiki mencegah penyimpanan: layar menunjukkan aturan mana dan alasannya.

### Menyimpan {#rules-save}

Perubahanmu tertunda sampai kamu mengklik "**Simpan**": saat itulah semuanya dikirim ke Discord sekaligus. "**Buang perubahan**" kembali ke versi terakhir yang disimpan. Layar Automod mengingatkan perubahan yang belum disimpan, beserta siapa yang membuatnya.

:::warning
RaidProtect membutuhkan izin **Kelola Server** untuk membuat aturan AutoMod-nya, dan **Timeout Anggota** untuk menjatuhkan timeout.
:::

### Aturan dari administrator lain {#rules-adopt}

RaidProtect tidak mengubah aturan kata yang dibuat oleh administrator atau bot lain. Aturan itu tercantum di "**Aturan dari administrator lain**".

Pilih salah satunya di "**Ambil alih aturan…**" untuk mengelolanya dari RaidProtect: aturan itu menjadi satu aturan, dengan kata, regex, pengecualian, dan pesannya, dan aslinya dihapus setelah aturan RaidProtect dibuat.

## 🔗 Server lain {#servers}

Filter **Server lain** mengontrol semua yang mengarah ke server Discord lain: **undangan**, **pesan terusan**, **tautan kanal**, dan **tautan acara**, serta **tag server** yang ditampilkan anggotamu. Filter ini memblokir promosi sembarangan dan server pesaing atau berbahaya, tanpa mengganggu partnermu.

### Bagaimana cara kerjanya? {#servers-working}

Tiga perilaku diatur secara terpisah, masing-masing dengan salah satu mode berikut:

- "**Nonaktif**": tidak ada yang disaring.
- "**Daftar hitam**": server dalam daftar ditolak, yang lain lolos.
- "**Daftar putih**": hanya server dalam daftar yang lolos, semua yang lain ditolak.
- "**Semua ditolak**", hanya untuk undangan: Discord menolak setiap undangan sebelum terkirim, tanpa memperhitungkan daftarmu. Ini adalah [aturan siap pakai](#rules-catalog) "**Undangan**".

| Perilaku | Yang terjadi jika ditolak |
|---|---|
| **Undangan** | Pesan yang berisi undangan dihapus. Tautan `ptb.` dan `canary.` juga dihitung, dan undangan yang tersembunyi di embed, komponen, atau pesan terusan ikut terbaca, begitu juga pesan yang diedit belakangan. |
| **Pesan terusan atau tautan kanal** | Pesan yang diteruskan dari server itu, atau berisi tautan ke salah satu kanal atau acaranya, dihapus. |
| **Tag server yang ditampilkan** | Anggota dikenai **karantina** dengan [peran Jail](./sanctions.mdx#jail). Karantina berakhir begitu ia melepas tag. |

Servermu sendiri selalu lolos, lewat undangan mana pun, dan timmu (izin **Kelola Server** atau **Kelola Pesan**) tidak pernah menjadi sasaran. Undangan dan tag server RaidProtect juga selalu lolos.

### Konfigurasi {#servers-config}

1. Di Automod, klik "**Atur**" di samping "**Server lain**".
2. Aktifkan filter dengan sakelar di kanan atas, lalu pilih mode untuk setiap perilaku.

<Settings start="serverRefs" />

#### Undangan teman dan grup <span className="badge-premium">Premium</span> {#servers-private}

Undangan teman atau grup privat tidak mengarah ke server mana pun. Di bagian bawah layar [daftar](#servers-lists), pemilih "**Undangan teman dan grup**" mengatur nasib undangan ini secara terpisah, selama mode "**Undangan**" tidak disetel ke "**Nonaktif**":

- "**Ikuti daftar**" *(default)*: undangan lolos pada daftar hitam, dan dihapus pada daftar putih.
- "**Selalu diizinkan**": diterima, apa pun daftarnya.
- "**Selalu dihapus**": dihapus, apa pun daftarnya.

Tanpa Premium, undangan ini selalu mengikuti daftar.

:::tip
Jika kamu keluar dari layar filter yang sudah kamu ubah tanpa mengaktifkannya, RaidProtect menawarkan untuk mengaktifkannya sebelum kamu pergi ("**Biarkan nonaktif**" sudah terpilih sebelumnya).
:::

### Sanksi {#servers-sanction}

Setiap pesan yang ditolak dihapus. Di "**Sanksi untuk pesan yang dihapus**", pilih juga sanksi untuk pengirimnya, atau "**Hanya hapus pesan**". Untuk timeout, mute, jail, atau ban, pilih juga durasinya.

Sanksi diterapkan paling banyak sekali per menit per anggota: anggota yang menempelkan beberapa undangan berturut-turut hanya dikenai sanksi satu kali.

Jika [AutoMod Discord](./anti-spam.mdx#automod) sudah memblokir pesan itu, tidak ada lagi yang perlu dihapus: kami hanya menerapkan sanksi kami jika lebih berat daripada sanksi Discord.

### Pengecualian {#servers-ignored}

Layar "**Pengecualian**" mengumpulkan semua yang selalu dibiarkan lolos oleh filter, maksimal 25 untuk setiap pemilih:

- "**Kanal dan kategori yang diabaikan**": misalnya kanal partnership kamu. Tidak ada pesan dari kanal ini, dari utasnya, atau dari kanal dalam kategori ini yang dihapus atau dikenai sanksi. Kanal pengumuman dan forum juga bisa dipilih.
- "**Peran yang diabaikan**": tidak ada pesan dari anggota yang memiliki salah satu peran ini yang dihapus atau dikenai sanksi.
- "**Anggota yang diabaikan**": tidak ada pesan dari anggota ini yang dihapus atau dikenai sanksi. Berguna untuk anggota timmu yang memposting undangan partnermu tanpa memiliki izin Kelola Pesan.

Pemeriksaan **tag server** yang ditampilkan tetap aktif di kanal yang diabaikan: pemeriksaan ini menyasar anggotanya, bukan kanal tempat ia menulis.

### Daftar server {#servers-lists}

Daftar punya layar sendiri: di layar filter, klik "**Atur**" di samping "**Daftar**". Layar ini memuat, dari atas ke bawah, daftar hitam beserta dua sakelarnya, daftar putih beserta dua sakelarnya, lalu [undangan teman dan grup](#servers-private).

Setiap daftar punya pemilihnya sendiri, "**Daftar hitam**" dan "**Daftar putih**", dengan jumlah server di dalamnya. Pemilih kedua menampilkan lanjutan daftar setelah 25 server.

1. Di pemilih daftar, pilih "**Tambah server**".
2. Tempel satu atau beberapa undangan yang masih berlaku (mis. `discord.gg/contoh`), dipisah dengan koma, spasi, atau baris baru: nama dan ID setiap server dibaca dari undangan itu. ID saja tidak diterima. Undangan yang tidak valid atau kedaluwarsa akan ditandai tanpa menghalangi yang lain.

Server yang sudah ada tinggal berpindah daftar. Untuk melepas server, pilih server tersebut di pemilih daftarnya.

**Batas:** 25 server per daftar, 50 per daftar dengan [Premium](/id/premium). Tanpa Premium, pemilih kedua nonaktif dan menyebutkan 25 slot tambahan; server yang kembali ke paket gratis tetap menyimpan entrinya.

#### Sakelar daftar {#servers-switches}

Empat sakelar melengkapi daftar tanpa memakai tempat di dalamnya. Masing-masing dibaca seperti entri dalam daftarnya: "**Sertakan**" menambahkannya, "**Lepas**" menghapusnya. Di bawah daftar hitam:

- "**Server 18+**": menolak undangan ke server yang ditandai 18+ oleh Discord.
- "**Server dengan anggota kurang dari 1.000**": menolak undangan ke server kecil.

Di bawah daftar putih:

- "**Server terverifikasi**": menerima undangan ke server yang diverifikasi Discord (merek, penerbit, kreator) dan server resmi Discord, seperti Discord Town Hall dan Discord Developers.
- "**Server dengan anggota lebih dari 10.000**": menerima undangan ke server besar.

Sakelar daftar hitam hanya berguna jika "**Undangan**" memakai daftar hitam, dan sakelar daftar putih hanya jika memakai daftar putih (server terverifikasi juga berlaku untuk perilaku lain yang memakai daftar putih). Sakelar yang tidak berefek akan diberi catatan di bawah namanya. Pesan terusan, tautan kanal, dan tag hanya membawa ID server: ambang jumlah anggota dan 18+ tidak berlaku untuknya. Servermu dan server RaidProtect selalu lolos.

Dengan [Premium](/id/premium), kedua ambang jumlah anggota bisa dikustomisasi: tombol "**Atur**" menggantikan "**Sertakan**" dan membuka jendela tempat kamu mencentang sakelar dan mengisi jumlah anggota (hingga 1.000.000). Jika dikosongkan, ambang kembali ke nilai defaultnya, 1.000 untuk server kecil dan 10.000 untuk server besar.

:::tip
Untuk hanya mengizinkan undangan dari partnermu, setel "**Undangan**" ke "**Daftar putih**" dan tambahkan partnermu ke daftar putih. Daftar putih yang kosong menolak semua undangan ke server lain.
:::

### Log {#servers-logs}

Setiap sanksi dan karantina dicatat di [log moderasi](./moderation.mdx#logs) kamu, beserta server dan kanal yang terkait. Pesan yang dihapus tanpa sanksi ("**Hanya hapus pesan**") juga dicatat. Sanksi muncul di [riwayat sanksi](./sanctions.mdx), dengan alasan "Undangan ke server yang ditolak", "Undangan teman atau grup yang ditolak" (Premium), "Pesan terusan atau tautan kanal dari server yang ditolak", atau "Tag server yang ditolak".

## 👤 Profil anggota {#profile}

Aturan **Profil anggota** mendeteksi nama yang bermasalah: simbol agar naik ke puncak daftar anggota, huruf bergaya, aksara lain, atau kata dan regex pilihanmu. Anggota **dikarantina oleh Discord**: selama namanya cocok, dia tidak bisa menulis, memberi reaksi, atau masuk ke kanal suara. Karantina berakhir begitu dia mengganti nama.

Discord hanya menerima **satu aturan profil per server**, dengan paling banyak 10 regex dan 1.000 kata. RaidProtect menaruh semua aturan profilmu di dalamnya, hingga **10 aturan**: "**Aturan profil Discord**" menunjukkan slot yang terpakai. Dengan [Premium](/id/premium), RaidProtect [menerapkan sendiri](#profile-raidprotect) aturan yang tidak muat di sana.

Untuk membukanya, klik "**Atur**" di samping "**Profil anggota**" di Automod.

<Settings start="profileRules" />

### Tambah aturan {#profile-add}

Pilih jenis aturan di menu "**Tambah aturan…**":

| Jenis | Yang dideteksi aturan |
| --- | --- |
| **Daftar kata** | Nama yang berisi salah satu kata. Batas dan wildcard yang sama seperti untuk [pesan](#rules-add). |
| **Regex** | Nama yang di dalamnya salah satu regex menemukan kecocokan. Paling banyak 10, dalam dialek Discord. |
| **Hoisting** | Nama yang diawali simbol (`!`, `.`, `(`…) agar naik ke puncak daftar anggota. |
| **Karakter khusus dalam nama** | Nama dengan huruf bergaya (𝓐, Ⓐ, Ａ, ᴀ), yang lolos dari pencarian dan filter. |
| **Aksara yang diizinkan dalam nama** | Nama yang ditulis dengan aksara selain yang dipilih (Latin, Sirilik, Yunani, Ibrani, Arab, Korea, Jepang, Tionghoa, Thai, India). Angka, tanda baca, dan emoji selalu lolos. |

Tiga yang terakhir adalah aturan siap pakai, yang dirawat RaidProtect seperti yang untuk [pesan](#rules-catalog).

### Peran yang dikecualikan dan peran penggantian nama {#profile-common}

Dua pengaturan berlaku untuk semua aturan profilmu. Keduanya dipilih di bagian atas layar "**Profil anggota**":

| Pengaturan | Efek |
| --- | --- |
| "**Peran yang dikecualikan**" | Anggotanya tidak pernah dikarantina karena nama. Paling banyak 20 peran. |
| "**Peran penggantian nama**" | Diberikan kepada anggota yang dikarantina, dan dicabut begitu namanya diperbaiki. Dengan izin **Ubah Nama Panggilan**, mereka bisa memperbaiki nama sendiri. "**Buatkan satu untuk saya**" membuat peran yang hanya punya izin ini. |

:::warning
Untuk memberikan peran penggantian nama, RaidProtect membutuhkan izin **Kelola Peran**, dan perannya harus berada di atas peran penggantian nama. Peran yang memiliki izin moderasi, atau yang dikelola sebuah integrasi, tidak pernah diberikan. Layar memberi tahu kalau ada masalah.
:::

### Pengaturan sebuah aturan {#profile-settings}

Klik sebuah aturan di "**Ubah sebuah aturan…**" untuk mengatur nama, alasan, kata yang diizinkan, dan, untuk aturan kata atau regex, contohnya. Aturan kata atau regex juga bisa menjatuhkan "**Sanksi tambahan**" selain karantina, dengan alasan sebagai keterangannya. "**Tidak ada, hanya karantina**" tidak menjatuhkan sanksi. Aturan siap pakai hanya mengarantina, tanpa sanksi.

Aturan profil melewati [pemeriksaan](#rules-checks) yang sama dan [penyimpanan](#rules-save) yang sama seperti aturan pesan.

### Penggantian nama otomatis <span className="badge-premium">Premium</span> {#profile-rename}

Dengan [Premium](/id/premium), RaidProtect bisa memperbaiki sendiri nama panggilan anggota yang dikarantina, sehingga karantinanya berakhir. Sakelar "**Penggantian nama otomatis**" ada di layar masing-masing dari tiga aturan siap pakai:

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

Dengan [Premium](/id/premium), aturan profil bisa punya peran yang dikecualikan sendiri, di samping peran yang dikecualikan dari semua aturan: klik "**Ubah**" di samping "**Kata yang diizinkan & Pengecualian**", di layar aturan itu. Discord tidak bisa melakukannya, jadi RaidProtect menerapkan aturan ini sendiri, seperti aturan yang tidak muat di aturan profil Discord.

Nama anggota diperiksa saat mereka bergabung dan setiap kali berubah. Nama yang ditolak membuat anggota dikarantina dengan [peran Jail](./sanctions.mdx#jail), dan karantina berakhir begitu namanya tidak lagi bermasalah. Kalau peran Jail belum diatur, aturan-aturan ini tidak mengarantina siapa pun: layar memberitahukannya.

### Aturan profil milik administrator {#profile-adopt}

Kalau seorang administrator atau bot lain sudah membuat aturan profil server, aturan itu memakai satu-satunya slot: aturanmu tidak bisa masuk selama aturan itu ada (dengan Premium, [RaidProtect yang menerapkannya](#profile-raidprotect)). Pilih di "**Ambil alih aturan…**": kata dan regex-nya menjadi aturanmu, peran yang dikecualikannya berlaku untuk semua aturan profilmu, dan aslinya dihapus saat disimpan, tepat sebelum aturan RaidProtect dibuat.

## 🛡️ Filter Discord {#discord}

**Filter Discord** adalah tiga filter AutoMod Discord, diatur dari RaidProtect. Discord menerapkannya sendiri: pesan diblokir sebelum terkirim, dan tidak ada yang melihatnya.

- **Spam mention**: memblokir pesan yang me-mention terlalu banyak anggota dan peran sekaligus.
- **Spam**: memblokir pesan yang dikenali Discord sebagai spam. Discord menentukan sendiri apa yang termasuk spam.
- **Kata ditandai**: memblokir kata dari daftar yang dikelola Discord.

Untuk membukanya, klik "**Atur**" di samping "**Filter Discord**" di Automod, lalu pilih sebuah filter. Setiap filter diaktifkan dengan sakelarnya. Filter yang belum pernah diatur dimulai dalam keadaan nonaktif.

:::warning
RaidProtect membutuhkan izin **Kelola Server** untuk membuat dan mengubah aturan AutoMod Discord.
:::

### Spam mention {#discord-mentions}

- "**Mention per pesan**": pilih maksimal 5, 10, 15, 20, 30, atau 50 mention per pesan (20 secara default), atau klik "**Kustom**" untuk angka apa pun dari 1 sampai 50. Setiap anggota dan setiap peran dihitung satu kali.
- "**Deteksi raid mention**": Discord juga mendeteksi mention yang dikirim beruntun lewat beberapa pesan. Fitur ini aktif secara default.

### Kata ditandai {#discord-words}

- "**Daftar Discord**": centang daftar yang akan diblokir, "**Kata kasar**", "**Konten seksual**", dan "**Hinaan dan makian**". Dua yang terakhir dicentang secara default.
- "**Kata yang diizinkan**": kata yang tidak pernah diblokir, meski ada di sebuah daftar. Satu kata per baris atau dipisah koma, maksimal 60 karakter per kata dan 1.000 kata. Wildcard `*` Discord diterima.
- "**Kata yang diizinkan RaidProtect**": kata yang keliru diblokir daftar Discord dalam bahasa server. Untuk bahasa Prancis, sebuah daftar mengizinkan "retard" (artinya "keterlambatan" dalam bahasa Prancis) dan semua bentuknya. Centang daftar itu di jendela kata yang diizinkan. RaidProtect terus memperbarui daftar-daftar ini: daftar mengikuti versi terbaru dengan [Premium](/id/premium), atau saat kamu mengklik "**Perbarui aturan**" tanpa Premium.
- "**Kata paling banyak diblokir**" <span className="badge-premium">Premium</span>: 20 kata dari daftar Discord yang memblokir pesan terbanyak dalam 30 hari terakhir. Pilih kata-kata itu di "**Izinkan**" untuk menambahkannya ke kata yang diizinkan. RaidProtect hanya menyimpan katanya, tidak pernah pesannya.

### Pengaturan bersama {#discord-common}

Setiap filter punya pengaturannya sendiri:

| Pengaturan | Efek |
|---|---|
| "**Pengecualian**" | Peran (maksimal 20) serta kanal atau kategori (maksimal 25) yang dilewatkan filter. Satu kategori mencakup semua kanalnya. Discord tidak memungkinkan satu anggota saja dikecualikan. |
| "**Pesan untuk pengirim**" | Pesan yang ditampilkan Discord kepada pengirim pesan yang diblokir. Kosongkan agar tidak ada pesan yang ditampilkan. |
| "**Kanal peringatan**" | Kanal tempat Discord memposting peringatan beserta pesan yang diblokir. Tanpa kanal, tidak ada peringatan. |
| "**Sanksi**" | Sanksi RaidProtect yang dijatuhkan saat Discord memblokir pesan: peringatan, timeout (10 menit secara default), mute, jail, kick, softban, atau ban. "**Tidak ada, hanya pesan diblokir**" tidak menjatuhkan sanksi. |

Perubahan dikirim ke Discord saat kamu menyimpan.

### Aturan yang sudah dibuat di Discord {#discord-existing}

Discord hanya menerima satu filter per jenis di setiap server. Jika kamu sudah mengatur salah satunya di pengaturan server, RaidProtect mengambilnya beserta pengaturan dan namanya: ia mengubahnya, tidak pernah menggantinya.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara memblokir tautan di server Discord saya?

Di `/settings` > Perlindungan > Automod > Tautan, aktifkan "**Blokir tautan**", tambahkan [domain yang diizinkan](#links-domains), lalu simpan. Untuk meloloskan tautan dan hanya menghapus yang berbahaya, aktifkan [pemindaian tautan](#links-scan) sebagai gantinya.

### Apakah partnerku tetap bisa membagikan undangannya?

Bisa. Tambahkan mereka ke daftar putih filter Server lain, atau biarkan mereka di luar daftar hitam. Kamu juga bisa [mengabaikan kanal](#servers-ignored) tempat kamu memposting partnership.

### Apa yang terjadi jika anggota melepas tag yang ditolak?

Karantinanya berakhir secara otomatis.

### Apakah moderator ikut disaring?

Tidak. Anggota yang memiliki izin Kelola Server atau Kelola Pesan tidak pernah menjadi sasaran filter Server lain.
