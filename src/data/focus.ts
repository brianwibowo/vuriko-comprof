export interface Focus {
  audience: string;
  title: string;
  intro: string;
  questions: string[];
  serviceIds: number[];
}

// Urutan mengikuti nomor proyek dalam profil perusahaan. Nomor layanan dimulai dari 1.
export const focus: Focus[] = [
  {
    audience: 'Tim riset pertanian',
    title: 'Pantau perubahan di ruang tanam',
    intro: 'Untuk menelaah satu percobaan, peneliti perlu tahu kapan kondisi ruang tanam berubah dan tindakan apa yang diambil saat itu. Catatan pembacaan sensor dan riwayat pengendalian perangkat membantu tim menelusuri kembali jalannya percobaan.',
    questions: [
      'Kondisi apa saja yang diukur oleh sensor di setiap ruang tanam?',
      'Seberapa sering tim perlu mencatat dan membandingkan hasil pengukuran?',
      'Siapa yang berwenang mengubah pengaturan perangkat selama percobaan?',
    ],
    serviceIds: [6, 5],
  },
  {
    audience: 'Pengajar literasi keuangan',
    title: 'Belajar menabung dari catatan sendiri',
    intro: 'Setelah memasukkan uang ke perangkat tabungan, anak dapat melihat bagaimana setoran kecil mengubah jumlah tabungannya. Pengajar bisa memakai riwayat setoran itu untuk mengajak anak membahas kebiasaan menabung.',
    questions: [
      'Informasi apa yang dikirim perangkat setiap kali anak menabung?',
      'Bagaimana anak mengenali perubahan jumlah tabungannya di layar?',
      'Siapa saja yang boleh melihat riwayat setoran masing-masing anak?',
    ],
    serviceIds: [6, 1, 4],
  },
  {
    audience: 'Guru, dosen, dan tim akademik',
    title: 'Dari rubrik penilaian ke saran belajar',
    intro: 'Dua peserta didik bisa meraih nilai akhir yang sama dengan kekuatan yang berbeda. Dengan meninjau hasil per kriteria, pengajar dapat menentukan keterampilan yang perlu dilatih dan menilai apakah saran dari AI sesuai dengan kebutuhan setiap peserta didik.',
    questions: [
      'Kriteria, bobot, dan skala nilai apa yang digunakan dalam rubrik Anda?',
      'Contoh perhitungan mana yang bisa dipakai untuk memeriksa hasil aplikasi?',
      'Bagaimana pengajar akan meninjau rekomendasi sebelum membagikannya?',
    ],
    serviceIds: [4, 5],
  },
  {
    audience: 'Instansi pelayanan publik',
    title: 'Telusuri berkas lintas instansi',
    intro: 'Satu permohonan bisa melewati beberapa meja pemeriksaan. Pemohon perlu tahu sampai di mana prosesnya, sementara petugas perlu melihat berkas yang menjadi kewenangannya beserta riwayat pemeriksaan sebelumnya.',
    questions: [
      'Dokumen apa yang harus disertakan pemohon untuk setiap jenis pengajuan?',
      'Bagaimana pembagian kewenangan berdasarkan instansi dan wilayah kerja?',
      'Pada tahap mana pemohon perlu menerima informasi atau melengkapi berkas?',
    ],
    serviceIds: [4, 1],
  },
  {
    audience: 'Pengelola pendidikan inklusif',
    title: 'Himpun catatan kegiatan pendidik',
    intro: 'Saat meninjau pelaksanaan pendidikan inklusif, pengelola perlu menemukan kembali kegiatan yang berlangsung di tiap sekolah. Format pencatatan yang konsisten memudahkan tim menghimpun informasi dari berbagai sekolah untuk satu periode pelaporan.',
    questions: [
      'Kegiatan pendidik apa saja yang perlu dicatat oleh setiap sekolah?',
      'Siapa yang memasukkan dan memeriksa laporan kegiatan?',
      'Bagaimana pengelola biasanya mengelompokkan catatan saat menyusun laporan?',
    ],
    serviceIds: [4, 5],
  },
  {
    audience: 'Tim edukasi kesehatan',
    title: 'Bawa materi kesehatan ke pembaca umum',
    intro: 'Orang yang membuka situs edukasi kesehatan sering datang dengan satu pertanyaan. Tim akademik dapat menyusun materi berdasarkan pertanyaan tersebut agar pembaca mudah menemukan penjelasan yang relevan lewat ponsel atau komputer.',
    questions: [
      'Siapa pembaca utama dan apa yang paling sering mereka tanyakan?',
      'Materi mana yang lebih mudah dipahami melalui teks, ilustrasi, atau video?',
      'Siapa yang memeriksa isi materi sebelum terbit dan saat ada pembaruan?',
    ],
    serviceIds: [1, 8],
  },
  {
    audience: 'Pengelola toko kampus',
    title: 'Mudahkan pembeli menemukan produk',
    intro: 'Sebagian pembeli sudah tahu nama barang yang dicari, sementara yang lain ingin melihat pilihan yang tersedia. Katalog toko daring perlu melayani kedua cara berbelanja itu dan memberi pengelola cara praktis untuk memperbarui produk.',
    questions: [
      'Bagaimana pembeli biasanya menyebut atau mengelompokkan produk Anda?',
      'Informasi apa yang perlu dilihat pembeli sebelum memasukkan barang ke keranjang?',
      'Siapa yang memperbarui katalog dan menindaklanjuti pesanan masuk?',
    ],
    serviceIds: [1, 4],
  },
  {
    audience: 'Pengelola layanan psikologi',
    title: 'Atur jadwal konsultasi harian',
    intro: 'Psikolog perlu melihat sesi yang akan berlangsung hari ini. Di sisi lain, pengelola layanan perlu meninjau bagaimana calon klien menemukan situs melalui pencarian Google. Pembagian hak akses menentukan informasi yang tampil bagi masing-masing pengguna.',
    questions: [
      'Informasi apa yang perlu dilihat psikolog sebelum setiap sesi?',
      'Siapa yang boleh melihat dan mengubah jadwal konsultasi?',
      'Data pencarian apa yang ingin ditinjau pengelola saat mengevaluasi situs?',
    ],
    serviceIds: [4, 1, 5],
  },
  {
    audience: 'Pengelola pusat kebugaran',
    title: 'Kelola kunjungan anggota lewat ponsel',
    intro: 'Saat anggota datang, petugas perlu memeriksa keanggotaan dan mencatat kehadiran. Jika anggota juga membeli produk atau memperpanjang keanggotaan, transaksi tersebut perlu tercatat agar pengelola dapat memeriksa pendapatan di akhir hari.',
    questions: [
      'Bagaimana petugas mengenali anggota dan memeriksa masa aktifnya?',
      'Jenis transaksi apa saja yang perlu dicatat di meja kasir?',
      'Rincian apa yang harus muncul dalam laporan harian pengelola?',
    ],
    serviceIds: [2, 4, 5],
  },
  {
    audience: 'Unit layanan pelanggan',
    title: 'Arahkan warga ke layanan yang tepat',
    intro: 'Warga yang membuka situs kantor layanan setempat perlu mengenali wilayah yang dilayani, jenis bantuan yang tersedia, dan cara menghubungi petugas. Beranda dapat langsung mengarahkan pengunjung ke informasi yang paling sering mereka butuhkan.',
    questions: [
      'Pertanyaan apa yang paling sering diterima petugas dari warga?',
      'Apa yang perlu disiapkan warga sebelum menghubungi unit layanan?',
      'Kanal resmi mana yang dituju untuk setiap jenis permintaan?',
    ],
    serviceIds: [1, 8],
  },
  {
    audience: 'Tim rekrutmen',
    title: 'Ikuti lamaran dari awal seleksi',
    intro: 'Setelah mengirim lamaran, kandidat ingin mengetahui tahap seleksi yang sedang berlangsung. Dengan mengelola lowongan dan perkembangan lamaran dalam satu portal, tim rekrutmen dapat menentukan kapan perubahan status perlu ditampilkan kepada kandidat.',
    questions: [
      'Informasi lowongan apa yang membantu kandidat memilih posisi yang sesuai?',
      'Berkas apa yang perlu dikirim untuk masing-masing posisi?',
      'Siapa yang memperbarui status seleksi dan bagian mana yang dapat dilihat pelamar?',
    ],
    serviceIds: [4, 1],
  },
  {
    audience: 'Agen pengiriman rempah',
    title: 'Kenalkan rempah dan layanan pengiriman',
    intro: 'Calon mitra mungkin mengenal jenis rempah yang dicari, tetapi belum mengetahui layanan yang ditawarkan agen. Situs perusahaan dapat menghubungkan informasi setiap komoditas dengan penjelasan layanan dan cara mengajukan pertanyaan bisnis.',
    questions: [
      'Jenis rempah mana yang paling sering ditanyakan calon mitra?',
      'Bagian apa dari proses pengiriman yang perlu dijelaskan di situs?',
      'Informasi awal apa yang dibutuhkan tim untuk menanggapi permintaan calon mitra?',
    ],
    serviceIds: [1, 7],
  },
  {
    audience: 'Penyedia produk dan jasa pemasangan',
    title: 'Tunjukkan produk setelah terpasang',
    intro: 'Saat memilih kaca film, pelanggan bisa lebih mudah membayangkan hasilnya dengan melihat contoh pemasangan pada bangunan. Galeri yang terhubung dengan informasi produk membantu mereka mengenali pilihan yang ingin ditanyakan kepada tim penjualan.',
    questions: [
      'Apa yang biasanya dibandingkan pelanggan saat memilih produk?',
      'Foto pemasangan mana yang boleh ditampilkan sebagai contoh untuk tiap produk?',
      'Informasi apa yang perlu disampaikan pelanggan untuk meminta penawaran?',
    ],
    serviceIds: [1, 7],
  },
  {
    audience: 'Penyelenggara pelatihan fisik',
    title: 'Bantu peserta memilih program latihan',
    intro: 'Calon peserta biasanya ingin tahu apa yang akan mereka lakukan selama latihan dan untuk siapa program itu dirancang. Uraian program dengan susunan yang seragam memudahkan mereka membandingkan tujuan, kegiatan, dan pendekatan pelatih.',
    questions: [
      'Siapa sasaran setiap program dan apa tujuan latihannya?',
      'Contoh kegiatan apa yang paling mewakili satu sesi latihan?',
      'Setelah menemukan program yang diminati, bagaimana calon peserta dapat menghubungi tim Anda?',
    ],
    serviceIds: [1, 7],
  },
];
