---
title: "Anti-scam Discord: blokir gambar penipuan"
heading: "Blokir gambar penipuan dengan ScamLens"
sidebar_label: Gambar penipuan
description: "ScamLens, anti-scam RaidProtect, menghapus gambar penipuan di server Discord kamu dan menyanksi akun yang diretas. Aktif secara default."
keywords: ["penipuan", "scam", "gambar palsu", "giveaway palsu", "MrBeast", "crypto", "kasino", "phishing", "foto"]
---

import AntiScamMockup from '@site/src/components/DiscordMessage/mockups/anti-scam';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Tiba-tiba seorang anggota servermu memposting giveaway palsu atau promosi kasino: sering kali itu [akun yang diretas](/learn/token-grabber) yang menyebarkan penipuan. **ScamLens**, anti-scam RaidProtect, menganalisis gambar yang diposting, menghapus **gambar penipuan** yang sudah dikenal, dan menyanksi akun pengirimnya.

<AntiScamMockup />

<InBrief>

- <BotIcon name="ScamLens" />**Gunanya:** menghapus [gambar penipuan](/learn/discord-scams) (kripto, giveaway palsu, promosi kasino palsu) sebelum ada anggota yang tertipu.
- <BotIcon name="Time" />**Awalnya:** aktif begitu RaidProtect masuk ke servermu, tanpa perlu mengatur apa pun.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Perlindungan', 'Automod', 'Gambar']} />

</InBrief>

## <BotIcon name="ScamLens" />Bagaimana cara kerjanya? {#working}

ScamLens membandingkan setiap gambar yang diposting dengan penipuan yang sudah dikenal. Gambar yang ditambahkan ke pesan lewat penyuntingan dianalisis seperti gambar pada pesan baru.

Selanjutnya tergantung hasilnya:

