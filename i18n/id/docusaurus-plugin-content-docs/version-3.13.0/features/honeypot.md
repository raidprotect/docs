---
title: HoneyPot
description: "HoneyPot RaidProtect adalah kanal jebakan antispam yang mendeteksi dan menyanksi otomatis akun yang diretas dan bot spam di server Discord kamu."
---

import HoneypotMockup from '@site/src/components/DiscordMessage/mockups/honeypot';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

<HoneypotMockup />

**HoneyPot** (kanal jebakan) RaidProtect adalah fitur antispam: sebuah kanal tempat **[tidak seorang pun boleh menulis](/id/learn/honeypot-warming)**. Karena anggota asli tahu bahwa kanal ini harus dihindari, yang memposting di sana hanyalah **[akun yang diretas](/id/learn/token-grabber)** atau bot spam. RaidProtect menyanksi mereka secara otomatis.

:::info
**Kamu sudah memakai ScamLens secara default.** Anti-penipuan [ScamLens](./scam-images.md) aktif di servermu tanpa konfigurasi apa pun. ScamLens mengkhususkan diri pada **gambar penipuan**: ia mendeteksi dan menghapusnya, lalu menyanksi akun yang disusupi dengan keandalan yang sangat tinggi. Jadi untuk penipuan lewat gambar, ScamLens sudah lebih dari cukup. HoneyPot terutama berguna kalau kamu ingin keamanan maksimal dan memblokir **jenis spam lain**: spam tautan, raid teks, bot.
:::

## ❓ Bagaimana cara kerjanya? {#working}

