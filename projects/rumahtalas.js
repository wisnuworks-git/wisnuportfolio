export const rumahtalas = {
  id: "rumahtalas",
  title: "Desain Website Rumah Talas Bogor",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Tema warna eksklusif Rumah Talas Bogor (Dark Green & Moss)
  accentColor: "#1E442F",
  secondaryColor: "#4B6959",

  summary:
    "Desain website e-commerce responsif untuk brand oleh-oleh brownies talas, Rumah Talas Bogor. Proyek ini bertujuan meningkatkan pengalaman belanja online, memperkuat identitas brand, serta menyediakan edukasi produk yang jelas di desktop maupun mobile.",
  tags: ["UI/UX Design", "Website Design", "Wireframing", "Design System", "Prototyping"],
  image: "assets/rumahtalas/rumahtalas.webp", // Isi path gambar cover utama nanti, misal: "assets/rumahtalas/cover.webp"
  previewLabel: "Pratinjau Website Toko Online Rumah Talas Bogor",
  link: "project-detail.html?id=rumahtalas",

  goal:
    "Merancang toko online responsif untuk Rumah Talas Bogor dengan alur belanja yang intuitif, identitas lokal yang kuat, serta pemesanan online melalui perangkat desktop dan mobile.",
  howIDidIt:
    "Sebagai bagian dari tim desain, saya terlibat mulai dari User Research dan perumusan masalah hingga information architecture, user flow, wireframing, pembuatan Design System, dan prototyping high-fidelity interaktif. Hasilnya adalah antarmuka terstruktur yang siap dikembangkan.",

  aboutProject:
    "Proyek website e-commerce ini dikerjakan oleh tim UI/UX beranggotakan dua orang selama magang di Kreavoks, sebuah agensi digital. Dirancang untuk Rumah Talas Bogor, brand oleh-oleh lokal yang dikenal dengan brownies talasnya, website ini bertujuan memperkuat identitas brand, memberikan informasi tentang ragam produk, serta menyediakan platform yang mudah diakses untuk menjelajahi dan membeli oleh-oleh.",

  details: {
    category: "UI/UX Design, Web Design, Responsive Design",
    industry: "Makanan & Minuman, Oleh-oleh Lokal",
    duration: "2 Bulan",
    role: "UX Researcher, UI Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UX Research",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "UI Design",
    "Prototype"
  ],

  // Section masalah & solusi (2 kolom warna Dark Green & Cream)
  challengeGoal: {
    leftBadge: "Masalah",
    leftHeading: "Menyatukan Produk, Identitas Brand, dan Informasi Talas dalam Satu Pengalaman",
    challenge:
      "Rumah Talas Bogor menawarkan beragam olahan talas, termasuk brownies dan bolu. Tantangannya adalah menampilkan produk dengan jelas, mengomunikasikan identitas brand, serta memberikan informasi tentang talas kepada pengunjung sekaligus mendorong pembelian.",
    rightBadge: "Solusi",
    rightBackground: "#F0EBC3",
    rightTextColor: "#1E442F",
    rightHeading: "Menciptakan Website yang Menampilkan Produk, Identitas Brand, dan Informasi Talas",
    goalText:
      "Solusinya adalah membuat website yang menampilkan produk dengan jelas, memperkuat identitas brand, serta memberikan informasi kepada pelanggan tentang produk berbahan talas melalui pengalaman eksplorasi dan pemesanan yang menarik."
  },

  designFlow: {
    title: "Proses Desain",
    desc:
      "Proses desain dimulai dari riset dan perumusan masalah, lalu berlanjut ke Information Architecture dan User Flow untuk menjelajahi produk, mengenal brand, serta melakukan pemesanan. Rancangan ini kemudian dikembangkan melalui Design System, wireframe, dan prototipe high-fidelity responsif untuk desktop dan mobile.",
    steps: [
      "Riset",
      "Definisi Masalah",
      "Information Architecture & User Flow",
      "Design System",
      "Wireframe",
      "Prototype"
    ]
  },

  // 6 tahap terpisah sesuai alur proses desain
  phases: [
    {
      step: "TAHAP 01",
      title: "Riset",
      blocks: [
        {
          type: "research",
          heading: "Temuan Utama",
          intro:
            "Untuk memahami cara pelanggan menemukan, membandingkan, dan memutuskan pembelian oleh-oleh makanan lokal, saya melakukan wawancara pengguna dan analisis kompetitor guna mengetahui informasi yang mereka cari sebelum memesan:",
          findings: [
            {
              title: "Produk perlu ditampilkan dengan lebih jelas",
              desc: "Pelanggan ingin melihat jenis produk, rasa, dan harga secara sekilas sebelum memutuskan untuk memesan."
            },
            {
              title: "Cerita brand sulit ditemukan",
              desc: "Pengunjung kesulitan memahami identitas lokal Rumah Talas Bogor dan fokusnya pada talas jika hanya melihat daftar produk."
            },
            {
              title: "Talas belum dikenal banyak orang",
              desc: "Sebelum membeli, pengguna ingin mengetahui apa itu talas dan mengapa produk olahannya cocok menjadi oleh-oleh khas Bogor."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc: "Mewakili Rani (28, pegawai kantor · pembeli hadiah online) yang menginginkan penelusuran mobile yang cepat dan informasi harga yang jelas, serta Rizki (34, pengunjung Bogor · pencari oleh-oleh) yang mencari cerita lokal autentik dan lokasi gerai.",
          img: "assets/rumahtalas/persona.webp",
          placeholder: "Placeholder gambar: User Persona (Rani & Rizki)"
        }
      ]
    },
    {
      step: "TAHAP 02",
      title: "Perumusan Masalah",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Pernyataan Masalah & HMW",
          intro:
            "Tahap ini mengembangkan hasil riset pelanggan menjadi tantangan desain yang terarah. Pernyataan masalah menyoroti kebutuhan pelanggan untuk mengenal produk talas dan brand sebelum membeli. Pertanyaan HMW membantu kami menentukan informasi yang perlu ditampilkan agar produk mudah dipilih, cerita brand lebih dikenal, dan talas lebih menarik untuk dijelajahi.",
          statement:
            "Pelanggan Rumah Talas Bogor membutuhkan cara yang jelas dan menarik untuk menjelajahi produk berbahan talas, memahami brand, dan mengenal talas dalam satu tempat agar yakin untuk memesan.",
          hmw: [
            "Bagaimana kita dapat menampilkan produk berbahan talas dengan jelas agar pelanggan dapat memilih dan memesan dengan yakin?",
            "Bagaimana kita dapat mengomunikasikan identitas brand Rumah Talas Bogor di seluruh pengalaman website?",
            "Bagaimana kita dapat memberikan informasi tentang talas dengan cara yang mendorong pelanggan untuk menjelajahi produk dan membeli?"
          ],
          conclusion:
            "Pertanyaan tersebut menetapkan tiga prioritas desain: menampilkan produk talas dengan jelas, membuat cerita Rumah Talas Bogor lebih mudah dikenali, dan menjelaskan talas untuk mendukung keputusan pembelian yang meyakinkan."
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
          desc: "Sitemap mengelompokkan website ke dalam empat halaman utama: Beranda, Produk (Katalog, Pencarian & Filter, Detail Produk), Tentang Kami (Cerita Brand & Informasi Talas), serta Kontak (Informasi Gerai & Tautan Marketplace).",
          img: "assets/rumahtalas/ia.webp",
          placeholder: "Placeholder gambar: Information Architecture / Sitemap"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Dua alur utama dipetakan: alur pembelian pelanggan (Beranda → Jelajahi Produk → Detail Produk → Klik “Beli Sekarang” → Pilih Marketplace → Pesanan Dikonfirmasi) dan alur brand & informasi (Beranda → Cerita Brand → Mengenal Talas → Temukan Gerai Terdekat).",
          img: "assets/rumahtalas/user_flow.webp",
          placeholder: "Placeholder gambar: Alur Pembelian Pelanggan & Alur Informasi Brand"
        }
      ]
    },
    {
      step: "TAHAP 04",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Tipografi, Palet Warna & Komponen UI",
          desc: "Palet memadukan Dark Green (#1E442F), Moss (#4B6959), dan Cream (#F0EBC3) khas Rumah Talas Bogor. Heading serif Crimson Text menghadirkan kesan lokal yang hangat, dipadukan dengan tipografi isi Inter yang bersih dan komponen UI yang dapat digunakan kembali.",
          img: "assets/rumahtalas/design_system.webp",
          placeholder: "Placeholder gambar: Design System (Tipografi, Warna & Komponen UI)"
        }
      ]
    },
    {
      step: "TAHAP 05",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Wireframe Low-Fidelity",
          desc: "Wireframe low-fidelity menetapkan layout, hierarki hero, tampilan produk, dan bagian informasi talas pada layar desktop dan mobile sebelum penerapan styling visual.",
          img: "assets/rumahtalas/wireframe.webp",
          placeholder: "Placeholder gambar: Wireframe Low-Fidelity (Desktop & Mobile)"
        }
      ]
    },
    {
      step: "TAHAP 06",
      title: "Prototipe & Hasil",
      blocks: [
        {
          type: "imageSlot",
          heading: "Prototipe High-Fidelity",
          desc: "Layar high-fidelity dihubungkan menjadi prototipe interaktif agar penelusuran produk, informasi talas, dan checkout marketplace dapat diuji melalui desktop maupun mobile.",
          img: "assets/rumahtalas/hifi.webp",
          placeholder: "Placeholder gambar: Prototipe High-Fidelity (Desktop & Mobile)"
        },
        {
          type: "webMockup",
          heading: "Pratinjau Website dalam Mockup",
          desc: "Pratinjau desain website Rumah Talas Bogor pada desktop dan mobile.",
          img: "assets/rumahtalas/mockup.webp",
          alt: "Website Rumah Talas Bogor pada mockup desktop dan mobile",
          siteName: "Rumah Talas Bogor"
        },
        {
          type: "research",
          heading: "Hasil",
          intro:
            "Proyek ini menghasilkan desain toko online responsif yang menyatukan produk, identitas brand, dan informasi talas dalam satu pengalaman yang utuh:",
          findings: [
            {
              title: "Responsif di berbagai perangkat",
              desc: "Layout desktop dan mobile yang konsisten, disesuaikan untuk pemesanan cepat melalui ponsel maupun penelusuran yang lebih mendalam."
            },
            {
              title: "Design System yang skalabel",
              desc: "Dokumentasi tipografi, token warna, dan komponen yang dapat digunakan kembali, siap diserahkan kepada developer."
            },
            {
              title: "Proses desain yang menyeluruh",
              desc: "Mencakup enam tahap, mulai dari User Research dan information architecture hingga prototyping interaktif."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Jelajahi Prototipe Interaktif",
    desc: "Telusuri katalog produk yang responsif, halaman informasi talas, dan alur pemesanan di Figma.",
    figmaUrl: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=86-24599&viewport=3721%2C-3387%2C0.25&t=X14WzISQdyvp0N83-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=86%3A24599&page-id=85%3A18069", // Ganti dengan link prototype Figma Rumah Talas Bogor
    buttonLabel: "Buka Prototipe di Figma"
  }
};