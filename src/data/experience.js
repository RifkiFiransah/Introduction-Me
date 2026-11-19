import GaleriKreatif from "../assets/experience/galeri.webp";
import feparakan from "../assets/experience/feparakan.webp";
import beparakan from "../assets/experience/beparakan.webp";
import simplepos from "../assets/experience/simplepos.webp";
import ragamkuningan from "../assets/experience/ragamku.webp";
import mbg from "../assets/experience/mbg.webp";
import loginMbg from "../assets/projects/mbg.webp";
import agrinex from "../assets/experience/agrinex.webp";

export const experience = [
  {
    title: "Ragam Kuningan",
    slug: "ragam-kuningan",
    description: {
      id: "Platform digital promosi wisata dan budaya Kabupaten Kuningan yang dirancang untuk meningkatkan visibilitas destinasi lokal, acara budaya, dan produk khas daerah. Dikembangkan dengan arsitektur yang sederhana namun performa dan SEO-friendly, sehingga informasi dapat diakses cepat oleh masyarakat maupun wisatawan dan mendukung pertumbuhan ekonomi lokal melalui pemasaran digital.",
      en: "A digital platform for promoting tourism and culture in Kuningan Regency, built to raise the visibility of local destinations, cultural events, and regional products. A straightforward architecture keeps the site fast and search-friendly, so residents and visitors can find information quickly while local businesses reach a wider audience.",
    },
    tech: ["Bootstrap", "JavaScript"],
    image: ragamkuningan,
    gallery: [
      {
        src: ragamkuningan,
        caption: {
          id: "Beranda dengan sorotan wisata budaya Kuningan",
          en: "Home page highlighting Kuningan's cultural tourism",
        },
      },
    ],
    demo: "",
    github: "https://github.com/RifkiFiransah/Ragam-Kuningan",
  },
  {
    title: "Galeri Kreatif UMKM",
    slug: "galeri-kreatif-umkm",
    description: {
      id: "Platform digital untuk memberdayakan pelaku Usaha Mikro, Kecil, dan Menengah (UMKM) di Kabupaten Kuningan melalui pemasaran produk secara online. Website menampilkan katalog produk, profil UMKM, dan informasi pendukung yang dikemas dengan tampilan menarik dan mudah digunakan, bertujuan memperluas jangkauan pasar dan meningkatkan daya saing produk lokal di era ekonomi digital.",
      en: "A digital platform that helps micro, small, and medium enterprises (MSMEs) in Kuningan Regency market their products online. The site presents a product catalogue, business profiles, and supporting information in a clear, approachable layout, widening market reach and helping local products compete in the digital economy.",
    },
    tech: ["Bootstrap", "JavaScript"],
    image: GaleriKreatif,
    gallery: [
      {
        src: GaleriKreatif,
        caption: {
          id: "Beranda dengan sorotan koleksi kerajinan UMKM",
          en: "Home page highlighting the MSME craft collection",
        },
      },
    ],
    demo: "",
    github: "https://github.com/RifkiFiransah/Galeri-Kreatif",
  },
  {
    title: "Smart Irrigation System",
    slug: "smart-irrigation-system",
    role: "Web Developer",
    description: {
      id: "Sistem monitoring dan kontrol irigasi pintar berbasis web yang terintegrasi real-time dengan 12 node sensor IoT di lapangan. Sistem mengumpulkan data kondisi lingkungan secara berkala melalui RESTful API dan menjadwalkan penyiraman secara otomatis berdasarkan kebutuhan tanaman, sehingga mengoptimalkan penggunaan air, mengurangi biaya operasional, dan meningkatkan efisiensi pengelolaan lahan pertanian secara signifikan.",
      en: "A web-based smart irrigation monitoring and control system connected in real time to 12 IoT sensor nodes in the field. It collects environmental readings through a RESTful API and schedules watering automatically based on crop needs, cutting water use and operating costs while improving how the land is managed.",
    },
    tech: ["Laravel", "MySQL", "RESTful API", "Task Scheduler"],
    image: agrinex,
    gallery: [
      {
        src: agrinex,
        caption: {
          id: "Dashboard pemantauan node sensor dan cuaca",
          en: "Sensor node and weather monitoring dashboard",
        },
      },
    ],
    github: "https://github.com/RifkiFiransah/agrinex-smartdrip",
    demo: "",
  },
  {
    title: "Sistem Distribusi MBG",
    slug: "sistem-distribusi-mbg",
    role: "Full-Stack Web Developer",
    description: {
      id: "Aplikasi web distribusi logistik end-to-end untuk mendukung program Makan Bergizi Gratis (MBG), mengelola proses mulai dari perencanaan kebutuhan menu sekolah, pengadaan bahan pangan, hingga penjadwalan dan pelaporan distribusi. Dibangun dengan arsitektur RESTful API dan enkripsi AES-128 untuk menjaga keamanan data, sistem ini menghadirkan alur kerja yang terstruktur, transparan, dan dapat diukur guna memastikan setiap tahapan distribusi berjalan efektif dan akurat.",
      en: "An end-to-end logistics distribution web app supporting Indonesia's Free Nutritious Meals (MBG) programme, covering school menu planning, ingredient procurement, and distribution scheduling and reporting. Built on a RESTful API with AES-128 encryption, it keeps each stage structured, transparent, and measurable.",
    },
    tech: [
      "React.js",
      "Node.js (Express.js)",
      "MySQL",
      "RESTful API",
      "Postman",
      "AES-128",
    ],
    image: mbg,
    gallery: [
      {
        src: mbg,
        caption: {
          id: "Dashboard operasional distribusi",
          en: "Distribution operations dashboard",
        },
      },
      {
        src: loginMbg,
        caption: {
          id: "Halaman login SPPG",
          en: "SPPG login page",
        },
      },
    ],
    demo: "",
  },
  {
    title: "Simple Point of Sales (POS)",
    slug: "simple-point-of-sales",
    role: "Web Developer",
    description: {
      id: "Aplikasi kasir modern untuk tata kelola transaksi penjualan yang dibangun di atas Laravel 12 dengan panel admin Filament v4. Menyediakan pengelolaan produk, transaksi, riwayat penjualan, dan laporan secara real-time dalam satu antarmuka yang bersih dan responsif, membantu pemilik usaha memantau performa bisnis, mempercepat proses transaksi, serta meminimalkan kesalahan pencatatan manual.",
      en: "A modern point-of-sale application for managing sales, built on Laravel 12 with a Filament v4 admin panel. It handles products, transactions, sales history, and reports in one clean, responsive interface, helping owners track performance, speed up checkout, and reduce manual bookkeeping errors.",
    },
    tech: ["PHP Laravel", "Filament v4", "MySQL", "Tailwind CSS"],
    image: simplepos,
    gallery: [
      {
        src: simplepos,
        caption: {
          id: "Dashboard admin dengan ringkasan penjualan",
          en: "Admin dashboard with sales summary",
        },
      },
    ],
    github: "https://github.com/RifkiFiransah/Simpel-POS",
    demo: "",
  },
  {
    title: "Portal Desa Parakan",
    slug: "portal-desa-parakan",
    role: "Web Developer",
    description: {
      id: "Portal resmi Desa Parakan, Kecamatan Maleber, Kabupaten Kuningan untuk mendorong digitalisasi layanan publik tingkat desa. Menghadirkan publikasi berita kegiatan desa, sistem pengaduan masyarakat secara online, serta informasi layanan yang mudah diakses. Portal ini meningkatkan transparansi birokrasi, mempercepat penyampaian informasi kepada warga, dan memperkuat partisipasi masyarakat dalam pembangunan desa.",
      en: "The official portal for Parakan Village, Maleber District, Kuningan Regency, built to digitise public services at village level. It publishes village news, runs an online complaint channel, and makes service information easy to reach, improving transparency and resident participation.",
    },
    tech: ["PHP Laravel", "MySQL", "Bootstrap"],
    image: beparakan,
    gallery: [
      {
        src: feparakan,
        caption: {
          id: "Halaman publik desa",
          en: "Village public page",
        },
      },
      {
        src: beparakan,
        caption: {
          id: "Dashboard admin berita dan pengaduan",
          en: "Admin dashboard for news and complaints",
        },
      },
    ],
    github: "https://github.com/RifkiFiransah/Portal-Parakan",
    demo: "",
  },
];
