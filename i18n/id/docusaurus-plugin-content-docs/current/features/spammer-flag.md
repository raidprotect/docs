---
title: "Akun spammer Discord: blokir saat bergabung"
heading: "Blokir akun yang ditandai Discord"
sidebar_label: Akun yang ditandai Discord
description: "Karantina, kick, atau ban akun yang ditandai Discord sebagai spammer, begitu mereka bergabung ke server Discord kamu."
keywords: ["akun mencurigakan", "spammer", "lencana spammer", "akun ditandai"]
---

Discord menandai sebagian akun sebagai spammer, tetapi tetap membiarkan mereka bergabung ke server. Dengan fitur **Akun yang ditandai Discord**, RaidProtect menjatuhkan sanksi pada akun-akun ini: saat mereka bergabung, dan begitu seorang anggota yang sudah ada ditandai.

<PremiumCard only />

<InBrief>

- <BotIcon name="Warning" />**Fungsinya:** menyingkirkan akun spammer yang sudah dikenal Discord sebelum mengganggu anggotamu.
- <BotIcon name="Sanctions" />**Secara default:** setelah fitur diaktifkan, akun yang ditandai dikarantina.
- <BotIcon name="Settings" />**Pengaturannya di:** <SettingsPath to={['Kedatangan', 'Akun yang ditandai Discord']} />

</InBrief>

## <BotIcon name="Warning" />Bagaimana RaidProtect mengenali akun yang ditandai? {#working}

Discord sendiri yang memasang tanda pada akun-akun ini. RaidProtect membaca tanda yang diperlihatkan Discord, tanpa permintaan tambahan. Ada dua jenis, dan kamu memilih sanksi untuk masing-masing:

| Tanda | Artinya | Durasi |
|---|---|---|
| “**Akun ditandai sebagai spammer**” | Discord menyembunyikan pesan akun itu di balik sebuah peringatan. | Tanda bertahan sampai Discord menghapusnya. |
| “**Aktivitas DM tidak wajar**” | Akun mengirim pesan pribadi secara massal. | Discord menghapusnya sendiri, sering kali dalam beberapa jam. |

<ExperimentCard title="Aktivitas DM tidak wajar">

Tanda ini masih eksperimen, hanya tersedia di versi beta RaidProtect.

</ExperimentCard>

## <BotIcon name="Settings" />Mengatur sanksi {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Akun yang ditandai Discord**”.
4. Aktifkan fitur ini, lalu pilih sanksi untuk setiap tanda.

Tanpa Premium, layar ini tetap bisa dilihat, tetapi tidak ada sanksi yang diterapkan.

### Sanksi {#actions}

| Sanksi | Efek |
|---|---|
| “**Tidak melakukan apa-apa**” | Tanda diabaikan. |
| “**Karantina**”, default | Anggota menerima [peran jail](./sanctions.mdx#jail). Karantina dicabut saat Discord menghapus tanda. |
| “**Kick**” | Anggota di-kick, dan di-kick lagi saat kembali jika masih ditandai. |
| “**Ban**” | Permanen untuk tanda akun spammer; untuk aktivitas DM, sampai tandanya berakhir. |

- **Karantina memerlukan peran jail** yang dikonfigurasi di tab “**Moderasi**” > “**Sanksi**”. Tanpa itu, RaidProtect menolak mengaktifkannya dan memberi tahu kamu.
- **`/unjail` tidak mencabut karantina**: karantina berakhir saat Discord menghapus tanda, atau saat kamu menonaktifkan fitur ini.
- **Dua tanda sekaligus**: sanksi yang lebih berat dari keduanya yang berlaku.

Sanksi muncul di [`/sanctions`](./sanctions.mdx#search) dengan moderator “**Tanda Discord**”.

### Siapa yang tidak pernah disasar {#exempt}

- **bot**;
- **tim**: anggota yang memiliki izin “**Kelola Server**” atau “**Kelola Pesan**” (administrator juga tercakup).

### Izin yang dibutuhkan {#permissions}

Peran RaidProtect harus berada **di atas** peran tertinggi anggota, dan RaidProtect harus punya izin yang sesuai dengan sanksinya. Jika tidak, sanksi tidak diterapkan.

| Sanksi | Izin RaidProtect |
|---|---|
| Karantina | “**Kelola Peran**” |
| Kick | “**Kick Anggota**” |
| Ban | “**Ban Anggota**” |

## Pertanyaan umum {#faq}

### Bagaimana cara memblokir akun spammer di Discord?

Dengan server [Premium](/premium), aktifkan “**Akun yang ditandai Discord**” di tab “**Kedatangan**” pada `/settings`, lalu pilih karantina, kick, atau ban. Sanksi diterapkan begitu akun bergabung. Untuk anggota yang spam tanpa ditandai Discord, gunakan [anti-spam](./anti-spam.mdx).

### Kenapa Discord menandai akun sebagai spammer?

Discord yang memutuskannya, bukan RaidProtect. Pesan akun yang ditandai spammer disembunyikan di balik peringatan. Tanda “**Aktivitas DM tidak wajar**” menyasar akun yang mengirim pesan pribadi secara massal.

### Bisakah RaidProtect mencabut tanda spam?

Tidak, hanya Discord yang bisa mencabutnya. RaidProtect mencabut karantina saat tandanya hilang.

### Kenapa anggota yang ditandai tidak disanksi?

Periksa bahwa fitur sudah aktif, server berstatus Premium, sanksinya bukan “**Tidak melakukan apa-apa**”, dan anggota itu bukan bot dan bukan bagian dari tim. Peran RaidProtect juga harus berada di atas perannya.

### Seorang anggota dikarantina, bagaimana cara melepasnya?

Bukan dengan `/unjail`: karantina berakhir saat Discord menghapus tanda. Jika kamu mengira ini kesalahan, nonaktifkan fitur ini atau ubah sanksi tandanya menjadi “**Tidak melakukan apa-apa**”.

### Apa yang terjadi jika server saya kehilangan Premium?

Tidak ada lagi sanksi yang diterapkan, dan karantina yang sedang berjalan dicabut pada pesan berikutnya atau pembaruan anggota berikutnya.
