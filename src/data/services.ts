export interface Service {
  slug: string;
  name: string;
  summary: string;
  paragraphs: string[];
  preparation: string;
  projectIds: number[];
}

export const services: Service[] = [
  {
    slug: 'website-dan-e-commerce',
    name: 'Website dan e-commerce',
    summary: 'Kami membuat situs perusahaan, portal informasi, katalog produk, dan toko daring yang dapat dikelola oleh tim Anda.',
    paragraphs: [
      'Apa yang ingin pengunjung lakukan setelah membuka situs Anda? Calon mitra mungkin perlu mempelajari layanan perusahaan, sedangkan pembeli perlu melihat pilihan produk sebelum bertransaksi. Tujuan ini menentukan susunan halaman dan isi setiap menu.',
      'Kami juga merancang cara tim Anda memperbarui isi situs. Untuk toko daring, misalnya, kami membahas informasi apa saja yang perlu diisi pengelola saat menambahkan produk ke katalog.',
    ],
    preparation: 'Siapkan contoh materi yang akan diterbitkan, profil pengunjung, dan daftar bagian situs yang perlu diperbarui sendiri oleh tim Anda.',
    projectIds: [7, 10, 13, 14],
  },
  {
    slug: 'aplikasi-seluler',
    name: 'Aplikasi seluler',
    summary: 'Kami merancang aplikasi ponsel untuk mencatat kehadiran, mengelola anggota, dan memproses transaksi di tempat kerja.',
    paragraphs: [
      'Kami mempelajari urutan kerja petugas di lapangan, mulai dari mencari data hingga menyimpan catatan baru. Tugas yang paling sering dilakukan menjadi dasar untuk menentukan informasi dan tombol yang perlu tampil di layar utama.',
      'Di King Gym, misalnya, petugas menggunakan aplikasi seluler untuk mengelola keanggotaan, mencatat kehadiran, dan menangani transaksi kasir. Pengelola dapat meninjau kegiatan tersebut melalui laporan operasional.',
    ],
    preparation: 'Ceritakan satu tugas yang sering dilakukan petugas, jenis ponsel yang digunakan, dan contoh laporan yang dibutuhkan pengelola.',
    projectIds: [9],
  },
  {
    slug: 'aplikasi-desktop',
    name: 'Aplikasi desktop',
    summary: 'Kami mengembangkan aplikasi untuk komputer petugas, media pembelajaran interaktif, dan perangkat layanan pengunjung.',
    paragraphs: [
      'Komputer yang dipakai bergantian oleh pengunjung membutuhkan alur yang berbeda dari komputer kerja petugas. Di ruang pamer, misalnya, pengunjung perlu dapat memilih materi, menjelajahi isinya, lalu kembali ke layar awal.',
      'Kami menyesuaikan rancangan dengan ukuran layar, perangkat masukan, dan cara pengguna berinteraksi dengan materi. Pengalaman pendiri kami di bidang ini mencakup pengembangan aplikasi desktop untuk museum bersama Bapak Pucung Studio.',
    ],
    preparation: 'Siapkan spesifikasi komputer, contoh materi, dan gambaran cara pengunjung atau petugas akan menggunakan aplikasi.',
    projectIds: [],
  },
  {
    slug: 'sistem-informasi',
    name: 'Sistem informasi',
    summary: 'Kami menyusun alur pengajuan, verifikasi, dan pelaporan dengan hak akses sesuai tugas setiap pengguna.',
    paragraphs: [
      'Kami menelusuri perjalanan satu berkas bersama tim Anda. Siapa yang mengisi formulir, siapa yang memeriksa dokumen, dan kapan pemohon perlu mengetahui hasilnya? Jawaban atas pertanyaan ini menjadi dasar pengaturan akses dan perubahan status.',
      'Pada SIP-Hapus, wajib pajak dapat mengunggah dokumen dan mengikuti perkembangan permohonan. Petugas dari tiap instansi memeriksa berkas sesuai kewenangan dan dapat menelusuri tahap verifikasi yang sudah dilalui.',
    ],
    preparation: 'Bawa contoh formulir tanpa data pribadi, urutan pemeriksaan, serta daftar peran yang terlibat dari awal hingga akhir.',
    projectIds: [4, 5, 8, 11],
  },
  {
    slug: 'kecerdasan-buatan-dan-data',
    name: 'Kecerdasan buatan dan data',
    summary: 'Kami mengolah data menjadi grafik dan laporan, serta mengintegrasikan asisten AI atau sistem rekomendasi ke dalam aplikasi.',
    paragraphs: [
      'Kami mulai dari pertanyaan yang ingin dijawab pengguna. Untuk melihat perkembangan nilai, pengajar dapat menggunakan grafik. Untuk menyusun saran belajar, pengajar memerlukan rekomendasi yang mengacu pada hasil penilaian.',
      'Di EPIC e-Rubric, pengajar mengisi rubrik dan meninjau hasilnya melalui dasbor. Integrasi AI membantu menyusun rekomendasi pengembangan kemampuan dan pilihan karier bagi peserta didik.',
    ],
    preparation: 'Siapkan contoh data yang sudah disamarkan, dokumen rujukan, dan contoh hasil yang dapat digunakan tim Anda untuk menilai keluaran aplikasi.',
    projectIds: [3, 1],
  },
  {
    slug: 'internet-of-things',
    name: 'Internet of Things (IoT)',
    summary: 'Kami menghubungkan perangkat fisik dengan aplikasi agar pengguna dapat memantau pembacaan sensor dan menelusuri riwayatnya.',
    paragraphs: [
      'Kami memetakan data yang dikirim perangkat, kapan data itu dicatat, dan apa yang ingin dilihat pengguna. Dalam riset pertanian dalam ruang, misalnya, peneliti perlu memantau perubahan kondisi lingkungan dari waktu ke waktu.',
      'Pada PlayFunBox, setiap kali aplikasi menerima data dari perangkat tabungan, sistem mencatat kegiatan menabung. Anak dapat melihat perkembangan tabungannya dan menggunakan riwayat tersebut saat belajar mengelola uang.',
    ],
    preparation: 'Sertakan jenis perangkat, contoh data yang dikirim, serta informasi yang ingin Anda pantau di aplikasi.',
    projectIds: [2, 1],
  },
  {
    slug: 'hosting-domain-dan-server',
    name: 'Hosting, domain, dan server',
    summary: 'Kami membantu memilih hosting, mengatur domain, dan menyiapkan server agar aplikasi dapat diakses pengguna.',
    paragraphs: [
      'Pilihan tempat menjalankan aplikasi bergantung pada teknologi yang digunakan dan siapa yang akan mengelolanya. Untuk situs perusahaan berbasis Laravel dan MySQL, misalnya, kami dapat menilai apakah paket shared hosting yang Anda miliki sudah sesuai.',
      'Saat peluncuran, kami memasang aplikasi di lingkungan tujuan, menghubungkan domain, dan memeriksa akses. Operator kemudian mencoba alur utama pada alamat yang akan digunakan sehari-hari.',
    ],
    preparation: 'Beri tahu kami nama domain, layanan hosting yang sudah digunakan, dan teknologi aplikasi yang akan diterbitkan.',
    projectIds: [13, 14, 12],
  },
  {
    slug: 'pemeliharaan-dan-dukungan',
    name: 'Pemeliharaan dan dukungan',
    summary: 'Kami menangani kendala aplikasi, memperbarui komponen, dan menyiapkan pencadangan data sesuai lingkup layanan.',
    paragraphs: [
      'Saat menerima laporan kendala, kami menelusuri langkah yang dilakukan pengguna dan membandingkan hasilnya dengan yang diharapkan. Bersama pengelola, kami menentukan prioritas perbaikan berdasarkan dampaknya terhadap pekerjaan.',
      'Kami mencatat perubahan agar pengelola dapat meninjau kembali apa yang sudah diperbaiki. Kebutuhan pembaruan komponen dan pencadangan data dibahas bersama saat menyusun rencana pemeliharaan.',
    ],
    preparation: 'Jelaskan fungsi yang terdampak, langkah untuk mengulangi kendala, dan hasil yang seharusnya muncul tanpa menyertakan kata sandi atau data pribadi.',
    projectIds: [],
  },
];