| Hasil | Pesan | Pengirim |
|---|---|---|
| **Kecocokan pasti** | Langsung dihapus | Disanksi. Log sanksi menyebut kanal yang terdampak. |
| **Kecocokan belum pasti** | Dihapus sebagai pencegahan | Tanpa sanksi langsung: [timmu yang memutuskan](#incident). |
| **Penipuan dikonfirmasi belakangan** | Dihapus saat itu | Tanpa sanksi otomatis: [timmu yang memutuskan](#confirmed-later). |

Alasan sanksinya adalah “Penipuan (Gambar Kripto) terdeteksi”. Di server <PremiumTag />, anggota yang disanksi juga menerima pesan pribadi.

Teks pesan tidak dipakai untuk mengenali penipuan. Teks hanya dipakai untuk menemukan salinan pesan penipuan yang diedit: teks yang sama dari pengirim yang sama di kanal lain ikut dihapus bersamanya.

ScamLens hanya menangani **gambar**. Jenis spam lain ditangani oleh [Anti-spam](./anti-spam.mdx) dan [HoneyPot](./honeypot.md).

### Kecocokan belum pasti {#incident}

Pesan yang dihapus sebagai pencegahan dari anggota yang sama membentuk satu **insiden**, yang dijelaskan dalam satu log moderasi. Log dikirim satu menit setelah pesan pertama, kecuali anggota sudah disanksi sebelumnya. Lalu log dilengkapi di setiap pesan baru: kanal yang terdampak, gambar yang disembunyikan sebagai spoiler.

Tombol “**Beri sanksi**” dan “**Abaikan**” di log membiarkan timmu memutuskan, dengan izin `Timeout Anggota`. Jika ScamLens mengonfirmasi penipuan dalam 15 menit setelah pesan terakhir, sanksi diterapkan sendiri dan dicatat di log.

### Penipuan dikonfirmasi belakangan {#confirmed-later}

RaidProtect menghapus pesan tetapi tidak menyanksi sendiri. Sebuah kartu di log moderasimu menunjukkan sanksi yang direncanakan, dengan tombol “**Beri sanksi**” dan “**Abaikan**”. Izin `Timeout Anggota` diperlukan untuk memutuskan. Lewat 24 jam setelah pengiriman, tidak ada kartu yang dikirim.

## <BotIcon name="Settings" />Mengatur ScamLens {#config}

ScamLens adalah salah satu filter [Automod](./automod.md). Ia diatur di layar “**Filter gambar**”.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**Automod**".
4. Klik "**Atur**" di samping "**Gambar**".

<Settings start="imageFilter" />

### Mengaktifkan atau menonaktifkan ScamLens {#toggle}

Di layar "**Filter gambar**", klik "**Nonaktifkan**" (atau "**Aktifkan**") di kanan atas. Setiap perubahan dicatat di log-mu.

### Memilih sanksi dan durasinya {#sanction}

| Pemilih | Pilihan | “**Default**” |
|---|---|---|
| “**Sanksi yang diterapkan**” | Ban, Softban, Jail, Kick, Timeout, atau Peringatan | Sanksi [HoneyPot](./honeypot.md#sanction)-mu jika aktif, jika tidak timeout (Timeout) |
| “**Durasi sanksi**” | 5 menit, 1 jam, 1 hari, atau “**Nilai kustom**” (misalnya `30m`, `2h`, `7d`) | Durasi HoneyPot-mu jika aktif, jika tidak **1 hari** |

Durasi yang dipilih di sini khusus untuk ScamLens, terpisah dari Anti-spam dan HoneyPot. Durasi ini juga berlaku untuk sanksi yang datang belakangan.

- **Jail** tanpa peran yang diatur menjadi **Timeout**.
- Jika servermu punya [peran Mute](./sanctions.mdx#mute), timeout yang lebih panjang dari [ambang mute](./sanctions.mdx#mute-threshold) servermu dijalankan lewat peran itu.
- Pesan publik yang mengumumkan sanksi mengikuti pengaturan “**Pesan sanksi publik**” di [Anti-spam](./anti-spam.mdx#public-message), yang bisa dinonaktifkan dengan <PremiumTag />.

## <BotIcon name="Custom" />Katalog gambar <span className="badge-premium">Premium</span> {#catalog}

Katalog global “Crypto Scam”, yang kami kelola sendiri, berlaku di semua server.

<PremiumCard only compact>

Selain katalog itu, kamu bisa memblokir **gambarmu sendiri**, apa pun isinya: tangkapan layar Nitro palsu, visual penipuan yang menyasar komunitasmu, gambar yang dilarang di servermu…

**Batas:** 2 daftar per server, 10 gambar per pengiriman.

</PremiumCard>

### Membuat daftar {#lists}

<SettingsPath to={['Perlindungan', 'Automod', 'Gambar', 'Katalog gambar']} />

1. Klik “**Buat daftar**” lalu beri nama.
2. Pilih “**Kanal verifikasi**” untuk daftar itu.
3. Klik “**Tambah gambar**” lalu kirim sampai 10 gambar. Hasilnya menyebut gambar yang ditambahkan, varian yang dikaitkan, duplikat yang diabaikan, dan gambar yang ditolak.

Gambar dalam sebuah daftar dihapus begitu muncul lagi di servermu, dan pengirimnya menerima [sanksi filter](#sanction), atau [sanksi daftar](#list-sanction) jika kamu memberinya sanksi sendiri. Alasan sanksinya menyebut nama daftar (“Gambar dari daftar “_nama_””). Tanpa sanksi, penghapusan dicatat di log moderasimu, beserta kanal dan daftarnya.

### Sanksi sebuah daftar {#list-sanction}

Setiap daftar punya layarnya sendiri. Klik "**Atur**" di samping daftar, lalu pilih "**Sanksi daftar ini**" dan, kalau perlu, durasinya. "**Sama seperti filter**" (default) mempertahankan sanksi filter Gambar.

### Menghapus daftar {#delete-list}

Di layar daftar, “**Hapus daftar**” menghapusnya setelah konfirmasi. Ini permanen: gambar referensinya tidak lagi terdeteksi dan sanksinya sendiri hilang. Sanksi yang sudah dijatuhkan tetap ada. Daftar yang dibuat dengan Premium tetap bisa dihapus meski langganan sudah berakhir.

### Kanal verifikasi {#review}

Saat sebuah gambar mirip dengan gambar di daftarmu tanpa kecocokan pasti, kami menandainya di **kanal verifikasi** daftar itu ("Verifikasi diperlukan: daftar ..."), dengan dua tombol:

- “**Konfirmasi, ini dilarang**”: gambar masuk ke katalog, pesan dihapus, dan pengirimnya disanksi.
- "**Tolak, ini aman**": gambar ini tidak akan memicu verifikasi lagi.

Izin `Kelola Server` diperlukan untuk memutuskan. Tanpa kanal verifikasi, kamu tidak diberi tahu soal kecocokan yang belum pasti.

## <BotIcon name="Activity" />Transparansi {#reports}

Setiap penipuan yang diblokir ScamLens:

- muncul di [rekap Transparansi](./transparency.md#recaps) servermu (“X penipuan diblokir oleh ScamLens”);
- dihitung dalam penghitung akun yang dilaporkan di [HoneyPot](./honeypot.md);
- memperkuat perlindungan **semua server** yang memakai RaidProtect.

### Laporan bulanan kami {#recaps}

Setiap bulan, kami menerbitkan **[Cuaca Ancaman](/blog/tags/threats)**, tinjauan publik atas aktivitas ScamLens. Angka kumulatif sejak [peluncuran pada 14 Februari 2026](/blog/scamlens-early-activation), di seluruh server yang dilindungi RaidProtect:

| Laporan | Gambar penipuan yang dihapus | Akun yang diretas teridentifikasi |
|---|---|---|
| [Rekap 1 bulan](/blog/scamlens-1-month-recap) *(Maret 2026)* | 260.000 | 15.000 |
| [April 2026](/blog/threat-weather-april-2026) | 1.400.000 | 40.000 |
| [Mei 2026](/blog/threat-weather-may-2026) | 2.300.000 | 80.000 |
| [Juni 2026](/blog/threat-weather-june-2026) | 4.000.000 | 160.000 |

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara memblokir gambar penipuan di Discord?

Tambahkan RaidProtect ke servermu: ScamLens aktif begitu RaidProtect masuk. Ia menghapus gambar penipuan yang sudah dikenal dan menyanksi akun yang memostingnya, tanpa perlu mengatur apa pun.

### Kenapa anggota servermu memposting gambar kasino atau kripto?

Akunnya sering [diretas](/learn/token-grabber): orang lain memakainya untuk menyebarkan penipuan. ScamLens menghapus gambar itu dan [menyanksi akunnya](#sanction).

### Apakah ScamLens gratis?

Ya. Deteksi gambar penipuan yang sudah dikenal, penghapusan, dan sanksi gratis dan aktif secara default. Hanya [katalog gambar](#catalog), untuk memblokir gambarmu sendiri, yang khusus untuk server [Premium](/premium).

### Bagaimana cara memblokir satu gambar tertentu di server Discord?

Dengan [Premium](/premium), buat [daftar gambar](#lists) lalu tambahkan gambarnya. Gambar itu dihapus begitu muncul lagi di servermu, dan pengirimnya menerima sanksi pilihanmu.

### Apakah ScamLens perlu diatur?

Tidak. ScamLens aktif secara default begitu RaidProtect masuk ke servermu. Kamu langsung terlindungi, tanpa mengatur apa pun.

### Apakah ScamLens memblokir hal lain selain gambar?

Tidak, ScamLens hanya menangani gambar. Secara default, ia memblokir gambar penipuan yang sudah dikenal. Server Premium juga bisa menambahkan gambar mereka sendiri lewat katalog gambar. Jenis spam lain ditangani oleh [Anti-spam](./anti-spam.mdx) dan [HoneyPot](./honeypot.md).

### Sanksi apa yang diterapkan pada gambar penipuan?

Secara default, ScamLens menerapkan sanksi dan durasi [HoneyPot](./honeypot.md#sanction)-mu, atau Timeout selama satu hari jika HoneyPot tidak aktif. Kamu bisa memilih sanksi dan durasi lain di `/settings`, tab Perlindungan, modul Automod, layar Filter gambar.

### Bagaimana cara menonaktifkan ScamLens?

Di `/settings`, tab Perlindungan, klik “**Atur**” di samping Automod, lalu di samping Gambar, dan pakai sakelar di kanan atas layar Filter gambar.
