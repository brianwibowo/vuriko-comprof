export interface Guide {
  slug: string;
  title: string;
  category: string;
  intro: string;
  sections: { heading: string; text: string }[];
  projectId?: number;
}

export const guides: Guide[] = [
  {
    slug: 'menentukan-lingkup-proyek-dari-alur-kerja',
    title: 'Menentukan lingkup proyek dari perjalanan satu berkas',
    category: 'Perencanaan',
    intro: 'Saat pemohon menelepon untuk menanyakan kabar berkasnya, apa yang harus dilakukan petugas untuk menjawab? Pertanyaan sederhana ini bisa membuka diskusi pertama Anda dengan pengembang.',
    sections: [
      {
        heading: 'Bawa satu contoh permohonan',
        text: 'Pilih permohonan yang baru selesai diproses. Samarkan data pribadi, lalu minta petugas menunjukkan formulir, lampiran, dan catatan pemeriksaan. Tandai bagian yang mengharuskan petugas membuka beberapa dokumen atau menghubungi rekan di unit lain.',
      },
      {
        heading: 'Catat siapa yang memeriksa berkas',
        text: 'Di SIP-Hapus, wajib pajak mengajukan penghapusan registrasi kendaraan bermotor dan melampirkan dokumen secara daring. Petugas dari beberapa instansi memeriksa berkas sesuai kewenangan masing-masing. Riwayat pengajuan membantu mereka menelusuri tahap verifikasi yang sudah dilalui.',
      },
      {
        heading: 'Bagaimana jika berkas perlu diperbaiki?',
        text: 'Bayangkan satu lampiran sulit dibaca. Siapa yang meminta salinan baru? Setelah pemohon mengunggahnya, apakah berkas kembali ke petugas terakhir atau harus diperiksa dari awal? Catat jawaban petugas yang biasa menangani kasus seperti ini.',
      },
      {
        heading: 'Sepakati hasil untuk versi pertama',
        text: 'Jika pertanyaan tentang status paling menyita waktu, prioritaskan pelacakan pengajuan. Tuliskan cara mengujinya. Misalnya, setelah petugas meminta perbaikan, pemohon dapat melihat lampiran mana yang perlu diganti dan alasan penggantiannya.',
      },
    ],
    projectId: 4,
  },
  {
    slug: 'menguji-rubrik-penilaian-digital',
    title: 'Cara menguji rubrik digital sebelum dipakai di kelas',
    category: 'Pendidikan',
    intro: 'Dua mahasiswa bisa mendapat nilai akhir yang sama dengan kekuatan yang berbeda. Gunakan sepasang hasil penilaian seperti ini untuk memeriksa apakah aplikasi tetap menampilkan kemampuan masing-masing secara tepat.',
    sections: [
      {
        heading: 'Siapkan dua contoh penilaian',
        text: 'Misalnya, dosen menilai presentasi dari ketepatan isi dan cara penyampaian dengan bobot yang sama. Beri mahasiswa pertama skor 90 untuk isi dan 70 untuk penyampaian. Balik urutan skor untuk mahasiswa kedua. Nilai akhir keduanya seharusnya 80.',
      },
      {
        heading: 'Periksa rincian di dasbor',
        text: 'Masukkan kedua contoh ke rubrik, simpan, lalu buka kembali hasilnya. Cocokkan setiap skor dengan catatan awal. Minta pengajar lain membaca rincian tersebut dan menunjukkan siapa yang perlu berlatih menyampaikan materi.',
      },
      {
        heading: 'Tinjau saran untuk tiap mahasiswa',
        text: 'EPIC e-Rubric menggunakan AI untuk membantu menyusun rekomendasi pengembangan kemampuan dan pilihan karier. Jika aplikasi Anda juga memberi saran belajar, periksa apakah saran itu merujuk pada aspek yang perlu dilatih oleh masing-masing mahasiswa.',
      },
      {
        heading: 'Simpan contoh untuk pengujian berikutnya',
        text: 'Tim EPIC menggunakan 47 skenario pengujian otomatis untuk memeriksa alur utama aplikasi. Untuk proyek Anda, simpan pasangan skor tadi beserta hasil yang diharapkan agar pengembang bisa mengulang pengujian setiap kali rumus penilaian berubah.',
      },
    ],
    projectId: 3,
  },
  {
    slug: 'menguji-data-perangkat-iot',
    title: 'Cara menguji apakah aplikasi IoT mencatat setoran ganda',
    category: 'Data dan IoT',
    intro: 'Seorang anak menabung dua kali dengan jumlah yang sama. Bagaimana aplikasi membedakannya dari satu setoran yang datanya terkirim dua kali? Bawa kedua contoh ini saat membahas rancangan aplikasi dengan pengembang.',
    sections: [
      {
        heading: 'Mulai dari riwayat yang dilihat anak',
        text: 'Pada PlayFunBox, aplikasi web mencatat aktivitas menabung saat menerima data dari perangkat. Anak dapat melihat perkembangan tabungannya. Pengajar juga bisa memakai riwayat itu sebagai bahan diskusi dalam kegiatan literasi keuangan.',
      },
      {
        heading: 'Coba dua setoran berurutan',
        text: 'Untuk menguji sistem serupa, gunakan akun percobaan dengan saldo awal nol. Masukkan Rp5.000 dua kali. Catat waktu tiap setoran, lalu buka riwayat di aplikasi. Seharusnya ada dua catatan dengan saldo akhir Rp10.000.',
      },
      {
        heading: 'Kirim ulang satu catatan',
        text: 'Minta pengembang mengirim ulang data setoran kedua seolah perangkat baru tersambung kembali ke internet. Periksa apakah saldonya tetap Rp10.000. Bahas cara memberi nomor unik pada setiap setoran agar aplikasi bisa mengenali kiriman ulang.',
      },
      {
        heading: 'Periksa urutan waktunya',
        text: 'Jika setoran pagi baru terkirim siang hari, jam berapa yang sebaiknya muncul di riwayat? Sepakati waktu yang perlu dicatat perangkat dan cara aplikasi menampilkan setoran yang terlambat masuk.',
      },
    ],
    projectId: 2,
  },
  {
    slug: 'peluncuran-dan-serah-terima-aplikasi',
    title: 'Apa yang perlu diperiksa saat serah terima aplikasi?',
    category: 'Peluncuran',
    intro: 'Besok pagi, operator akan memakai aplikasi untuk pertama kalinya tanpa didampingi pengembang. Gunakan kesempatan serah terima untuk mencoba satu tugas harian dan memastikan operator tahu siapa yang bisa dihubungi jika ada kendala.',
    sections: [
      {
        heading: 'Coba alamat yang akan dipakai',
        text: 'Setelah pengembang memasang aplikasi di server tujuan, minta operator masuk dengan akunnya sendiri dari komputer kerja. Untuk situs katalog, misalnya, minta operator memperbarui deskripsi produk yang sudah disetujui lalu memeriksa hasilnya dari halaman pengunjung.',
      },
      {
        heading: 'Uji panduan bersama operator',
        text: 'Minta rekan yang belum melihat demonstrasi mengulangi tugas tadi dengan mengikuti panduan. Jika ia harus bertanya di mana letak tombol “Terbitkan”, tambahkan petunjuk itu ke panduan. Cocokkan juga daftar akses yang diterima dengan kesepakatan proyek.',
      },
      {
        heading: 'Tentukan jalur pelaporan',
        text: 'Sepakati siapa yang menerima laporan jika perubahan produk gagal tersimpan. Sertakan waktu kejadian, langkah yang dicoba, dan pesan yang muncul. Jelaskan pekerjaan apa yang terhenti agar pengelola dapat menentukan prioritas perbaikan.',
      },
      {
        heading: 'Perjelas tanggung jawab pemeliharaan',
        text: 'Tinjau kembali lingkup layanan bersama pengembang. Jika pencadangan data termasuk di dalamnya, catat jadwal dan penanggung jawabnya. Untuk permintaan baru seperti penambahan foto per produk, sepakati cara mengajukan perubahan dan menyetujui biayanya.',
      },
    ],
  },
];
