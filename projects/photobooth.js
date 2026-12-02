export const photobooth = {
  id: "photobooth",
  title: "Desain Website Photobooth Studio",
  categories: ["uiux", "web", "graphic"],
  tint: "tint-blue",

  // Tema warna eksklusif Photobooth Studio (Pink Utama + Biru Aksen)
  accentColor: "#E91E63",
  secondaryColor: "#0844B7",

  summary:
    "Desain website studio photobooth dengan pengalaman pemesanan pelanggan dan dashboard admin untuk mengelola operasional studio melalui desktop dan mobile.",
  tags: ["UI/UX Design", "Website Design", "Design System", "Dashboard Design"],
  image: "assets/photobooth/photobooth.webp",
  previewLabel: "Pratinjau Website & Dashboard Photobooth Studio",
  link: "project-detail.html?id=photobooth",

  goal:
    "Tujuan utama proyek ini adalah merancang website studio photobooth yang memberikan pengalaman pemesanan yang mudah dan menarik bagi pelanggan, sekaligus menyediakan dashboard admin untuk mengelola operasional melalui desktop dan mobile.",
  howIDidIt:
    "Saya berkontribusi sebagai UX Researcher dan UI Designer dalam tim yang membuat lebih dari 25 halaman responsif. Prosesnya dimulai dari kebutuhan bisnis dan pengguna, dilanjutkan dengan perencanaan sitemap, wireframing, dan pembuatan Design System, hingga prototipe high-fidelity untuk pengalaman pelanggan dan admin.",

  aboutProject:
    "Dibuat sebagai bagian dari tim desain UI/UX beranggotakan dua orang selama magang di Kreavoks, sebuah agensi digital. Website studio photobooth ini didesain dengan konsep visual yang ceria dan dinamis guna mencerminkan pengalaman berfoto yang menyenangkan. Di dalamnya terdapat alur pemesanan khusus bagi pelanggan serta dashboard intuitif bagi admin untuk mengelola pemesanan dan operasional studio melalui desktop maupun mobile.",

  details: {
    category: "UI/UX Design, Web Design, Desain Antarmuka Admin",
    duration: "2 Bulan",
    role: "UX Researcher, UI Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UX Research",
    "UI Design",
    "User Flow",
    "Design System",
    "Wireframe",
    "Prototype"
  ],

  challengeGoal: {
    challenge:
      "Tantangannya adalah menyeimbangkan pengalaman brand yang playful dengan alur pemesanan yang mudah dipahami pelanggan, sekaligus memberikan cara praktis bagi pemilik studio untuk mengelola operasional harian.",
    goals: [
      "Menciptakan antarmuka visual yang cerah, playful, dan interaktif",
      "Merancang alur pemesanan yang jelas dan intuitif",
      "Menyediakan dashboard admin yang efisien",
      "Memastikan antarmuka responsif di desktop dan mobile"
    ]
  },

  designFlow: {
    title: "Proses Desain",
    desc:
      "Proses desain berjalan dalam enam tahap: riset kebutuhan pelanggan dan pengelola studio, perumusan masalah, penyusunan Information Architecture dan User Flow, pembuatan Design System, wireframing, serta prototyping high-fidelity untuk pengalaman pemesanan pelanggan dan dashboard admin.",
    steps: [
      "Riset",
      "Perumusan Masalah",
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
            "Riset ini menelaah perjalanan pemesanan pelanggan, mulai dari membandingkan paket hingga memilih jadwal, serta cara pemilik studio mencatat reservasi dan pembayaran. Dengan menggabungkan wawancara, tinjauan kompetitor, dan survei singkat, saya menemukan tiga hambatan yang menjadi fokus perancangan: pemesanan yang berlangsung lewat chat, informasi paket yang sulit dibandingkan, dan pencatatan admin secara manual.",
          findings: [
            {
              title: "Pemesanan dilakukan melalui chat",
              desc: "Konfirmasi jadwal melalui pesan memicu percakapan berulang dan berisiko menyebabkan pemesanan ganda."
            },
            {
              title: "Informasi paket kurang jelas",
              desc: "Pelanggan kesulitan membandingkan harga, durasi, dan fasilitas setiap paket sebelum mengambil keputusan."
            },
            {
              title: "Admin mencatat secara manual",
              desc: "Pemilik studio mengandalkan spreadsheet dan percakapan chat untuk melacak pemesanan dan pembayaran."
            }
          ]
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
            "Tahap ini mengolah temuan riset menjadi tantangan desain yang terarah. Pernyataan masalah menyatukan kebutuhan pelanggan untuk memilih paket dan memesan jadwal dengan kebutuhan admin untuk mengelola operasional. Pertanyaan HMW membantu kami menentukan arah solusi agar pelanggan tidak perlu berulang kali bertanya melalui chat dan admin dapat memantau jadwal serta pesanan dengan lebih mudah.",
          statement:
            "Pelanggan photobooth membutuhkan cara yang cepat dan jelas untuk memilih paket serta memesan jadwal, karena pemesanan melalui chat memakan waktu dan dapat menimbulkan kesalahan. Admin studio membutuhkan satu tempat untuk mengelola pemesanan, pembayaran, dan jadwal.",
          hmw: [
            "Bagaimana kita dapat membuat pemilihan paket terasa mudah?",
            "Bagaimana kita dapat mengurangi percakapan berulang saat memesan jadwal?",
            "Bagaimana kita dapat memberikan ringkasan sesi hari ini yang jelas bagi admin?"
          ],
          conclusion:
            "Rumusan ini menghasilkan tiga prioritas: memudahkan perbandingan paket, mengurangi percakapan berulang saat pemesanan, dan memberikan jadwal harian yang jelas bagi admin. Prioritas ini menjadi panduan untuk user flow pelanggan dan admin."
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc: "Nadia (22), mahasiswa sekaligus pelanggan, ingin memesan secara mandiri. Rendra (31), pemilik studio sekaligus admin, membutuhkan tampilan jadwal terpusat.",
          img: "assets/photobooth/persona.webp",
          placeholder: "Placeholder gambar: User Persona (Nadia & Rendra)"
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
          desc: "Berdasarkan temuan dan perumusan masalah tersebut, kami menyusun Information Architecture menjadi dua area agar kebutuhan tiap peran terakomodasi. Area pelanggan mencakup Beranda, Paket, Pemesanan, Galeri, dan Tentang/Kontak. Area admin mencakup Dashboard, Pemesanan, Jadwal, Paket, dan Pelanggan/Laporan.",
          images: [
            {
              label: "Sitemap Pelanggan",
              img: "assets/photobooth/ia_cust.webp",
              placeholder: "Placeholder gambar: Information Architecture Pelanggan"
            },
            {
              label: "Sitemap Admin",
              img: "assets/photobooth/ia_admin.webp", // Isi path gambar IA Admin nanti, misal: "assets/photobooth/ia_admin.webp"
              placeholder: "Placeholder gambar: Information Architecture Admin"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Flow Pelanggan & Admin",
          desc: "Perjalanan pelanggan dimulai dari landing page dan pemilihan paket, dilanjutkan dengan penentuan tanggal dan waktu, pengisian detail, pembayaran uang muka, hingga konfirmasi. Perjalanan admin mencakup verifikasi pemesanan hingga selesai.",
          images: [
            {
              label: "Alur Pemesanan Pelanggan",
              img: "assets/photobooth/user_flow_cust.webp",
              placeholder: "Placeholder gambar: Alur Pemesanan Pelanggan"
            },
            {
              label: "Alur Pengelolaan Admin",
              img: "assets/photobooth/user_flow_admin.webp",
              placeholder: "Placeholder gambar: Alur Pengelolaan Admin"
            }
          ]
        }
      ]
    },
    {
      step: "TAHAP 04",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Tipografi, Warna & Komponen",
          desc: "Sistem ini memadukan heading display Baloo Bhai 2 yang playful dengan teks isi Poppins, aksen merah muda dan royal blue, serta komponen tombol dan card yang dapat digunakan kembali.",
          img: "assets/photobooth/design_system.webp",
          placeholder: "Placeholder gambar: Design System (Baloo Bhai 2, Poppins, Warna & Tombol)"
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
          desc: "Saya menggunakan wireframe low-fidelity untuk memvalidasi struktur halaman, hierarki perbandingan paket, dan layout tabel admin sebelum menerapkan styling visual.",
          images: [
            {
              label: "Wireframe Pelanggan",
              img: "assets/photobooth/customer_wireframe.webp", // Isi path gambar Wireframe Customer
              placeholder: "Placeholder gambar: Wireframe Pelanggan"
            },
            {
              label: "Wireframe Admin",
              img: "assets/photobooth/admin_wireframe.webp", // Isi path gambar Wireframe Admin
              placeholder: "Placeholder gambar: Wireframe Dashboard Admin"
            }
          ]
        }
      ]
    },
    {
      step: "TAHAP 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "UI High-Fidelity & Prototipe Interaktif",
          desc: "Desain high-fidelity mencakup alur pemesanan pelanggan dan dashboard admin, dengan tampilan responsif untuk desktop maupun mobile.",
          images: [
            {
              label: "UI Website Pelanggan",
              img: "assets/photobooth/hifi_customer.webp", // Isi path gambar Hi-Fi Customer
              placeholder: "Placeholder gambar: UI High-Fidelity Pelanggan"
            },
            {
              label: "UI Dashboard Admin",
              img: "assets/photobooth/hifi_admin.webp", // Isi path gambar Hi-Fi Admin
              placeholder: "Placeholder gambar: UI High-Fidelity Admin"
            }
          ]
        },
        {
          type: "webMockup",
          heading: "Pratinjau Website dalam Mockup",
          desc: "Pratinjau website pelanggan dalam mockup browser.",
          img: "assets/photobooth/mockup.webp",
          alt: "Website pelanggan Photobooth dalam mockup browser"
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Jelajahi Prototipe Interaktif",
    desc: "Pilih prototipe untuk menjelajahi alur pemesanan pelanggan atau dashboard admin.",
    prototypes: [
      {
        label: "Prototipe Pelanggan",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-6409&viewport=-11084%2C-2025%2C0.36&t=Y1K7gvHBMa4h7GAP-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A6409&show-proto-sidebar=1&page-id=57%3A127"
      },
      {
        label: "Prototipe Admin",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-8135&viewport=-6579%2C-597%2C0.15&t=elJY5gA8NeoHr1oN-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A8135&show-proto-sidebar=1&page-id=57%3A127"
      }
    ]
  }
};