export const lokality = {
  id: "lokality",
  title: "Redesain & Pengembangan Ulang Website Lokality",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Tema warna eksklusif Lokality
  accentColor: "#689F38",
  secondaryColor: "#E65100",

  summary:
    "Redesain dan pengembangan website Lokality, perusahaan produsen dan penjual produk mie bebas gluten. Proyek ini bertujuan agar website lebih informatif dalam mengenalkan keunggulan produk, sekaligus memperjelas alur belanja bagi pelanggan ritel dan pengajuan kemitraan bagi calon mitra B2B.",
  tags: ["UI/UX Design", "Web Development", "SEO Optimization"],
  image: "assets/lokality/lokality.webp",
  previewLabel: "Sampul Redesain Website Lokality",
  link: "project-detail.html?id=lokality",
  liveUrl: "https://lokality.id",

  goal:
    "Meningkatkan penyajian produk dan struktur informasi website agar produk mi bebas gluten Lokality lebih mudah dipahami, membangun identitas brand yang lebih konsisten di seluruh website, serta menyediakan navigasi dan ajakan bertindak yang lebih jelas bagi pelanggan ritel dan mitra B2B.",
  howIDidIt:
    "Saya menerapkan Design Thinking dan SDLC Prototyping, mulai dari User Research dan analisis kebutuhan hingga information architecture, wireframe, serta prototipe high-fidelity secara iteratif. Setelah itu, saya mengimplementasikan website responsif menggunakan WordPress. Evaluasi setelah peluncuran dirangkum pada bagian hasil di bawah.",

  aboutProject:
    "Redesain lokality.id ditujukan bagi dua audiens: pelanggan ritel yang mencari informasi produk dan mitra B2B yang menjajaki kolaborasi. Proyek ini mencakup informasi produk, informasi perusahaan, alur pembelian, dan pertanyaan kemitraan.",

  details: {
    category: "UI/UX Design, Pengembangan Website, SEO Optimization",
    industry: "Makanan & Minuman, Produk Bebas Gluten",
    duration: "8 Bulan",
    role: "UX researcher, UI designer,Web developer",
    tools: "Figma, Photoshop, Illustrator, WordPress"
  },

  services: [
    "UX Research",
    "UI Design",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "Prototype",
    "Website Development",
    "SEO Optimization"
  ],

  designFlow: {
    desc:
      "Proses ini memadukan SDLC Prototyping dan Design Thinking dalam enam tahap: merumuskan kebutuhan (Requirements), membuat rancangan awal (Quick Designs), membangun purwarupa (Build Prototype), melakukan evaluasi serta penyempurnaan berulang (User Evaluation dan Refining Prototype), hingga implementasi dan pemeliharaan website (Implement and Maintain).",
    diagramImg: "assets/lokality/sdlc.webp",
    diagramLabel: "Diagram Alur Desain & Pengembangan (SDLC Prototyping × Design Thinking)"
  },

  // Pengelompokan tahap khusus proyek Lokality
  phases: [
    {
      step: "STAGE 01",
      title: "Research & Requirements",
      subtitle: "Design Thinking: Empathize & Define",
      blocks: [
        {
          type: "research",
          heading: "Riset",
          intro:
            "Saya melakukan observasi terhadap website yang sudah ada, wawancara dengan pihak internal, pembeli, sekaligus reseller (B2B), serta analisis kompetitor untuk memahami hal yang membuat informasi produk dan langkah selanjutnya sulit ditemukan. Ketiga metode tersebut mengungkap tiga kendala yang sering muncul:",
          findings: [
            {
              title: "Produk sulit dipahami",
              desc: "Pengunjung harus membaca paragraf panjang untuk mengetahui keunggulan mi bebas gluten dan cara menggunakannya."
            },
            {
              title: "Brand terasa kurang dikenal",
              desc: "Visual website belum mencerminkan identitas Lokality, dan bukti kredibilitas seperti sertifikasi masih terbatas."
            },
            {
              title: "Langkah selanjutnya tidak jelas",
              desc: "Pembeli dan mitra kesulitan menemukan tempat untuk membeli atau cara menghubungi tim."
            }
          ]
        },
        {
          type: "problemDef",
          heading: "Perumusan Masalah",
          intro:
            "Tahap ini mengolah temuan riset dari pembeli ritel dan mitra B2B menjadi tantangan desain yang jelas. Pernyataan masalah menunjukkan kesulitan memahami produk, mempercayai informasi brand, dan mengetahui langkah selanjutnya. Pertanyaan HMW membantu kami menentukan informasi dan jalur yang perlu disediakan agar pembeli memahami produk serta cara membeli, sementara mitra dapat menghubungi tim dengan mudah.",
          statement:
            "Pembeli ritel dan mitra B2B membutuhkan cara yang jelas dan tepercaya untuk memahami produk Lokality yang dibuat tanpa gluten serta menentukan langkah selanjutnya. Website saat ini mengandalkan teks yang padat, kurang menampilkan identitas brand dan bukti kepercayaan, serta belum menjelaskan tempat membeli atau cara menghubungi tim.",
          hmw: [
            "Bagaimana kita dapat menyajikan informasi produk agar lebih mudah dipahami dan menarik?",
            "Bagaimana kita dapat membangun kredibilitas brand melalui visual dan dokumentasi yang konsisten?",
            "Bagaimana kita dapat menyediakan alur yang jelas agar pelanggan dapat membeli dan mitra dapat menghubungi tim?"
          ],
          conclusion:
            "Pertanyaan ini menetapkan tiga prioritas redesain: memudahkan pemahaman informasi produk, memperkuat kepercayaan terhadap brand, dan memudahkan penemuan alur pembelian serta kemitraan."
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc: "Dua persona mewakili target audiens: Sari Wulandari (35), pembeli ritel yang peduli kesehatan, dan Budi (35), pemilik usaha katering B2B.",
          layout: "side-by-side",
          images: [
            {
              label: "Pembeli Ritel: Sari",
              img: "assets/lokality/UX%20Persona%20Sari.png",
              placeholder: "Placeholder persona: Sari, Pembeli Ritel yang Peduli Kesehatan"
            },
            {
              label: "Mitra B2B: Budi",
              img: "assets/lokality/UX%20Persona%20Budi.png",
              placeholder: "Placeholder persona: Budi, Pemilik Usaha Katering B2B"
            }
          ]
        },
        {
          type: "problemsSolutions",
          heading: "Masalah & Solusi",
          items: [
            {
              num: "01",
              problemTitle: "Informasi Produk Sulit Dipahami",
              problemDesc:
                "Website terlalu mengandalkan teks untuk menjelaskan produk Lokality yang dibuat tanpa gluten, sehingga informasi produk kurang menarik dan lebih sulit dipahami.",
              solutionTitle: "Menyajikan Informasi Produk dengan Lebih Menarik",
              solutionDesc:
                "Saya menggunakan hierarki informasi yang lebih jelas, konten visual, dan bagian informasi khusus agar produk lebih mudah dipahami."
            },
            {
              num: "02",
              problemTitle: "Kehadiran Digital Brand Belum Kuat",
              problemDesc:
                "Website belum secara konsisten mencerminkan identitas visual Lokality dan belum memiliki aset visual autentik untuk membangun kredibilitas.",
              solutionTitle: "Membangun Pengalaman Brand yang Lebih Kuat",
              solutionDesc:
                "Saya mengembangkan Design System yang konsisten serta menambahkan dokumentasi perusahaan, sertifikasi, penghargaan, dan video profil untuk memperkuat kredibilitas."
            },
            {
              num: "03",
              problemTitle: "Informasi & Navigasi Belum Tertata",
              problemDesc:
                "Informasi belum memiliki hierarki yang jelas sehingga pengguna kesulitan menjelajahi produk, konten edukasi, dan informasi perusahaan.",
              solutionTitle: "Menyusun Ulang Pengalaman Website",
              solutionDesc:
                "Saya mengelompokkan website ke dalam enam bagian: Beranda, Tentang, Produk, Kemitraan, Blog, dan Kontak. Susunan ini memudahkan pengguna menelusuri informasi."
            },
            {
              num: "04",
              problemTitle: "Alur Konversi Belum Jelas",
              problemDesc:
                "Alur pembelian dan kemitraan membingungkan, dengan CTA yang terbatas serta akses langsung ke kanal pembelian atau komunikasi yang belum memadai.",
              solutionTitle: "Membuat Alur Aksi yang Lebih Jelas",
              solutionDesc:
                "Saya menambahkan call to action yang lebih jelas, integrasi WhatsApp, tautan marketplace, dan halaman kemitraan yang terstruktur."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Information Architecture & Wireframe",
      subtitle: "Design Thinking: Ideate & Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Sitemap mengelompokkan website ke dalam enam bagian: Beranda, Tentang, Produk, Kemitraan, Blog, dan Kontak. Sitemap ini juga menyediakan alur khusus bagi mitra B2B.",
          img: "assets/lokality/lokality_information_architecture.webp",
          placeholder: "Placeholder gambar: Information Architecture / Sitemap"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Empat user flow memetakan cara pengunjung membangun kepercayaan, mengenal produk Lokality, berbelanja sebagai pelanggan ritel, dan terhubung sebagai calon mitra B2B.",
          images: [
            {
              label: "Alur Kredibilitas",
              img: "assets/lokality/Flow%201_%20Credibility.png",
              placeholder: "Placeholder User Flow: Membangun Kredibilitas Brand"
            },
            {
              label: "Alur Informasi Produk",
              img: "assets/lokality/Flow%202_%20Education.png",
              placeholder: "Placeholder User Flow: Menjelajahi Informasi Produk"
            },
            {
              label: "Alur Belanja Pelanggan",
              img: "assets/lokality/Flow%203_%20Customer%20Shopping.png",
              placeholder: "Placeholder User Flow: Belanja Pelanggan Ritel"
            },
            {
              label: "Alur Kemitraan B2B",
              img: "assets/lokality/Flow%204_%20Prospective%20B2B%20Partner.png",
              placeholder: "Placeholder User Flow: Pertanyaan Kemitraan B2B"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Wireframe Low-Fidelity",
          desc: "Saya mengembangkan user flow menjadi wireframe low-fidelity untuk memvalidasi struktur halaman dan hierarki konten sebelum desain visual.",
          img: "assets/lokality/lokality_wireframe.webp",
          placeholder: "Placeholder gambar: Wireframe Low-Fidelity"
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Visual Design & Prototyping",
      subtitle: "Design System & High-Fidelity UI",
      blocks: [
        {
          type: "imageSlot",
          heading: "Design System",
          desc: "Design System memadukan tipografi Poppins dan Inter dengan warna hijau alami serta rona bumi yang khas brand Lokality.",
          img: "assets/lokality/design_system_lokality.webp",
          placeholder: "Placeholder gambar: Design System (Tipografi, Warna & Komponen)"
        },
        {
          type: "imageSlot",
          heading: "Prototipe High-Fidelity",
          desc: "High-fidelity prototype di Figma menampilkan antarmuka yang responsif pada perangkat desktop.",
          img: "assets/lokality/hifi_lokality.webp",
          placeholder: "Placeholder gambar: Layar Prototipe High-Fidelity"
        }
      ]
    },
    {
      step: "STAGE 04 & 05",
      title: "Evaluation & Refinement",
      subtitle: "Design Thinking: Test · Iterative Feedback Loop",
      compactImages: true,
      blocks: [
        {
          type: "textBlock",
          heading: "Pengujian & Penyempurnaan Iteratif",
          desc: "Feedback dari pengguna dan stakeholder menjadi dasar penyempurnaan hierarki visual, informasi produk, serta call to action WhatsApp dan marketplace sebelum pengembangan."
        },
        {
          type: "research",
          heading: "Iterasi 1: Penyempurnaan Desain High-Fidelity",
          intro:
            "Berdasarkan daftar revisi yang disepakati dari feedback stakeholder, sejumlah penyempurnaan visual dan struktur diterapkan pada prototipe high-fidelity dan divalidasi melalui wawancara lanjutan sebelum pengembangan:",
          findings: [
            {
              title: "1. Elemen Antarmuka Global",
              desc: "Mengubah kolase foto dokumentasi menjadi layout slider/carousel dan memperbarui tautan media sosial footer dengan mengganti X menjadi TikTok serta menambahkan LinkedIn."
            },
            {
              title: "2. Kemitraan",
              desc: "Menambahkan bagian khusus tentang manfaat kemitraan pada halaman HoReCa (Hotel, Restaurant, and Catering) dan memperbarui tampilan produk dengan visual hidangan Freemie."
            },
            {
              title: "3. Tentang Kami",
              desc: "Menambahkan narasi yang memperkenalkan Lokality dan Freemie sebagai bagian dari perusahaan, dengan logo Freemie di awal bagian cerita, serta mengubah segmen target dari ibu hamil menjadi konsumen vegan."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Penyempurnaan Global (Iterasi 1)",
          desc: "Pembaruan visual diterapkan pada galeri dokumentasi dan tautan media sosial footer.",
          images: [
            {
              label: "1.1 Slider/Carousel Galeri Dokumentasi",
              desc: "Mengubah kolase foto dokumentasi statis menjadi layout slider/carousel agar galeri terlihat lebih rapi dan mudah ditelusuri.",
              img: "assets/lokality/iterations/slider.webp",
              placeholder: "Placeholder gambar: Kolase Foto Diubah Menjadi Slider/Carousel"
            },
            {
              label: "1.2 Ikon Media Sosial Footer (TikTok & LinkedIn)",
              desc: "Memperbarui tautan media sosial footer dengan mengganti ikon X menjadi TikTok dan menambahkan LinkedIn agar mencerminkan platform aktif Lokality.",
              img: "assets/lokality/iterations/footer.webp",
              placeholder: "Placeholder gambar: Daftar Media Sosial Footer Diperbarui (TikTok & LinkedIn)"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Penyempurnaan Kemitraan (Iterasi 1)",
          desc: "Menambahkan bagian khusus tentang manfaat kemitraan HoReCa dan memperbarui visual produk dengan hidangan Freemie.",
          images: [
            {
              label: "2.1 Bagian Manfaat Kemitraan HoReCa",
              desc: "Menambahkan bagian khusus di halaman HoReCa yang menjelaskan manfaat utama kemitraan bagi calon klien bisnis.",
              img: "assets/lokality/iterations/horeca_benefits.webp",
              placeholder: "Placeholder gambar: Bagian Manfaat Kemitraan HoReCa Ditambahkan"
            },
            {
              label: "2.2 Visual Produk Kuliner Freemie",
              desc: "Memperbarui bagian tampilan produk dengan foto hidangan yang dibuat menggunakan produk mi Freemie.",
              img: "assets/lokality/iterations/culinary_visuals.webp",
              placeholder: "Placeholder gambar: Bagian Hidangan Produk Diperbarui dengan Visual Freemie"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Penyempurnaan Tentang Kami (Iterasi 1)",
          desc: "Memperbarui narasi arsitektur brand dengan logo Freemie dan mengarahkan segmen target konsumen kepada konsumen vegan.",
          images: [
            {
              label: "3.1 Narasi Brand & Logo Freemie",
              desc: "Menambahkan narasi bahwa perusahaan menaungi dua brand—Lokality dan Freemie—serta menempatkan logo Freemie di awal bagian cerita.",
              img: "assets/lokality/iterations/brand_narratives_logo.webp",
              placeholder: "Placeholder gambar: Bagian Penjelasan Brand Lokality & Freemie Ditambahkan"
            },
            {
              label: "3.2 Revisi Target Audiens (Konsumen Vegan)",
              desc: "Mengubah segmen target pasar dari ibu hamil menjadi konsumen vegan agar lebih sesuai dengan positioning produk.",
              img: "assets/lokality/iterations/vegan.webp",
              placeholder: "Placeholder gambar: Target Pasar Diubah Menjadi Konsumen Vegan"
            }
          ]
        },
        {
          type: "research",
          heading: "Iterasi 2: Penyempurnaan Visual Extreme Prototype",
          intro:
            "Setelah black-box testing mengonfirmasi bahwa semua fungsi sistem berjalan dengan baik, penyempurnaan visual akhir diterapkan pada extreme prototype WordPress sebelum dirilis ke publik:",
          findings: [
            {
              title: "1. Beranda",
              desc: "Memperbarui logo Lokality pada bagian pengenalan brand dan mengubah alignment headline bagian Best Seller dari rata kiri menjadi rata tengah."
            },
            {
              title: "2. Tentang Kami",
              desc: "Memperbarui logo Lokality pada bagian “Perusahaan Kami” di subhalaman “Cerita Kami” untuk menjaga konsistensi visual."
            },
            {
              title: "3. Kemitraan",
              desc: "Menambahkan tautan video penyajian produk pada halaman HoReCa untuk menampilkan penerapan produk dalam hidangan."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Penyempurnaan Visual Extreme Prototype (Iterasi 2)",
          desc: "Pembaruan logo akhir, penyesuaian alignment headline, dan tautan video HoReCa sebelum peluncuran.",
          images: [
            {
              label: "1.1 Pembaruan Logo Pengenalan Brand di Beranda",
              desc: "Memperbarui logo Lokality pada bagian pengenalan brand di beranda untuk menjaga konsistensi visual.",
              img: "assets/lokality/iterations/brand_introduction_logo.webp",
              placeholder: "Placeholder gambar: Revisi Logo Extreme Prototype di Beranda"
            },
            {
              label: "1.2 Headline Best Seller Rata Tengah",
              desc: "Mengubah alignment headline bagian Best Seller di beranda dari rata kiri menjadi rata tengah agar tampilan lebih seimbang.",
              img: "assets/lokality/iterations/centered_best_seller.webp",
              placeholder: "Placeholder gambar: Headline Best Seller Diubah Menjadi Rata Tengah"
            },
            {
              label: "2.1 Pembaruan Logo pada Subhalaman Cerita Kami",
              desc: "Memperbarui logo Lokality pada bagian “Perusahaan Kami” di subhalaman “Cerita Kami” agar sesuai dengan aset brand terbaru.",
              img: "assets/lokality/iterations/our_story_logo_update.webp",
              placeholder: "Placeholder gambar: Revisi Logo Extreme Prototype di Subhalaman Cerita Kami"
            },
            {
              label: "3.1 Tautan Video Penyajian Produk HoReCa",
              desc: "Menambahkan tautan video yang menampilkan hidangan dari produk pada halaman HoReCa untuk memperkaya penyajian kuliner.",
              img: "assets/lokality/iterations/serving_video.webp",
              placeholder: "Placeholder gambar: Tautan Video Hidangan Produk Ditambahkan di Halaman HoReCa"
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Implementation & Post-Launch Evaluation",
      subtitle: "WordPress Development & Post-Launch Evaluation",
      blocks: [
        {
          type: "imageSlot",
          heading: "Website Aktif",
          desc: "Website WordPress ini memiliki layout responsif, dukungan dua bahasa, dan optimasi SEO di setiap artikel.",
          img: "assets/lokality/live_lokality.webp",
          placeholder: "Placeholder gambar: Website Aktif (lokality.id)"
        },
        {
          type: "result",
          heading: "Hasil Usability Testing",
          intro:
            "Setelah memublikasikan redesain website di WordPress, saya mengevaluasinya bersama 30 responden berdasarkan tiga aspek: informasi produk, kemudahan penggunaan, dan pengenalan brand.",
          stats: [
            { value: "88%", label: "Penilaian “Sangat Baik”" },
            { value: "30", label: "Responden" },
            { value: "3", label: "Aspek yang dievaluasi" }
          ],
          outcomes: [
            {
              num: "1",
              title: "Informasi produk lebih jelas",
              desc: "Konten visual dan bagian yang terstruktur memudahkan pemahaman ragam produk bebas gluten."
            },
            {
              num: "2",
              title: "Lebih mudah dinavigasi",
              desc: "Sitemap yang ditata ulang dan CTA yang lebih jelas membantu pengunjung menemukan produk, informasi, dan opsi kontak dengan lebih cepat."
            },
            {
              num: "3",
              title: "Pengenalan brand lebih kuat",
              desc: "Design System yang konsisten, dokumentasi, dan sertifikasi membangun kredibilitas bagi audiens B2C dan B2B."
            }
          ]
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Jelajahi Prototipe Desktop",
    desc: "Lihat prototipe desktop interaktif untuk website Lokality.",
    figmaUrl: "https://www.figma.com/proto/Ac8PaadMbEa9BaMkdu2bku/Lokality-Web-Prototype-Design?node-id=2138-10221&viewport=-210%2C333%2C0.34&t=KpWxE7iCDv64uVdz-1&scaling=contain&content-scaling=fixed&starting-point-node-id=2138%3A10221&show-proto-sidebar=1&page-id=2138%3A10220",
    buttonLabel: "Buka Prototipe Desktop di Figma ↗"
  }
};