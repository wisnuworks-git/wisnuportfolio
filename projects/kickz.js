export const kickz = {
  id: "kickz",
  title: "KickZ: Desain Aplikasi Toko Sepatu Online",
  categories: ["uiux", "mobile"],
  tint: "tint-red",

  // Tema warna eksklusif KickZ (KickZ Red & Charcoal Black)
  accentColor: "#FF0000",
  secondaryColor: "#212121",

  summary:
    "Aplikasi marketplace mobile untuk pencari dan pembeli sepatu. Proyek ini menyederhanakan proses belanja, mulai dari penelusuran katalog dan filter ukuran hingga checkout yang jelas dan praktis.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/kickz/kickz.png", // Isi path gambar cover utama nanti, misal: "assets/kickz/cover.webp"
  previewLabel: "Pratinjau UI & Mockup Mobile App KickZ",
  link: "project-detail.html?id=kickz",

  goal:
    "Merancang aplikasi marketplace mobile bagi pencinta sepatu dengan pengalaman belanja yang intuitif, sehingga pengguna dapat menelusuri, membandingkan, dan membeli sepatu dengan mudah.",
  howIDidIt:
    "Saya merancang mobile app KickZ berdasarkan kebutuhan utama berbelanja. Prosesnya mencakup riset eksplorasi dan pemetaan user flow, lalu dilanjutkan dengan Design System yang skalabel, wireframe low-fidelity, dan prototipe high-fidelity interaktif di Figma.",

  aboutProject:
    "KickZ adalah marketplace mobile untuk sepatu yang dirancang untuk memudahkan pencarian produk, pemilihan ukuran, dan checkout. Antarmukanya berfokus pada katalog yang tertata, filter yang responsif, serta transparansi biaya sejak awal di layar mobile.",

  details: {
    category: "UI/UX Design, Mobile App Design, Design System",
    industry: "E-commerce & Ritel Alas Kaki",
    duration: "1 Month",
    role: "UI/UX Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UX Research",
    "Definisi Masalah",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "UI Design",
    "Prototype"
  ],

  // Section tantangan (masalah & solusi)
  challengeGoal: {
    leftBadge: "Masalah",
    leftHeading: "Mencari dan Membeli Sepatu yang Tepat Bisa Memakan Waktu",
    challenge:
      "Belanja sepatu online mengharuskan pengguna menelusuri banyak model dan membandingkan spesifikasi, sehingga sulit untuk segera menemukan ukuran yang sesuai, memeriksa ketersediaan, dan menyelesaikan pembelian.",
    rightBadge: "Solusi",
    rightHeading: "Menciptakan Pengalaman Belanja Sepatu yang Lebih Efisien",
    goalText:
      "KickZ menata produk sepatu dalam katalog yang terstruktur, menyediakan sistem filter yang terarah dan informasi ketersediaan ukuran yang jelas, serta menyederhanakan alur checkout agar pengguna dapat berbelanja dengan yakin."
  },

  // 7 Tahap Design Process sesuai alur proyek KickZ
  designFlow: {
    title: "Proses Desain",
    desc:
      "Proyek ini berfokus memahami kebutuhan pembeli sepatu dan mengembangkannya menjadi desain user interface aplikasi mobile yang intuitif. Proses desain mencakup riset eksplorasi, perumusan masalah, information architecture, user flow pembelian, sistem UI, wireframing, prototyping, dan perangkuman hasil desain akhir.",
    steps: [
      "Riset",
      "Definisi",
      "Information Architecture & User Flow",
      "Sistem UI",
      "Wireframe",
      "Prototype",
      "Hasil"
    ]
  },

  // 7 tahap terpisah sesuai alur proses desain
  phases: [
    {
      step: "TAHAP 01",
      title: "Riset",
      blocks: [
        {
          type: "research",
          heading: "Rencana Eksplorasi & Metode yang Diusulkan",
          intro:
            "Untuk memahami cara pembeli menemukan sepatu, menilai ukuran, dan memutuskan pembelian melalui mobile, tiga metode eksplorasi disusun untuk memvalidasi asumsi dari brief proyek:",
          findings: [
            {
              title: "Wawancara pengguna",
              desc: "Meninjau pengalaman pembelian sepatu terakhir membantu mengidentifikasi proses pencarian produk, perbandingan gaya, keyakinan dalam memilih ukuran, dan kendala saat checkout."
            },
            {
              title: "Tinjauan kompetitor",
              desc: "Membandingkan struktur katalog, kontrol filter, panduan ukuran, informasi stok, dan kejelasan biaya pesanan di berbagai marketplace sneaker."
            },
            {
              title: "Observasi tugas",
              desc: "Mengamati proses pembelian melalui mobile untuk menemukan keraguan saat bernavigasi dan informasi penting yang diperiksa pembeli sebelum membayar."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Proto Persona",
          desc: "Dua profil awal yang disusun berdasarkan brief: Pembeli Terarah (mencari gaya tertentu sesuai anggaran dan ukuran yang diinginkan tanpa harus berulang kali menelusuri katalog) dan Pembeli Eksploratif (membandingkan pilihan sepatu baru serta membutuhkan detail produk yang jelas dan keranjang yang transparan).",
          img: "",
          placeholder: "Placeholder gambar: Proto Persona (Pembeli Terarah & Pembeli Eksploratif)"
        }
      ]
    },
    {
      step: "TAHAP 02",
      title: "Definisi",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Pernyataan Masalah & HMW",
          intro:
            "Tahap ini merumuskan kendala utama dalam berbelanja menjadi tantangan desain yang jelas. Pernyataan masalah menyoroti kesulitan pembeli menemukan produk sesuai kebutuhan, memastikan kecocokan dan stok, serta mengetahui total biaya. Pertanyaan HMW membantu kami memusatkan solusi pada pencarian yang lebih terarah, informasi produk yang meyakinkan, dan checkout dengan rincian biaya yang jelas.",
          statement:
            "Pembeli sepatu online membutuhkan cara yang jelas untuk menyaring produk, memeriksa kecocokan dan ketersediaan, serta memahami keseluruhan biaya sebelum membeli agar dapat menentukan pilihan dengan yakin.",
          hmw: [
            "Bagaimana kita dapat membantu pembeli menemukan sepatu yang sesuai dengan gaya, ukuran, dan anggaran mereka?",
            "Bagaimana kita dapat mengurangi ketidakpastian terkait kecocokan dan ketersediaan produk?",
            "Bagaimana kita dapat membuat proses checkout lebih jelas dan terprediksi, dari keranjang hingga konfirmasi?"
          ],
          conclusion:
            "Pertanyaan-pertanyaan ini menetapkan tiga prioritas: membantu pembeli menemukan sepatu sesuai kebutuhan, membuat informasi ukuran dan stok lebih meyakinkan, serta menampilkan setiap biaya dengan jelas sebelum pesanan dikonfirmasi."
        }
      ]
    },
    {
      step: "TAHAP 03",
      title: "Information Architecture & User Flow",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Struktur ini mencakup lima area utama di mobile: Beranda (Sepatu pilihan, Koleksi, Promo), Katalog (Pencarian & filter, Detail produk, Ukuran & ketersediaan), Wishlist (Produk tersimpan), Keranjang (Tinjau item, Checkout, Ringkasan pesanan), dan Akun (Profil, Alamat, Status pesanan).",
          img: "assets/kickz/ia.webp",
          alt: "Diagram information architecture KickZ",
          placeholder: "Placeholder gambar: Information Architecture KickZ"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Tiga alur yang saling terhubung mencakup akses akun, proses pembelian sepatu, serta aktivitas pendukung seperti wishlist dan pengelolaan profil.",
          img: "assets/kickz/user_flow.webp",
          alt: "Diagram user flow KickZ",
          placeholder: "Placeholder gambar: User Flow KickZ"
        }
      ]
    },
    {
      step: "TAHAP 04",
      title: "UI System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Tipografi, Palet Warna & Komponen UI",
          desc: "Memadukan heading display Neue Plak dengan teks UI Poppins yang bersih dan ritme spacing delapan poin. Paletnya menggunakan KickZ Red (#FF0000), Black (#212121), Gray (#5B5B5B), dan Light Gray (#F5F5F5), disertai penanda ukuran yang tidak tersedia dan tombol aksi yang mudah diakses.",
          img: "assets/kickz/design_system.png",
          placeholder: "Placeholder gambar: Design System KickZ (Tipografi, Warna & Komponen)"
        }
      ]
    },
    {
      step: "TAHAP 05",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Alur Mobile Low-Fidelity",
          desc: "Wireframe ini didesain untuk memvalidasi seluruh sketsa halaman dan fitur yang ada didalamnya, mencakup encakup Katalog, Detail Produk, Keranjang, dan Checkout.",
          img: "assets/kickz/lofi.png",
          placeholder: "Placeholder gambar: Wireframe Low-Fidelity (Katalog, Detail, Keranjang & Checkout)"
        }
      ]
    },
    {
      step: "TAHAP 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "UI High-Fidelity & Mockup Mobile",
          desc: "Layar high-fidelity menerapkan identitas visual merah-putih KickZ yang dinamis ke dalam prototipe belanja mobile, menghubungkan pencarian produk, pemilihan ukuran, dan checkout.",
          img: "assets/kickz/hifi.png",
          placeholder: "Placeholder gambar: Layar Mobile High-Fidelity KickZ"
        },
        {
          type: "appMockup",
          heading: "Pratinjau Aplikasi dalam Mockup",
          desc: "Pratinjau layar beranda KickZ pada perangkat mobile.",
          img: "assets/kickz/mockup.png",
          placeholder: "Placeholder gambar: Mockup Pratinjau Aplikasi KickZ",
          alt: "Layar beranda mobile KickZ dalam mockup ponsel"
        }
      ]
    },
    {
      step: "TAHAP 07",
      title: "Hasil",
      blocks: [
        {
          type: "research",
          heading: "Hasil Proyek",
          intro:
            "Proyek ini menjadikan kendala umum dalam belanja sepatu online menjadi desain aplikasi mobile yang terstruktur, dengan menghubungkan pencarian produk, pemilihan ukuran, dan checkout dalam satu alur yang jelas.",
          findings: [
            {
              title: "Pencarian produk lebih terarah",
              desc: "Struktur katalog dan filter membantu pembeli menyaring pilihan sepatu berdasarkan gaya, ukuran, dan anggaran."
            },
            {
              title: "Informasi ukuran dan ketersediaan lebih jelas",
              desc: "Layar produk memudahkan pengguna memeriksa pilihan ukuran dan status stok sebelum menambahkan produk ke keranjang."
            },
            {
              title: "Checkout yang lebih transparan",
              desc: "Alur keranjang dan checkout menampilkan detail pesanan serta total biaya saat pembeli melanjutkan proses pembelian."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Jelajahi Prototipe Mobile",
    desc: "Coba katalog KickZ, pemilih ukuran, dan alur checkout langsung di Figma.",
    figmaUrl: "https://www.figma.com/proto/6WkXTSqi0aSZtteUObu2AB/KickZ-E-Commerce-App-UI?node-id=282-784&viewport=340%2C2787%2C0.55&t=nv7RvhtWyHRtcNXk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=87%3A4449&show-proto-sidebar=1&page-id=0%3A1", // Ganti dengan link prototype Figma KickZ
    buttonLabel: "Buka Prototipe di Figma"
  }
};