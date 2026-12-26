---
title: "Kunci kanal Discord: /lock dan /unlock"
heading: "Kunci kanal atau kategori"
sidebar_label: Penguncian kanal
description: "Kunci kanal Discord atau satu kategori penuh dengan /lock: tak ada yang bisa menulis, selama durasi pilihanmu atau sampai /unlock."
keywords: ["larang ngetik", "kunci channel", "tutup channel", "lock", "unlock", "kunci chat"]
---

import ChannelLockMockup from '@site/src/components/DiscordMessage/mockups/channel-lock';
import Settings from '@site/src/components/DiscordMessage/mockups/v2';

{/* <ChannelLockMockup /> : disembunyikan untuk sementara */}

Perdebatan yang memanas, spam, atau pengumuman yang harus tetap terlihat? Dengan `/lock`, kamu mengunci kanal Discord: anggota masih bisa membacanya, tetapi tidak bisa menulis. Kanal dibuka lagi dengan `/unlock`, atau otomatis setelah durasi pilihanmu.

<InBrief>

- <BotIcon name="Locking" />**Gunanya:** mencegah anggota menulis di kanal atau kategori sampai suasana tenang kembali.
- <BotIcon name="Time" />**Awalnya:** kanal tetap terkunci sampai `/unlock`, kecuali kamu memberi durasi.
- <BotIcon name="SupportsCommand" />**Perintahnya:** `/lock` dan `/unlock`

</InBrief>

## <BotIcon name="Locking" />Mengunci kanal {#lock}

<Command name="/lock [#channel] [duration] [reason] [--silent]" />

RaidProtect mencabut dari peran `@everyone` izin mengirim pesan di kanal dan di utasnya.

- **`[#channel]`**: mention atau [ID](../guides/id.mdx) kanal. Tanpa kanal, kami mengunci kanal tempat kamu menjalankan perintah.
- **`[duration]`**: kanal [terbuka sendiri](#lock-duration) setelah waktu itu.
- **`[reason]`**: kenapa kanal dikunci (*bersih-bersih chat*, *pengumuman penting*…).
- **`--silent`**: tidak ada pengumuman di kanal, hanya kamu yang menerima konfirmasi.

Perintah ini menerima kanal teks, pengumuman, suara, forum, media, panggung, dan kategori, tetapi bukan utas. Satu kanal hanya bisa dikunci sekali setiap 10 menit.

:::warning
`/lock` hanya bekerja pada `@everyone`. Jika sebuah peran yang dimiliki semua orang punya izin eksplisit untuk menulis di kanal itu, anggotanya tetap bisa mengobrol: cabut izin itu darinya.

Untuk peran timmu, justru izin itu berguna: staf tetap bisa bicara saat `/lock`. [Audit](./audit.md) tidak lagi menandainya sebagai berlebihan.
:::

### Penguncian sementara {#lock-duration}

Tambahkan `[duration]`, misalnya `15m`, `1h`, atau `2d`, dan RaidProtect **membuka kunci kanal secara otomatis**. Kamu tidak perlu mengingatnya. Durasi tidak boleh melebihi durasi maksimum sebuah sanksi.

### Mengunci kategori {#lock-category}

Berikan kategori sebagai ganti kanal: semua kanalnya yang terlihat (kecuali utas) dikunci sekaligus, dan `/unlock` pada kategori membukanya bersama-sama.

Kanal yang sudah tertutup untuk menulis (peraturan, pengumuman) dibiarkan apa adanya, saat dikunci maupun dibuka. Saat penguncian sementara sebuah kategori berakhir, satu baris log menyebut kategori dan jumlah kanal yang dibuka.

## <BotIcon name="Key" />Membuka kunci kanal {#unlock}

<Command name="/unlock [#channel] [reason] [--silent]" />

RaidProtect mengembalikan ke `@everyone` izin mengirim pesan seperti sebelum dikunci. Kamu bisa memberi `[reason]` (*diskusi dibuka lagi*, *pengumuman selesai*…). Dengan `--silent`, tidak ada pengumuman di kanal.

`/lock` dan `/unlock` juga [bisa dipakai dengan prefiks](../guides/prefix.md). Untuk mengubah izin kanal, RaidProtect membutuhkan “**Kelola Kanal**” dan “**Kelola Peran**”.

## <BotIcon name="Settings" />Menampilkan gembok di nama kanal {#config}

Dengan opsi ini, `/lock` mengganti nama kanal menjadi `🔒-nama-kanal` dan `/unlock` menghapus gemboknya. Anggotamu melihat status kanal langsung di daftar. Opsi ini **nonaktif secara default**.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Utilitas**”.
3. Klik “**Aktifkan**” (atau “**Nonaktifkan**”) di samping “**Penguncian kanal**”.

<Settings start="home:utilities" />

Penggantian nama membutuhkan izin “**Kelola Kanal**”.

## Pertanyaan umum {#faq}

### Bagaimana cara mengunci kanal di Discord?

Ketik `/lock` di kanal yang mau ditutup, atau `/lock #kanal` dari kanal lain. Anggota tidak bisa menulis di sana sampai kamu menjalankan `/unlock`. Izin “**Kelola Pesan**” diperlukan.

### Bagaimana cara mengunci kanal Discord untuk sementara?

Tambahkan durasi pada perintah, misalnya `/lock #umum 1h`. RaidProtect membuka kunci kanal sendiri di akhir.

### Bisakah mengunci kanal selain yang sedang dipakai?

Bisa, tulis kanalnya sebagai argumen pertama: `/lock #umum 30m Raid sedang berlangsung`.

### Bagaimana cara mengunci beberapa kanal sekaligus?

Kelompokkan dalam satu kategori lalu kunci kategorinya dengan `/lock`: semua kanalnya yang terlihat dikunci sekaligus. Untuk membungkam seluruh server saat serangan, naikkan [DISCON](./discon.md) ke level 1.

### Kenapa sebagian anggota masih bisa menulis di kanal yang terkunci?

Penguncian hanya mencabut hak bicara dari peran `@everyone`. Peran yang punya izin eksplisit untuk menulis di kanal itu tetap memilikinya.

### Bagaimana cara menambahkan gembok ke nama kanal yang terkunci?

Di `/settings`, tab Utilitas, aktifkan “Penguncian kanal”. Opsi ini nonaktif secara default.
