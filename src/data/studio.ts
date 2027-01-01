const city = 'Jakarta Selatan';
const region = 'DKI Jakarta';

export const studio = {
  legalName: 'PT VURIKO DEVELOPER STUDIO',
  founder: 'Apriansyah Wibowo',
  phone: '0812-2898-4691',
  whatsapp: 'https://wa.me/6281228984691',
  email: 'wibowo.work12@gmail.com',
  instagram: 'https://www.instagram.com/vuriko.studio/',
  city,
  region,
  address: `${city}, ${region}`,
  overview: `Vuriko Studio di ${city} mengembangkan situs web, aplikasi seluler dan desktop, sistem informasi, serta solusi AI dan IoT untuk riset, instansi, dan bisnis.`,
};

export const facts = [
  ['60+', 'Solusi digital yang dikembangkan'],
  ['30+', 'Klien dari berbagai sektor'],
  ['2024', 'Tahun Vuriko mulai beroperasi'],
];

export const collaborators = [
  ['Nahli Robbani, S.T.', 'AI Engineer'],
  ['Alifian, S.Pd.', 'Full Stack Developer'],
  ['M. Nizar Arhamni, S.Pd.', 'Full Stack Developer'],
  ['Anugrah Ridho Afriadi, S.Pd.', 'Full Stack Developer'],
  ['Haikal Rijaldi Hidayat Saputra, S.Pd.', 'Full Stack Developer'],
  ['Farid Akhwan, S.Pd.', 'Full Stack Developer'],
  ['Dwi Pambudi Utomo, S.Pd.', 'Sales'],
];

export const alumni = [
  ['Pradipa Dani Firmansyah, S.Pd.', 'Sales'],
  ['Dafi Nur Aviandana', 'AI Engineer'],
  ['Ahmad Baihaqi', 'Graphic Designer'],
  ['Heaccel Adrey', 'Graphic Designer'],
  ['Heru Abi Waskito', 'Graphic Designer'],
  ['Anggi Rio Irawan Nugraha', 'Graphic Designer'],
];

export const questions = [
  ['Apa yang perlu saya siapkan untuk diskusi pertama?',
    'Ceritakan siapa yang akan memakai aplikasi dan satu pekerjaan yang ingin Anda permudah. Contoh formulir kosong, format laporan, atau sketsa alur sudah bisa menjadi bahan diskusi. Samarkan data pribadi sebelum berbagi contoh.'],
  ['Bisakah Vuriko mengembangkan sistem yang sudah berjalan?',
    'Bisa. Tunjukkan bagian yang ingin Anda pertahankan dan kendala yang masih terjadi. Kami akan mempelajari teknologi yang dipakai, hubungan dengan sistem lain, serta fitur yang perlu ditambahkan.'],
  ['Bagaimana biaya dan waktu pengerjaan ditentukan?',
    'Kami perlu memahami jumlah alur kerja, peran pengguna, integrasi, dan kesiapan data. Dari situ kita bisa menyusun prioritas, menetapkan hasil yang perlu diuji, lalu membahas estimasi biaya dan waktu pengerjaan.'],
  ['Apakah tim riset bisa ikut memeriksa hasil perhitungan?',
    'Ya. Periset dapat membawa contoh data, metode perhitungan, dan hasil acuan. Saat uji coba, kita bandingkan hasil aplikasi dengan contoh tersebut dan telusuri bagian yang berbeda.'],
  ['Bagaimana jika aplikasi perlu membaca data sensor?',
    'Kami dapat menghubungkan perangkat dengan aplikasi. Mulailah dengan contoh data yang dikirim perangkat, satuan pengukuran, dan seberapa sering pengguna perlu melihat perubahan nilainya.'],
  ['Apakah Vuriko membantu menyiapkan domain dan server?',
    'Ya. Kami dapat membantu memilih hosting, mengatur domain, memasang aplikasi di server tujuan, dan memeriksa akses bersama operator. Jika sudah ada server, kami akan meninjau kesesuaiannya dengan aplikasi.'],
  ['Apa yang kami terima saat peluncuran?',
    'Kami mendampingi operator saat mencoba fungsi utama dan menyerahkan aplikasi, panduan pengoperasian, serta akses sesuai kesepakatan. Kita bisa merinci kebutuhan serah terima sejak awal proyek.'],
  ['Bagaimana dukungan setelah serah terima?',
    'Pengelola dapat menyampaikan kendala beserta langkah yang memicunya. Kami membantu menentukan prioritas perbaikan. Pembaruan komponen dan pencadangan data mengikuti lingkup pemeliharaan yang disepakati.'],
];

export const navigation = [
  ['Beranda', '/'], ['Tentang', '/about-1/'], ['Layanan', '/services-1/'],
  ['Portofolio', '/portfolio-1/'], ['Tim', '/team/'], ['Kontak', '/contact-1/'],
];

export const explore = [
  ['Cara kerja', '/about-2/'], ['Teknologi', '/about-3/'], ['Identitas perusahaan', '/contact-2/'],
];

export const number = (value: number) => String(value).padStart(2, '0');
export const projectPath = (id: number) => `/portfolio-details-${id}/`;
export const focusPath = (id: number) => `/index-${id + 1}/`;
export const servicePath = (slug: string) => `/layanan/${slug}/`;
export const guidePath = (slug: string) => `/panduan/${slug}/`;
