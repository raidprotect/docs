import React, {type ReactNode} from 'react';
import LegalLayout from '@site/src/components/LegalLayout';

export default function Cookies(): ReactNode {
  return (
    <LegalLayout
      title="Kebijakan penggunaan cookie"
      lastUpdated="Terakhir diperbarui: 1 Februari 2025"
      description="Pelajari bagaimana RaidProtect melindungi privasi kamu dengan tidak menggunakan cookie, demi penjelajahan yang aman dan privat. Baca kebijakan kami.">
      <section>
        <p>
          Di RaidProtect, kami berkomitmen melindungi privasi dan data para pengguna kami. Sebagai
          bagian dari komitmen ini, kami memberi tahu kamu tentang kebijakan kami terkait
          penggunaan cookie di situs web kami.
        </p>
      </section>
      <section>
        <h2>1. Penggunaan cookie</h2>
        <p>
          Kami ingin bersikap transparan tentang teknologi yang kami gunakan. Untuk itu, kami
          memberi tahu kamu bahwa situs web kami <strong>tidak menggunakan cookie</strong>. Cookie
          adalah file teks kecil yang dapat digunakan situs web untuk membuat pengalaman pengguna
          lebih efisien. Namun, demi menjaga kerahasiaan para pengguna kami sebaik mungkin, kami
          memilih untuk tidak menggunakannya di platform kami.
        </p>
      </section>
      <section>
        <h2>2. Apa artinya bagi kamu?</h2>
        <p>
          Tidak adanya penggunaan cookie berarti kamu dapat menjelajahi situs web kami tanpa ada
          informasi tentang kunjunganmu yang direkam atau dianalisis. Langkah ini bertujuan
          menjamin pengalaman menjelajah yang privat dan aman bagi semua pengguna kami.
        </p>
      </section>
      <section>
        <h2>3. Bagaimana kami melindungi privasi kamu?</h2>
        <p>
          Selain kebijakan tidak menggunakan cookie, kami mengambil langkah-langkah lain untuk
          melindungi privasi dan data pribadi kamu. Kami mematuhi dengan ketat hukum dan peraturan
          perlindungan data yang berlaku, dan menerapkan praktik keamanan informasi mutakhir untuk
          mencegah akses tanpa izin, perubahan, pengungkapan, atau penghancuran informasi pribadi
          kamu.
        </p>
      </section>
      <section>
        <h2>4. Perubahan kebijakan penggunaan cookie</h2>
        <p>
          Kami berhak mengubah kebijakan penggunaan cookie ini kapan saja. Setiap perubahan mulai
          berlaku segera setelah dipublikasikan di situs web kami. Kami menganjurkan kamu untuk
          membuka halaman ini secara berkala agar tetap mengetahui kebijakan kami tentang cookie.
        </p>
      </section>
      <section>
        <h2>5. Kontak</h2>
        <p>
          Jika kamu memiliki pertanyaan atau kekhawatiran tentang kebijakan penggunaan cookie kami
          atau cara kami melindungi data pribadi kamu, jangan ragu menghubungi kami di{' '}
          <a href="mailto:dpo@raidprotect.bot">dpo@raidprotect.bot</a>.
        </p>
      </section>
    </LegalLayout>
  );
}
