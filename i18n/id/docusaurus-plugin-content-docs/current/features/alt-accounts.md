---
title: "Akun ganda Discord: deteksi dan sanksi"
heading: "Akun ganda: cara mendeteksi dan menyanksinya"
sidebar_label: Akun ganda
description: "Temukan akun ganda di server Discord-mu, tautkan dengan /alt, dan cegah anggota yang di-ban kembali dengan akun kedua."
keywords: ["akun ganda", "akun kedua", "akun alt", "akun tumbal", "hindari ban", "kena ban balik lagi", "ngakalin ban"]
---

import Settings, { SettingsModal } from '@site/src/components/DiscordMessage/mockups/v2';

Kamu mem-ban seorang anggota dari server Discord-mu, lalu ia kembali keesokan harinya dengan akun kedua. Fitur **akun ganda** RaidProtect memungkinkan timmu menyatakan bahwa beberapa akun milik orang yang sama. [Sanksi](./sanctions.mdx) pada satu akun lalu meluas ke akun lainnya.

<ExperimentCard title="Identity Update">

**Identity Update** adalah eksperimen khusus server <PremiumTag />.

</ExperimentCard>

<InBrief>

- <BotIcon name="User" />**Kegunaan:** menautkan akun milik orang yang sama agar ia tidak menghindari sanksinya.
- <BotIcon name="Alert" />**Default:** saat captcha, akun ganda yang kemungkinan terdeteksi akan memperingatkan timmu; bot hanya menautkan sendiri akun dengan tingkat keyakinan “**Kuat**”.
- <BotIcon name="Settings" />**Tempat mengaturnya:** <SettingsPath to={['Moderasi', 'Akun ganda']} />

</InBrief>

## <BotIcon name="User" />Bagaimana cara kerja akun ganda? {#working}

Sebuah **grup** menghimpun akun yang dianggap timmu sebagai orang yang sama. Grup khusus untuk servermu: tidak ada yang dibagikan ke server lain. Sebuah akun masuk ke grup dengan dua cara:

- **Oleh timmu**, dengan [perintah `/alt`](#alt).
- **Lewat captcha**: [Activity captcha](./captcha.md#activity-alts) bisa menautkan sendiri dua akun yang pasti orang yang sama, atau [memperingatkan timmu](#alerts) tentang tautan yang mungkin. Ia mengandalkan perangkat, [bukan alamat IP](#ip).

Setelah akun tertaut:

- **Sanksi bersama** <PremiumTag />: ban, kick, mute, jail, dan timeout meluas ke akun lain dalam grup, sesuai [mode](#modes) yang kamu pilih untuk setiap sanksi. Sanksi tetap atas nama akun yang dituju, akun lain menerima statusnya. Timeout dan mute dari AutoMod Discord juga meluas.
- **Pencabutan bersama**: mencabut sanksi salah satu akun, akun mana pun, mencabutnya untuk semua.
- **Pencarian berkelompok**: [mencari sanksi](./sanctions.mdx#search) sebuah akun juga menampilkan sanksi akun lain dalam grup.
- **Log**: tautan, pelepasan, dan pergantian akun utama dicatat di [log moderasi](./moderation.mdx#logs). Log sanksi menyebutkan akun-akun yang tertaut dengan username-nya dan, dalam format embed, memuat tombol "**Akun terkait**" yang membuka panel `/alt` milik anggota yang dikenai sanksi.

Sanksi **tidak pernah** meluas ke akun yang memoderasi server (administrasi, pengelolaan server, ban, kick, atau timeout anggota), ke pemilik server, maupun ke bot.

**Batas:** tidak ada batas jumlah akun per grup maupun jumlah grup. Sebuah sanksi meluas ke **10 akun terkait** sekaligus: sisanya disanksi saat pesan berikutnya atau saat bergabung, dan tombol di bawah sanksi langsung menyanksi mereka.

## <BotIcon name="Invite" />Menautkan akun dengan /alt {#alt}

<Command name="/alt [user] [other]" />

<Settings start="alt:panel" />

- **Tanpa opsi**, perintah menampilkan daftar grup akun terkait di server. Tombol “**Tautkan akun**” di sana menautkan dua anggota server, atau dua akun yang tidak ada di server lewat ID-nya.
- **Dengan `[user]`**, perintah menampilkan grup akun itu, atau akun itu saja jika tidak tertaut ke akun lain. Setiap akun tampil dengan statusnya (di-ban dari server, ada di server, tidak ada di server, dikarantina), akun utama paling atas.
- **Dengan `[user]` dan `[other]`**, perintah langsung menautkan kedua akun, dinyatakan sebagai orang yang sama.

Ganti `[user]` dan `[other]` dengan sebutan atau [ID](../guides/id.mdx) akun yang diinginkan. Bot tidak bisa ditautkan. Tombol-tombol `/alt` membutuhkan izin yang sama dengan perintahnya.

Jika salah satu akun dalam grup sudah di-ban, akun-akun terkait berbagi satu ban yang sama <PremiumTag />. RaidProtect menawarkan untuk “**Ban juga**” akun lainnya, “**Cabut ban**” akun yang di-ban untuk semua, atau memutuskan “**Nanti**”.

### Mengelola grup {#manage-group}

Dari panel sebuah grup, “**Tautkan anggota**” menambahkan akun: anggota server, atau ID Discord akun yang tidak ada di server. Setiap akun juga punya menu “...”:

- “**Akun utama**” menjadikannya akun yang tetap beredar saat [Satu akun per orang](#single-account) aktif.
- “**Buka /alt miliknya**” menampilkan panelnya.
- “**Keluarkan dari grup**” memutus tautan. Akun yang dikeluarkan tidak lagi dianggap orang yang sama, tetapi jika sudah di-ban bersama grup, ban-nya tetap berlaku.

Kamu juga bisa melihat akun terkait milik seorang anggota di [tampilan moderasi `/modview`](./moderation.mdx#modview), dengan tombol "**Kelola**".

## <BotIcon name="Settings" />Pengaturan akun ganda {#config}

1. Jalankan [perintah `/settings`](../setup.md#settings).
2. Buka tab "**Moderasi**".
3. Klik "**Atur**" di samping "**Akun ganda**".

<Settings start="alts" />

Layar terbuka di pengaturan [Satu akun per orang](#single-account), lalu menyusul sanksi akun terhubung.

### Sanksi akun terhubung <span className="badge-premium">Premium</span> {#modes}

<SettingsPath to={['Moderasi', 'Akun ganda', 'Sanksi akun terhubung']} />

<PremiumCard only compact>

Untuk setiap sanksi, pilih bagaimana sanksi itu meluas ke grup: klik “**Ubah**”, lalu pilih satu mode untuk masing-masing. Pemilih “**Atur semuanya ke…**” di layar menerapkan mode yang sama ke semua sanksi sekaligus.

</PremiumCard>

<SettingsModal name="altsModes" />

| Mode | Efek | Sanksi yang terkait |
|---|---|---|
| "**Langsung**" *(default)* | Ban: semua akun terkait langsung di-ban, ada di server atau tidak. Kick: akun terkait yang ada di server juga di-kick. Mute, jail, dan timeout: akun yang ada langsung dikenai sanksi, sisanya saat bergabung. | Semua |
| "**Yang ada langsung, sisanya saat bergabung**" | Akun yang ada di server langsung di-ban, sedangkan akun yang tidak ada di-ban jika bergabung ke server selama ban berlangsung. | Ban |
| "**Jebakan**" | Hanya akun yang dituju yang dikenai sanksi. Akun lain dalam grup yang bergabung atau menulis selama sanksi berlangsung dianggap menghindari sanksi dan menerima [sanksi penghindaran](#evasion). | Semua kecuali kick |
| "**Nonaktif**" | Sanksi hanya menyasar akun yang dipilih. | Semua |

### Sanksi grup {#group-sanction}

Saat sebuah sanksi meluas ke beberapa akun, riwayat ([`/sanctions`](./sanctions.mdx#search), `/modview`) menampilkan **satu sanksi grup saja**, misalnya “**Ban massal**”. Sanksi ini mendaftar akun yang terkena (“**Akun**”) beserta status masing-masing.

- Membatalkan, menghapus, atau mengubah (alasan, durasi) sanksi grup berlaku untuk semua akun sekaligus.
- Setiap akun tetap punya barisnya sendiri, ditandai “Bagian dari sanksi massal”. Hanya baris itu yang ia lihat di `/my-sanctions`.

### Sanksi penghindaran {#evasion}

<SettingsPath to={['Moderasi', 'Akun ganda', 'Sanksi penghindaran']} />

Sanksi ini berlaku untuk akun tertaut dalam mode “**Jebakan**”: ia bergabung ke server atau menulis di sana selama sanksi grupnya berlangsung. Klik “**Ubah**”, lalu pilih “**Sanksi**” dan, jika perlu, “**Durasi**”:

- "**Sisa sanksi**" *(default)*: akun itu mengikuti sanksi grup sampai berakhir, tanpa sanksi atas namanya sendiri.
- **Sebuah sanksi** (Ban, Kick, Mute, Jail, atau Timeout): sanksi diterapkan atas nama akun itu, dengan durasinya sendiri, lalu berlaku untuk seluruh grup. Mute atau jail akan kembali jika akun keluar dari server lalu bergabung lagi. Kosongkan durasi untuk sanksi permanen (mis. `1h`, `3d`, `2w`).

<SettingsModal name="altsEvasion" />

:::info
Timeout selalu membutuhkan durasi, maksimal 28 hari. Mute dan jail membutuhkan [peran](./sanctions.mdx#config)-nya sudah diatur.
:::

### Satu akun per orang {#single-account}

<SettingsPath to={['Moderasi', 'Akun ganda', 'Satu akun per orang']} />

Klik “**Aktifkan**” agar hanya **akun utama** setiap grup yang beredar di server. Akun lain dikenai **karantina** dengan [peran jail](./sanctions.mdx#jail) (sanksi “**Karantina**” di riwayat). Akun-akun itu keluar dengan sendirinya jika menjadi akun utama atau dikeluarkan dari grup.

:::info
Pengaturan ini membutuhkan [peran Jail](./sanctions.mdx#jail). Jika belum ada, sebuah jendela menawarkan "**Aktifkan dan atur jail**": pengaturan diaktifkan, dan akun sekunder dikarantina begitu peran itu ada.
:::

Untuk mengganti akun utama sebuah grup, gunakan `/alt` dengan salah satu akunnya, lalu pemilih "**Ubah akun dalam grup**".

RaidProtect mencatat apakah sebuah tautan berasal dari timmu atau dari bot ([captcha](./captcha.md#activity-alts)). Mengonfirmasi secara manual tautan yang dibuat bot menjadikannya tautan timmu, dan tautan yang dibuat timmu tidak pernah menjadi tautan bot lagi.

### Peringatan akun ganda {#alerts}

<SettingsPath to={['Moderasi', 'Akun ganda', 'Peringatan akun ganda']} />

Timmu diperingatkan dalam dua kasus:

- **Saat captcha**, ketika seorang pendatang kemungkinan terkait dengan anggota servermu. Timmu memutuskan menautkan atau tidak. Tautan yang dipasang otomatis tidak memicu peringatan.
- **Saat sanksi**, ketika RaidProtect mengenali kemungkinan akun ganda dari anggota yang disanksi. Akun-akun itu ditandai di konfirmasi sanksi atau lewat peringatan “**Kemungkinan akun ganda: … (anggota yang dikenai sanksi)**”.

Klik “**Ambang**” atau “**Kanal dan peran**” untuk mengatur peringatan ini. Ringkasan baris itu menjelaskan setiap ambang dan menyebutkan kanal serta perannya.

**Ambang:**

| Pengaturan | Nilai | Default |
|---|---|---|
| "**Ambang peringatan**" | "**Tidak pernah**" (keraguan tetap ada di log captcha), "**Lemah**", "**Mungkin**", atau "**Kuat**": tingkat keyakinan untuk memberi tahu tim | Mungkin |
| "**Ambang tautan otomatis**" | "**Mungkin**", "**Kuat**", atau "**Tidak pernah otomatis**": tingkat keyakinan saat captcha menautkan sendiri. Tim dan grup yang sudah terbentuk tidak pernah ditautkan otomatis | Kuat |

Ambang peringatan selalu lebih rendah daripada ambang tautan otomatis.

**Kanal dan peran:**

- “**Kanal peringatan**”: opsional. Tanpa kanal yang dipilih, peringatan masuk ke kanal [laporan](./reports.md), lalu ke log captcha, tanpa sebutan.
- “**Sebutan**”: sebuah peran, `@everyone`, atau `@here`. Peran diberi tahu pada tersangka pertama, lalu setiap 5 peringatan atau setiap jam.
- “**Buat kanal**” dan “**Buat peran**”: RaidProtect membuat kanal #peringatan-akun-ganda, tertutup untuk `@everyone`, dan peran “Peringatan akun ganda”. Kotak yang dicentang mengalahkan kanal atau peran yang dipilih.

**Menangani peringatan:** setiap akun yang mungkin punya barisnya sendiri dan menu “...”. Pilih “**Tautkan**” atau “**Tetap tidak tertaut**” untuk sebuah keraguan, “**Lepas tautan**” atau “**Tetap tertaut**” untuk tautan yang dipasang otomatis. Satu pilihan mengganti menu dengan hasilnya dan nama orang yang memutuskan; peringatan dianggap selesai saat semua barisnya sudah ditangani.

## Pertanyaan yang sering diajukan {#faq}

### Bagaimana cara tahu apakah anggota punya akun ganda di Discord?

Dengan [captcha](./captcha.md#activity-alts) RaidProtect, pendatang yang kemungkinan dipegang orang yang sama dengan anggota servermu dilaporkan ke timmu. Untuk melihat akun yang sudah tertaut ke seorang anggota, pakai `/alt` dengan sebutan atau [ID](../guides/id.mdx)-nya.

### Bagaimana cara mencegah anggota yang di-ban kembali dengan akun lain?

Tautkan akun-akunnya dengan `/alt`. Dalam mode “**Langsung**”, mem-ban salah satu akun juga mem-ban semua akun lainnya, bahkan yang tidak ada di server. Perluasan sanksi khusus server [Premium](/premium).

### Bagaimana cara melarang akun ganda di server Discord?

Aktifkan [Satu akun per orang](#single-account): hanya akun utama setiap grup yang tetap punya akses ke server, akun lain dikarantina dengan peran Jail. Pengaturan ini bekerja pada akun yang ditautkan oleh timmu atau oleh captcha.

### Apakah akun ganda dibagikan antar server?

Tidak. Grup bersifat khusus untuk servermu dan tidak ada yang dibagikan ke server lain.

### Apakah RaidProtect memakai alamat IP untuk menemukan akun ganda? {#ip}

Tidak. Kami tidak pernah mengambil alamat IP: bot tidak menerimanya dari Discord, dan [Activity captcha](./captcha.md#privacy) melewati proxy Discord, yang tidak meneruskannya. Akun ganda ditautkan oleh timmu dengan `/alt`, atau terdeteksi lewat verifikasi perangkat, yang dilakukan dengan persetujuan anggota. Tautan yang hanya bersandar pada perangkat tidak pernah diterapkan otomatis: tautan itu diusulkan kepada timmu. Untuk mengetahui lebih lanjut, baca artikel kami tentang [captcha dan verifikasi di Discord](/learn/captcha-discord#alts).

### Apa yang terjadi saat saya meng-unban salah satu akun?

Mencabut sanksi salah satu akun mencabutnya untuk semua akun dalam grup.

### Bisakah saya menautkan akun yang tidak ada di server saya?

Bisa. Di panel `/alt`, klik "**Tautkan anggota**" dan masukkan ID Discord-nya.

### Siapa yang bisa memakai /alt?

Anggota yang memiliki izin **Ban Anggota**.
