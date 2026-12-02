export const festix = {
  id: "festix",
  title: "Festix: Desain Website Tiket Festival",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  accentColor: "#FFD21A",
  secondaryColor: "#1A1A1A",
  accentTextColor: "#212121",
  accentInkColor: "#212121",
  problemLabelBackground: "#FFD21A",
  problemLabelText: "#1A1A1A",
  solutionLabelBackground: "#1A1A1A",
  solutionLabelText: "#FFFFFF",

  summary:
    "Website tiket konser dan festival musik yang menyatukan pencarian acara, pemesanan tiket, konten informatif, dan komunitas musik dalam satu platform.",
  tags: [
    "UI/UX Design",
    "Web Development",
    "Wireframing",
    "Design System",
    "Prototyping",
    "Dashboard Design"
  ],
  image: "assets/festix/festix.png",
  previewLabel: "Sampul Website Tiket Festival Festix",
  link: "project-detail.html?id=festix",

  goal:
    "Tujuan proyek ini adalah merancang Festix, website pencarian acara musik dan pemesanan tiket untuk berbagai acara di Indonesia, beserta dashboard admin untuk mengelola acara dan pesanan. Platform ini membantu pencinta musik menemukan informasi acara yang lengkap, membeli tiket dengan aman, dan terhubung melalui komunitas musik pilihan mereka.",
  howIDidIt:
    "Sebagai bagian dari tim, saya berkontribusi pada desain UI/UX dan pengembangan website. Saya mengikuti lima tahap Design Thinking: Empati, Definisi, Ideasi, Prototipe, dan Hasil. Pekerjaan saya mencakup User Research, analisis kompetitor, flowchart, user flow, wireframing, pengerjaan Design System, dan prototyping high-fidelity. Saya juga berkontribusi pada pengembangan front-end menggunakan HTML, CSS, dan JavaScript, serta back-end menggunakan Node.js dan MySQL.",

  aboutProject:
    "Festix adalah website tiket konser dan festival musik yang dirancang untuk menyatukan pencarian acara, pilihan tiket, artikel informatif, dan fitur komunitas di Indonesia. Proyek ini dibuat oleh tim beranggotakan enam orang (satu PM, dua desainer, dan tiga developer) sebagai bagian dari MSIB Batch 7 Celerates Acceleration Program: Web Development & UI/UX Design. Peran utama saya adalah UI/UX Designer. Setelah desain selesai, saya juga berkontribusi pada pengembangan front-end agar konteks visual dan fungsional tetap selaras bagi tim engineering.",

  details: {
    category: "UI/UX Design, Desain Website, Pengembangan Website",
    industry: "Musik, Hiburan & Acara Langsung",
    role: "UI/UX Designer & Web Developer (Proyek Tim)",
    tools: "Figma, HTML, CSS, JavaScript, Node.js, MySQL"
  },

  services: [
    "User Research",
    "Analisis Kompetitor",
    "Information Architecture",
    "User Flow",
    "Wireframing",
    "Design System",
    "Prototyping",
    "Pengembangan Front-end & Back-end"
  ],

  challengeGoal: {
    leftBadge: "Tantangan",
    rightBadge: "Tujuan Proyek",
    challenge:
      "Pencinta musik perlu berpindah-pindah untuk mencari acara, membaca informasi, melihat pilihan tiket, dan mengakses konten komunitas. Festix menyatukan berbagai bagian pengalaman festival tersebut dalam satu website yang terhubung.",
    goals: [
      "Membantu pengguna menemukan konser dan festival di seluruh Indonesia",
      "Menyajikan informasi acara, lokasi, dan tiket dengan jelas",
      "Mendukung proses pemesanan tiket yang mudah dan aman",
      "Menghubungkan pengguna melalui komunitas musik dan konten informatif"
    ]
  },

  designFlow: {
    title: "Proses Design Thinking",
    desc:
      "Festix mengikuti lima tahap utama Design Thinking: memahami pencinta festival, merumuskan masalah, mengeksplorasi information architecture, user flow dan wireframe, membuat prototipe Design System dan pengalaman, lalu merangkum hasil proyek.",
    steps: ["Empathize", "Define", "Ideate", "Prototype", "Result"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      blocks: [
        {
          type: "research",
          heading: "Memahami Pencinta Festival",
          intro:
            "Sebelum memasuki tahap perancangan, kami diminta menentukan big idea proyek. Melalui diskusi dan brainstorming, kami memilih konsep website ticketing dengan fitur komunitas. Pada tahap Empati, kami mengeksplorasi cara orang menemukan konser dan festival, informasi yang dibutuhkan sebelum membeli tiket, serta cara mereka terhubung dengan pencinta musik lainnya. User Research dan analisis kompetitor membantu menggali kebutuhan sepanjang proses pencarian acara hingga pemesanan.",
          findings: [
            {
              title: "Pencarian acara",
              desc: "Menggali cara pencinta musik menemukan acara yang sesuai dengan genre, lokasi, dan tanggal pilihan mereka."
            },
            {
              title: "Keyakinan dalam membeli",
              desc: "Memahami informasi acara, lokasi, lineup, dan tiket yang dicari orang sebelum memesan."
            },
            {
              title: "Komunitas musik",
              desc: "Mempelajari cara pencinta musik menemukan konten informatif dan terhubung dengan orang yang memiliki minat serupa."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Pernyataan Masalah & HMW",
          intro:
            "Tahap ini mengolah kebutuhan pencarian festival dan pemesanan menjadi tantangan desain yang terarah. Pernyataan masalah menunjukkan bahwa pencinta musik perlu menemukan acara, memahami tiket, dan terhubung dengan komunitas dalam satu pengalaman. Pertanyaan HMW membantu kami menentukan bagaimana pencarian acara, informasi tiket, dan fitur komunitas saling mendukung hingga pengguna siap memesan.",
          statement:
            "Pencinta musik membutuhkan satu tempat yang andal untuk menemukan festival, memahami detail acara dan tiket, serta terhubung dengan komunitas musik agar dapat memilih dan memesan acara dengan yakin.",
          hmw: [
            "Bagaimana kita dapat membantu pencinta musik menemukan acara yang sesuai dengan minat dan lokasi mereka?",
            "Bagaimana kita dapat membuat detail acara dan pilihan tiket mudah dipahami sebelum pemesanan?",
            "Bagaimana kita dapat menghubungkan pencarian acara dengan konten bermanfaat dan komunitas musik?"
          ],
          conclusion:
            "Pertanyaan ini menetapkan tiga prioritas: membantu pencinta musik menemukan acara yang relevan, memudahkan pemahaman detail acara dan tiket sebelum memesan, serta menghubungkan pencarian dengan konten musik dan fitur komunitas yang bermanfaat."
        },
        {
          type: "problemsSolutions",
          items: [
            {
              num: "01",
              problemTitle: "Menemukan acara yang relevan",
              problemDesc:
                "Pencinta musik membutuhkan cara yang lebih mudah untuk menelusuri beragam konser dan festival.",
              solutionTitle: "Pencarian acara yang terkurasi",
              solutionDesc:
                "Mengelompokkan acara dengan kategori dan alur pencarian yang jelas berdasarkan minat musik dan lokasi."
            },
            {
              num: "02",
              problemTitle: "Memilih tiket dengan yakin",
              problemDesc:
                "Informasi penting tentang acara, lokasi, dan tiket perlu mudah dibandingkan.",
              solutionTitle: "Halaman acara yang informatif",
              solutionDesc:
                "Menyatukan detail acara dan pilihan tiket untuk membantu pengguna mengambil keputusan pemesanan."
            },
            {
              num: "03",
              problemTitle: "Tetap terhubung dengan musik",
              problemDesc:
                "Pencarian acara akan lebih menarik jika dilengkapi konten bermanfaat dan minat bersama.",
              solutionTitle: "Fitur komunitas",
              solutionDesc:
                "Menghadirkan konten musik dan ruang komunitas bersama fitur pencarian tiket."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Sitemap Festix mencakup halaman Beranda, Daftar Konser, Hasil Pencarian, Detail Event, Komunitas, Blog, Tentang Kami, Tiket Saya, dan Profil. Area admin mencakup Login Admin, Profil, Daftar Event, Pesanan, Detail Pesanan, dan Dashboard Admin untuk mengelola event serta pesanan.",
          img: "assets/festix/ia.png",
          placeholder: "Placeholder gambar: Information Architecture Festix"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Alur pelanggan memetakan pencarian acara, pemilihan tiket, dan pemesanan. Alur admin mencakup pengelolaan acara dan pesanan.",
          layout: "side-by-side",
          images: [
            {
              label: "User Flow Pelanggan",
              img: "assets/festix/user_flow_cust.png",
              placeholder: "Placeholder gambar: User Flow Pelanggan"
            },
            {
              label: "User Flow Admin",
              img: "assets/festix/user_flow_admin.png",
              placeholder: "Placeholder gambar: User Flow Admin"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Wireframe Low-Fidelity",
          desc:
            "Layout awal halaman menyusun daftar acara, detail acara, pemilihan tiket, pemesanan, dan tampilan komunitas sebelum styling visual diterapkan. Wireframe berfokus pada navigasi yang jelas, informasi acara yang mudah dipindai, dan alur pemesanan yang sederhana.",
          img: "assets/festix/wirefarme.png",
          alt: "Wireframe website low-fidelity Festix"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Prototype",
      blocks: [
        {
          type: "research",
          heading: "Design System",
          intro:
            "Sistem visual membawa identitas Festix yang dinamis ke halaman pencarian acara, tiket, dan komunitas.",
          findings: [
            {
              title: "Warna",
              desc: "Gunakan kuning cerah sebagai aksen khas, dipadukan dengan teks charcoal dan bidang putih yang bersih."
            },
            {
              title: "Typography",
              desc: "Padukan heading display yang tegas dan ekspresif dengan teks sans serif yang jelas untuk detail acara dan informasi pemesanan."
            },
            {
              title: "Komponen yang dapat digunakan kembali",
              desc: "Jaga konsistensi kartu acara, label genre, pilihan tiket, dan elemen komunitas di seluruh website."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "UI Website High-Fidelity",
          desc:
            "Desain high-fidelity mencakup pengalaman pelanggan dalam mencari acara serta dashboard admin untuk mengelola acara dan pesanan.",
          images: [
            {
              label: "UI Website Pelanggan",
              img: "assets/festix/cust_hifi.png",
              placeholder: "Placeholder gambar: UI Website Pelanggan Festix"
            },
            {
              label: "UI Dashboard Admin",
              img: "assets/festix/admin_hifi.png",
              placeholder: "Placeholder gambar: UI Dashboard Admin Festix"
            }
          ]
        },
        {
          type: "webMockup",
          heading: "Pratinjau Website dalam Mockup",
          desc: "Mockup desktop yang menampilkan website pencarian acara Festix.",
          img: "assets/festix/mockup.png",
          alt: "Website tiket festival Festix pada mockup desktop"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Result",
      blocks: [
        {
          type: "research",
          heading: "Hasil Proyek",
          intro:
            "Proyek ini menyatukan pencarian acara, pemilihan tiket, dan pengelolaan acara dalam platform festival yang terhubung bagi pelanggan dan administrator.",
          findings: [
            {
              title: "Pencarian acara bagi pelanggan",
              desc: "Website pelanggan menampilkan konser dan festival beserta detail acara dan pilihan tiket, mengarahkan pengunjung dari pencarian hingga pemesanan."
            },
            {
              title: "Pengelolaan acara dan pesanan oleh admin",
              desc: "Dashboard menyediakan tempat khusus bagi administrator untuk mengelola acara festival dan pesanan pelanggan."
            },
            {
              title: "Pengalaman musik yang terhubung",
              desc: "Fitur komunitas dan konten informatif hadir bersama pencarian tiket untuk mendukung pengalaman festival yang lebih luas."
            }
          ]
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Jelajahi Prototipe Festix",
    desc: "Buka prototipe pengalaman pelanggan atau dashboard admin di Figma.",
    prototypes: [
      {
        label: "Prototipe Website Pelanggan",
        url: "https://www.figma.com/proto/OZxzPEuNTCEUHNlpJ4HCc6/-Macro-Challenge--Prototype-Grup-8B?node-id=455-6990&viewport=-634%2C150%2C0.45&t=bEvY9zifMW7ruGVk-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=455%3A6990&show-proto-sidebar=1&page-id=108%3A384"
      },
      {
        label: "Prototipe Dashboard Admin",
        url: "https://www.figma.com/proto/OZxzPEuNTCEUHNlpJ4HCc6/-Macro-Challenge--Prototype-Grup-8B?node-id=2382-4374&viewport=-5149%2C-687%2C0.27&t=CCT26QAJ4yPTxOgY-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2382%3A4374&page-id=108%3A384"
      }
    ]
  }
};
