export const nesaserve = {
  id: "nesaserve",
  title: "NesaServe: Aplikasi Mobilitas & Layanan Mahasiswa",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Tema warna eksklusif NesaServe (NesaServe Blue & Dark Grey)
  accentColor: "#1D4ED8",
  secondaryColor: "#212121",

  summary:
    "Prototipe aplikasi layanan kampus untuk mahasiswa Universitas Negeri Surabaya, meliputi ojek daring, pesan-antar makanan, bantuan harian, hingga antar hasil cetak. Fokusnya adalah menyatukan berbagai kebutuhan mahasiswa dalam satu antarmuka yang praktis dan mudah digunakan.",
  tags: [
    "UI/UX Design",
    "Mobile App Design",
    "Wireframing",
    "Design System",
    "Prototyping"
  ],
  image: "assets/nesaserve/nesaserve.webp",
  previewLabel: "Sampul Aplikasi Mobilitas & Layanan Mahasiswa NesaServe",
  link: "project-detail.html?id=nesaserve",

  goal:
    "Proyek ini bertujuan merancang aplikasi layanan kampus terpadu untuk memudahkan aktivitas harian mahasiswa. Dikembangkan sebagai bagian dari mata kuliah Design Thinking and Innovation, aplikasi ini menggabungkan layanan transportasi, pemesanan dan pengantaran makanan, bantuan untuk keperluan harian, dan pengantaran hasil cetak dalam satu platform untuk mendukung kegiatan mahasiswa di kampus.",
  howIDidIt:
    "Dalam proyek tim ini, kontribusi utama saya adalah pada proses UI Design dengan metode Design Thinking. Pekerjaan saya mencakup wireframing, pengembangan Design System, dan pembuatan prototipe high fidelity menggunakan Figma. Saya juga mendukung proses UX melalui diskusi ide dan fitur serta User Research. Proyek ini menghasilkan prototipe interaktif.",

  aboutProject:
    "NesaServe adalah prototipe aplikasi layanan mobile yang dirancang untuk mahasiswa dan dikembangkan oleh tim beranggotakan lima orang sebagai bagian dari mata kuliah Design Thinking and Innovation. Aplikasi ini menggabungkan layanan transportasi daring, pemesanan dan pengantaran makanan, bantuan untuk keperluan harian, dan pengantaran hasil cetak dalam satu platform kampus yang praktis dan mudah diakses. Dalam proyek ini, kami berkolaborasi dari tahap awal UX Research hingga UI Design akhir.",

  details: {
    category: "UI/UX Design, Mobile App Prototype",
    industry: "Mobilitas Kampus & Layanan Harian",
    role: "UI Designer dengan Dukungan UX (Proyek Tim)",
    tools: "Figma"
  },

  services: [
    "UX Research",
    "Definisi Masalah",
    "Ideasi",
    "Information Architecture",
    "Wireframing",
    "User Flow",
    "Design System",
    "UI Design",
    "Prototyping High Fidelity",
    "Rencana Usability Testing"
  ],

  challengeGoal: {
    leftBadge: "Masalah",
    leftHeading: "Kebutuhan Kampus Memerlukan Layanan yang Lebih Praktis dan Berfokus pada Mahasiswa",
    challenge:
      "Platform layanan yang ada menyediakan berbagai layanan harian, tetapi belum dirancang khusus untuk memenuhi kebutuhan mobilitas dan keseharian mahasiswa di lingkungan kampus.",
    rightBadge: "Solusi",
    rightHeading: "Merancang Layanan Kampus Terpadu",
    goalText:
      "NesaServe menggabungkan layanan transportasi, pemesanan dan pengantaran makanan, bantuan untuk keperluan harian, dan pengantaran hasil cetak dalam satu platform yang berfokus pada aktivitas mahasiswa di kampus."
  },

  designFlow: {
    title: "Proses Design Thinking",
    desc:
      "NesaServe mengikuti lima tahap utama Design Thinking: memahami kebutuhan mobilitas dan layanan mahasiswa di kampus, merumuskan permasalahan dan peluang, mengembangkan ide layanan utama beserta information architecture, user flow, dan wireframe, membangun Design System dan prototipe high fidelity, lalu merangkum hasil proyek.",
    steps: ["Empathize", "Define", "Ideate", "Prototype", "Result"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      blocks: [
        {
          type: "research",
          heading: "Eksplorasi Masalah Kampus",
          intro:
            "Ide NesaServe berawal dari proyek kelompok pada mata kuliah Design Thinking and Innovation. Pada tahap Empathize, kami melakukan brainstorming bersama untuk menggali berbagai kendala yang sering dialami mahasiswa di lingkungan kampus:",
          findings: [
            {
              title: "Observasi & Brainstorming Masalah Kampus",
              desc: "Menggali kebiasaan dan hambatan mahasiswa saat mengurus keperluan harian, mulai dari mobilitas antargedung, pemesanan makanan, hingga kebutuhan cetak dokumen."
            },
            {
              title: "Pemetaan Aktivitas Mahasiswa",
              desc: "Menelusuri titik aktivitas utama di sekitar kampus, seperti ruang kelas, kantin, tempat percetakan, dan area tempat tinggal, untuk melihat lokasi yang paling membutuhkan layanan bantuan."
            },
            {
              title: "Tinjauan Layanan yang Sudah Ada",
              desc: "Membandingkan aplikasi transportasi daring dan aplikasi pesan antar makanan berdasarkan jangkauan di area kampus, kepraktisan alur pemesanan, serta keterjangkauan tarif bagi mahasiswa."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc:
            "Mewakili target utama NesaServe: mahasiswa sarjana yang tinggal di indekos dekat kampus dan berpindah antara gedung kampus serta area sekitarnya sambil menjalani kuliah, makan, keperluan harian, dan urusan cetak, sehingga membutuhkan satu platform terpadu dengan titik penjemputan, estimasi waktu, dan harga yang jelas.",
          img: "assets/nesaserve/persona.webp",
          placeholder: "Placeholder gambar: User Persona NesaServe"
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
            "Tahap ini merumuskan tantangan mobilitas, makanan, keperluan harian, dan pencetakan yang dihadapi mahasiswa menjadi fokus desain yang jelas. Pernyataan masalah menyoroti bahwa layanan kampus tersebar di berbagai platform. Pertanyaan HMW membantu kami mengarahkan rancangan pada satu titik akses layanan, informasi pesanan yang mudah diikuti, serta harga dan merchant yang jelas sebelum pemesanan.",
          statement:
            "Mahasiswa membutuhkan satu cara yang andal untuk bepergian di kampus, memesan makanan, mengurus keperluan harian, dan mengirim dokumen untuk dicetak, karena platform yang tersedia ditujukan untuk pengguna umum dan memisahkan kebutuhan tersebut ke dalam alur yang berbeda.",
          hmw: [
            "Bagaimana kita dapat membantu mahasiswa mengakses berbagai layanan kampus dari satu titik awal yang familier?",
            "Bagaimana kita dapat memperjelas pengambilan, pengantaran, dan status pesanan agar mahasiswa dapat menyesuaikannya dengan jadwal kuliah?",
            "Bagaimana kita dapat menampilkan harga dan informasi merchant secara transparan sebelum mahasiswa mengonfirmasi pesanan?"
          ],
          conclusion:
            "Daftar pertanyaan ini menetapkan tiga prioritas: menyatukan layanan kampus dalam satu layar awal, memperjelas pengambilan dan status pesanan agar selaras dengan jadwal kuliah, serta menampilkan harga dan informasi merchant secara transparan sebelum pesanan dikonfirmasi."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      blocks: [
        {
          type: "research",
          heading: "Brainstorming Fitur: Empat Layanan Utama",
          intro:
            "Brainstorming menerjemahkan masalah menjadi empat layanan yang berfokus pada mahasiswa. Ide dikelompokkan berdasarkan kebutuhan yang dijawab, lalu dipersempit menjadi alur utama untuk prototipe:",
          findings: [
            {
              title: "01 · Transportasi daring",
              desc: "Memesan perjalanan antar gedung kampus, indekos, dan lokasi sekitar, dilengkapi pratinjau rute dan status terkini."
            },
            {
              title: "02 · Food delivery",
              desc: "Menelusuri merchant terdekat berdasarkan rating, estimasi waktu, dan biaya pengantaran, lalu memesan langsung melalui aplikasi."
            },
            {
              title: "03 · Daily errands",
              desc: "Meminta bantuan untuk tugas sederhana seperti membeli atau mengambil barang, dengan deskripsi, titik pengantaran, dan estimasi biaya yang jelas."
            },
            {
              title: "04 · Print delivery",
              desc: "Mengirim dokumen untuk dicetak dan menerimanya di lokasi kampus yang dipilih."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc:
            "Struktur aplikasi yang diusulkan mengelompokkan layanan, pencarian, pesanan aktif, dan informasi akun ke dalam empat area utama: Beranda (Pintasan layanan, NesaServe News, Rekomendasi makanan), Pencarian (Cari merchant & lokasi, Rekomendasi, Detail merchant), Pesanan (Pesanan aktif, Status & peta pesanan, Riwayat pesanan), dan Akun (Profil, Lokasi tersimpan, Login & pengaturan).",
          img: "assets/nesaserve/ia.webp",
          placeholder: "Placeholder gambar: Information Architecture NesaServe"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc:
            "Memetakan alur pemesanan utama (Login → Pilih layanan → Tentukan lokasi atau merchant → Konfirmasi pesanan → Lacak pesanan → Selesai), termasuk penanganan jika lokasi tidak ditemukan atau pengemudi/merchant tidak tersedia, serta alur pendukung dari Pencarian ke detail merchant dan Pesanan.",
          img: "assets/nesaserve/userflow.webp",
          placeholder: "Placeholder gambar: User Flow Utama & Pendukung NesaServe"
        },
        {
          type: "imageSlot",
          heading: "Wireframe Low Fidelity",
          desc:
            "Empat layout mobile yang saling terhubung disusun berdasarkan alur prototipe akhir, yaitu Beranda, Daftar Makanan, Status Pesanan, dan Pesanan. Wireframe ini menekankan hierarki, akses layanan dalam satu ketukan, kejelasan merchant, rute, dan harga sejak awal, serta pelacakan pesanan sebelum penyempurnaan visual.",
          img: "assets/nesaserve/wireframe.webp",
          alt: "Wireframe mobile low fidelity NesaServe",
          placeholder: "Placeholder gambar: Wireframe Low Fidelity (Beranda, Daftar Makanan, Status Pesanan & Pesanan)"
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
            "Menjaga NesaServe tetap mudah digunakan dan konsisten di setiap alur layanan melalui tipografi yang jelas, aksen biru yang kuat, dan komponen mobile yang dapat digunakan kembali:",
          findings: [
            {
              title: "Palet Warna",
              desc: "Gunakan Blue (#1D4ED8) sebagai warna aksen utama, dipadukan dengan bidang Off White (#F5F5F5) dan White (#FFFFFF), border Gray (#C1C7D0), serta teks Dark Grey (#212121)."
            },
            {
              title: "Typography",
              desc: "Gunakan Mulish dengan ketebalan Regular, Medium, SemiBold, dan Bold untuk heading bagian yang jelas, kartu merchant yang mudah dipindai, serta informasi layanan yang mudah dibaca."
            },
            {
              title: "Komponen UI & Elevasi",
              desc: "Terapkan sudut membulat 8px, bayangan bernuansa biru yang lembut, serta top bar, input pencarian, pintasan layanan, navigasi bawah, kartu makanan, dan kartu pesanan yang konsisten."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "UI Mobile High Fidelity",
          desc:
            "Prototipe high fidelity dibuat di Figma sebagai prototipe interaktif yang menggabungkan login, pintasan layanan, pencarian makanan, dan pelacakan pesanan terkini dalam antarmuka biru dan putih NesaServe (antarmuka ditampilkan dalam Bahasa Indonesia).",
          img: "assets/nesaserve/hifi.webp",
          alt: "Layar UI mobile high fidelity NesaServe",
          placeholder: "Placeholder gambar: Layar Mobile High Fidelity NesaServe"
        },
        {
          type: "appMockup",
          appName: "NesaServe",
          heading: "Pratinjau Aplikasi dalam Mockup",
          desc:
            "Tampilan mockup mobile yang menampilkan layar login, pintasan layanan di beranda, pencarian makanan, dan pelacakan pesanan terkini NesaServe.",
          img: "assets/nesaserve/mockup.webp",
          alt: "Aplikasi mobilitas dan layanan mahasiswa NesaServe dalam mockup mobile",
          placeholder: "Placeholder gambar: Mockup Pratinjau Aplikasi NesaServe"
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
            "Proyek ini menyatukan kebutuhan mobilitas kampus harian, pemesanan dan pengantaran makanan, keperluan harian, dan pencetakan ke dalam satu prototipe mobile, yang didukung oleh hipotesis riset yang diusulkan dan rencana Usability Testing:",
          findings: [
            {
              title: "Penemuan layanan",
              desc: "Layar beranda mengelompokkan pintasan transportasi, makanan, keperluan harian, dan cetak, bersama NesaServe News dan rekomendasi makanan dalam satu ketukan."
            },
            {
              title: "Pelacakan pesanan",
              desc: "Tampilan peta khusus dan kartu pesanan menampilkan rute, estimasi waktu tiba, informasi pengemudi, serta progres pesanan setelah konfirmasi."
            },
            {
              title: "Konsistensi visual",
              desc: "Logo N, aksen biru yang kuat (#1D4ED8), tipografi Mulish, dan bidang off white diterapkan secara konsisten pada layar login, beranda, dan pesanan."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Jelajahi Prototipe Mobile",
    desc: "Coba pintasan layanan, pencarian makanan, dan alur pelacakan pesanan terkini NesaServe langsung di Figma.",
    figmaUrl: "https://www.figma.com/proto/vIhGFv45vCYBrLFQYBYEDl/-Remake--NesaServe-Prototype--Copy-?node-id=2734-1479&viewport=-960%2C12135%2C1.16&t=YyrK8r95Wzr6hqM2-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2734%3A1479&page-id=760%3A842", // Ganti dengan link prototype Figma NesaServe
    buttonLabel: "Buka Prototipe di Figma"
  }
};