Saat kamu mengaktifkan HoneyPot, RaidProtect membuat kanal teks **di paling atas servermu**, dengan nama jelas yang dipilih secara acak. Kanal ini punya tiga ciri:
- **Semua orang bisa menulis di sana**, termasuk anggota yang belum lolos captcha dan yang memiliki [peran Jail](./sanctions.mdx#jail). Ini disengaja: akun yang diretas atau bot tidak boleh bisa menghindari jebakan.
- **Pesan peringatan** ("JANGAN KIRIM PESAN APA PUN DI SINI") diposting saat kanal dibuat, dengan tombol "**Terjemahkan**" agar semua orang bisa membacanya dalam bahasanya sendiri.
- **Penghitung akun yang ditandai** muncul sebagai tombol di samping "**Terjemahkan**" begitu akun pertama tertangkap.

Begitu seorang anggota memposting di kanal ini:
- RaidProtect menerapkan **sanksi yang kamu pilih** (ban, softban, kick, timeout, jail, atau mute), tanpa mengirim DM kepadanya.
- **Pesan yang dikirim anggota itu dalam 10 menit terakhir** dihapus di seluruh server, untuk menghentikan spam kalau sudah menyebar ke kanal lain.
- Tindakan ini ditambahkan ke log moderasi otomatis (alasan: *Spam lewat akun pengguna yang disusupi*).

Kalau kamu memilih [jeda sebelum sanksi](#grace), anggota itu lebih dulu punya kesempatan untuk bilang bahwa itu kesalahan.

## 🛠️ Menyiapkan HoneyPot {#config}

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

### Memilih sanksi {#sanction}

Secara default, HoneyPot menerapkan **Softban**. Beberapa [sanksi](/id/learn/discord-sanctions) tersedia di pemilih "**Sanksi yang diterapkan**":

| Sanksi | Efek | Ketersediaan |
|---|---|---|
| **Ban** | Mengeluarkan anggota dari server dan menghapus pesan terbarunya. Sementara (1 hari secara default). | Gratis |
| **Softban** | Ban lalu unban: pesan dihapus, tetapi anggota bisa kembali | Gratis |
| **Kick** | Mengeluarkan anggota, yang bebas kembali | Premium |
| **Timeout** | Mencegah anggota berbicara selama waktu yang dipilih (maks. 28 hari) | Premium |
| **Jail** | Memberikan [peran Jail](./sanctions.mdx#jail) yang diatur di servermu | Premium |
| **Mute** | Memberikan [peran Mute](./sanctions.mdx#mute) yang diatur di servermu | Premium |

Untuk sanksi berdurasi (Ban, Timeout, Jail, Mute), pilih durasi di pemilih "**Durasi**" (1 hari secara default), atau "**Nilai kustom**" untuk mengisi sendiri (misalnya `5m`, `1h`, `2d`; minimum 1 menit). Pemilih ini diredupkan untuk Softban dan Kick, yang tidak punya durasi.

Pilihan cepat di pemilih mengikuti sanksinya:

| Sanksi | Pilihan yang ditawarkan |
|---|---|
| **Ban** | Permanen, 1 hari, 7 hari, 30 hari |
| **Jail** | Permanen, 1 jam, 1 hari, 7 hari |
| **Mute** | 5 menit, 1 jam, 1 hari, 7 hari |
| **Timeout** | 5 menit, 1 jam, 1 hari, 28 hari |

Ban dan Jail bisa **permanen**: sanksinya tidak berakhir dengan sendirinya. Saat kamu mengganti sanksi, durasi yang dipilih tetap dipertahankan kalau masih memungkinkan (durasi permanen tidak berpindah ke Timeout atau Mute, dan Timeout tetap di bawah 28 hari).

:::tip
**Softban** adalah kompromi yang baik: ia membersihkan pesan dan mengeluarkan akun yang diretas, tetapi pemilik aslinya bisa kembali setelah mengamankan akunnya.
:::

:::info
Hanya **Ban** dan **Softban** yang memungkinkan Discord menghapus pesan akun yang diretas secara native **di seluruh server** sekaligus.  
Untuk sanksi lain (Kick, Timeout, Jail, Mute), RaidProtect menghapus pesannya sendiri: sanksi ini khusus server [Premium](/id/premium).
:::

:::info
- **Jail** atau **Mute** tanpa peran yang diatur menjadi **Timeout**. Pemilihnya menunjukkan hal ini di bawah sanksi.
- Kalau servermu kehilangan Premium, sanksi Premium otomatis kembali ke **Softban** pada pemicu berikutnya.
:::

### Jeda sebelum sanksi {#grace}

Anggota yang beritikad baik bisa saja menulis di HoneyPot karena salah. **Jeda sebelum sanksi** memberinya waktu untuk melaporkannya sebelum disanksi.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Perlindungan**".
3. Klik "**Atur**" di samping "**HoneyPot**".
4. Di "**Jeda sebelum sanksi**", pilih "**Sanksi langsung**" (default) atau "**Tanya dulu, sanksi setelah**" 30 detik, 1 menit, 2 menit, atau 5 menit.

Dengan jeda:
- pesan **dihapus** dan anggota itu **disebut** di kanal jebakan, dengan tombol "**Ini kesalahan**";
- hanya anggota itu yang bisa mengklik tombolnya. Kalau ia mengklik tepat waktu, tidak ada sanksi yang diterapkan;
- kalau tidak ada klik sebelum jeda berakhir, sanksi dijatuhkan.

:::info
Bot spam biasanya memposting teks yang sama di mana-mana. Akun yang memposting **pesan yang sama** di tempat lain disanksi **langsung**, tanpa menunggu.
:::

### Anggota yang diabaikan {#ignore}

Kamu bisa memilih **siapa yang tidak disanksi** saat mengirim pesan di HoneyPot, lewat pemilih "**Anggota yang diabaikan**":
- "**Tidak ada (kecuali anggota yang tidak bisa dimoderasi)**" *(default)*: semua orang disanksi, termasuk staf. Hanya anggota yang tidak bisa dimoderasi bot (peran lebih tinggi dari RaidProtect) yang otomatis dikecualikan.
- "**Staf (Admin / Kelola Server / Kelola Kanal)**": anggota dengan izin `Administrator`, `Kelola Server`, atau `Kelola Kanal` tidak disanksi.
- "**Anggota yang diabaikan Antispam**": RaidProtect memakai ulang peran dan anggota yang diabaikan oleh [Anti-spam](./anti-spam.mdx#ignore). Kalau daftar itu kosong, yang diabaikan adalah anggota dengan izin `Administrator`, `Kelola Server`, atau `Kelola Pesan`.

:::info
Dalam semua kasus, RaidProtect **tidak pernah menyanksi dirinya sendiri maupun bot lain**. Bot tidak memicu HoneyPot.
:::

## ℹ️ Perintah /honeypot {#command}

Perintah `/honeypot` langsung membuka layar pengaturan HoneyPot, tanpa lewat `/settings`. Perintah ini membutuhkan izin `Kelola Server`.

Gunakan perintah: ```/honeypot```

## 🤝 HoneyPot dan ScamLens, lebih baik bersama {#scamlens-combo}

RaidProtect sudah menyertakan **[ScamLens](./scam-images.md)**, yang menganalisis gambar dan menghapus gambar yang termasuk penipuan yang sudah dikenal (kripto, giveaway palsu, promo kasino palsu).

Keduanya bekerja bergandengan:
- **ScamLens bertindak lebih dulu.** Kalau gambar yang diposting di HoneyPot sudah dikenal, ScamLens yang menghapus pesan dan menyanksi akun yang disusupi. Sanksi HoneyPot tidak diterapkan lagi di atasnya. Kalau ScamLens menghapus pesan tanpa menyanksi, HoneyPot langsung menyanksi, tanpa [jeda](#grace).
- **HoneyPot mengambil alih** untuk semua hal lainnya: gambar baru yang belum dikenal, spam tautan, sebutan massal, raid teks, bot.
- **Setiap gambar baru yang tertangkap HoneyPot memperkaya ScamLens**, yang kemudian bisa memblokirnya di semua server yang terlindungi.
- **ScamLens mengikuti HoneyPot-mu**: selama kamu tidak memberinya pengaturan sendiri, ia menerapkan [sanksi dan durasi](./scam-images.md#config) HoneyPot-mu.

ScamLens sudah aktif secara default di servermu. **Mengaktifkan HoneyPot tidak merusak apa pun**: ia hanya melengkapi yang sudah ada, dan membantu RaidProtect melindungi seluruh komunitas dengan lebih baik.

## Pertanyaan yang sering diajukan {#faq}

### Apakah HoneyPot berguna kalau saya sudah punya ScamLens?

Untuk penipuan lewat gambar, ScamLens sudah lebih dari cukup: ia aktif secara default dan mendeteksi, menghapus, serta menyanksi sendiri. HoneyPot terutama berguna untuk memblokir jenis spam lain, seperti spam tautan, raid teks, dan bot.

### Sanksi apa yang diterapkan HoneyPot?

Secara default, Softban. Kamu bisa memilih sanksi lain: Ban dan Softban gratis, sedangkan Kick, Timeout, Jail, dan Mute khusus server Premium. Ban dari HoneyPot berlangsung 1 hari secara default, dan durasi ini bisa kamu ubah.

### Seorang anggota menulis di HoneyPot karena salah, apa yang harus dilakukan?

Aktifkan jeda sebelum sanksi: pesan dihapus, anggota itu disebut dan punya waktu 30 detik sampai 5 menit untuk mengklik "Ini kesalahan". Kalau ia mengklik tepat waktu, ia tidak disanksi. Sebaliknya, akun yang memposting pesan yang sama di tempat lain langsung disanksi.

### Apakah anggota staf disanksi kalau menulis di HoneyPot?

Itu tergantung opsi "Anggota yang diabaikan". Secara default, semua orang disanksi, termasuk staf. RaidProtect tidak pernah menyanksi dirinya sendiri, dan bot tidak pernah memicu jebakan.

### Apa yang terjadi pada pesan akun yang tertangkap HoneyPot?

Selain sanksi, pesan yang dikirim anggota itu dalam 10 menit terakhir dihapus di seluruh server, untuk menghentikan spam kalau sudah menyebar ke kanal lain.
