import GaleriKreatif from "../assets/experience/galeri.png";
import portalparakan from "../assets/experience/beparakan.png";
import simplepos from "../assets/experience/simplepos.png";
import ragamkuningan from "../assets/experience/ragamku.png";
import mbg from "../assets/experience/mbg.png";
import agrinex from "../assets/experience/agrinex.png";
// import mentalcare from "../assets/projects/mentalcare.png";
// import rtab from "../assets/projects/rtab.png";
// import sigiku from "../assets/projects/sigiku.png";
// import hima from "../assets/projects/hima.png";
export const experience = [
  {
    title: "Ragam Kuningan",
    description:
      "Platform digital promosi wisata dan budaya Kabupaten Kuningan yang dirancang untuk meningkatkan visibilitas destinasi lokal, acara budaya, dan produk khas daerah. Dikembangkan dengan arsitektur yang sederhana namun performa dan SEO-friendly, sehingga informasi dapat diakses cepat oleh masyarakat maupun wisatawan dan mendukung pertumbuhan ekonomi lokal melalui pemasaran digital.",
    tech: ["Bootstrap", "JavaScript"],
    image: ragamkuningan,
    demo: "",
    github: "https://github.com/RifkiFiransah/Ragam-Kuningan",
  },
  {
    title: "Galeri Kreatif UMKM",
    description:
      "Platform digital untuk memberdayakan pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di Kabupaten Kuningan melalui pemasaran produk secara online. Website menampilkan katalog produk, profil UMKM, dan informasi pendukung yang dikemas dengan tampilan menarik dan mudah digunakan, bertujuan memperluas jangkauan pasar dan meningkatkan daya saing produk lokal di era ekonomi digital.",
    tech: ["Bootstrap", "JavaScript"],
    image: GaleriKreatif,
    demo: "",
    github: "https://github.com/RifkiFiransah/Galeri-Kreatif",
  },
  {
    title: "Smart Irrigation System",
    role: "Web Developer",
    description:
      "Sistem monitoring dan kontrol irigasi pintar berbasis web yang terintegrasi real-time dengan 12 node sensor IoT di lapangan. Sistem mengumpulkan data kondisi lingkungan secara berkala melalui RESTful API dan menjadwalkan penyiraman secara otomatis berdasarkan kebutuhan tanaman, sehingga mengoptimalkan penggunaan air, mengurangi biaya operasional, dan meningkatkan efisiensi pengelolaan lahan pertanian secara signifikan.",
    tech: ["Laravel", "MySQL", "RESTful API", "Task Scheduler"],
    image: agrinex,
    github: "https://github.com/RifkiFiransah/agrinex-smartdrip",
    demo: "",
  },
  {
    title: "Sistem Distribusi MBG",
    role: "Full-Stack Web Developer",
    description:
      "Aplikasi web distribusi logistik end-to-end untuk mendukung program Makan Bergizi Gratis (MBG), mengelola proses mulai dari perencanaan kebutuhan menu sekolah, pengadaan bahan pangan, hingga penjadwalan dan pelaporan distribusi. Dibangun dengan arsitektur RESTful API dan enkripsi AES-128 untuk menjaga keamanan data, sistem ini menghadirkan alur kerja yang terstruktur, transparan, dan dapat diukur guna memastikan setiap tahapan distribusi berjalan efektif dan akurat.",
    tech: [
      "React.js",
      "Node.js (Express.js)",
      "MySQL",
      "RESTful API",
      "Postman",
      "AES-128",
    ],
    image: mbg,
    github: "https://github.com/RifkiFiransah/mbg-web",
    demo: "",
  },
  {
    title: "Simple Point of Sales (POS)",
    role: "Web Developer",
    description:
      "Aplikasi kasir modern untuk tata kelola transaksi penjualan yang dibangun di atas Laravel 12 dengan panel admin Filament v4. Menyediakan pengelolaan produk, transaksi, riwayat penjualan, dan laporan secara real-time dalam satu antarmuka yang bersih dan responsif, membantu pemilik usaha memantau performa bisnis, mempercepat proses transaksi, serta meminimalkan kesalahan pencatatan manual.",
    tech: ["PHP Laravel", "Filament v4", "MySQL", "Tailwind CSS"],
    image: simplepos,
    github: "https://github.com/RifkiFiransah/Simpel-POS",
    demo: "",
  },
  {
    title: "Portal Desa Parakan",
    role: "Web Developer",
    description:
      "Portal resmi Desa Parakan, Kecamatan Maleber, Kabupaten Kuningan untuk mendorong digitalisasi layanan publik tingkat desa. Menghadirkan publikasi berita kegiatan desa, sistem pengaduan masyarakat secara online, serta informasi layanan yang mudah diakses. Portal ini meningkatkan transparansi birokrasi, mempercepat penyampaian informasi kepada warga, dan memperkuat partisipasi masyarakat dalam pembangunan desa.",
    tech: ["PHP Laravel", "MySQL", "Bootstrap"],
    image: portalparakan,
    github: "https://github.com/RifkiFiransah/Portal-Parakan",
    demo: "",
  },
];

