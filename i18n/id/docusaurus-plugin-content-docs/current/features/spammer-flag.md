---
title: Akun yang ditandai Discord
description: "RaidProtect menyanksi akun yang ditandai Discord sebagai spammer atau dengan aktivitas DM tidak biasa: karantina, kick, atau ban, begitu akun bergabung."
---

Discord menandai beberapa akun sebagai spammer, tetapi tetap membiarkannya bergabung ke server. Fitur **Akun yang ditandai Discord** dari RaidProtect, khusus server [Premium](/id/premium), menerapkan sanksi pada akun-akun ini: saat mereka bergabung, dan begitu seorang anggota yang sudah ada ditandai.

<PremiumCard only />

## ❓ Cara kerja {#working}

RaidProtect membaca tanda yang dibuat terlihat oleh Discord, tanpa permintaan tambahan. Ada dua tanda, masing-masing dengan sanksinya sendiri:

| Tanda | Artinya | Durasi |
|---|---|---|
| “**Akun ditandai sebagai spammer**” | Discord menyembunyikan pesan akun itu di balik sebuah peringatan. | Tanda bertahan sampai Discord menghapusnya. |
| “**Aktivitas DM tidak biasa**” | Akun mengirim pesan pribadi secara massal. | Discord menghapusnya sendiri, sering kali dalam beberapa jam. |

:::info Hanya beta
Tanda “**Aktivitas DM tidak biasa**” hanya tersedia di versi beta RaidProtect.
:::

## 🛠️ Pengaturan {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Akun yang ditandai Discord**”.
4. Aktifkan fitur ini, lalu pilih sanksi untuk setiap tanda.

Bertindak atas akun yang ditandai khusus untuk server Premium: tanpa Premium, layar tetap bisa dilihat, tetapi tidak ada sanksi yang diterapkan.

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

Peran RaidProtect harus **di atas** peran tertinggi anggota, dan RaidProtect harus memiliki izin yang sesuai (“**Kelola Peran**”, “**Kick Anggota**”, atau “**Ban Anggota**”). Jika tidak, sanksi tidak diterapkan.

## Pertanyaan umum {#faq}

### Kenapa anggota yang ditandai tidak disanksi?

Periksa bahwa fitur sudah aktif, server berstatus Premium, sanksinya bukan “**Tidak melakukan apa-apa**”, dan anggota itu bukan bot dan bukan bagian dari tim. Peran RaidProtect juga harus berada di atas perannya.

### Seorang anggota dikarantina, bagaimana cara melepasnya?

Bukan dengan `/unjail`: karantina berakhir saat Discord menghapus tanda. Jika kamu mengira ini kesalahan, nonaktifkan fitur ini atau ubah sanksi tandanya menjadi “**Tidak melakukan apa-apa**”.

### Apa yang terjadi jika server saya kehilangan Premium?

Tidak ada lagi sanksi yang diterapkan, dan karantina yang sedang berjalan dicabut pada pesan berikutnya atau pembaruan anggota berikutnya.
