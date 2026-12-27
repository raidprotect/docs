---
title: "Undangan Discord: pelacakan, batas, dan pembersihan"
heading: "Undangan: lacak, buat, dan rapikan"
sidebar_label: Undangan
description: "Lihat siapa yang mengundang anggota ke server Discord-mu, buat undangan khusus, dan tetap di bawah batas 1.000 dengan perintah /invites."
keywords: ["siapa yang invite", "link invite", "pembuat invite", "hitung invite", "invite tracker"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Server Discord tidak bisa memiliki lebih dari **1.000 undangan**: begitu batas ini tercapai, tidak ada yang bisa membuat undangan lagi, baik anggota maupun mitramu. Perintah `/invites` dari RaidProtect menunjukkan posisi servermu, siapa yang membuat undangan, dan undangan mana yang benar-benar dipakai. Perintah ini juga membuat undangan dengan pengaturan yang tidak ada di antarmuka Discord.

<InBrief>

- <BotIcon name="Invite" />**Kegunaan:** melacak undangan server, membuat undangan khusus, dan menghapus yang tidak terpakai.
- <BotIcon name="Settings" />**Perintahnya:** `/invites`

</InBrief>

<Command name="/invites" />

Hanya kamu yang melihat balasannya, dan tidak ada yang disebut di dalamnya. RaidProtect juga membutuhkan izin **Kelola Server** untuk membaca undangan.

## <BotIcon name="Activity" />Statistik undangan {#stats}

Panel "**Undangan server**" menampilkan jumlah undangan server dari 1.000. Saat server mendekati batas, atau sudah mencapainya, sebuah kotak memberi tahu dan mengingatkan untuk menghapus undangan yang tidak terpakai di Pengaturan Server > Undangan.

<Settings start="invites" />

Di bawahnya, bagian "**Statistik**" merinci:

| Statistik | Yang ditunjukkan |
|---|---|
| "**Masa berlaku**" | Persentase undangan tanpa kedaluwarsa dalam bentuk meteran, jumlah undangan dengan dan tanpa kedaluwarsa, dan berapa yang kedaluwarsa dalam 24 jam. |
| "**Penggunaan**" | Persentase undangan yang sudah dipakai dalam bentuk meteran, total penggunaan, dan jumlah undangan yang tidak pernah dipakai. |
| "**Paling sering dipakai**" | 3 undangan yang paling sering dipakai, beserta jumlah penggunaan dan pembuatnya. URL kustom muncul di sana begitu sudah dipakai setidaknya sekali. |
| "**Pembuat teratas**" | 3 anggota yang mendatangkan paling banyak orang. Setiap baris memberi dua angka: yang tebal adalah angka peringkat, yang di dalam kurung adalah angka lainnya. Tombol di samping judul mengurutkan menurut "**Menurut orang diundang**" *(default, jumlah penggunaan dari undangan mereka)* atau "**Menurut undangan**" yang dibuat. |

### Grafik 15 hari {#chart}

Sebuah grafik menunjukkan undangan yang dibuat setiap hari selama 15 hari terakhir, dengan total, periode, dan hari puncaknya. Datanya dibaca dari log audit Discord, jadi undangan yang sudah dihapus juga dihitung. Tanpa izin **Lihat Log Audit**, RaidProtect hanya melihat undangan yang masih aktif, dan grafik menyebutkannya.

:::tip
Banyak undangan tanpa kedaluwarsa yang tidak pernah dipakai? Merekalah yang memenuhi batas. Hapus di Pengaturan Server > Undangan, lalu buat undangan yang kedaluwarsa. [Batas otomatis](#auto-limit) <PremiumTag /> mengurusnya untukmu.
:::

## <BotIcon name="Invite" />Membuat undangan {#create}

Tombol “**Buat undangan**” di samping judul panel membuka sebuah editor. Atur undangan lewat menunya, lalu klik “**Buat**”. Tombol ini diredupkan saat server sudah mencapai 1.000 undangan.

Kamu membutuhkan izin **Buat Undangan** di kanal yang dipilih, dan RaidProtect juga membutuhkannya.

| Pengaturan | Pilihan |
|---|---|
| "**Kanal**" | Kanal tujuan para tamu: teks, pengumuman, suara, panggung, forum, atau media. |
| "**Kedaluwarsa**" | 30 menit, 1 jam, 6 jam, 12 jam, 1 hari, 7 hari *(default)* atau Tidak pernah, atau "**Kustom**": durasi dari 1 menit sampai 7 hari, misalnya `2h30m` atau `3d`. |
| "**Jumlah penggunaan maks**" | Tanpa batas *(default)*, 1, 5, 10, 25, 50, atau 100 penggunaan, atau "**Kustom**": angka dari 1 sampai 100. |
| "**Peran yang diberikan saat bergabung**" | Peran yang diterima anggota yang bergabung lewat undangan ini. |
| "**Keanggotaan sementara**" | Kalau aktif, anggota yang masuk lewat undangan ini dikeluarkan saat ia terputus, kecuali kalau ia sudah menerima peran. |
| "**Daftar pengguna**" | Opsional: hanya pengguna ini yang bisa memakai undangan. Daftar diisi saat kamu mengklik "**Buat**". |

**Daftar pengguna:** di jendela yang terbuka saat pembuatan, tempel [ID](../guides/id.mdx) yang dipisahkan koma, atau lampirkan file `.csv` atau `.txt` dengan satu ID per baris, bahkan untuk pengguna yang tidak ada di server. Biarkan kosong agar semua orang bisa memakainya. Discord menerapkan daftar ini di latar belakang: mungkin perlu beberapa saat sampai berlaku.

Setelah undangan dibuat, RaidProtect merangkum pengaturannya: kanal, kedaluwarsa, penggunaan, peran, dan daftar pengguna.

:::warning Peran ditolak
Undangan tidak pernah memberikan peran yang memiliki [izin sensitif](/learn/discord-permissions) (administrator, pengelolaan, moderasi...), bahkan kalau pemilik server yang membuatnya: [audit keamanan](./audit.md) akan langsung menandai undangan seperti itu. Editor menolak peran tersebut dan menyebutkan izin yang bermasalah.
:::

## <BotIcon name="Filter" />Batas otomatis <span className="badge-premium">Premium</span> {#auto-limit}

<PremiumCard only compact>

Batas otomatis menjaga server tetap di bawah 1.000 undangan Discord. Anggota yang ingin mengajak teman ke kanal suaranya, timmu, atau mitramu tetap bisa membuat undangan, tanpa ada yang perlu membersihkan.

Di panel `/invites`, pilih batasnya di pemilih bagian "**Batas otomatis**": "**Nonaktif**" *(default)*, maksimal 999, 990, atau 950 undangan.

Di atas batas, setiap undangan baru menghapus satu undangan lama, entah dibuat dengan `/invites`, dari Discord, atau oleh bot lain:

- **Yang paling lama dan paling jarang dipakai dihapus lebih dulu.** Undangan berusia 300 hari yang tidak pernah dipakai dihapus jauh sebelum undangan seusia yang sudah dipakai 50 kali.
- **Tidak pernah dihapus:** URL kustom, undangan berusia kurang dari sehari, undangan RaidProtect untuk servermu, dan undangan yang baru saja dibuat.

Setiap penghapusan dicatat di log audit Discord. Kalau kamu punya kanal [log](./logs.md) server, RaidProtect merangkum setiap proses di sana: undangan yang dihapus, dan berapa yang tersisa di atas batas karena tidak ada undangan yang cukup lama.

Server sudah melewati batas yang dipilih? Panel menunjukkannya: pada pembuatan berikutnya, RaidProtect akan menghapus undangan yang paling lama dan paling jarang dipakai untuk kembali ke batas. Tanpa izin **Kelola Server**, bot tidak bisa menghapus undangan apa pun, dan panel menyebutkannya.

</PremiumCard>

## <BotIcon name="AntispamWhite" />Anti-spam undangan {#antispam}

Seorang anggota membuat banyak undangan dalam waktu singkat? Anti-spam bisa menanganinya. Pengaturannya dibuka dari `/invites` atau dari anti-spam di `/settings`.

<FeatureCard icon="AntispamWhite" to="/docs/features/anti-spam#invites">

Anggota yang membuat terlalu banyak undangan dalam waktu singkat disanksi, dan undangan yang baru ia buat berturut-turut dihapus.

</FeatureCard>

## <BotIcon name="Trash" />Prune undangan <span className="badge-experiment">Eksperimen</span> {#prune}

Prune adalah pembersihan undangan secara besar-besaran. Fitur ini sedang diuji di beberapa server. Tombol “**Prune**” di bawah panel menghapus sekaligus undangan yang memenuhi **semua** kondisi yang dipilih:

| Kondisi | Yang dipilih |
|---|---|
| "**Pembuat undangan**" | "**Sudah keluar dari server**", "**Tanpa peran apa pun**", atau "**Tanpa peran apa pun dari daftar**": pilih lalu perannya. Secara default, "**Siapa pun pembuatnya**". |
| "**Kanal undangan**" | Hanya undangan ke kanal ini. |
| "**Tidak pernah dipakai**" | Undangan yang belum pernah dipakai. |
| "**Tanpa kedaluwarsa**" | Undangan yang tidak pernah kedaluwarsa. |
| "**Keanggotaan sementara**" | Undangan dengan keanggotaan sementara. |
| "**Usia dan penggunaan**" | Undangan yang lebih lama dari sekian hari, atau dipakai lebih dari sekian kali. |

"**Pratinjau**" menghitung undangan yang terkena dan menampilkan beberapa di antaranya, beserta pembuat, penggunaan, dan kanalnya. Tidak ada yang dihapus sebelum kamu mengklik "**Hapus N undangan**". Penghapusan terus berjalan meski kamu menutup pesannya: ringkasannya datang di pesan dan di log server. URL kustom tidak pernah dihapus.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Frekuensi | Satu prune per minggu | Satu prune per hari |
| Undangan per prune | Maksimal 100: yang paling jarang dipakai, lalu yang paling lama | Tanpa batas |

## Pertanyaan yang sering diajukan {#faq}

### Berapa banyak undangan yang bisa dimiliki server Discord?

Maksimal 1.000. Jalankan `/invites` untuk melihat jumlah undangan servermu dan berapa yang tidak pernah dipakai.

### Bagaimana cara tahu siapa yang paling banyak mengundang orang di server Discord?

Jalankan `/invites` dan lihat “**Pembuat teratas**”: bagian ini menampilkan 3 anggota yang mendatangkan paling banyak orang. Kamu juga bisa mengurutkannya menurut jumlah undangan yang dibuat.

### Bagaimana cara membuat undangan Discord yang memberi peran?

Di `/invites`, klik “**Buat undangan**”, pilih peran di “**Peran yang diberikan saat bergabung**”, lalu klik “**Buat**”. Peran yang memiliki izin sensitif ditolak.

### Bagaimana cara menghapus undangan Discord yang tidak berguna?

Secara manual, di Pengaturan Server > Undangan. Dengan [Premium](/premium), [batas otomatis](#auto-limit) menghapus yang paling lama dan paling jarang dipakai saat server melewati jumlah yang dipilih.

### Apa yang terjadi saat server mencapai 1.000 undangan?

Discord menolak undangan baru apa pun: anggotamu, timmu, maupun mitramu tidak bisa lagi membuatnya sampai kamu menghapus beberapa. `/invites` memperingatkanmu saat batas mendekat. Hapus undangan yang tidak terpakai di Pengaturan Server > Undangan, atau aktifkan [batas otomatis](#auto-limit) agar tidak pernah mencapainya lagi.

### Mengapa grafik tidak menampilkan undangan yang sudah dihapus?

RaidProtect membacanya dari log audit Discord, yang membutuhkan izin **Lihat Log Audit**. Tanpa izin itu, hanya undangan yang masih aktif yang dihitung.

### Bisakah undangan dikhususkan untuk orang tertentu?

Bisa: saat membuatnya, isi daftar pengguna dengan ID mereka, atau lampirkan file. Hanya pengguna itu yang bisa bergabung dengan undangan ini.

### Apakah undangan milik anggota yang di-ban tetap aktif?

Ya, selama tidak ada yang menghapusnya: undangan itu terus mendatangkan orang. RaidProtect bisa [menghapus undangan anggota yang disanksi](./sanctions.mdx#delete-invites), atas permintaan atau, di Premium, setelah setiap sanksi yang kamu pilih.

### Bagaimana cara memeriksa undangan dari server lain?

Gunakan [`/inviteinfo`](./utilities.mdx#inviteinfo): perintah ini menganalisis undangan sebelum kamu mengkliknya.