// export const experience = [
//   {
//     title: "Portal Desa Parakan",
//     description: "Portal Parakan adalah sebuah website resmi berbasis Laravel yang dikembangkan untuk Desa Parakan, Kecamatan Maleber, Kabupaten Kuningan. Website ini menyediakan fitur publikasi berita desa dan layanan pengaduan masyarakat secara online, sebagai upaya mendukung digitalisasi layanan publik tingkat desa.",
//     tech: ["Bootstrap", "Laravel", "MySQL"],
//     image: portalparakan,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Layanan Sewa Busana (Selaras)",
//     description: "This repository contains the source code and documentation for backend Selaras, developed as part of the Program Pembinaan Mahasiswa Wirausaha (P2MW) for supporting Local UMKM in Kabupaten Kuningan",
//     tech: ["Bootstrap", "Laravel", "MySQL"],
//     image: selaras,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Ragam Kuningan",
//     description: "Ragam Kuningan adalah sebuah website yang dibangun untuk mempromosikan potensi wisata dan budaya di Kabupaten Kuningan. Website ini menyediakan informasi tentang tempat wisata, acara budaya, dan produk lokal yang dapat diakses oleh masyarakat dan wisatawan.",
//     tech: ["Bootstrap", "JavaScript"],
//     image: ragamkuningan,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Sistem Distribusi Makan Bergizi Gratis",
//     description: "Sistem Distribusi Makan Bergizi Gratis adalah sebuah aplikasi yang dibangun untuk mendukung program distribusi makanan bergizi ke setiap sekolah. Aplikasi ini mengelola data kebutuhan menu makan, laporan pembelian bahan-bahan, jadwal distribusi, dan laporan kegiatan.",
//     tech: ["ReactJs", "ExpressJs", "MySQL"],
//     image: mbg,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Sistem Pakar Kesehatan Mental",
//     description: "Sistem Pakar Kesehatan Mental adalah sebuah aplikasi yang dibangun untuk memberikan konsultasi dan rekomendasi terkait kesehatan mental. Aplikasi ini menggunakan metode kuesioner untuk mendiagnosis masalah kesehatan mental dan memberikan saran yang sesuai.",
//     tech: ["Tailwind CSS", "Codeigniter", "MySQL"],
//     image: mentalcare,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Galeri Kreatif UMKM",
//     description: "Galeri Kreatif UMKM adalah sebuah platform yang dibangun untuk mempromosikan produk-produk lokal dari Usaha Mikro, Kecil, dan Menengah (UMKM) di Kabupaten Kuningan. Platform ini menyediakan fitur untuk menampilkan produk, profil UMKM, dan informasi terkait lainnya.",
//     tech: ["Bootstrap", "JavaScript"],
//     image: GaleriKreatif,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Sistem Absensi Siswa (Smart Present)",
//     description: "Sistem Absensi Siswa (Smart Present) adalah sebuah aplikasi yang dibangun untuk mempermudah proses absensi siswa di sekolah. Aplikasi digunakan untuk mencatat kehadiran siswa secara digital, menggantikan metode absensi manual.",
//     tech: ["Tailwind CSS", "Codeigniter", "MySQL"],
//     image: smartpresent,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Rest APIs Ruang Tenun",
//     description: "Rest APIs Ruang Tenun adalah sekumpulan API yang dibangun untuk mendukung aplikasi Ruang Tenun. API ini menyediakan endpoint untuk mengelola data pengguna, produk, dan transaksi secara efisien.",
//     tech: ["Tailwind CSS", "Codeigniter", "MySQL"],
//     image: rtab,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Sistem Informasi Hima TI",
//     description: "Sistem Informasi Hima TI adalah sebuah aplikasi yang dibangun untuk mengelola informasi dan kegiatan organisasi Himpunan Mahasiswa Teknik Informatika. Aplikasi ini menyediakan fitur untuk manajemen anggota, pengumuman, dan dokumentasi kegiatan.",
//     tech: ["Livewire", "Laravel", "MySQL"],
//     image: hima,
//     demo: "",
//     github: ""
//   },
//   {
//     title: "Sistem Informasi Rekap Absensi Genbi UNIKU",
//     description: "Sistem Informasi Rekap Absensi Genbi UNIKU adalah sebuah aplikasi yang dibangun untuk mengelola rekap absensi anggota Genbi UNIKU. Aplikasi ini menyediakan fitur untuk pencatatan kehadiran, laporan absensi, dan manajemen anggota.",
//     tech: ["Bootstrap", "Laravel", "MySQL"],
//     image: sigiku,
//     demo: "",
//     github: ""
//   },
// ];
