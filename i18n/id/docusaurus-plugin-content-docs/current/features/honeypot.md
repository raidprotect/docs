---
title: "HoneyPot Discord: kanal jebakan untuk spammer"
heading: "HoneyPot: kanal jebakan untuk spammer"
sidebar_label: HoneyPot
description: "Buat kanal jebakan di server Discord-mu: akun yang diretas dan bot spam yang menulis di sana disanksi, dan pesan mereka dihapus."
keywords: ["channel jebakan", "jebak bot", "umpan", "honeypot"]
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

[Akun yang diretas](/learn/token-grabber) atau bot spam sering memposting pesan yang sama di semua kanal server Discord. **HoneyPot** RaidProtect memanfaatkannya untuk menjebak mereka: ini kanal jebakan antispam tempat **[tidak seorang pun boleh menulis](/learn/honeypot-warming)**. Anggota aslimu menghindarinya, dan yang tetap memposting di sana disanksi secara otomatis.

<HoneypotMockup />

<InBrief>

- <BotIcon name="HoneyPotWhite" />**Kegunaan:** menjebak [akun yang diretas](/learn/hacked-account) dan bot yang menyebar spam tautan atau teks.
- <BotIcon name="Sanctions" />**Default:** setelah diaktifkan, langsung menerapkan softban.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Perlindungan', 'HoneyPot']} />

</InBrief>

## <BotIcon name="HoneyPotWhite" />Bagaimana cara kerja kanal jebakan? {#working}

Saat kamu mengaktifkan HoneyPot, RaidProtect membuat kanal teks **di paling atas servermu**, dengan nama jelas yang dipilih secara acak. Kanal ini punya tiga ciri:

- **Semua orang bisa menulis di sana**, termasuk anggota yang belum lolos captcha dan yang memiliki [peran Jail](./sanctions.mdx#jail). Ini disengaja: akun yang diretas atau bot tidak boleh bisa menghindari jebakan.
- **Pesan peringatan** ("JANGAN KIRIM PESAN APA PUN DI SINI") diposting saat kanal dibuat, dengan tombol "**Terjemahkan**" agar semua orang bisa membacanya dalam bahasanya sendiri.
- **Penghitung akun yang ditandai** muncul sebagai tombol di samping "**Terjemahkan**" begitu akun pertama tertangkap.

Begitu seorang anggota memposting di kanal ini:

1. RaidProtect menerapkan **sanksi yang kamu pilih** (ban, softban, kick, timeout, atau jail), tanpa mengirim pesan pribadi kepadanya.
2. **Pesan yang dikirim anggota itu dalam 10 menit terakhir** dihapus di seluruh server, untuk menghentikan spam jika sudah menyebar ke kanal lain.
3. Tindakan ini ditambahkan ke log moderasi otomatis (alasan: *Spam lewat akun pengguna yang diretas*).

Kalau kamu memilih [jeda sebelum sanksi](#grace), anggota itu lebih dulu punya kesempatan untuk bilang bahwa itu kesalahan.

## <BotIcon name="Settings" />Memasang HoneyPot {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**HoneyPot**".
4. Klik "**Aktifkan**" di kanan atas: RaidProtect membuat kanalnya, mengatur izin, dan memposting pesan peringatan.

<Settings start="honeypot" />

Setelah kanal dibuat, kamu bisa:

- **Membuat ulang kanal** (tombol di samping "**Kanal HoneyPot**"): menghapus kanal lama dan membuat yang baru dengan nama baru. Berguna kalau kamu curiga ada anggota yang membagikan nama kanal jebakan agar akun lain bisa menghindarinya.
- **Menonaktifkan** (sakelar di kanan atas): menghapus kanal dan menghentikan fitur.

:::warning Izin yang dibutuhkan
RaidProtect membutuhkan izin `Kelola Kanal` dan `Ban Anggota`. Tanpa izin itu, muncul kotak galat dan tombol-tombolnya diredupkan.
:::

### Membuka layar dengan /honeypot {#command}

Perintah `/honeypot` langsung membuka layar ini, tanpa melewati `/settings`.

<Command name="/honeypot" />

### Memilih sanksi {#sanction}

<SettingsPath to={['Perlindungan', 'HoneyPot', 'Sanksi yang diterapkan']} />

Secara default, HoneyPot menerapkan **Softban**. Ini kompromi yang baik: pesan dibersihkan dan akun yang diretas dikeluarkan, tetapi pemilik aslinya bisa kembali setelah mengamankan akunnya. [Sanksi](/learn/discord-sanctions) lain juga tersedia:

| Sanksi | Efek | Durasi yang tersedia | Ketersediaan |
|---|---|---|---|
| **Ban** | Mengeluarkan anggota dari server dan menghapus pesan terbarunya. Sementara (1 hari secara default). | Permanen, 1 hari, 7 hari, 30 hari | Gratis |
| **Softban** | Ban lalu unban: pesan dihapus, tetapi anggota bisa kembali | Tidak ada | Gratis |
| **Kick** | Mengeluarkan anggota, yang bisa langsung kembali | Tidak ada | <PremiumTag /> |
| **Timeout** | Mencegah anggota berbicara selama waktu yang dipilih (maksimal 28 hari tanpa peran Mute) | 5 menit, 1 jam, 1 hari, 28 hari | <PremiumTag /> |
| **Jail** | Memberikan [peran Jail](./sanctions.mdx#jail) yang diatur di servermu | Permanen, 1 jam, 1 hari, 7 hari | <PremiumTag /> |

Untuk sanksi berdurasi, pilih durasinya di pemilih “**Durasi**” (1 hari secara default), atau “**Nilai kustom**” untuk mengisi sendiri (misalnya `5m`, `1h`, `2d`; minimum 1 menit). Pemilih ini diredupkan untuk Softban dan Kick.

Ban atau Jail **permanen** tidak berakhir dengan sendirinya. Saat kamu mengganti sanksi, durasi yang dipilih tetap dipertahankan jika masih memungkinkan (durasi permanen tidak berpindah ke Timeout).

Hanya **Ban** dan **Softban** yang memungkinkan Discord menghapus pesan akun yang diretas secara native **di seluruh server** sekaligus.

<PremiumCard only>

Untuk sanksi lain (Kick, Timeout, Jail), RaidProtect menghapus pesannya sendiri.

</PremiumCard>

:::info Saat sanksi berubah
- **Jail** tanpa peran yang diatur menjadi **Timeout**. Pemilihnya menunjukkan hal ini di bawah sanksi.
- Jika servermu punya [peran Mute](./sanctions.mdx#mute), timeout yang lebih panjang dari [ambang mute](./sanctions.mdx#mute-threshold) servermu dijalankan lewat peran itu.
- Kalau servermu kehilangan Premium, sanksi Premium otomatis kembali ke **Softban** pada pemicu berikutnya.
:::

### Jeda sebelum sanksi {#grace}

<SettingsPath to={['Perlindungan', 'HoneyPot', 'Jeda sebelum sanksi']} />

Anggota yang beritikad baik bisa saja menulis di HoneyPot karena salah. **Jeda sebelum sanksi** memberinya waktu untuk melaporkannya sebelum disanksi. Pilih “**Sanksi langsung**” (default) atau “**Tanya dulu, sanksi setelah**” 30 detik, 1 menit, 2 menit, atau 5 menit.

Dengan jeda:

- pesannya **dihapus** dan anggota itu **disebut** di kanal jebakan, dengan tombol “**Ini kesalahan**”;
- hanya anggota itu yang bisa mengklik tombolnya. Jika ia mengklik tepat waktu, tidak ada sanksi yang diterapkan;
- kalau tidak ada klik sebelum jeda berakhir, sanksi dijatuhkan.

:::info
Bot spam biasanya memposting teks yang sama di mana-mana. Akun yang memposting **pesan yang sama** di tempat lain disanksi **langsung**, tanpa menunggu.
:::

### Anggota yang diabaikan {#ignore}

<SettingsPath to={['Perlindungan', 'HoneyPot', 'Anggota yang diabaikan']} />

Pilih **siapa yang tidak disanksi** saat ada pesan di HoneyPot:

- "**Tidak ada (kecuali anggota yang tidak bisa dimoderasi)**" *(default)*: semua orang disanksi, termasuk staf. Hanya anggota yang tidak bisa dimoderasi bot (peran lebih tinggi dari RaidProtect) yang otomatis dikecualikan.
- "**Staf (Admin / Kelola Server / Kelola Kanal)**": anggota dengan izin `Administrator`, `Kelola Server`, atau `Kelola Kanal` tidak disanksi.
- "**Anggota yang diabaikan Antispam**": RaidProtect memakai ulang peran dan anggota yang diabaikan oleh [Anti-spam](./anti-spam.mdx#ignore). Kalau daftar itu kosong, yang diabaikan adalah anggota dengan izin `Administrator`, `Kelola Server`, atau `Kelola Pesan`.

Dalam semua kasus, RaidProtect **tidak pernah menyanksi dirinya sendiri maupun bot lain**: bot tidak memicu HoneyPot.

## <BotIcon name="ScamLens" />HoneyPot dan ScamLens: siapa mengerjakan apa? {#scamlens-combo}

**[ScamLens](./scam-images.md)** adalah anti-penipuan RaidProtect. Fitur ini aktif secara default di servermu tanpa pengaturan apa pun: ia menganalisis gambar, menghapus gambar yang merupakan penipuan yang sudah dikenal (kripto, giveaway palsu, promo kasino palsu), dan menyanksi akun yang diretas, dengan tingkat keandalan yang sangat tinggi.

Untuk penipuan lewat gambar, ScamLens sudah lebih dari cukup. HoneyPot melengkapinya jika kamu ingin keamanan maksimal dan memblokir **jenis spam lain**. Saat keduanya aktif:

- **ScamLens didahulukan.** Jika gambar yang diposting di HoneyPot sudah dikenal, ScamLens yang menghapus pesan dan menyanksi akun yang diretas; sanksi HoneyPot tidak diterapkan lagi. Jika ScamLens menghapus pesan tanpa menyanksi, HoneyPot langsung menyanksi, tanpa [jeda](#grace).
- **HoneyPot mengambil alih** untuk semua hal lainnya: gambar baru yang belum dikenal, spam tautan, sebutan massal, raid teks, bot.
- **Setiap gambar baru yang tertangkap HoneyPot memperkaya ScamLens**, yang kemudian bisa memblokirnya di semua server yang terlindungi.
- **ScamLens mengikuti HoneyPot-mu**: selama kamu tidak memberinya pengaturan sendiri, ia menerapkan [sanksi dan durasi](./scam-images.md#config) HoneyPot-mu.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara memblokir bot spam di Discord?

Aktifkan HoneyPot di `/settings`, tab Perlindungan: bot yang memposting di semua kanal juga menulis di kanal jebakan, dan langsung disanksi secara otomatis. [Anti-spam](./anti-spam.mdx) menangani anggota yang mengirim terlalu banyak pesan di kanal lain, dan [ScamLens](./scam-images.md) menangani gambar penipuan.

### Bagaimana cara membuat kanal HoneyPot di Discord?

Kamu tidak perlu membuat kanalnya sendiri. Jalankan perintah `/honeypot`, lalu klik “**Aktifkan**”: RaidProtect membuat kanal jebakan di bagian atas server, mengatur izinnya, dan memposting pesan peringatan di sana.

### Apakah HoneyPot gratis?

Ya. Kanal jebakan gratis, dengan Softban atau Ban sebagai sanksi. Kick, Timeout, dan Jail khusus server [Premium](/premium).

### Apakah HoneyPot masih berguna jika sudah ada ScamLens?

Untuk penipuan lewat gambar, ScamLens sudah lebih dari cukup: ia aktif secara default dan mendeteksi, menghapus, serta menyanksi sendiri. HoneyPot terutama berguna untuk memblokir jenis spam lain, seperti spam tautan, raid teks, dan bot.

### Sanksi apa yang diterapkan HoneyPot?

Secara default, Softban. Kamu bisa memilih sanksi lain: Ban dan Softban gratis, sedangkan Kick, Timeout, dan Jail khusus server Premium. Ban dari HoneyPot berlangsung 1 hari secara default, dan durasi ini bisa kamu ubah.

### Seorang anggota menulis di HoneyPot karena salah, apa yang harus dilakukan?

Aktifkan jeda sebelum sanksi: pesannya dihapus, anggota itu disebut dan punya 30 detik sampai 5 menit untuk mengklik “**Ini kesalahan**”. Jika ia mengklik tepat waktu, ia tidak disanksi. Akun yang memposting pesan yang sama di tempat lain, sebaliknya, langsung disanksi.

### Apakah staf disanksi jika menulis di HoneyPot?

Itu tergantung opsi “**Anggota yang diabaikan**”. Secara default, semua orang disanksi, termasuk staf. RaidProtect tidak pernah menyanksi dirinya sendiri, dan bot tidak pernah memicu jebakan.

### Apa yang terjadi pada pesan akun yang tertangkap HoneyPot?

Selain sanksi, pesan yang dikirim anggota itu dalam 10 menit terakhir dihapus di seluruh server, untuk menghentikan spam kalau sudah menyebar ke kanal lain.
