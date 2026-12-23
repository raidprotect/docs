---
title: Akun ganda
description: "Fitur akun ganda RaidProtect menautkan akun-akun milik orang yang sama di server Discord kamu: ban satu akun berarti ban akun lainnya, tanpa celah untuk menghindari sanksi."
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

**Akun ganda** memungkinkan timmu menyatakan bahwa beberapa akun Discord dimiliki oleh orang yang sama. [Sanksi](./sanctions.mdx) untuk satu akun lalu meluas ke akun lainnya: anggota yang di-ban tidak bisa kembali dengan akun kedua untuk menghindari sanksinya.

<ExperimentCard title="Identity Update">

Akun ganda adalah bagian dari **Identity Update**, yang masih dalam uji coba dan sudah tersedia di beta.

</ExperimentCard>

## ❓ Bagaimana cara kerjanya? {#working}

- **Satu grup per orang**: grup mengumpulkan akun-akun yang dianggap timmu sebagai orang yang sama. Grup bersifat khusus untuk servermu: tidak ada yang dibagikan ke server lain.
- **Sanksi bersama** ([Premium](/id/premium)): ban, kick, mute, jail, dan timeout meluas ke akun lain dalam grup, sesuai [mode](#modes) yang kamu pilih untuk setiap sanksi. Sanksi tetap atas nama akun yang dituju, sedangkan akun lainnya menerima statusnya. Sanksi tidak pernah meluas ke akun yang memoderasi server (administrator, pengelola server, yang bisa mem-ban, men-kick, atau men-timeout anggota), ke pemilik server, atau ke bot. Tanpa Premium, akun bisa ditautkan dan dilihat, tetapi tidak ada sanksi yang meluas: log sanksi lalu menyebutkan akun-akun lain milik anggota itu.
- **Pencabutan bersama**: mencabut sanksi salah satu akun, akun mana pun, mencabutnya untuk semua, dengan atau tanpa Premium.
- **Pencarian berkelompok**: [mencari sanksi](./sanctions.mdx#search) sebuah akun juga menampilkan sanksi akun lain dalam grup.
- **AutoMod Discord**: timeout dan mute yang diberikan oleh AutoMod Discord juga meluas ke akun yang tertaut.
- **Terdeteksi oleh captcha**: [Activity captcha](./captcha.md#activity-alts) bisa menautkan sendiri dua akun yang pasti milik orang yang sama, atau [memberi tahu timmu](#alerts) tentang tautan yang kemungkinan benar. Ini mengandalkan perangkat, [tidak pernah alamat IP](#ip).
- **Log**: tautan, pelepasan, dan pergantian akun utama dicatat di [log moderasi](./moderation.mdx#logs). Log sanksi menyebutkan akun-akun yang tertaut dengan username-nya dan, dalam format embed, memuat tombol "**Akun terkait**" yang membuka panel `/alt` milik anggota yang dikenai sanksi.

**Batas:** tidak ada batas jumlah akun per grup maupun jumlah grup. Satu sanksi meluas ke **10 akun terkait** sekaligus: akun berikutnya dikenai sanksi saat mengirim pesan berikutnya atau saat bergabung, dan tombol di bawah sanksi langsung memberi sanksi kepada mereka.

## 🔗 Menautkan akun dengan /alt {#alt}

Gunakan perintah: ```/alt [user] [other]```

- Tanpa opsi: menampilkan daftar grup akun terkait di server. Tombol "**Tautkan akun**" di sana menautkan dua anggota server, atau dua akun yang tidak ada di server lewat ID-nya.
- Dengan `[user]`: menampilkan grup akun itu, atau akun itu saja jika tidak tertaut ke akun lain. Setiap akun ditampilkan dengan statusnya (diban dari server, ada di server, tidak ada di server, dikarantina), dengan akun utama di urutan pertama.
- Dengan `[user]` dan `[other]`: langsung menautkan kedua akun, dinyatakan sebagai orang yang sama.

Jika salah satu akun dalam grup sudah di-ban ([Premium](/id/premium)), akun-akun terkait berbagi satu ban yang sama: RaidProtect menawarkan untuk "**Ban juga**" akun lainnya, "**Cabut ban**" akun yang di-ban untuk semua, atau memutuskan "**Nanti**".

Ganti `[user]` dan `[other]` dengan mention atau [ID](../guides/id.mdx) akun yang kamu inginkan. Bot tidak bisa ditautkan.

Dari panel sebuah grup:

- "**Tautkan anggota**" menambahkan akun ke grup: anggota server, atau ID Discord akun yang tidak ada di server.
- Setiap akun punya menu “...”: "**Akun utama**" menjadikannya akun yang tetap ada saat [Satu akun per orang](#single-account) aktif, "**Buka /alt miliknya**" menampilkan panelnya, dan "**Keluarkan dari grup**" memutus tautan. Akun yang dikeluarkan tidak lagi diperlakukan sebagai orang yang sama, tetapi jika sudah di-ban bersama grup, ban-nya tetap berlaku.

Kamu juga bisa melihat akun terkait milik seorang anggota di [tampilan moderasi `/modview`](./moderation.mdx#modview), dengan tombol "**Kelola**".

:::info
Perintah `/alt` dan tombol-tombolnya membutuhkan izin **Ban Anggota**.
:::

## 🛠️ Konfigurasi akun ganda {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Akun ganda**".

<Settings start="alts" />

Layar dibuka dengan pengaturan gratis [Satu akun per orang](#single-account), lalu menyusul sanksi untuk akun terkait, yang ditandai Premium jika memang Premium.

### Sanksi akun terhubung <span className="badge-premium">Premium</span> {#modes}

Untuk setiap sanksi, pilih bagaimana sanksi itu meluas ke grup:

1. Di layar Akun ganda, klik "**Ubah**" di samping "**Sanksi akun terhubung**".
2. Di jendela yang muncul, pilih mode untuk setiap sanksi.

Pemilih "**Atur semuanya ke…**" di layar menerapkan mode yang sama ke semua sanksi sekaligus.

<SettingsModal name="altsModes" />

| Mode | Efek | Sanksi yang terkait |
|---|---|---|
| "**Langsung**" *(default)* | Ban: semua akun terkait langsung di-ban, ada di server atau tidak. Kick: akun terkait yang ada di server juga di-kick. Mute, jail, dan timeout: akun yang ada langsung dikenai sanksi, sisanya saat bergabung. | Semua |
| "**Yang ada langsung, sisanya saat bergabung**" | Akun yang ada di server langsung di-ban, sedangkan akun yang tidak ada di-ban jika bergabung ke server selama ban berlangsung. | Ban |
| "**Jebakan**" | Hanya akun yang dituju yang dikenai sanksi. Akun lain dalam grup yang bergabung atau menulis selama sanksi berlangsung dianggap menghindari sanksi dan menerima [sanksi penghindaran](#evasion). | Semua kecuali kick |
| "**Nonaktif**" | Sanksi hanya menyasar akun yang dipilih. | Semua |

### Sanksi grup {#group-sanction}

Saat sebuah sanksi meluas ke beberapa akun, sanksi itu muncul di riwayat ([`/sanctions`](./sanctions.mdx#search), `/modview`) sebagai **satu sanksi grup** (misalnya "**Ban massal**"), yang mendaftar akun-akun terkait ("**Akun**") beserta status masing-masing. Setiap akun tetap punya barisnya sendiri, bertanda "Bagian dari sanksi grup". Membatalkan, menghapus, atau mengubah (alasan, durasi) sanksi grup berlaku untuk semua akun sekaligus. Sebuah akun hanya melihat barisnya sendiri di `/my-sanctions`.

### Sanksi penghindaran {#evasion}

Sanksi penghindaran berlaku untuk akun terkait yang tertangkap dalam mode "**Jebakan**": akun itu bergabung ke server atau menulis di server selama sanksi grupnya berlangsung.

1. Di layar Akun ganda, klik "**Ubah**" di samping "**Sanksi penghindaran**".
2. Di jendela yang muncul, pilih "**Sanksi**" dan, jika perlu, "**Durasi**"-nya.

<SettingsModal name="altsEvasion" />

- "**Sisa sanksi**" *(default)*: akun itu mengikuti sanksi grup sampai berakhir, tanpa sanksi atas namanya sendiri.
- **Sebuah sanksi** (Ban, Kick, Mute, Jail, atau Timeout): sanksi diterapkan atas nama akun itu, dengan durasinya sendiri, lalu berlaku untuk seluruh grup. Mute atau jail akan kembali jika akun keluar dari server lalu bergabung lagi. Kosongkan durasi untuk sanksi permanen (mis. `1h`, `3d`, `2w`).

:::info
Timeout selalu membutuhkan durasi, maksimal 28 hari. Mute dan jail membutuhkan [peran](./sanctions.mdx#config)-nya sudah diatur.
:::

### Satu akun per orang {#single-account}

Dengan pengaturan ini, yang gratis seperti halnya deteksi oleh captcha, hanya **akun utama** setiap grup yang beredar di server. Akun-akun lain dikenai **karantina** dengan [peran jail](./sanctions.mdx#jail) (sanksi "**Karantina**" di riwayat). Akun-akun itu keluar dengan sendirinya jika menjadi akun utama atau dikeluarkan dari grup.

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Akun ganda**".
4. Klik "**Aktifkan**" di samping "**Satu akun per orang**".

:::info
Pengaturan ini membutuhkan [peran Jail](./sanctions.mdx#jail). Jika belum ada, sebuah jendela menawarkan "**Aktifkan dan atur jail**": pengaturan diaktifkan, dan akun sekunder dikarantina begitu peran itu ada.
:::

Untuk mengganti akun utama sebuah grup, gunakan `/alt` dengan salah satu akunnya, lalu pemilih "**Ubah akun dalam grup**".

RaidProtect mencatat apakah sebuah tautan berasal dari timmu atau dari bot ([captcha](./captcha.md#activity-alts)). Mengonfirmasi secara manual tautan yang dibuat bot menjadikannya tautan timmu, dan tautan yang dibuat timmu tidak pernah menjadi tautan bot lagi.

### Peringatan akun ganda {#alerts}

Saat captcha, anggota baru yang kemungkinan terhubung dengan anggota servermu memberi tahu timmu, yang lalu menautkannya atau tidak. Tautan yang dipasang otomatis tidak memicu peringatan. Anggota yang kamu beri sanksi dan yang diketahui RaidProtect punya kemungkinan akun ganda juga ditandai untukmu, di konfirmasi sanksi atau lewat peringatan "**Kemungkinan akun ganda: … (anggota yang dikenai sanksi)**".

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Akun ganda**".
4. Di baris "**Peringatan akun ganda**", klik "**Ambang**" atau "**Kanal dan peran**". Ringkasan baris itu menjelaskan setiap ambang dan menyebutkan kanal serta perannya.

**Ambang:**

| Pengaturan | Nilai | Default |
|---|---|---|
| "**Ambang peringatan**" | "**Tidak pernah**" (keraguan tetap ada di log captcha), "**Lemah**", "**Mungkin**", atau "**Kuat**": tingkat keyakinan untuk memberi tahu tim | Mungkin |
| "**Ambang tautan otomatis**" | "**Mungkin**", "**Kuat**", atau "**Tidak pernah otomatis**": tingkat keyakinan saat captcha menautkan sendiri. Tim dan grup yang sudah terbentuk tidak pernah ditautkan otomatis | Kuat |

Ambang peringatan selalu lebih rendah daripada ambang tautan otomatis.

**Kanal dan peran:** pilih "**Kanal peringatan**" (opsional: jika tidak, kanal [laporan](./reports.md), lalu log captcha, tanpa mention) dan "**Mention**": sebuah peran, @everyone, atau @here. Kotak "**Buat kanal**" dan "**Buat peran**" membiarkan RaidProtect membuat kanal #peringatan-akun-ganda yang tertutup untuk @everyone, dan peran "Peringatan akun ganda"; kotak yang dicentang lebih diutamakan daripada kanal atau peran yang dipilih. Peran itu diberi tahu pada tersangka pertama, lalu setiap 5 peringatan atau setiap jam.

Dalam sebuah peringatan, setiap akun yang kemungkinan terkait punya barisnya sendiri dan menu “...”-nya: "**Tautkan**" atau "**Tetap tidak tertaut**" untuk sebuah keraguan, "**Lepas tautan**" atau "**Tetap tertaut**" untuk tautan yang dipasang otomatis. Satu pilihan mengganti menu itu dengan hasilnya dan nama orang yang memutuskan; peringatan dianggap selesai setelah semua barisnya ditangani.

## Pertanyaan yang sering diajukan {#faq}

### Apakah akun ganda dibagikan antarserver?

Tidak. Grup bersifat khusus untuk servermu dan tidak ada yang dibagikan ke server lain.

### Apakah RaidProtect memakai alamat IP untuk mendeteksi akun ganda? {#ip}

Tidak. Kami tidak pernah mengambil alamat IP: bot tidak menerimanya dari Discord, dan [Activity captcha](./captcha.md#privacy) melewati proxy Discord, yang tidak meneruskannya. Akun ganda ditautkan oleh timmu dengan `/alt`, atau terdeteksi lewat verifikasi perangkat, yang dilakukan dengan persetujuan anggota. Tautan yang hanya bersandar pada perangkat tidak pernah diterapkan otomatis: tautan itu diusulkan kepada timmu. Untuk mengetahui lebih lanjut, baca artikel kami tentang [captcha dan verifikasi di Discord](/id/learn/captcha-discord#alts).

### Apa yang terjadi jika saya mencabut ban salah satu akun?

Mencabut sanksi salah satu akun mencabutnya untuk semua akun dalam grup.

### Bisakah saya menautkan akun yang tidak ada di server saya?

Bisa. Di panel `/alt`, klik "**Tautkan anggota**" dan masukkan ID Discord-nya.

### Siapa yang bisa menggunakan /alt?

Anggota yang memiliki izin **Ban Anggota**.
