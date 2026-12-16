---
title: Laporan
description: "Sistem laporan RaidProtect memungkinkan komunitasmu melaporkan konten dan anggota yang mencurigakan, dengan pengelolaan yang jelas untuk para moderator."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

<ReportsMockup />

Sistem laporan RaidProtect memungkinkan komunitasmu melaporkan pesan atau anggota yang mencurigakan kepada moderator hanya dengan beberapa klik, lewat klik kanan, tombol khusus, atau perintah `/report`. Sistem ini bisa diatur agar tim kamu lebih mudah menangani laporan.

## ❓ Bagaimana cara kerja laporan? {#working}
Anggota bisa melaporkan konten dengan 4 cara utama.

1. **Klik kanan pada pesan**
Anggota bisa mengklik kanan pesan yang menurutnya melanggar aturan, memilih **`Aplikasi`**, lalu mengklik **`Laporkan Pesan`**. Sebuah jendela terbuka, tempat ia menjelaskan alasan laporannya.

2. **Klik kanan pada profil**
Dengan cara yang sama, anggota bisa mengklik kanan profil yang menurutnya bermasalah, memilih **`Aplikasi`**, lalu mengklik **`Laporkan Pengguna`**. Sebuah jendela terbuka agar ia bisa menjelaskan apa yang dilaporkan (foto profil, nama pengguna, bio, aktivitas di kanal suara, aktivitas di pesan pribadi) dan alasannya. Jendela ini juga menawarkan "**Pesan di server**": utas laporan lalu memuat pesan terakhir dari kanal, **termasuk pesan yang dihapus** (ditandai dihapus, dengan anggota yang dilaporkan dicetak tebal), dalam rentang [pesan yang tersimpan di memori](./logs.md#cache) (30 menit, 24 jam dengan Premium).

3. **Tombol di panel informasi**
Jika fitur "Laporan" diaktifkan pada sebuah [panel informasi (`/display public`)](./display.mdx), tombol "**Laporkan anggota**" tersedia langsung di bawah panel, sehingga anggota bisa dengan cepat melaporkan seorang pengguna.

4. **Perintah slash**
Anggota juga bisa melaporkan pengguna lewat perintah **`/report`** di kanal mana pun di server.

Gunakan perintah: ```/report (member)```

Ganti `(member)` dengan pengguna yang kamu inginkan. Alasan kemudian diisi di sebuah jendela, seperti pada klik kanan di profil.

:::info
Mengaktifkan laporan juga mengaktifkan [penyimpanan pesan dalam cache](./moderation.mdx#snipe): RaidProtect menyimpan pesan di memori selama 30 menit (24 jam dengan [Premium](/id/premium)) untuk melampirkan konten yang dilaporkan ke peringatan.
:::

## 🚩 Konfigurasi laporan {#config}

Laporan masuk ke sebuah **kanal laporan**. Jika kamu tidak memilih kanal, laporan dikirim ke kanal log umummu. Semua pengaturan ada di satu layar:

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Laporan**".
4. Klik "**Aktifkan**" di sebelah kanan judul layar untuk menyalakan sistem laporan.

<Settings start="reports" />

### Mengatur kanal {#config-channel}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Laporan**".
4. Klik "**Ubah**" di samping "**Penerimaan laporan**".
5. Di jendela yang muncul, pilih kanal yang kamu inginkan (_mis. #laporan atau #reports_), atau centang "**Buatkan kanal untuk saya**" agar RaidProtect membuat kanal privat `laporan`.

Jika kamu tidak memilih kanal apa pun, atau memilih kanal log, laporan mengikuti kanal log umummu.

<SettingsModal name="reportChannel" />

### Mengatur peran notifikasi {#config-role}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Laporan**".
4. Klik "**Ubah**" di samping "**Peran notifikasi**".
5. Di jendela yang muncul, pilih peran yang kamu inginkan (_mis. @Moderator atau @Notif laporan_), atau centang salah satu "**Sebutan lain**": `@everyone`, `@here`, atau "**Buatkan peran untuk saya**" (RaidProtect membuat peran `Laporan baru`).

Tanpa peran yang diatur, yang disebut adalah `@here`.

<SettingsModal name="reportRole" />

:::warning
Kanal ini harus dikhususkan untuk moderator dan administrator agar laporan bisa ditangani dengan benar.
:::

### Pengelompokan laporan {#group}

Sakelar "**Pengelompokan**" menentukan bagaimana beberapa laporan terhadap anggota yang sama ditampilkan:

- **Aktif** *(default)*: laporan terhadap anggota yang sama dikelompokkan dalam satu peringatan.
- **Nonaktif**: setiap laporan membuat peringatannya sendiri.

Klik "**Aktifkan**" atau "**Nonaktifkan**" di samping "**Pengelompokan**" di layar Laporan.

<a id="config-notify"></a>

### Notifikasi untuk pelapor {#notify}

Tombol "**Ubah**" di samping "**Notifikasi untuk pelapor**" membuka jendela tempat kamu memilih apa yang diterima lewat DM oleh anggota yang membuat laporan setelah laporannya ditangani:

| Tingkat | Efek |
|---|---|
| **Nonaktif** | Pelapor tidak menerima notifikasi apa pun. |
| **Hanya penanganan** *(default)* | Pelapor diberi tahu bahwa laporannya sudah ditangani. |
| **Dengan hasil** | Pelapor diberi tahu apakah laporan diterima atau ditolak. |
| **Dengan moderator** | Pelapor juga diberi tahu moderator yang menangani laporan. |

Pelapor hanya menerima satu pesan per laporan, meskipun laporannya dikelompokkan dengan laporan lain.

<SettingsModal name="reportNotify" />

<a id="config-trusted-role"></a>

### Peran tepercaya <span className="badge-premium">Premium</span> {#trusted-role}

"**Peran tepercaya**" memungkinkan anggotamu yang paling bisa diandalkan bertindak seketika dalam keadaan darurat: saat anggota dengan peran ini membuat laporan, ia bisa mencentang opsi "**Tindakan pencegahan**" untuk menerapkan **timeout pencegahan selama 24 jam** kepada pengguna yang dilaporkan, sambil menunggu moderator menangani laporan itu.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Laporan**".
4. Klik "**Ubah**" di samping "**Peran tepercaya**".
5. Di jendela yang muncul, pilih perannya, atau centang "**Buatkan peran untuk saya**" (RaidProtect membuat peran `Pelapor tepercaya`). Kosongkan kolom untuk menonaktifkan peran tepercaya.

Cara kerja timeout pencegahan:

- Timeout pencegahan bersifat **senyap**: pengguna yang dilaporkan tidak menerima DM sampai moderator mengonfirmasi sanksinya.
- Alasannya adalah "**Sanksi pencegahan:**" diikuti alasan laporan.
- Jika laporan menyangkut sebuah pesan, pesan itu dihapus.
- Peringatan ditandai mendesak: mention-nya didahului "**🛑 Laporan mendesak**".
- Sanksi terkait dengan laporan: moderator yang menanganinya bisa mengonfirmasi atau membatalkannya.

:::info
Fitur ini khusus server [**Premium**](/id/premium).
:::

### Reputasi pelapor {#bad-reporters}

Tombol "**Ubah**" di samping "**Pelapor palsu**" membuka jendela "**Reputasi pelapor**", yang memungkinkan kamu bertindak terhadap anggota yang laporannya terus-menerus ditolak:

- **Ambang**: jumlah laporan yang ditolak sebelum tindakan diambil (3, 5, 6, 10, atau 15; "**Nonaktif**" secara default).
- **Rentang waktu**: periode penghitungan (7, 14, 30, 60, atau 90 hari; 30 hari secara default).
- **Tindakan** setelah ambang tercapai:
  - "**Beri tahu moderator**" *(default)*: sebuah peringatan dikirim dengan tombol "**Blokir laporan**" dan tombol sanksi (mis. "**Peringatkan pelapor**").
  - "**Blokir otomatis**": anggota tidak bisa lagi mengirim laporan.
  - "**Sanksi otomatis**": sanksi yang diatur akan diterapkan.
  - "**Blokir dan sanksi**": menggabungkan kedua tindakan sebelumnya.
- **Sanksi**: sanksi yang diterapkan kepada pelapor palsu (Peringatan secara default, Timeout, Mute, Kick, atau Ban).

<SettingsModal name="reportBad" />

:::info
Tanpa [peran Mute](./sanctions.mdx#mute) yang diatur, sanksi Mute dialihkan menjadi timeout.
:::

:::tip
Kamu juga bisa memblokir anggota dari fitur laporan secara manual kapan saja dengan [perintah `/block`](./utilities.mdx#block).
:::

## Mengelola laporan {#manage}

Setiap laporan masuk ke kanal yang diatur dalam bentuk peringatan dengan beberapa tindakan:

- **🙋 Tangani:** Klik "**Tangani**" untuk memberi tahu moderator lain bahwa kamu menangani laporan ini. Tombolnya lalu berubah menjadi "**Ditangani**".

- **✅ Selesai:** Jika laporan valid tetapi tidak perlu sanksi (masalah sudah diselesaikan dengan cara lain: teguran, pesan dihapus oleh pengirimnya, dll.), klik "**Selesai**". Laporan ditandai sebagai diterima, tanpa memberi sanksi kepada pengguna yang dilaporkan. Untuk memberi sanksi, gunakan menu "**Beri sanksi anggota ini…**" di bawah.

- **❌ Tolak:** Jika laporan tidak sah, klik "**Tolak**". Penolakan dihitung untuk [reputasi pelapor](#bad-reporters).

- **⚖️ Beri sanksi:** Menu "**Beri sanksi anggota ini…**", yang tersedia setelah laporan ditangani, memungkinkan kamu langsung menerapkan sanksi kepada pengguna yang dilaporkan, tanpa meninggalkan kanal laporan.

Jika [pengelompokan](#group) diaktifkan, laporan berikutnya terhadap anggota yang sama ditambahkan ke peringatan yang sudah ada (misalnya "**3 pesan & 1 profil dilaporkan oleh 2 pengguna**") dan tidak membuat peringatan baru.

:::note
Pastikan moderatormu memahami cara menggunakan fitur ini dan dorong anggota aktifmu untuk menggunakannya dengan bertanggung jawab!
:::

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara melaporkan anggota atau pesan?

Anggota bisa mengklik kanan sebuah pesan atau profil, memilih "Aplikasi", lalu "Laporkan Pesan" atau "Laporkan Pengguna". Ia juga bisa memakai tombol di panel informasi, atau perintah `/report (member)` di kanal mana pun: alasannya kemudian diisi di sebuah jendela.

### Ke mana laporan dikirim?

Laporan dikirim ke kanal laporan yang kamu atur, atau jika tidak ada, ke kanal log umummu. Kanal ini harus dikhususkan untuk moderator dan administrator agar laporan ditangani dengan benar.

### Peran apa yang disebut pada setiap laporan?

Peran notifikasi yang kamu atur, atau `@everyone`. Tanpa pengaturan, RaidProtect menyebut `@here`.

### Bagaimana cara membatasi laporan palsu?

Pengaturan "Pelapor palsu" bekerja terhadap anggota yang laporannya terus-menerus ditolak. Kamu menentukan ambang dan rentang waktu penghitungan, lalu sebuah tindakan: memberi tahu moderator, memblokir laporan, memberi sanksi, atau keduanya. Kamu juga bisa memblokir anggota secara manual dengan [perintah `/block`](./utilities.mdx#block).