export const technologies = [
  {
    name: 'Antarmuka web',
    tools: ['React', 'Next.js', 'Vue.js', 'Angular', 'Tailwind CSS'],
    description: 'Kami merancang formulir, dasbor interaktif, dan halaman yang menyesuaikan ukuran layar pengguna.',
  },
  {
    name: 'Layanan aplikasi',
    tools: ['Laravel', 'Express.js', 'Go', 'Spring Boot', 'REST API'],
    description: 'Kami mengatur hak akses, menerapkan aturan bisnis, dan menghubungkan aplikasi dengan layanan lain.',
  },
  {
    name: 'Seluler dan desktop',
    tools: ['Kotlin', 'Java', 'React Native', 'Electron.js'],
    description: 'Kami membuat aplikasi untuk ponsel Android, komputer petugas, dan perangkat interaktif di ruang pamer.',
  },
  {
    name: 'Basis data',
    tools: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'],
    description: 'Kami menata data transaksi agar pengelola dapat menyusun laporan per periode atau kelompok pengguna.',
  },
  {
    name: 'AI dan analisis data',
    tools: ['Python', 'PyTorch', 'TensorFlow', 'scikit-learn', 'OpenRouter'],
    description: 'Kami mengembangkan sistem rekomendasi dan menghubungkan asisten AI dengan dokumen rujukan untuk membantu pengguna mencari informasi.',
  },
  {
    name: 'Infrastruktur',
    tools: ['Docker', 'Linux', 'Vercel', 'Cloudflare', 'Grafana'],
    description: 'Kami menyiapkan lingkungan tempat aplikasi berjalan, menerbitkan pembaruan, dan memantau kinerja layanan.',
  },
  {
    name: 'Uji dan kendali versi',
    tools: ['Jest', 'Postman', 'Git', 'GitHub', 'Bitbucket'],
    description: 'Kami menguji fungsi aplikasi, memeriksa pertukaran data antarsistem, dan menelusuri riwayat perubahan kode.',
  },
];

