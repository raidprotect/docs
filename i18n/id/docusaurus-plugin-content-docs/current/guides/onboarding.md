---
title: "Onboarding Discord dan captcha: cara membuatnya bekerja bersama"
sidebar_label: Onboarding dan Captcha
description: "Kanal verifikasi tidak terlihat oleh anggota baru? Atur Onboarding Discord agar mereka bisa melewati captcha."
keywords: ["onboarding", "pertanyaan sambutan", "channel default", "layar selamat datang"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

**Onboarding** Discord menentukan kanal yang dilihat anggota baru. Jika `#verifikasi` tidak termasuk di dalamnya, mereka tidak menemukan [captcha](../features/captcha.md) dan terjebak di pintu masuk. Pada sebagian besar kasus, RaidProtect memperbaikinya untukmu: mulailah dari langkah 1.

Onboarding ada di **Pengaturan Server** > **Onboarding**. Untuk pesan selamat datang dan peran otomatis RaidProtect, lihat halaman [Kedatangan dan sambutan](../features/onboarding.md).

## <BotIcon name="Settings" />Langkah 1: biarkan RaidProtect memperbaikinya {#auto-fix}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Captcha**”.
4. Jika sebuah kotak info menyatakan bahwa kanal verifikasi **tidak terlihat secara default**, klik:
   - “**Pindahkan ke** _kategori_” untuk menaruh kanal di kategori yang sudah terlihat oleh anggota baru;
   - atau “**Buat kategori baru**” agar kami membuat kategori “Selamat datang” yang ditambahkan ke kanal default.

Kanal tetap memiliki izinnya saat dipindahkan.

<Settings start="captcha" />

Layar yang sama juga menandai **kebocoran** pada peran `@Belum terverifikasi`: peran yang diberikan Onboarding yang melewati verifikasi, atau kanal yang masih terlihat oleh anggota yang sedang diverifikasi. Tombol “**Perbaiki**” menutup kanal yang bersangkutan. Lihat [peringatan di layar Captcha](../features/captcha.md#alerts).

## <BotIcon name="Key" />Langkah 2: periksa izin kanal {#permissions}

RaidProtect sendiri yang mengatur izin kanal `#verifikasi` dan peran `@Belum terverifikasi`. Jika kamu mengubahnya, periksa kembali:

1. Klik kanan kanal `#verifikasi`, lalu klik “**Ubah kanal**”.
2. Buka tab “**Izin**” dan pastikan:
   - `@everyone` **tidak punya** izin untuk melihat kanal;
   - `@Belum terverifikasi` **punya** izin **melihat kanal** dan **melihat riwayat pesan**;
   - `@Belum terverifikasi` **tidak bisa** mengirim pesan. Ini normal: verifikasi dilakukan dengan tombol “**Verifikasi**”.

## <BotIcon name="ChannelText" />Langkah 3: periksa kanal default {#default-category}

Jika kamu lebih suka memperbaikinya sendiri, tanpa langkah 1:

1. Buka **Pengaturan Server** > **Onboarding**.
2. Di bagian **Kanal Default**, pastikan kategori yang berisi `#verifikasi` dicentang.
3. Jika belum, centang kategori itu atau pindahkan `#verifikasi` ke kategori yang sudah dicentang.
4. Simpan perubahan.

![Tangkapan layar pemeriksaan kategori penyambutan](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## <BotIcon name="Refresh" />Langkah 4: jalankan ulang pemeriksaan di RaidProtect {#refresh-config}

<SettingsPath to={['Kedatangan', 'Captcha']} />

Jika kotak info masih muncul, klik “**Segarkan**”. Saat kotak info hilang, captcha berfungsi dengan benar.

## <BotIcon name="User" />Langkah 5: uji dengan akun lain {#test-account}

1. Bergabunglah ke server dengan akun Discord lain.
2. Pastikan kanal `#verifikasi` terlihat saat tiba.
3. Klik “**Verifikasi**”, lalu selesaikan puzzle-nya.
4. Pastikan akun itu kini punya akses ke kanal lain.

## <BotIcon name="Warning" />Masalah umum dan solusinya {#common-issues}

| Masalah | Solusi |
|---------|----------|
| Kanal `#verifikasi` tetap tidak terlihat | Klik “**Pindahkan ke** _kategori_” di layar Captcha, atau taruh kanal di **kategori yang dicentang** pada Onboarding. |
| Peran `@Belum terverifikasi` tidak bisa menulis | Normal: anggota mengklik “**Verifikasi**”. |
| Anggota belum terverifikasi melihat kanal lain | Klik “**Perbaiki**” di kotak info kebocoran pada layar Captcha, dan cabut peran yang diberikan Onboarding saat anggota tiba. |
| Captcha tidak berfungsi setelah ada perubahan | Klik “**Segarkan**” di layar Captcha. |

Untuk masalah captcha lainnya, lihat [malfungsi](./malfunctions.md#captcha).
