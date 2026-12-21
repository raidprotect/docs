---
title: Mengaktifkan Komunitas
description: "Aktifkan Komunitas Discord di servermu untuk membuka pengaturan keamanan yang dibutuhkan RaidProtect: Penutupan DM, mode raid, dan lainnya."
---

Mengaktifkan Komunitas membuka beberapa pengaturan keamanan lanjutan dari Discord, yang dibutuhkan oleh sebagian fitur RaidProtect:
- [Penutupan DM](../features/dm-lock.mdx) (**DM Lock**);
- [mode raid](../features/raid-mode.md) dan [Join lock](../features/join-lock.mdx), **hanya** dengan tindakan saat raid “**Blokir undangan**” (pengaturan default).

[Captcha](../features/captcha.md) dan tindakan mode raid lainnya (“**Kick pendatang baru**”, “**Kirim ke captcha**”, “**Captcha dibekukan saat raid**”) berfungsi tanpa Komunitas.

## 🚦 Prasyarat {#requirement}

- Menjadi administrator server Discord.

## 🚩 Mengaktifkan fitur komunitas {#steps}

1. **Buka pengaturan servermu**
   - Klik nama server di kiri atas > “Pengaturan Server”.

2. **Buka bagian “Komunitas”**
   - Di bilah samping, buka tab **Aktifkan Komunitas** lalu klik **Mulai**.

:::note
Jika Komunitas sudah aktif di servermu, bagian ini bernama **Ringkasan Komunitas**.
:::

3. **Ikuti panduan pengaktifan**
   - Aktifkan verifikasi email untuk semua anggota.
   - Aktifkan filter konten eksplisit.
   - Atur kanal aturan dan kanal pengumuman.
   - Setujui pedoman penggunaan server komunitas.

4. **Selesaikan pengaturan**
   - Klik “Selesaikan pengaturan”. Lencana “Komunitas” akan muncul di servermu setelah pengaktifan selesai.

![Tangkapan layar pengaktifan Komunitas Discord](../../../../en/docusaurus-plugin-content-docs/current/assets/rp-enable-community.webp)

## 💡 Memakai modul DM Lock dan mode raid setelah pengaktifan {#use}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Untuk [Penutupan DM](../features/dm-lock.mdx), buka tab “**Perlindungan**” dan klik “**Ubah**” di samping “**Penutupan DM**”.
3. Untuk [mode raid](../features/raid-mode.md#config), buka tab “**Kedatangan**” dan klik “**Atur**” di samping “**Auto RaidMode**”.

Jika sebuah kotak info meminta kamu mengaktifkan Komunitas, klik “**Segarkan**”: kotak itu hilang setelah Komunitas aktif.