export const steps = [
  {
    name: 'Memahami kebutuhan',
    description: 'Tim Anda menunjukkan contoh pekerjaan sehari-hari. Bersama pengguna, kami mengenali hambatan dan menentukan fungsi yang perlu dibangun lebih dulu.',
    outcome: 'Ruang lingkup, urutan prioritas, dan kriteria penerimaan.',
  },
  {
    name: 'Merancang alur dan tampilan',
    description: 'Kami menyusun rancangan layar, struktur data, dan hak akses. Calon pengguna meninjau tiap langkah untuk memastikan alurnya sesuai dengan tugas mereka.',
    outcome: 'Rancangan antarmuka dan skema data.',
  },
  {
    name: 'Mengembangkan aplikasi',
    description: 'Kami membangun fungsi utama dan menghubungkannya dengan basis data serta layanan lain. Kami memperagakan fitur yang sudah dapat dicoba oleh tim Anda.',
    outcome: 'Versi aplikasi untuk uji coba.',
  },
  {
    name: 'Menguji bersama pengguna',
    description: 'Kami menjalankan skenario yang disepakati bersama pengguna. Dalam proyek riset, periset dapat membandingkan hasil aplikasi dengan contoh perhitungan mereka.',
    outcome: 'Catatan pengujian, perbaikan, dan hasil verifikasi.',
  },
  {
    name: 'Meluncurkan dan menyerahkan sistem',
    description: 'Kami memasang aplikasi di lingkungan tujuan, memeriksa akses, dan mendampingi operator saat mencoba alur utama.',
    outcome: 'Aplikasi, panduan pengoperasian, dan akses sesuai kesepakatan.',
  },
  {
    name: 'Mendampingi penggunaan',
    description: 'Bersama pengelola sistem, kami meninjau laporan kendala, menentukan prioritas perbaikan, dan menyepakati pembaruan yang diperlukan.',
    outcome: 'Catatan perbaikan dan rencana pemeliharaan sesuai lingkup layanan.',
  },
];
