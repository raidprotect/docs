---
title: "Anti-raid Discord: lindungi server dari serangan raid"
heading: "Anti-raid: blokir kedatangan massal"
sidebar_label: Anti-raid
description: "Anti-raid RaidProtect mendeteksi gelombang akun di server Discord kamu dan langsung memblokirnya. Pengaturan, perintah, dan pertanyaan umum."
keywords: ["serangan", "raid", "join massal", "server diraid", "anti raid"]
---

import Settings from '@site/src/components/DiscordMessage/mockups/v2';
import RaidModeMockup from '@site/src/components/DiscordMessage/mockups/raid-mode';

[Raid Discord](/learn/discord-raid) adalah gelombang akun yang bergabung ke servermu dalam hitungan detik untuk spam atau melecehkan anggota. **Anti-raid** RaidProtect mengenali gelombang itu dan menghentikannya sendiri, bahkan saat tidak ada moderator yang online. Kamu memilih apa yang dilakukan bot pada pendatang: memblokir undangan, meng-kick mereka, atau mengirim mereka ke [captcha](./captcha.md).

<RaidModeMockup />

<InBrief>

- <BotIcon name="AntiraidWhite" />**Fungsinya:** menghentikan kedatangan massal akun, lalu membuka kembali server setelah gelombang berlalu.
- <BotIcon name="Time" />**Secara default:** terpicu pada 10 kedatangan dalam 10 detik dan berlangsung 5 menit.
- <BotIcon name="Settings" />**Pengaturannya di:** <SettingsPath to={['Kedatangan', 'Auto RaidMode']} />

</InBrief>

## <BotIcon name="AntiraidWhite" />Bagaimana cara kerja anti-raid? {#raid-mode}

<Anchor id="working" />Saat raid, akun datang lebih cepat daripada kemampuan moderator mem-ban. Karena itu RaidProtect tidak menanganinya satu per satu: ia mengubah server ke **mode raid**, yang bertindak pada semua kedatangan sekaligus.

