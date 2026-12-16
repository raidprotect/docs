---
title: Onboarding dan Captcha
description: "Atur Onboarding Discord agar captcha RaidProtect berfungsi: buat kanal verifikasi terlihat oleh anggota baru."
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';

Jika kanal `#verifikasi` tidak terlihat secara default oleh anggota baru, mereka tidak bisa melewati [captcha](../features/captcha.md) dan terjebak di sana. Panduan ini membahas **Onboarding Discord** (Pengaturan Server > Onboarding). Untuk pesan selamat datang dan peran otomatis RaidProtect, lihat halaman [Kedatangan dan sambutan](../features/onboarding.md).

Dalam kebanyakan kasus, RaidProtect memperbaiki masalahnya untukmu: mulailah dari langkah 1.

## 1️⃣ Biarkan RaidProtect memperbaikinya {#auto-fix}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Captcha**”.
4. Jika sebuah kotak info menyatakan bahwa kanal verifikasi **tidak terlihat secara default**, klik:
   - “**Pindahkan ke** _kategori_” untuk menaruh kanal di kategori yang sudah terlihat oleh anggota baru;
   - atau “**Buat kategori baru**” agar kami membuat kategori “Selamat datang” yang ditambahkan ke kanal default.

Izin kanal tetap dipertahankan saat dipindahkan.

<Settings start="captcha" />

:::tip
Layar yang sama juga menandai **kebocoran** pada peran `@Belum terverifikasi`: peran yang diberikan Onboarding Discord yang melewati verifikasi, dan kanal yang masih terlihat oleh anggota yang sedang diverifikasi. Tombol “**Perbaiki**” menutup kanal yang bersangkutan. Lihat [peringatan di layar Captcha](../features/captcha.md#alerts).
:::

## 2️⃣ Periksa izin kanal {#permissions}

RaidProtect sendiri yang mengatur izin kanal `#verifikasi` dan peran `@Belum terverifikasi`. Jika kamu mengubahnya, periksa kembali:

1. Buka pengaturan kanal `#verifikasi` (klik kanan > **Edit Kanal**).
2. Di tab **Izin**:
   - Pastikan `@everyone` **tidak** punya izin untuk melihat kanal.
   - Pastikan peran `@Belum terverifikasi` **punya** izin **Lihat Kanal** dan **Baca Riwayat Pesan**.
   - `@Belum terverifikasi` **tidak boleh** bisa mengirim pesan: verifikasi dilakukan dengan tombol “**Verifikasi**”.

## 3️⃣ Periksa kategori penyambutan {#default-category}

Jika kamu lebih suka memperbaikinya sendiri:

1. Buka **Pengaturan Server** > **Onboarding**.
2. Di bagian **Kanal Default**, pastikan kategori yang berisi `#verifikasi` dicentang sebagai terlihat oleh anggota baru.
3. Jika perlu, pindahkan `#verifikasi` ke kategori yang sudah dicentang.
4. Simpan perubahan.

![Tangkapan layar pemeriksaan kategori penyambutan](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-welcome-category.webp)

## 4️⃣ Segarkan pengaturan di RaidProtect {#refresh-config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab “**Kedatangan**”.
3. Klik “**Atur**” di samping “**Captcha**”.
4. Jika kotak info masih tampil, klik “**Segarkan**” untuk menjalankan pemeriksaan lagi. Saat kotak info hilang, captcha berfungsi dengan benar.

## 5️⃣ Uji dengan akun percobaan {#test-account}

Untuk memastikan semuanya sudah diatur dengan benar:

1. Bergabunglah ke server dengan akun Discord lain.
2. Pastikan kanal `#verifikasi` terlihat saat tiba.
3. Klik “**Verifikasi**” lalu selesaikan puzzle-nya.
4. Setelah terverifikasi, akun itu seharusnya punya akses ke kanal lainnya.

## 🛠️ Masalah umum dan solusinya {#common-issues}

| Masalah | Solusi |
|---------|----------|
| 🔴 Kanal `#verifikasi` tetap tidak terlihat | Klik “**Pindahkan ke** _kategori_” di layar Captcha, atau taruh kanal di **kategori yang dicentang** pada penyambutan Discord. |
| 🚫 Peran `@Belum terverifikasi` tidak bisa menulis | Normal: anggota mengklik “**Verifikasi**”. |
| 🔓 Anggota yang belum terverifikasi melihat kanal lain | Klik “**Perbaiki**” di kotak info kebocoran pada layar Captcha, dan cabut peran yang diberikan Onboarding Discord saat anggota tiba. |
| ❌ Captcha tidak berfungsi setelah ada perubahan | Klik “**Segarkan**” di layar Captcha (tab “**Kedatangan**” di `/settings`). |

---

✅ Dengan mengikuti langkah-langkah ini, sistem verifikasimu akan siap dipakai untuk menyambut anggota dengan aman dan memblokir bot atau raid secara efektif.
