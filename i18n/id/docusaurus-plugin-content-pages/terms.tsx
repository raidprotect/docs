import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Terms(): ReactNode {
  return (
    <LegalLayout
      title="Syarat dan ketentuan penggunaan"
      lastUpdated="Terakhir diperbarui: 1 Februari 2025"
      description="Baca ketentuan penggunaan kami untuk memahami hak kekayaan intelektual, hyperlink, pengelolaan data pribadi, dan tanggung jawab kami atas situs dan bot RaidProtect.">
      <section>
        <p>
          Dengan menambahkan RaidProtect ke server Discord kamu, kamu menyatakan telah membaca dan
          menyetujui Ketentuan Penggunaan. Jika kamu tidak menyetujui salah satu ketentuan ini,
          kamu harus berhenti menggunakan layanan kami.
        </p>
      </section>
      <section>
        <h2>1. Kekayaan intelektual</h2>
        <p>
          Situs web ini, struktur umumnya, merek dagang RaidProtect, serta teks, gambar, animasi,
          logo, dan semua elemen lain yang menyusunnya, merupakan milik eksklusif SAS French
          Community Agency atau mitranya dan dilindungi oleh hukum Prancis dan internasional
          tentang kekayaan intelektual. Setiap reproduksi, penayangan, penggunaan, atau adaptasi,
          dalam bentuk apa pun, atas seluruh atau sebagian elemen tersebut, termasuk perangkat
          lunak, tanpa izin tertulis sebelumnya dari SAS French Community Agency, dilarang keras
          dan merupakan pelanggaran hak cipta (contrefaçon).
        </p>
        <p>
          Ketentuan yang sama berlaku untuk fitur dan kode sumber Aplikasi, yang juga dilindungi
          oleh hak kekayaan intelektual. Setiap upaya mereproduksi, memodifikasi, atau menggunakan
          fitur Aplikasi tanpa izin dilarang dan dapat dituntut secara hukum.
        </p>
      </section>
      <section>
        <h2>2. Hyperlink</h2>
        <p>
          Setiap tautan ke Situs harus mendapat izin tertulis sebelumnya dari{' '}
          <strong>SAS French Community Agency</strong>. Bagaimanapun,{' '}
          <strong>SAS French Community Agency</strong> berhak mencabut izin tersebut kapan saja
          jika menurutnya tautan yang dibuat ke Situs dapat merugikan kepentingan Situs.
        </p>
        <p>
          Selain itu, ditegaskan bahwa situs yang memiliki hyperlink dengan Situs ini (hyperlink
          yang mengarah ke Situs atau dibuat dari Situs) tidak berada di bawah kendali{' '}
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> dan
          perusahaan afiliasinya, yang tidak bertanggung jawab atas isinya.
        </p>
      </section>
      <section>
        <h2>3. Penggunaan layanan</h2>
        <p>
          Layanan kami, termasuk Aplikasi, bebas digunakan untuk tujuan pribadi maupun komersial.
          Kami berhak melarang penggunaan layanan kami jika penggunaan tersebut kami nilai tidak
          pantas atau dapat merugikan Pengguna lain.
        </p>
      </section>
      <section>
        <h2>4. Tanggung jawab</h2>
        <h3>4.1. Situs web</h3>
        <p>
          <strong>SAS French Community Agency</strong>, <strong>RaidProtect</strong> dan
          perusahaan afiliasinya tidak dapat dimintai pertanggungjawaban atas kerugian langsung
          maupun tidak langsung yang timbul dari penggunaan Situs web atau informasi yang
          dimuatnya. <strong>SAS French Community Agency</strong> tidak menjamin keakuratan atau
          kelengkapan informasi yang disajikan di Situs dan berhak mengubah atau menghapusnya
          kapan saja, tanpa pemberitahuan sebelumnya.
        </p>
        <h3>4.2. Aplikasi</h3>
        <p>
          Aplikasi <strong>RaidProtect</strong> disediakan apa adanya, tanpa jaminan apa pun, baik
          tersurat maupun tersirat. <strong>SAS French Community Agency</strong> tidak dapat
          dimintai pertanggungjawaban atas akibat dari penggunaan Aplikasi yang tidak tepat atau
          berlebihan, maupun atas kerugian yang mungkin timbul dari gangguan fungsi, baik
          sementara maupun permanen.
        </p>
        <p>
          Administrator server Discord yang menggunakan <strong>RaidProtect</strong> bertanggung
          jawab sepenuhnya atas konfigurasi yang mereka buat dan keputusan yang mereka ambil
          setelah tindakan otomatis Aplikasi (misalnya, ban atau penghapusan pesan). Jika terjadi
          pelanggaran terhadap ketentuan penggunaan Discord atau hukum yang berlaku, administrator
          server yang bersangkutan menanggung seluruh tanggung jawabnya.
        </p>
      </section>
      <section>
        <h2>5. Perubahan SKP</h2>
        <p>
          Syarat dan Ketentuan Penggunaan ini dapat diubah kapan saja untuk mencerminkan
          perubahan pada layanan atau pada peraturan yang berlaku. Setiap perubahan akan
          dipublikasikan di situs web dan, jika perlu, diberitahukan melalui Aplikasi. Dengan
          tetap menggunakan layanan setelah SKP diperbarui, pengguna dianggap menerima perubahan
          yang dilakukan.
        </p>
      </section>
      <section>
        <h2>6. Hukum yang berlaku dan yurisdiksi</h2>
        <p>
          SKP ini diatur oleh hukum Prancis. Jika terjadi sengketa, dan setelah upaya
          penyelesaian secara damai, kewenangan diberikan kepada pengadilan yang berwenang di
          wilayah hukum Paris, kecuali ketentuan hukum menentukan lain.
        </p>
      </section>
    </LegalLayout>
  );
}
