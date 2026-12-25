---
title: "Cara mengaktifkan Komunitas di server Discord"
sidebar_label: Mengaktifkan Komunitas
description: "Aktifkan Komunitas di server Discord kamu dalam empat langkah, untuk membuka penutupan DM dan pemblokiran undangan RaidProtect."
keywords: ["server komunitas", "aktifkan komunitas", "fitur community", "server community"]
---

Komunitas adalah mode Discord yang membuka pengaturan keamanan tambahan di servermu. Beberapa perlindungan RaidProtect bergantung padanya. Panduan ini menunjukkan cara mengaktifkannya.

Komunitas dibutuhkan untuk:
- [Penutupan DM](../features/dm-lock.mdx);
- [mode raid](../features/raid-mode.md) dan [Join lock](../features/join-lock.mdx), **hanya** dengan tindakan saat raid “**Blokir undangan**” (pengaturan default).

[Captcha](../features/captcha.md) dan tindakan mode raid lainnya (“**Kick pendatang baru**”, “**Kirim ke captcha**”, “**Captcha dibekukan saat raid**”) berfungsi tanpa Komunitas.

## <BotIcon name="ServerOwner" />Sebelum mulai {#requirement}

Kamu harus menjadi administrator server Discord.

## <BotIcon name="Succeed" />Mengaktifkan Komunitas {#steps}

1. **Buka pengaturan server kamu.** Klik nama server di kiri atas, lalu “**Pengaturan Server**”.

2. **Buka tab “Aktifkan Komunitas”** di bilah samping, lalu klik “**Mulai**”. Jika tab itu bernama “**Ikhtisar Komunitas**”, Komunitas sudah aktif: kamu tidak perlu melakukan apa-apa.

   ![Tangkapan layar pengaktifan Komunitas Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

3. **Ikuti wizard Discord**:
   - aktifkan verifikasi email untuk semua anggota;
   - aktifkan filter konten eksplisit;
   - pilih kanal aturan dan kanal pengumuman;
   - setujui pedoman penggunaan server komunitas.

4. **Klik “Selesaikan pengaturan”.** Lencana “Komunitas” lalu muncul di servermu.

## <BotIcon name="Settings" />Mengaktifkan perlindungan RaidProtect {#use}

Komunitas sudah aktif? Sekarang atur perlindungan yang membutuhkannya, dengan [perintah `/settings`](../setup.md#settings):

- **[Penutupan DM](../features/dm-lock.mdx)**: <SettingsPath to={['Perlindungan', 'Penutupan DM']} />, tombol “**Ubah**”.
- **[Mode raid](../features/raid-mode.md#config)**: <SettingsPath to={['Kedatangan', 'Auto RaidMode']} />, tombol “**Atur**”.

Jika sebuah kotak info meminta kamu mengaktifkan Komunitas, klik “**Segarkan**”: kotak itu hilang setelah Komunitas aktif.

## Pertanyaan umum {#faq}

### Apakah mengaktifkan Komunitas membuat server Discord menjadi publik?

Tidak. Discord menyebutkannya di halaman pengaktifan: Komunitas tidak membuat servermu muncul di pencarian Penemuan Server.

### Bisakah RaidProtect dipakai tanpa mengaktifkan Komunitas?

Bisa. [Captcha](../features/captcha.md) berfungsi tanpanya, begitu juga [mode raid](../features/raid-mode.md#action), jika kamu memilih tindakan selain “**Blokir undangan**”. [Penutupan DM](../features/dm-lock.mdx) tetap selalu membutuhkan Komunitas.
