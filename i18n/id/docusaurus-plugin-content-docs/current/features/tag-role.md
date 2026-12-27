---
title: "Peran tag Discord: beri hadiah bagi pemakai tag server"
heading: "Peran tag: beri hadiah bagi pemakai tag kamu"
sidebar_label: Peran Tag
description: "Beri peran otomatis kepada anggota yang memakai tag server Discord kamu, lalu peran lain bagi yang memakainya dalam waktu lama."
keywords: ["tag server", "lencana server", "pakai tag", "role tag", "hadiah"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

Anggota yang menampilkan [tag server kamu](https://support.discord.com/hc/id/articles/31444248479639) di profil Discord mewakili komunitasmu. **Peran Tag** RaidProtect memberinya peran secara otomatis sebagai balasan. Dengan begitu kamu berterima kasih kepada anggota paling setia, dan [mengajak yang lain melakukan hal yang sama](https://dfr.gg/blog/2025/05/09/revolution-boosts-tags-serveur-publics#tags).

<TagRoleConceptMockup />

<InBrief>

- <BotIcon name="TagWhite" />**Fungsinya:** memberi peran kepada anggota yang memakai tag server, dan melepasnya dari yang melepas tag.
- <BotIcon name="Settings" />**Tempat mengaturnya:** `/tagrole`, atau <SettingsPath to={['Utilitas', 'Peran Tag']} />

</InBrief>

## <BotIcon name="TagWhite" />Bagaimana cara kerja Peran Tag? {#working}

Saat anggota menambahkan tag server ke profil Discord-nya, RaidProtect memberinya peran yang kamu pilih. Jika dia melepas tag, perannya dilepas.

Kami melihat perubahan itu pada pembaruan profil anggota berikutnya: nama panggilan, avatar, banner, peran, tag… Anggota yang sudah memakai tag sebelum kamu mengaturnya akan menerima peran pada perubahan profilnya berikutnya.

Peran Tag tidak berpengaruh jika server kamu belum punya fitur Tag dari Discord, atau jika fitur itu belum diaktifkan.

## <BotIcon name="Settings" />Mengatur Peran Tag {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Utilitas**”.
3. Klik “**Atur**” di samping “**Peran Tag**”.
4. Pilih peran yang sudah ada lewat pemilih, atau klik “**Buatkan satu untuk saya**”: kami membuat peran `Tag` tanpa izin apa pun.

Untuk menonaktifkan Peran Tag, klik “**Setel ulang**”. Setiap perubahan konfigurasi dicatat di log server kamu.

<Settings start="tagrole" />

### Perintah /tagrole {#command}

<Command name="/tagrole" />

Perintah ini langsung membuka layar konfigurasi Peran Tag, tanpa lewat `/settings`.

### Peran yang ditolak {#refused-roles}

Peran Tag diberikan otomatis kepada anggota mana pun: karena itu kami menolak peran yang bisa menimbulkan masalah.

- **Peran yang sudah dipakai RaidProtect**: peran jail, peran mute, peran verifikasi captcha, atau peran otomatis.
- **Peran terkelola** oleh sebuah aplikasi atau oleh boost server: Discord melarang pemberiannya secara manual. Buat peran biasa sebagai gantinya.
- **Peran yang berada di atas peran RaidProtect**: seret peran RaidProtect ke atasnya di **Pengaturan Server > Peran**.
- **Peran yang berada di atas peran tertinggimu** (kecuali untuk pemilik server).
- **Peran dengan [izin sensitif](/learn/discord-permissions)**: Administrator, Ban, Kick, Kelola Server, kanal, pesan, peran, webhook, ekspresi, acara, atau utas. Tombol “**Cabut izin ini**”, di bawah pesan kesalahan, mencabutnya untuk kamu.

### Kotak peringatan {#warnings}

Layar pengaturan memperingatkanmu saat Peran Tag tidak bisa berfungsi:

- **Izin kurang**: RaidProtect membutuhkan izin “**Kelola Peran**”. Peringatan ⚠️ juga muncul di samping “**Peran Tag**” di tab Utilitas pada `/settings`.
- **Tag server belum aktif**: servermu belum mengaktifkan fitur [Tag Server](https://support.discord.com/hc/id/articles/31444248479639), jadi Peran Tag belum berpengaruh untuk saat ini.

Setelah diperbaiki, klik “**Segarkan**” untuk memeriksa ulang.

### Saat Peran Tag ditangguhkan {#suspended}

Jika RaidProtect tidak bisa lagi memberikan peran tag (izin “**Kelola Peran**” dicabut, peran ditempatkan di atas peran RaidProtect atau mendapat izin moderasi), Peran Tag ditangguhkan. Pengaturannya tetap tersimpan, layar dan log kamu menjelaskan alasannya, dan Peran Tag berjalan lagi sendiri setelah masalahnya diperbaiki. Jika peran sudah dihapus, pilih peran lain.

## <BotIcon name="TrendingUp" />Tingkatan {#tiers}

Tingkatan memberi hadiah bagi anggota yang terus memakai tag server: setelah lama pemakaian pilihan kamu, mereka menerima peran lain.

Untuk mengaturnya, jalankan `/tagrole` (atau buka Peran Tag di `/settings`), lalu buka baris “**Tingkat**”.

- **Peran tag**: tingkatan pertama, diberikan begitu anggota menampilkan tag.
- **Tingkat berikutnya**: tambahkan peran di pemilih, lalu pilih lama pemakaiannya dengan “**Ubah lama pemakaian**”. `0` memberi peran begitu anggota menampilkan tag. Jika tidak, tulis durasi dengan satuan `m` (menit), `h` (jam), `d` (hari), `w` (minggu), `mo` (bulan), atau `y` (tahun), hingga 1 tahun (contoh: `1h`, `7d`, `1mo`). Lepas sebuah peran dari pemilih untuk menghapus tingkatannya.
- **Tingkat bertumpuk atau menggantikan**: anggota mempertahankan setiap tingkatan yang dicapai, atau hanya yang tertinggi. Peran tag tetap dipakai di kedua kasus.
- **Masa tenggang**: jika anggota memasang tag lagi sebelum batas ini berakhir, dia mempertahankan perannya dan lama pemakaiannya. Jika tidak, dia kehilangan semua peran tingkatan dan mulai dari nol. Pilihan: tidak ada, 30 detik, 1, 5, 15, atau 30 menit, 1 jam.
- **Pengumuman tingkat** <PremiumTag />: sebuah pesan di kanal pilihan kamu, yang menyebut anggota saat dia naik tingkatan. Pesan bisa disesuaikan dengan variabel seperti `{user.mention}`, `{role.mention}`, atau `{duration}`.

| | Gratis | <PremiumTag /> |
|---|---|---|
| Tingkatan, selain peran tag | 1 | 4 |
| Masa tenggang | Hingga 1 menit | Hingga 1 jam |
| Pengumuman tingkat | Tidak | Ya |

Tingkatan di luar batas gratis tetap tersimpan jika server kehilangan Premium, tetapi tidak berlaku lagi sampai Premium kembali: layar menandai tingkatan yang terkait.

Tingkatan yang dihapus tetap ada pada anggota yang sudah memilikinya: lepas perannya dari Discord jika perlu.

Anggota yang sudah punya peran tag saat kamu mengaktifkan tingkatan menerima **30 hari lama pemakaian pinjaman**: dia dianggap sudah memakai tag selama 30 hari.

Layar juga memperingatkan kamu saat peran tingkatan tidak bisa diberikan: peran yang **dihapus** di Discord (hapus tingkatan itu), peran yang **dikelola aplikasi** atau oleh boost server, peran yang **berada di atas peran RaidProtect**, atau izin “**Kelola Peran**” yang hilang.

### Lama pemakaian anggota {#seniority}

Lama pemakaian dihitung sejak RaidProtect melihat anggota memakai tag. Anggota yang meninggalkan server kehilangannya.

Tombol “**Lama pemakaian anggota**” mengatur lama pemakaian ini secara manual: pilih anggotanya dan sudah berapa lama dia menampilkan tag (`0` membuatnya mulai lagi dari sekarang). Dia menerima tingkatan yang dicapai oleh lama pemakaian itu dan kehilangan yang lain. Anggota harus menampilkan tag server.

## Pertanyaan umum {#faq}

### Bagaimana cara memberi peran kepada anggota yang memakai tag server Discord saya?

Jalankan `/tagrole`, lalu pilih peran yang sudah ada atau klik “**Buatkan satu untuk saya**”. RaidProtect lalu memberikan peran ini kepada setiap anggota yang menampilkan tag server, dan melepasnya dari yang melepas tag.

### Apa yang terjadi jika anggota melepas tag?

Dia kehilangan peran. Dengan masa tenggang, dia mempertahankan perannya dan lama pemakaiannya jika memasang tag lagi sebelum batas berakhir. Jika tidak, dia mulai dari nol.

### Apakah Peran Tag gratis?

Ya, dengan 1 tingkatan selain peran tag dan masa tenggang hingga 1 menit. [Premium](/premium) naik menjadi 4 tingkatan dan 1 jam, serta menambahkan pengumuman tingkat di sebuah kanal.

### Kenapa anggota yang memakai tag belum mendapat perannya?

Kami mendeteksi tag pada pembaruan profil anggota berikutnya. Selama dia tidak mengubah apa pun (nama panggilan, avatar, peran, tag...), peran belum diberikan. Tim dukungan bisa menjalankan sinkronisasi penuh jika perlu.

### Kenapa peranku ditolak?

Peran Tag tidak boleh berupa peran yang sudah dipakai RaidProtect, peran yang dikelola aplikasi, peran yang berada di atas RaidProtect atau di atas kamu, maupun peran dengan izin sensitif. Di bawah pesan kesalahan, tombol “**Cabut izin ini**” mencabutnya dari peran untuk kamu: kamu membutuhkan izin **Kelola Peran** dan peran yang lebih tinggi darinya, dan kamu tidak bisa mencabut izin yang tidak kamu miliki sendiri. RaidProtect juga harus bisa mengubah peran itu.

### Bagaimana tingkatan Peran Tag bekerja?

Peran tag adalah tingkatan pertama. Setiap peran berikutnya diberikan setelah waktu pemakaian tag yang kamu pilih, hingga 1 tahun. Jika anggota melepas tag lalu memasangnya lagi sebelum masa tenggang berakhir, dia mempertahankan perannya dan lama pemakaiannya; jika tidak, dia mulai dari nol. Server gratis mendapat 1 tingkatan selain peran tag dan masa tenggang paling lama 1 menit, server Premium 4 tingkatan dan 1 jam. Lihat [Tingkatan](#tiers).

### Siapa yang bisa mengatur Peran Tag?

Administrator lewat `/settings`, dan anggota yang memiliki izin “Kelola Peran” dengan perintah `/tagrole`.
