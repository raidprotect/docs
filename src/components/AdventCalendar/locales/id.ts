import type {AdventLocale} from '../days';

const locale: AdventLocale = {
  ui: {
    launcher: 'Kalender Advent',
    day: 'Hari {n}',
    newBadge: 'Kotak baru',
    title: 'Kalender Advent RaidProtect',
    subtitle: 'Satu fitur baru setiap hari, dari 1 sampai 24 Desember.',
    close: 'Tutup',
    pick: 'Buka kotak hari ini, atau kembali ke kotak yang sudah kamu buka.',
    locked: 'Tersedia pada {n} Desember',
    soon: 'Kotak ini belum bisa dibuka. Kembali nanti malam atau besok.',
    christmas: 'Selamat Natal! Terima kasih sudah menemani kami sepanjang bulan ini.',
    christmasLocked: 'Sebuah kejutan menunggumu pada 25 Desember.',
    changelog: 'Lihat seluruh changelog',
    notify: 'Beri tahu aku',
    embedTitle: 'Buka kotak-kotak kalender',
    embedText: 'Temukan setiap fitur baru hari demi hari, dan buka yang untuk hari ini.',
    embedCta: 'Buka kalender',
  },
  days: {
    1: {
      emoji: '1455545113597050890',
      title: 'Pengecualian untuk filter Server lain',
      items: [
        'Filter [Server lain](/docs/features/automod#servers) kini mengabaikan **peran** dan **anggota**, selain kanal.',
        'Semuanya diatur di layar [Pengecualian](/docs/features/automod#servers-ignored) yang baru.',
        'Layar pengaturan [sanksi](/docs/features/sanctions#config) menjadi lebih ringkas.',
      ],
    },
    2: {
      emoji: '1558103542391250964',
      title: 'Captcha menjadi interaktif',
      items: [
        'Captcha berbasis kode digantikan oleh [captcha interaktif](/blog/3.7.0-interactive-captcha) di semua server.',
        'Jika Activity tidak terbuka, anggota [memverifikasi diri lewat browser](/docs/features/captcha#fallback).',
        'Kamu menentukan siapa saja yang [dimintai persetujuan](/docs/features/captcha#consent) oleh Activity.',
        'Kick dari [batas waktu sebelum kick](/docs/features/captcha#timeout) tetap berjalan meski bot dimulai ulang.',
      ],
    },
    3: {
      emoji: '1457744777822077136',
      title: 'Daftar server kamu, lebih besar',
      items: [
        '[Daftar server](/docs/features/automod#servers-lists) punya layar sendiri dan naik dari 25 menjadi 50 slot dengan **Premium**.',
        '[Sakelar](/docs/features/automod#servers-switches) baru: server terverifikasi, server besar, server 18+, dan server kecil.',
        'Setiap daftar [ScamLens](/docs/features/scam-images#list-sanction) punya sanksinya sendiri (**Premium**).',
        'Tombol **Coba captcha** di bagian atas layar Captcha.',
      ],
    },
    4: {
      emoji: '1398382630688391198',
      title: 'Pesan selamat datang yang benar-benar baru',
      items: [
        'Jendela [Tampilan](/docs/features/onboarding#welcome-look): embed atau tata letak baru, dan latar kartu selamat datang.',
        '[Beberapa teks selamat datang](/docs/features/onboarding#welcome-text), dipilih secara acak setiap ada anggota baru.',
        'Aksi Panduan Server menjadi [tombol sekali klik](/docs/features/onboarding#welcome-buttons).',
      ],
    },
    5: {
      emoji: '1398382544038269019',
      title: 'Captcha tanpa Activity',
      items: [
        '[Captcha di dalam Discord](/docs/features/captcha#keypad): anggota mengetik kode dari sebuah gambar pada tombol angka yang diacak.',
        'Tantangan baru di [Activity](/docs/features/captcha#activity): hubungkan titik-titik secara berurutan.',
        'Pesan captcha diposting ulang otomatis jika terhapus.',
      ],
    },
    6: {
      emoji: '1398382673491398756',
      title: 'Semua tentang sebuah peran, kanal, atau emoji',
      items: [
        '[`/roleinfo`](/docs/features/utilities#roleinfo) menampilkan semua hal tentang sebuah peran, termasuk izin berbahaya.',
        '[`/channel info`](/docs/features/utilities#channel-info) menunjukkan siapa yang melihat sebuah kanal dan menandai izin berisiko milik @everyone.',
        '[`/emojis info`](/docs/features/utilities#emojis-info) dan [`/emojis roles`](/docs/features/utilities#emojis-roles) merinci sebuah emoji beserta perannya.',
      ],
    },
    7: {
      emoji: '1484572091054428374',
      title: 'Undangan kamu, terkendali',
      items: [
        '[`/invites`](/docs/features/invites) menunjukkan posisimu terhadap batas 1.000 undangan dari Discord.',
        'Undangan yang paling sering dipakai, pembuatnya, dan sebuah [grafik](/docs/features/invites#chart) selama 15 hari.',
        '[Undangan lanjutan](/docs/features/invites#create): durasi, jumlah penggunaan, peran saat bergabung, daftar orang.',
      ],
    },
    8: {
      emoji: '1412742710095511562',
      title: 'Bersih-bersih setelah sanksi',
      items: [
        'Opsi `delete-invites` [menghapus undangan anggota yang diberi sanksi](/docs/features/sanctions#delete-invites), otomatis dengan **Premium**.',
        '[Batas undangan otomatis](/docs/features/invites#auto-limit) (**Premium**) menyisakan ruang sebelum mencapai batas.',
        'Layar [Hierarki](/docs/setup#hierarchy) mencantumkan peran yang tidak bisa dikelola RaidProtect.',
        '[Anti-spam](/docs/features/anti-spam#config) menjadi sebuah menu, satu entri untuk setiap jenis spam.',
      ],
    },
    9: {
      emoji: '1398382679694770237',
      title: 'Moderasi bersama tim',
      items: [
        'Balasan `/sanctions` dan `/modview` bisa [dibagikan di kanal](/docs/features/sanctions#public) dengan tombol **Jadikan publik**.',
        '[`/sanctions clear`](/docs/features/sanctions#clear) mengosongkan catatan sanksi seorang anggota, atau seluruh server untuk pemiliknya.',
        '[Gembok 🔒 di depan nama panggilan](/docs/features/sanctions#jail-nickname) anggota yang di-jail.',
      ],
    },
    10: {
      emoji: '1528407100105949284',
      title: 'Sanksi dalam angka',
      items: [
        '[`/sanctions stats`](/docs/features/sanctions#stats): sanksi server selama 7 hari sampai 12 bulan, dalam bentuk grafik.',
        'Tombol **Ubah jadi jail** [mencabut ban](/docs/features/sanctions#ban-to-jail) dan menempatkan anggota di jail saat ia kembali.',
        '`/sanctions search` menemukan sebuah sanksi lewat alasannya, dan [`/sanctions clear`](/docs/features/sanctions#clear) menerima filter.',
      ],
    },
    11: {
      emoji: '1398382544038269019',
      title: 'Kembali ke captcha',
      items: [
        '[`/reverify`](/docs/features/captcha#reverify): kirim kembali seorang anggota ke captcha, ia mendapatkan perannya lagi setelah terverifikasi.',
        '**Premium**: [pengingat untuk yang belum terverifikasi](/docs/features/captcha#reminder) memberi tahu anggota yang belum menyelesaikan captcha.',
        '[Pesan selamat datang](/docs/features/onboarding#welcome-mention) dihapus jika anggota cepat pergi lagi.',
      ],
    },
    12: {
      emoji: '1398382626099695627',
      title: "Semua log server kamu",
      items: [
        '[Log server](/docs/features/logs) yang baru hadir di semua server: lima kelompok, masing-masing di kanalnya sendiri.',
        'Setiap log menyebutkan [siapa yang bertindak](/docs/features/logs#families) dan menampilkan kondisi sebelum dan sesudah sebuah perubahan.',
        '**Premium**: log suara, format Ringkas, dan 24 jam [pesan dalam memori](/docs/features/logs#cache).',
      ],
    },
    13: {
      emoji: '1516713500519694366',
      title: 'ScamLens yang lebih responsif',
      items: [
        'Gambar penipuan yang dikenali langsung [dihapus dan pelakunya diberi sanksi](/docs/features/scam-images#sanction).',
        'Gambar yang mirip penipuan yang dikenal, tanpa kepastian, dihapus tanpa sanksi dan disalin ke log.',
        'Penipuan yang dikenali lebih dari 15 menit setelah dikirim menyebutkan siapa yang memostingnya, di mana, dan mengapa tidak ada tindakan yang diterapkan, dengan tombol **Beri sanksi** dan **Abaikan**.',
        '[Log](/docs/features/logs) dari kanal yang sama dikelompokkan dalam satu pesan.',
      ],
    },
    14: {
      emoji: '1398382705472962671',
      title: 'Tingkatan untuk Peran Tag',
      items: [
        '[Peran Tag](/docs/features/tag-role#tiers) punya **tingkatan**: makin lama anggota memakai tag server, makin banyak peran yang dia terima.',
        '1 tingkatan di versi gratis selain peran tag, 4 dengan **Premium**, dan masa bergabung yang bisa diatur manual untuk setiap anggota.',
        'Masa tenggang menjaga peran saat tag dilepas: 1 menit, hingga 1 jam dengan **Premium**.',
        '[ScamLens](/docs/features/scam-images): satu log per insiden penipuan, diperbarui setiap pesan dihapus.',
      ],
    },
    15: {
      emoji: '1484572091054428374',
      title: 'Anti-spam untuk undangan',
      items: [
        '[Anti-spam](/docs/features/anti-spam) untuk undangan: anggota yang membuat terlalu banyak undangan sekaligus dikenai sanksi, dan undangannya dihapus.',
        'Bot (pelacakan undangan, kemitraan) diabaikan secara default.',
        'Lebih banyak perubahan pengaturan dicatat di log RaidProtect, dengan nilai sebelum dan sesudahnya.',
      ],
    },
    16: {
      emoji: '1398382614800367637',
      title: 'Bahasa, anti-spam utas, dan log',
      items: [
        'RaidProtect tersedia dalam semua [bahasa](/docs/language) Discord: 19 bahasa lagi, 30 secara total.',
        '[Anti-spam](/docs/features/anti-spam) untuk utas: anggota yang membuat terlalu banyak utas atau postingan forum sekaligus dikenai sanksi, dan utasnya dihapus.',
        '[Log](/docs/features/logs): beberapa jenis log dari satu keluarga pindah kanal sekaligus.',
      ],
    },
    17: {
      emoji: '1455545113597050890',
      title: "Filter AutoMod Discord di RaidProtect",
      items: [
        "[Filter Discord](/docs/features/automod#discord) diatur dari `/settings`: spam mention, spam, dan kata yang ditandai.",
        "Untuk setiap filter: pengecualian, pesan untuk penulis, saluran peringatan, dan sanksi RaidProtect.",
        "Filter yang sudah diatur di Discord diambil alih beserta pengaturannya, tidak pernah diganti.",
        "Pemilih warna Discord untuk [pesan sambutan](/docs/features/onboarding#welcome-color), dan menu \"...\" di `/display` dan detail sanksi.",
      ],
    },
    18: {
      emoji: '1398382669112410163',
      title: "Cadangan server dengan /backup",
      items: [
        "[`/backup`](/docs/features/backup) menyimpan kanal, peran, izin, pengaturan, emoji, stiker, dan suara server.",
        "1 cadangan tanpa Premium, 5 dengan Premium, disimpan sampai dihapus.",
        "[Pemulihan](/docs/features/backup#restore) membuat ulang yang hilang atau mengganti server, setelah pratinjau.",
        "Pemilik memilih [siapa yang bisa memulihkan](/docs/features/backup#access): hanya dirinya, atau juga para administrator.",
      ],
    },
    19: {
      emoji: '1484589022281076777',
      title: "Aturan AutoMod-mu sendiri untuk pesan",
      items: [
        "Blokir [kata, regex, atau aturan siap pakai](/docs/features/automod#rules): aksara, zalgo, tautan, emoji…",
        "Hingga 100 aturan, diterapkan Discord sebelum pesan terkirim, masing-masing dengan pengecualian, pesan, dan sanksinya sendiri.",
        "Setiap aturan [diuji sebelum disimpan](/docs/features/automod#rules-checks) dengan contoh dan pesan biasa.",
        "[Log](/docs/features/logs#families) saat urutan kanal diubah, dan anggota yang di-mention di log ditampilkan dengan namanya.",
      ],
    },
    20: {
      emoji: '1451994060561715453',
      title: "AutoMod juga mengawasi nama",
      items: [
        "[Aturan profil](/docs/features/automod#profile) mengarantina nama di puncak daftar, bergaya, atau dalam aksara lain.",
        "[Peran penamaan ulang](/docs/features/automod#profile-common) memungkinkan anggota yang dikarantina memperbaiki nickname.",
        "[Kata paling banyak diblokir](/docs/features/automod#discord-words) oleh daftar Discord, bisa diizinkan dengan satu klik (Premium).",
        "Satu aturan pesan menggabungkan kata dan regex, dan aturan Tautan juga menangkap tautan tanpa https://.",
      ],
    },
    21: {
      emoji: '1398382611042275368',
      title: "AutoMod sudah lengkap",
      items: [
        "[Peran penggantian nama](/docs/features/automod#profile-common) dipilih di layar profil, dan RaidProtect bisa membuatkannya untukmu.",
        "[Kata yang diizinkan RaidProtect](/docs/features/automod#discord-words) meloloskan kata yang keliru diblokir Discord.",
        "[Penggantian nama otomatis](/docs/features/automod#profile-rename) memperbaiki nama panggilan anggota yang dikarantina karena namanya (Premium).",
        "Saat slot di Discord penuh, RaidProtect [menerapkan sendiri aturanmu](/docs/features/automod#rules-raidprotect) (Premium).",
      ],
    },
    22: {
      emoji: '1398382619539931267',
      title: "RaidProtect memeriksa tautan",
      items: [
        "[Pemindaian tautan](/docs/features/automod#links-scan) mengikuti setiap tautan sampai ke tujuannya dan mencocokkannya dengan daftar situs berbahaya.",
        "Tautan berbahaya, mencurigakan, dewasa, atau mengerikan: [hapus, beri tahu timmu, atau beri sanksi](/docs/features/automod#links-action).",
        "Ragu? Tempel tautan di [Uji tautan](/docs/features/automod#links-test) untuk mengetahui apa yang akan dilakukan RaidProtect terhadapnya.",
        "[Gambar penipuan](/docs/features/scam-images) kini juga diperiksa dalam format WebP, termasuk yang beranimasi.",
        "Panel [`/display`](/docs/features/display#plain) bisa ditampilkan tanpa kontainer, agar menyatu dengan kanalmu.",
      ],
    },
    23: {
      emoji: '1398382711457976494',
      title: "Mundur ke belakang di servermu",
      items: [
        "Sebuah [cadangan otomatis](/docs/features/backup#automatic) menyimpan keadaan server 2 hari lalu (30 hari dengan Premium). Cadangan ini dimulai sejak `/backup` pertamamu.",
        "Dengan [pengurungan perubahan](/docs/features/backup#undo), batalkan hanya perubahan yang kamu pilih.",
        "Akun diretas? Pilih anggotanya, dan [semua yang dia ubah](/docs/features/backup#undo-member) sudah tercentang.",
        "Filter juga [menurut periode atau jenis](/docs/features/backup#undo-filters), seperti 14/12 18:00 atau hanya peran.",
      ],
    },
    24: {
      emoji: '1398382679694770237',
      title: "Eskalasi sanksi",
      items: [
        "[Eskalasi sanksi](/docs/features/sanctions#escalation) menerapkan sanksi berikutnya menggantikanmu. Contoh: 3 peringatan, timeout satu jam, lalu 5 peringatan, timeout satu hari.",
        "Atur [setiap tingkat](/docs/features/sanctions#escalation-steps): sanksi yang dihitung, jumlah yang harus dicapai, dan apa yang terjadi setelahnya. 3 tingkat, atau 10 dengan Premium.",
        "Log menunjukkan tingkat yang tercapai dan sanksi yang menyebabkannya.",
        "Aturan yang memblokir tautan [sekarang meloloskan GIF](/docs/features/automod#links-gifs) dari Tenor, Klipy, Giphy, dan Imgur.",
      ],
    },
  },
};

export default locale;
