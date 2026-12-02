export const lapor = {
  id: "lapor",
  title: "Desain Aplikasi LAPOR (Lab Pemantauan & Operasi Rekam)",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Tema warna eksklusif LAPOR (Calm Teal & Warm Coral Orange)
  accentColor: "#329999",
  secondaryColor: "#FF8144",

  summary:
    "Aplikasi Android untuk mengelola pemeliharaan laboratorium komputer Fakultas Ekonomika dan Bisnis Universitas Negeri Surabaya. Aplikasi ini menyederhanakan alur pelaporan masalah, pemantauan, dan tindak lanjut.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/lapor/lapor.png",
  previewLabel: "Sampul Aplikasi LAPOR",
  link: "project-detail.html?id=lapor",

  goal:
    "Tujuan utama proyek ini adalah mengembangkan aplikasi pengelolaan pemeliharaan untuk laboratorium komputer Fakultas Ekonomika dan Bisnis Universitas Negeri Surabaya. Aplikasi ini bertujuan memudahkan mahasiswa, staf laboratorium, dan administrator dalam melaporkan, memantau, serta menindaklanjuti masalah peralatan.",
  howIDidIt:
    "Dalam proyek kolaborasi untuk mata kuliah Mobile Application Programming (2024), saya berkontribusi sebagai UI/UX Designer dan membantu implementasi front-end. Saya menerjemahkan kebutuhan mahasiswa, staf laboratorium, dan administrator ke dalam flowchart, wireframe, Design System, dan prototipe interaktif sebelum pengembangan Android.",

  aboutProject:
    "LAPOR (Lab Pemantauan & Operasi Rekam) adalah aplikasi mobile yang dibuat untuk mata kuliah Mobile Application Programming guna menghubungkan mahasiswa, staf laboratorium, dan administrator melalui alur pelaporan bersama. Aplikasi ini menggantikan laporan manual yang tersebar dengan pelacakan masalah yang terstruktur, status peralatan yang terlihat, dan langkah penyelesaian yang jelas. Dalam tim beranggotakan tiga orang, saya berperan sebagai UI/UX Designer sekaligus mendukung dua developer dalam implementasi front-end dan penyiapan database.",

  details: {
    category: "UI/UX Design, Desain Mobile App (Android)",
    industry: "Pendidikan Tinggi & Pengelolaan Fasilitas Kampus",
    duration: "3 Bulan (Proyek Mata Kuliah, 2024)",
    role: "UI/UX Designer & Dukungan Front-end",
    tools: "Figma, Android Studio, Photoshop, Illustrator"
  },

  services: [
    "User Research",
    "Perumusan Masalah",
    "Information Architecture",
    "User Flow",
    "Wireframing",
    "Design System",
    "Interactive Prototyping",
    "Dukungan Front-end"
  ],

  challengeGoal: {
    leftBadge: "Masalah",
    rightBadge: "Tujuan",
    challenge:
      "Mahasiswa, staf laboratorium, dan administrator sama-sama terlibat saat terjadi masalah di laboratorium komputer. Namun, pelaporan, pemantauan peralatan, dan tindak lanjut perbaikan belum memiliki kanal digital bersama yang sederhana.",
    goals: [
      "Memungkinkan mahasiswa melaporkan kerusakan peralatan laboratorium dengan cepat disertai foto",
      "Menyediakan inbox yang tertata bagi staf laboratorium untuk meninjau, mengonfirmasi, dan menyelesaikan laporan",
      "Memberikan gambaran yang jelas kepada administrator mengenai kondisi laboratorium dan pemeliharaan yang sedang berlangsung",
      "Menghadirkan antarmuka Android yang intuitif, berkontras tinggi, dan siap diimplementasikan"
    ]
  },

  designFlow: {
    title: "Proses Desain",
    desc:
      "Proyek ini mengikuti tahapan yang berpusat pada pengguna, mulai dari eksplorasi kebutuhan tiga peran pengguna kampus, perumusan masalah, information architecture, user flow pelaporan, wireframe, Design System, prototyping high-fidelity, implementasi Android, hingga hasil proyek.",
    steps: [
      "Riset",
      "Definisi",
      "Information Architecture & User Flow",
      "Wireframe",
      "Design System",
      "Prototype",
      "Implementasi Android",
      "Hasil"
    ]
  },

  // 8 tahap terpisah sesuai alur proses desain
  phases: [
    {
      step: "TAHAP 01",
      title: "Riset",
      blocks: [
        {
          type: "research",
          heading: "Eksplorasi & Perspektif Pengguna",
          intro:
            "Untuk memahami cara mahasiswa, staf laboratorium, dan administrator melaporkan serta melacak masalah laboratorium, saya menelusuri hambatan komunikasi saat perangkat mengalami kerusakan. Eksplorasi mencakup wawancara pengguna, tinjauan alur kerja manual yang sudah ada, dan observasi langsung di laboratorium:",
          findings: [
            {
              title: "Mahasiswa Pelapor",
              desc: "Membutuhkan cara yang cepat dan mudah ditemukan untuk melaporkan komputer atau perangkat yang rusak, disertai deskripsi singkat dan foto, serta konfirmasi bahwa laporan telah diterima."
            },
            {
              title: "Staf Laboratorium",
              desc: "Membutuhkan inbox yang tertata dengan lokasi laboratorium, waktu pelaporan, dan foto sebagai konteks agar perbaikan dapat diverifikasi dan ditandai telah ditangani."
            },
            {
              title: "Administrator",
              desc: "Membutuhkan ringkasan terpusat dari setiap laboratorium komputer untuk memantau kondisi perangkat dan melihat peralatan yang sedang dalam pemeliharaan."
            }
          ]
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
            "Tahap ini menerjemahkan kebutuhan mahasiswa, staf laboratorium, dan administrator menjadi tantangan desain bersama. Pernyataan masalah menegaskan kesulitan melaporkan dan menindaklanjuti kondisi peralatan melalui kanal manual yang tersebar. Pertanyaan HMW membantu kami menentukan dukungan yang dibutuhkan tiap peran, mulai dari formulir laporan, inbox bagi staf, hingga pemantauan peralatan dan pemeliharaan.",
          statement:
            "Mahasiswa, staf laboratorium, dan administrator membutuhkan satu cara yang jelas untuk melaporkan masalah laboratorium komputer, memeriksa kondisi peralatan, dan menindaklanjuti setiap laporan hingga selesai tanpa bergantung pada kanal manual yang tersebar.",
          hmw: [
            "Bagaimana kita dapat membantu mahasiswa mengirim laporan masalah laboratorium yang lengkap hanya dalam beberapa ketukan?",
            "Bagaimana kita dapat menyediakan inbox yang tertata bagi staf laboratorium dengan tindakan konfirmasi dan penyelesaian yang jelas?",
            "Bagaimana kita dapat menampilkan kondisi peralatan laboratorium dan daftar pemeliharaan secara transparan bagi semua pihak?"
          ],
          conclusion:
            "Rumusan ini menetapkan tiga prioritas aplikasi: memudahkan pengiriman laporan masalah, menyediakan sarana yang jelas bagi staf untuk meninjau dan menyelesaikan laporan, serta membantu administrator memantau peralatan dan pemeliharaan di seluruh laboratorium."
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
          desc: "Dikelompokkan ke dalam area utama, diantaranya Beranda (Laporkan masalah, Cari laboratorium, Aksi akun), Laboratorium (Daftar laboratorium, Peralatan per laboratorium, Daftar pemeliharaan), Laporan (Inbox, Detail laporan, Konfirmasi atau hapus), dan Peralatan (Status kondisi, Edit atau hapus).",
          img: "assets/lapor/ia.png",
          placeholder: "Placeholder gambar: Information Architecture LAPOR"
        },
        {
          type: "imageSlot",
          heading: "Alur Utama Pelaporan & Tindak Lanjut",
          desc: "Memetakan alur utama dari pelaporan hingga penyelesaian (Login → Laporkan masalah → Isi formulir dengan laboratorium, keluhan & foto → Kirim → Staf meninjau inbox → Konfirmasi atau hapus), serta alur pendukung untuk mencari laboratorium dan peralatan.",
          img: "assets/lapor/user_flow.png",
          placeholder: "Placeholder gambar: Alur Utama Pelaporan & Alur Pendukung"
        }
      ]
    },
    {
      step: "TAHAP 04",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Wireframe Mobile Low-Fidelity",
          desc: "Alur wireframe ini menghubungkan halaman Beranda, Formulir Laporan, Inbox, dan Detail Laporan. Rancangannya berfokus pada kemudahan akses saat membuat laporan, tampilan daftar inbox yang ringkas agar cepat dibaca, serta tombol konfirmasi dan hapus yang jelas di setiap laporan.",
          img: "assets/lapor/lofi.png",
          placeholder: "Placeholder gambar: Wireframe Low-Fidelity (Beranda, Formulir Laporan, Inbox, Detail)"
        }
      ]
    },
    {
      step: "TAHAP 05",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Tipografi, Palet Warna & Komponen UI",
          desc: "Memadukan headline display Neue Plak Wide dengan teks UI Poppins yang bersih. Paletnya menggunakan Teal (#329999), Warm Orange (#FAA839), Coral (#FF8144), Off White (#F5F5F5), dan Ink (#232323), dengan tombol aksi, input formulir, dan tile laboratorium yang dapat digunakan kembali.",
          img: "assets/lapor/design_system.png",
          placeholder: "Placeholder gambar: Design System LAPOR (Tipografi, Warna & Komponen)"
        }
      ]
    },
    {
      step: "TAHAP 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "UI High-Fidelity & Prototipe",
          desc: "Desain high-fidelity pada prototipe interaktif Figma ini mengintegrasikan alur pelaporan yang praktis, tindak lanjut melalui inbox, serta pemantauan peralatan laboratorium.",
          img: "assets/lapor/hifi.png",
          placeholder: "Placeholder gambar: Layar Mobile High-Fidelity LAPOR"
        }
      ]
    },
    {
      step: "TAHAP 07",
      title: "Implementasi Android",
      blocks: [
        {
          type: "imageSlot",
          desc: "Pada tahap terakhir, tim mengimplementasikan desain user interface LAPOR sebagai aplikasi Android fungsional yang menghadirkan alur pelaporan, pencarian laboratorium, dan pemeliharaan di dalam aplikasi.",
          img: "assets/lapor/implementation.png",
          placeholder: "Placeholder gambar: Implementasi Android LAPOR",
          alt: "Layar implementasi Android LAPOR pada mockup perangkat"
        }
      ]
    },
    {
      step: "TAHAP 08",
      title: "Hasil",
      blocks: [
        {
          type: "research",
          heading: "Hasil Proyek",
          intro:
            "Proyek ini menghadirkan pelaporan dan pemeliharaan laboratorium dalam aplikasi Android yang menghubungkan mahasiswa, staf laboratorium, dan administrator melalui satu sistem bersama.",
          findings: [
            {
              title: "Pelaporan masalah yang terstruktur",
              desc: "Mahasiswa dapat mengirim laporan masalah laboratorium yang mencakup lokasi, deskripsi, dan foto."
            },
            {
              title: "Tindak lanjut staf yang jelas",
              desc: "Inbox khusus membantu staf meninjau laporan, mengonfirmasi detail, dan melacak masalah hingga selesai."
            },
            {
              title: "Visibilitas pemeliharaan bersama",
              desc: "Tampilan administrator menyatukan informasi kondisi laboratorium, peralatan, dan pemeliharaan yang sedang berlangsung."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Jelajahi Prototipe Interaktif",
    desc: "Telusuri alur pelaporan LAPOR, direktori peralatan laboratorium, dan inbox staf di Figma.",
    prototypes: [
      {
        label: "Buka Prototipe Interaktif di Figma",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1462-159&viewport=-2258%2C91%2C0.38&t=5vcuWnDYxweklTTW-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1462%3A150&page-id=160%3A201" // Ganti dengan link prototype Figma LAPOR kamu
      }
    ]
  }
};