1. **Mendeteksi gelombang.** **Auto RaidMode** menghitung kedatangan selama 10 detik. Jika melewati ambangmu, mode raid diaktifkan.
2. **Memblokir pendatang.** Secara default, Discord menutup undangan. Kamu bisa memilih [tindakan lain](#action).
3. **Menangani gelombang.** Akun yang sudah masuk di-kick, atau dikembalikan ke balik captcha jika kamu memilih tindakan captcha.
4. **Membuka kembali server.** Mode raid berhenti setelah [durasi yang dipilih](#duration), maksimal 24 jam.

Sebuah pesan di kanal log kamu mengumumkan setiap pengaktifan dan penonaktifan. [Pesan sambutan](./onboarding.md#welcome-message) dijeda selama itu, agar kanal penyambutan tidak penuh.

## <BotIcon name="Settings" />Mengatur anti-raid otomatis {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Kedatangan**".
3. Klik "**Atur**" di samping "**Auto RaidMode**".
4. Aktifkan dengan sakelar di kanan atas.

Semua pengaturan di bawah ada di layar ini. RaidProtect butuh izin **Kelola Server**.

<Settings start="antiraid" />

### Jumlah kedatangan {#threshold}

<SettingsPath to={['Kedatangan', 'Auto RaidMode', 'Jumlah anggota / 10 detik']} />

Pilih 10, 15, 20, atau 30 anggota dalam 10 detik, atau “**Nilai kustom**”. Antara 10 dan 20 cocok untuk kebanyakan server. Jika di servermu sering banyak anggota datang bersamaan, naikkan angka ini: kalau tidak, sebuah pengumuman atau kemitraan saja bisa memicu mode raid padahal tidak ada raid (positif palsu).

### Durasi {#duration}

<SettingsPath to={['Kedatangan', 'Auto RaidMode', 'Durasi sebelum dinonaktifkan']} />

Pilih 1, 2, 5, atau 10 menit, atau “**Nilai kustom**” dari 10 detik sampai 24 jam (misalnya `5m 30s`). Secara default, mode raid berlangsung 5 menit.

### Tindakan saat raid {#action}

<SettingsPath to={['Kedatangan', 'Auto RaidMode', 'Tindakan saat raid']} />

| Tindakan | Yang terjadi pada akun baru | Ketersediaan |
|---|---|---|
| “**Blokir undangan**” (default) | Discord menutup undangan server, tidak ada yang masuk. | Gratis, butuh komunitas |
| “**Kick pendatang baru**” | Setiap pendatang di-kick, dengan pesan pribadi yang mengajaknya kembali setelah raid. | <PremiumTag /> |
| “**Kirim ke captcha**” | Pendatang harus lolos captcha untuk masuk. | Gratis, butuh captcha aktif |
| “**Captcha dibekukan saat raid**” | Pendatang menunggu gelombang berakhir sebelum mengerjakan captcha. | Gratis, butuh captcha aktif |

:::warning
“**Blokir undangan**” membutuhkan fitur komunitas Discord. [Pastikan komunitas aktif di servermu.](../guides/community.md) Tindakan lain berfungsi tanpanya.

Jika kamu memilih tindakan captcha padahal captcha tidak bisa dipakai, RaidProtect meng-kick gelombang itu lalu memblokir undangan.
:::

:::tip
Dengan tindakan captcha, atur [pemicu captcha](./captcha.md#trigger) ke **Otomatis**: anggota barumu hanya mengerjakannya saat raid.
:::

#### Kick pendatang baru <span className="badge-premium">Premium</span> {#kick-mode}

<PremiumCard only compact>

Tindakan “**Kick pendatang baru**” berfungsi tanpa komunitas Discord. Tindakan ini menggantikan sakelar lama “**Mode kick**”. Jika Premium berakhir, tindakan kembali ke “**Blokir undangan**”.

</PremiumCard>

### Tutup DM saat raid {#close-dm}

<SettingsPath to={['Kedatangan', 'Auto RaidMode', 'Tutup DM']} />

Perusuh raid sering memanfaatkan kesempatan untuk mengirim [penipuan](/learn/token-grabber) dan phishing ke anggotamu lewat pesan pribadi. Dengan opsi ini, DM antaranggota server ditutup begitu Auto RaidMode aktif, dan kembali ke pengaturan sebelumnya saat selesai.

Opsi ini hanya berlaku dengan tindakan “**Blokir undangan**”. Untuk menutup DM secara permanen, gunakan [Penutupan DM](./dm-lock.mdx).

## <BotIcon name="Alert" />Mengaktifkan atau menghentikan mode raid secara manual {#enable}

Melihat raid mulai di bawah ambang, atau menunggu serangan? Jangan tunggu deteksi.

<Command name="/raidmode [status] [duration]" />

- **Tanpa opsi**, perintah menampilkan status mode raid, dengan tombol untuk mengaktifkan atau menghentikannya.
- <Anchor id="disable" />**`[status]`**: `True` untuk mengaktifkan, `False` untuk menghentikan.
- **`[duration]`**: misalnya `30m` atau `2h`, maksimal 24 jam. Tanpa durasi, durasi Auto RaidMode yang berlaku.

Mode raid manual menerapkan [tindakan](#action) yang sama dengan Auto RaidMode. Perintah ini juga [bisa dipakai lewat prefiks](../guides/prefix.md).

Untuk menutup server bagi anggota baru lebih dari 24 jam, gunakan [Join lock](./join-lock.mdx) dengan `/joinlock`.

## <BotIcon name="User" />Mengizinkan anggota masuk saat raid {#bypass-raid}

Menunggu orang yang kamu percaya? Beri dia 10 menit untuk bergabung ke server tanpa di-kick.

<Command name="/bypass raid [user]" />

Ganti `[user]` dengan [ID](../guides/id.mdx)-nya. Tanpa pengguna, perintah menampilkan daftar anggota yang diizinkan, maksimal 7 sekaligus.

:::warning
Perintah ini hanya berguna dengan tindakan “**Kick pendatang baru**”. Jika undangan diblokir, Discord tidak mengizinkan siapa pun masuk. Dengan tindakan captcha, gunakan [bypass captcha](./captcha.md#bypass).
:::

## <BotIcon name="Calendar" />Menolak akun yang terlalu baru {#minage}

Raid sering memakai akun yang dibuat di hari yang sama. Kamu bisa menolaknya sepanjang tahun, bukan hanya saat ada gelombang.

<FeatureCard icon="Calendar" title="Usia minimum akun" to="/docs/features/onboarding#minage">

Pilih usia yang disyaratkan dan apa yang terjadi pada akun yang terlalu muda: di-kick, dikarantina sampai usia yang disyaratkan, atau menunggu di balik captcha.

</FeatureCard>

### Mengizinkan akun baru {#bypass-minage}

<Command name="/bypass minage [user]" />

Semuanya dijelaskan di [bypass usia minimum](./onboarding.md#bypass-minage).

## Pertanyaan yang sering diajukan {#faq}

### Server Discord saya kena raid, apa yang harus dilakukan?

Segera aktifkan mode raid dengan `/raidmode` untuk menghentikan kedatangan. Jika perusuh yang sudah masuk melakukan spam, kunci kanal yang diserang dengan [`/lock`](./channel-lock.md), atau naikkan [DISCON](./discon.md) ke level 1 untuk mencabut izin menulis dari `@everyone`. Setelah tenang, ban akun yang tersisa dan perbaiki kanal atau peran yang terdampak dengan [backup](./backup.md).

### Bagaimana cara melindungi server Discord dari raid?

Aktifkan Auto RaidMode, wajibkan [usia minimum akun](./onboarding.md#minage), dan tambahkan [captcha](./captcha.md) di pintu masuk. [Anti-spam](./anti-spam.mdx) menangani pesan dari mereka yang tetap lolos.

### Apakah anti-raid RaidProtect gratis?

Ya. Deteksi otomatis, perintah `/raidmode`, pemblokiran undangan, dan kedua tindakan captcha gratis. Hanya tindakan “**Kick pendatang baru**” yang khusus server [Premium](/premium).

### Mode raid aktif padahal tidak ada raid, bagaimana menghindarinya?

Banyak anggota datang bersamaan, misalnya setelah sebuah pengumuman. Hentikan dengan `/raidmode`, lalu naikkan [jumlah kedatangan](#threshold) di pengaturan Auto RaidMode.

### Apa bedanya anti-raid dan anti-spam?

Anti-raid memantau **kedatangan**: ia menghentikan gelombang akun yang bergabung ke server. [Anti-spam](./anti-spam.mdx) memantau **pesan**: ia memberi sanksi kepada anggota yang mengirim terlalu banyak.

### Apakah mode raid aktif otomatis?

Ya. Secara default, kami mengaktifkan mode raid begitu 10 pengguna bergabung ke servermu dalam 10 detik. Ambang ini bisa diatur di pengaturan Auto RaidMode.

### Apa yang dilakukan mode raid pada pendatang baru?

Itu tergantung tindakan yang dipilih: memblokir undangan (default), meng-kick pendatang ([Premium](/premium)), mengirim mereka ke captcha, atau membuat mereka menunggu di balik captcha yang dibekukan sampai gelombang berakhir.

### Bagaimana cara mengaktifkan mode raid secara manual?

Pengguna dengan izin kick menjalankan perintah `/raidmode`. Sebuah pesan lalu diposting di kanal log untuk menandai aktivasi, dan tindakan yang dipilih diterapkan pada para pendatang.

### Apakah mode raid mati sendiri?

Ya. Mode ini berhenti setelah durasi yang dipilih di `/raidmode`, atau jika tidak ada, setelah durasi Auto RaidMode (5 menit secara default, maksimal 24 jam). Kamu bisa menghentikannya lebih awal dengan perintah yang sama.

### Apakah komunitas Discord harus diaktifkan?

Hanya untuk tindakan "**Blokir undangan**", yang memakai penutupan undangan Discord. Tindakan "**Kick pendatang baru**", "**Kirim ke captcha**", dan "**Captcha dibekukan saat raid**" berfungsi tanpanya.

### Bisakah anggota yang sah dibiarkan bergabung saat raid?

Ya, dengan perintah `/bypass raid [pengguna]` saat tindakannya “**Kick pendatang baru**”: anggota itu punya 10 menit untuk bergabung tanpa di-kick (maksimal 7 pengguna bypass sekaligus). Dengan tindakan captcha, gunakan `/bypass captcha [pengguna]`.
