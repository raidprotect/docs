---
title: "Laporan Discord: biarkan anggota memberi peringatan"
heading: "Laporan: biarkan anggota memperingatkan kamu"
sidebar_label: Laporan
description: "Biarkan anggota melaporkan pesan atau profil di server Discord kamu. Moderator menerima peringatan dan menanganinya dari satu kanal."
keywords: ["pengaduan", "laporkan member", "report pesan", "panggil mod"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';
import ReportsMockup from '@site/src/components/DiscordMessage/mockups/reports';

Moderator tidak bisa membaca semua kanal server Discord kamu setiap saat, tetapi anggota melihat masalah yang lewat. Dengan **laporan** RaidProtect, mereka memberi tahu tim kamu tentang pesan atau anggota yang mencurigakan, lewat klik kanan, tombol, atau perintah `/report`. Setiap peringatan masuk ke kanal tempat moderator bisa menanganinya dan menjatuhkan sanksi.

<ReportsMockup />

<InBrief>

- <BotIcon name="Report" />**Fungsinya:** menerima di satu tempat semua yang dianggap mencurigakan oleh anggota kamu.
- <BotIcon name="ChannelText" />**Default:** peringatan masuk ke kanal log umum kamu dan menyebut `@here`.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Moderasi', 'Laporan']} />

</InBrief>

## <BotIcon name="Report" />Bagaimana cara melaporkan pesan atau anggota? {#working}

Setelah laporan [diaktifkan](#config), anggota kamu punya 4 cara. Setelah klik kanan atau perintah, sebuah jendela terbuka untuk menjelaskan alasannya.

1. **Klik kanan pada pesan:** pilih "**Aplikasi**", lalu "**Laporkan Pesan**".
2. **Klik kanan pada profil:** pilih "**Aplikasi**", lalu "**Laporkan Pengguna**".
3. **Tombol pada panel informasi:** jika fitur "Laporan" aktif di [panel `/display public`](./display.mdx), tombol "**Laporkan anggota**" tampil langsung di bawah panel.
4. **Perintah `/report`:** bisa dipakai di kanal mana pun di server.

<Command name="/report (member)" />

Ganti `(member)` dengan pengguna yang diinginkan.

### Yang bisa dilaporkan dari anggota {#content}

Untuk anggota, yang dilaporkan lewat klik kanan pada profilnya atau dengan `/report`, jendela juga menanyakan apa yang bermasalah: foto profil, nama pengguna, bio, aktivitas di kanal suara, atau aktivitas di pesan pribadi.

Jendela ini juga menawarkan "**Pesan di server**". Utas laporan lalu memuat pesan terakhir dari kanal, **termasuk pesan yang dihapus**: pesan itu ditandai dihapus, dan anggota yang dilaporkan dicetak tebal. RaidProtect menelusuri sejauh [pesan yang tersimpan di memori](./logs.md#cache): 30 menit, atau 24 jam di server <PremiumTag />.

:::info
Mengaktifkan laporan juga mengaktifkan [cache pesan](./moderation.mdx#snipe): cache inilah yang memungkinkan konten yang dilaporkan disertakan pada peringatan.
:::

## <BotIcon name="Settings" />Konfigurasi laporan {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Laporan**".
4. Klik "**Aktifkan**" di sebelah kanan judul layar untuk menyalakan sistem laporan.

Semua pengaturan di bawah ada di layar ini.

<Settings start="reports" />

### Mengatur kanal {#config-channel}

<SettingsPath to={['Moderasi', 'Laporan', 'Penerimaan laporan']} />

Klik "**Ubah**", lalu pilih kanal yang diinginkan (_misalnya: #laporan atau #reports_). Kamu juga bisa mencentang "**Buatkan kanal untuk saya**" agar RaidProtect membuat kanal privat `laporan`.

Jika kamu tidak memilih kanal apa pun, atau memilih kanal log, laporan mengikuti kanal log umummu.

<SettingsModal name="reportChannel" />

:::warning
Kanal ini harus dikhususkan untuk moderator dan administrator agar laporan bisa ditangani dengan benar.
:::

### Mengatur peran notifikasi {#config-role}

<SettingsPath to={['Moderasi', 'Laporan', 'Peran notifikasi']} />

Klik "**Ubah**", lalu pilih peran yang akan disebut (_misalnya: @Moderator atau @Notifs reports_), atau centang "**Sebutan lain**": `@everyone`, `@here`, atau "**Buatkan peran untuk saya**" (RaidProtect membuat peran `Laporan baru`).

Tanpa peran yang diatur, yang disebut adalah `@here`.

<SettingsModal name="reportRole" />

### Pengelompokan laporan {#group}

<SettingsPath to={['Moderasi', 'Laporan', 'Pengelompokan']} />

Jika beberapa laporan menyasar anggota yang sama, kamu bisa menerimanya bersama atau terpisah. Klik "**Aktifkan**" atau "**Nonaktifkan**":

- **Aktif** *(default)*: laporan dikelompokkan dalam satu peringatan. Laporan berikutnya ditambahkan ke sana, misalnya "**3 pesan & 1 profil dilaporkan oleh 2 pengguna**".
- **Nonaktif**: setiap laporan membuat peringatannya sendiri.

<a id="config-notify"></a>

### Notifikasi untuk pelapor {#notify}

<SettingsPath to={['Moderasi', 'Laporan', 'Notifikasi untuk pelapor']} />

Klik "**Ubah**" untuk memilih apa yang diterima lewat DM oleh anggota pembuat laporan setelah laporannya ditangani:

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

<SettingsPath to={['Moderasi', 'Laporan', 'Peran tepercaya']} />

<PremiumCard only compact>

"**Peran tepercaya**" memungkinkan anggota yang paling bisa diandalkan bertindak langsung saat darurat. Saat anggota dengan peran ini membuat laporan, dia bisa mencentang "**Tindakan pencegahan**": pengguna yang dilaporkan menerima **timeout pencegahan 24 jam**, sambil menunggu moderator menangani laporan.

Klik "**Ubah**", lalu pilih perannya, atau centang "**Buatkan peran untuk saya**" (RaidProtect membuat peran `Pelapor tepercaya`). Kosongkan kolom untuk menonaktifkan peran tepercaya.

Cara kerja timeout pencegahan:

- Timeout ini **senyap**: pengguna yang dilaporkan tidak menerima DM sampai moderator mengonfirmasi sanksi.
- Alasannya adalah "**Sanksi pencegahan:**" diikuti alasan laporan.
- Jika laporan menyangkut sebuah pesan, pesan itu dihapus.
- Peringatan ditandai mendesak: mention-nya didahului "**🛑 Laporan mendesak**".
- Sanksi terkait dengan laporan: moderator yang menanganinya bisa mengonfirmasi atau membatalkannya.

</PremiumCard>

### Reputasi pelapor {#bad-reporters}

<SettingsPath to={['Moderasi', 'Laporan', 'Pelapor palsu']} />

Sebagian anggota melapor secara keliru, berulang kali. Klik "**Ubah**" untuk membuka jendela "**Reputasi pelapor**" dan menentukan tindakan saat terlalu banyak laporan mereka ditolak:

| Pengaturan | Fungsi | Nilai | Default |
|---|---|---|---|
| **Ambang** | Jumlah laporan yang ditolak sebelum tindakan | 3, 5, 6, 10, atau 15 | "**Nonaktif**" |
| **Rentang waktu** | Periode perhitungan | 7, 14, 30, 60, atau 90 hari | 30 hari |
| **Tindakan** | Yang terjadi saat ambang tercapai | Lihat di bawah | "**Beri tahu moderator**" |
| **Sanksi** | Sanksi yang diterapkan pada pelapor palsu | Peringatan, Timeout, Kick, atau Ban | Peringatan |

Tindakan yang tersedia:

- "**Beri tahu moderator**": sebuah peringatan dikirim dengan tombol "**Blokir laporan**" dan tombol sanksi (misalnya: "**Beri peringatan ke pelapor**").
- "**Blokir otomatis**": anggota tidak bisa lagi mengirim laporan.
- "**Sanksi otomatis**": sanksi yang dikonfigurasi diterapkan.
- "**Blokir dan sanksi**": gabungan dua tindakan sebelumnya.

<SettingsModal name="reportBad" />

Kamu juga bisa memblokir sendiri seorang anggota dari laporan kapan saja dengan [perintah `/block`](./utilities.mdx#block).

:::info
Jika servermu punya [peran Mute](./sanctions.mdx#mute), timeout yang lebih panjang dari [ambang mute](./sanctions.mdx#mute-threshold) servermu dijalankan lewat peran itu.
:::

## <BotIcon name="Sanctions" />Menangani laporan {#manage}

Setiap laporan masuk ke kanal yang diatur dalam bentuk peringatan dengan beberapa tindakan:

- "**Tangani**" memberi tahu moderator lain bahwa kamu sedang menangani laporan ini. Tombolnya lalu menjadi "**Ditangani**".
- "**Beri sanksi anggota ini…**" adalah menu yang tersedia setelah laporan ditangani. Menu ini langsung menerapkan sanksi pada pengguna yang dilaporkan, tanpa keluar dari kanal laporan.
- "**Selesai**" menandai laporan sebagai diterima, tanpa menyanksi pengguna yang dilaporkan. Pakai jika laporan valid tetapi situasinya sudah beres: teguran, pesan dihapus oleh penulisnya…
- "**Tolak**" menyingkirkan laporan yang tidak sah. Penolakan dihitung untuk [reputasi pelapor](#bad-reporters).

:::note
Pastikan moderator kamu tahu cara memakai tindakan ini, dan dorong anggota aktif untuk melapor secara bertanggung jawab.
:::

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara melaporkan anggota atau pesan?

Anggota bisa mengklik kanan pesan atau profil, memilih "**Aplikasi**" lalu "**Laporkan Pesan**" atau "**Laporkan Pengguna**". Dia juga bisa memakai tombol di panel informasi, atau perintah `/report (anggota)` di kanal mana pun: alasannya lalu diisi di sebuah jendela.

### Bagaimana cara menambahkan tombol laporan di server Discord?

Buat [panel informasi](./display.mdx) dengan `/display public` dan aktifkan fitur "Laporan". Tombol "**Laporkan anggota**" tampil di bawah panel, di kanal pilihan kamu.

### Ke mana laporan masuk?

Laporan dikirim ke kanal laporan yang kamu atur, atau jika tidak ada, ke kanal log umummu. Kanal ini harus dikhususkan untuk moderator dan administrator agar laporan ditangani dengan benar.

### Peran apa yang disebut di setiap laporan?

Peran notifikasi yang kamu atur, atau `@everyone`. Tanpa pengaturan, RaidProtect menyebut `@here`.

### Apakah anggota yang melapor diberi tahu kelanjutannya?

Ya, secara default: dia menerima pesan pribadi saat laporannya sudah ditangani. Kamu juga bisa memberi tahu hasilnya dan nama moderator, atau tidak mengirim apa pun, lewat pengaturan [Notifikasi untuk pelapor](#notify).

### Bisakah pesan yang dihapus dari anggota yang dilaporkan dilihat?

Bisa, jika laporan menyangkut "**Pesan di server**": utas memuat pesan terakhir dari kanal, termasuk yang sudah dihapus, dalam batas 30 menit (24 jam di server [Premium](/premium)).

### Bagaimana cara membatasi laporan palsu?

Pengaturan "**Pelapor palsu**" bekerja pada anggota yang laporannya sering ditolak. Kamu menentukan ambang dan rentang perhitungan, lalu tindakan: memberi tahu moderator, memblokir laporan, menyanksi, atau keduanya. Kamu juga bisa memblokir anggota secara manual dengan [perintah `/block`](./utilities.mdx#block).

### Apakah laporan RaidProtect gratis?

Ya. Hanya [peran tepercaya](#trusted-role) dan memori pesan yang diperpanjang hingga 24 jam yang khusus untuk server [Premium](/premium).
