---
title: Peran Tag
description: "Peran Tag dari RaidProtect otomatis memberi peran kepada anggota yang memasang tag server Discord kamu, dan menghargai keterlibatan mereka."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import TagRoleConceptMockup from '@site/src/components/DiscordMessage/mockups/tag-role-concept';

<TagRoleConceptMockup />

Peran Tag otomatis memberi peran kepada anggota yang menambahkan [tag servermu](https://support.discord.com/hc/id/articles/31444248479639) ke profil Discord mereka. Dengan memberi peran kepada anggota ini, kamu menghargai keterlibatan mereka dan mendorong mereka untuk aktif mewakili servermu. Ini cara yang sederhana tapi efektif untuk memperkuat identitas bersama, sekaligus menghargai duta paling setia di komunitasmu.

## ❓ Cara kerja Peran Tag {#working}

Cara kerjanya sederhana. Begitu seorang anggota menambahkan tag server ke profil Discord-nya, RaidProtect otomatis memberinya peran tertentu.
Jika anggota menghapus tag, perannya ikut dicabut.

Kami mendeteksi perubahan itu pada pembaruan profil anggota berikutnya (nama panggilan, avatar, banner, peran, tag...).

:::info
Jika Tag belum diaktifkan atau servermu belum memiliki fiturnya, Peran Tag tidak akan berpengaruh.
:::

## 🎖️ Pengaturan Peran Tag {#config}

Pengaturannya cukup dengan beberapa klik:
1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Utilitas**”.
3. Klik “**Atur**” di samping “**Peran Tag**”.
4. Pilih peran yang sudah ada lewat pemilih, atau klik “**Buatkan satu untuk saya**”: kami membuat peran `Tag` tanpa izin apa pun.
5. Kamu bisa menonaktifkan Peran Tag kapan saja dengan mengklik tombol “**Setel ulang**”.

Setiap perubahan pengaturan Peran Tag dicatat di log servermu.

<Settings start="tagrole" />

:::tip
Anggotamu akan mendapat peran itu saat profil mereka berikutnya berubah (Nama panggilan, Avatar, Banner, Peran, Tag...).
:::

### Perintah /tagrole {#command}

Gunakan perintah: ```/tagrole```

Perintah ini langsung membuka layar pengaturan Peran Tag, tanpa melewati `/settings`. Perintah ini khusus untuk anggota yang memiliki izin “**Kelola Peran**”.

### Peran yang ditolak {#refused-roles}

Peran Tag diberikan otomatis kepada anggota mana pun: karena itu kami menolak peran yang bisa menimbulkan masalah.

- **Peran yang sudah dipakai RaidProtect**: peran jail, peran mute, peran verifikasi captcha, atau peran otomatis.
- **Peran terkelola** oleh sebuah aplikasi atau oleh boost server: Discord melarang pemberiannya secara manual. Buat peran biasa sebagai gantinya.
- **Peran yang berada di atas peran RaidProtect**: seret peran RaidProtect ke atasnya di **Pengaturan Server > Peran**.
- **Peran yang berada di atas peran tertinggimu** (kecuali untuk pemilik server).
- **Peran dengan izin sensitif**: Administrator, Ban, Kick, Kelola Server, kanal, pesan, peran, webhook, ekspresi, acara, atau utas.

### Kotak peringatan {#warnings}

Layar pengaturan memperingatkanmu saat Peran Tag tidak bisa berfungsi:

- **Izin kurang**: RaidProtect membutuhkan izin “**Kelola Peran**”. Peringatan ⚠️ juga muncul di samping “**Peran Tag**” di tab Utilitas pada `/settings`.
- **Tag server belum aktif**: servermu belum mengaktifkan fitur [Tag Server](https://support.discord.com/hc/id/articles/31444248479639), jadi Peran Tag belum berpengaruh untuk saat ini.

Setelah diperbaiki, klik “**Segarkan**” untuk memeriksa ulang.

## 🪜 Tingkatan {#tiers}

Tingkatan memberi penghargaan kepada anggota yang terus memakai tag server: setelah waktu pemakaian pilihanmu, mereka menerima peran lain.

Untuk mengaturnya, jalankan `/tagrole` (atau buka Peran Tag di `/settings`), lalu buka baris “**Tingkatan**”.

- **Peran tag**: tingkatan pertama, diberikan begitu anggota menampilkan tag.
- **Tingkatan berikutnya**: tambahkan peran di pemilih, lalu pilih waktu pemakaiannya dengan “**Ubah waktu pemakaian**”. `0` memberi peran begitu anggota menampilkan tag. Jika tidak, tulis durasi dengan satuan `m` (menit), `h` (jam), `d` (hari), `w` (minggu), `mo` (bulan) atau `y` (tahun), hingga 1 tahun (contoh: `1h`, `7d`, `1mo`). Hapus peran dari pemilih untuk menghapus tingkatannya.
- **Tingkatan ditumpuk atau digantikan**: anggota mempertahankan setiap tingkatan yang tercapai, atau hanya yang tertinggi. Peran tag tetap dipakai dalam kedua kasus.
- **Masa tenggang**: jika anggota memasang tag lagi sebelum batas ini berakhir, dia mempertahankan perannya dan masa bergabungnya. Jika tidak, dia kehilangan semua peran tingkatan dan mulai dari nol. Pilihan: tanpa, 30 detik, 1, 5, 15, atau 30 menit, 1 jam.
- <span className="badge-premium">Premium</span> **Pengumuman tingkatan**: sebuah pesan di kanal pilihanmu yang menyebut anggota saat dia naik tingkatan. Pesan bisa dikustomisasi dengan variabel seperti `{user.mention}`, `{role.mention}`, atau `{duration}`.

| | Gratis | Premium |
|---|---|---|
| Tingkatan, selain peran tag | 1 | 4 |
| Masa tenggang | Hingga 1 menit | Hingga 1 jam |
| Pengumuman tingkatan | ❌ | ✅ |

Tingkatan di atas batas gratis tetap disimpan jika server kehilangan Premium, tetapi tidak berlaku sampai Premium kembali: layar menandai tingkatan yang terdampak.

Anggota yang sudah memiliki peran tag saat kamu mengaktifkan tingkatan menerima **30 hari masa bergabung pinjaman**: dia dianggap sudah memakai tag selama 30 hari.

Layar juga memperingatkanmu saat peran tingkatan tidak bisa diberikan: peran **dihapus** di Discord (hapus tingkatan itu), peran **dikelola oleh aplikasi** atau oleh boost server, peran **di atas peran RaidProtect**, atau izin “**Kelola Peran**” tidak ada.

### Masa bergabung anggota {#seniority}

Masa bergabung dihitung sejak RaidProtect melihat anggota memakai tag. Anggota yang meninggalkan server kehilangannya.

Tombol “**Masa bergabung anggota**” mengatur masa ini secara manual: pilih anggota dan sudah berapa lama dia menampilkan tag (`0` membuatnya mulai lagi dari sekarang). Dia menerima tingkatan yang dicapai masa itu dan kehilangan sisanya. Anggota harus menampilkan tag server.

:::info
Jika RaidProtect tidak bisa lagi memberikan peran tag (izin “**Kelola Peran**” dicabut, peran ditempatkan di atasnya atau mendapat izin moderasi), Peran Tag ditangguhkan: pengaturannya disimpan, layar dan lognya menjelaskan alasannya, dan berjalan lagi sendiri setelah masalahnya diperbaiki. Jika peran dihapus, pilih peran lain. Tingkatan yang dihapus tetap ada pada anggota yang sudah memilikinya: lepas perannya dari Discord jika perlu.
:::

## Pertanyaan umum {#faq}

### Kenapa anggota yang memakai tag belum mendapat perannya?

Kami mendeteksi tag pada pembaruan profil anggota berikutnya. Selama dia tidak mengubah apa pun (nama panggilan, avatar, peran, tag...), peran belum diberikan. Tim dukungan bisa menjalankan sinkronisasi penuh jika perlu.

### Kenapa peranku ditolak?

Peran Tag tidak boleh berupa peran yang sudah dipakai RaidProtect, peran yang dikelola aplikasi, peran yang berada di atas RaidProtect atau di atas dirimu, ataupun peran dengan izin sensitif. Di bawah pesan error, tombol “**Cabut izin ini**” mencabut izin tersebut dari peran untukmu: kamu butuh izin **Kelola Peran** dan peran yang lebih tinggi daripada peran itu, dan kamu tidak bisa mencabut izin yang tidak kamu miliki sendiri. RaidProtect juga harus bisa mengubah peran tersebut.

### Bagaimana tingkatan Peran Tag bekerja?

Peran tag adalah tingkatan pertama. Setiap peran berikutnya diberikan setelah waktu pemakaian tag yang kamu pilih, hingga 1 tahun. Jika anggota melepas tag lalu memasangnya lagi sebelum masa tenggang berakhir, dia mempertahankan perannya dan masa bergabungnya; jika tidak, dia mulai dari nol. Server gratis mendapat 1 tingkatan selain peran tag dan masa tenggang paling lama 1 menit, server Premium 4 tingkatan dan 1 jam. Lihat [Tingkatan](#tiers).

### Siapa yang bisa mengatur Peran Tag?

Administrator lewat `/settings`, dan anggota yang memiliki izin “Kelola Peran” dengan perintah `/tagrole`.
