export const photobooth = {
  id: "photobooth",
  title: "Photobooth Studio Website Design",
  categories: ["uiux", "web", "graphic"],
  tint: "tint-blue",

  // Tema warna eksklusif Photobooth Studio (Pink Utama + Biru Aksen)
  accentColor: "#E91E63",
  secondaryColor: "#0844B7",

  summary:
    "A photobooth studio website design featuring a customer booking experience and an admin dashboard for managing studio operations across desktop and mobile.",
  tags: ["UI/UX Design", "Website Design", "Design System", "Dashboard Design"],
  image: "assets/photobooth/photobooth.webp",
  previewLabel: "Photobooth Studio Website & Dashboard Preview",
  link: "project-detail.html?id=photobooth",

  goal:
    "The main objective of this project was to design a photo booth studio website. The project was designed to provide an easy and engaging photo booth experience for customers, while also providing an admin dashboard for managing operations across desktop and mobile devices.",
  howIDidIt:
    "I contributed as a UX researcher and UI designer on a team that created more than 25 responsive pages. We moved from business and user needs through sitemap planning, wireframing, and design system creation to high fidelity prototypes for the customer and admin experiences.",

  aboutProject:
    "Created as part of a two-person UI/UX design team during an internship at Kreavoks, a digital agency. This photobooth studio website features a vibrant and interactive interface. It includes a dedicated booking flow for customers with an intuitive dashboard for administrators to manage bookings and studio operations across desktop and mobile devices.",

  details: {
    category: "UI/UX Design, Web Design, Admin Interface Design",
    duration: "2 Months",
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
      "The challenge was to balance a playful brand experience with a booking flow customers could understand, while giving studio owners a practical way to manage daily operations.",
    goals: [
      "Create a vibrant, playful, and interactive visual interface",
      "Design a clear and intuitive booking flow",
      "Provide an efficient admin dashboard",
      "Ensure a responsive interface across desktop and mobile"
    ]
  },

  designFlow: {
    title: "Design Process",
    desc:
      "Research findings shaped the information architecture for the customer booking site and admin dashboard, then informed customer and admin user flows. These foundations guided the wireframes, design system, and high fidelity prototypes.",
    steps: [
      "Research",
      "Problem Definition",
      "Information Architecture & User Flow",
      "Design System",
      "Wireframe",
      "Prototype"
    ]
  },

  // 6 Stage Terpisah Sesuai Alur Design Process
  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Key Findings",
          intro:
            "I explored how customers book photo sessions and how studio owners manage them. Interviews, a competitor review, and a short survey highlighted three recurring pain points:",
          findings: [
            {
              title: "Booking happens in chat",
              desc: "Confirming schedules through messages creates repeated exchanges and can lead to double bookings."
            },
            {
              title: "Packages feel unclear",
              desc: "Customers struggle to compare package prices, durations, and inclusions before making a decision."
            },
            {
              title: "Admins track by hand",
              desc: "Studio owners rely on spreadsheets and chat threads to track bookings and payments."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Problem Definition",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro:
            "This step turns research findings into a focused design challenge. The problem statement aligns customer and admin needs, while the HMW questions invite possible solutions without prescribing a specific interface.",
          statement:
            "Photobooth customers need a fast, clear way to choose a package and reserve a time slot, because booking through chat is slow and can lead to errors. Studio admins need a single place to manage bookings, payments, and schedules.",
          hmw: [
            "How might we make choosing a package feel effortless?",
            "How might we reduce repeated messages when booking a time slot?",
            "How might we give admins a clear overview of today’s sessions?"
          ],
          conclusion:
            "The framing produced three priorities: make packages easier to compare, reduce repeated booking messages, and give admins a clear daily schedule. These priorities guided the customer and admin user flows that follow."
        },
        {
          type: "imageSlot",
          heading: "User Personas",
          desc: "Nadia (22), a university student and customer, wants to book independently. Rendra (31), a studio owner and admin, needs a centralized view of the schedule.",
          img: "assets/photobooth/persona.webp",
          placeholder: "Image Placeholder: User Personas (Nadia & Rendra)"
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Information Architecture & User Flow",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "The sitemap separates the two interfaces. Customers can access Home, Packages, Booking, Gallery, and About/Contact; admins can manage the Dashboard, Bookings, Schedule, Packages, and Customers/Reports.",
          images: [
            {
              label: "Customer Sitemap",
              img: "assets/photobooth/ia_cust.webp",
              placeholder: "Image Placeholder: Customer Information Architecture"
            },
            {
              label: "Admin Sitemap",
              img: "assets/photobooth/ia_admin.webp", // Isi path gambar IA Admin nanti, misal: "assets/photobooth/ia_admin.webp"
              placeholder: "Image Placeholder: Admin Information Architecture"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Customer & Admin User Flow",
          desc: "The customer journey runs from landing page and package selection to date and time, details, deposit, and confirmation. The admin journey covers booking verification through completion.",
          images: [
            {
              label: "Customer Booking Flow",
              img: "assets/photobooth/user_flow_cust.webp",
              placeholder: "Image Placeholder: Customer Booking Flow"
            },
            {
              label: "Admin Management Flow",
              img: "assets/photobooth/user_flow_admin.webp",
              placeholder: "Image Placeholder: Admin Management Flow"
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Colors & Components",
          desc: "The system pairs playful Baloo Bhai 2 display headings with Poppins body text, pink and royal blue accents, and reusable button and card components.",
          img: "assets/photobooth/design_system.webp",
          placeholder: "Image Placeholder: Design System (Baloo Bhai 2, Poppins, Colors & Buttons)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low Fidelity Wireframes",
          desc: "I used low fidelity wireframes to validate page structure, package comparison hierarchy, and admin table layouts before applying visual styling.",
          images: [
            {
              label: "Customer Wireframes",
              img: "assets/photobooth/customer_wireframe.webp", // Isi path gambar Wireframe Customer
              placeholder: "Image Placeholder: Customer Wireframes"
            },
            {
              label: "Admin Wireframes",
              img: "assets/photobooth/admin_wireframe.webp", // Isi path gambar Wireframe Admin
              placeholder: "Image Placeholder: Admin Dashboard Wireframes"
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "High Fidelity UI & Interactive Prototype",
          desc: "More than 25 responsive high fidelity screens and an interactive prototype cover the customer booking experience and admin dashboard across desktop and mobile.",
          images: [
            {
              label: "Customer Website UI",
              img: "assets/photobooth/hifi_customer.webp", // Isi path gambar Hi-Fi Customer
              placeholder: "Image Placeholder: Customer High Fidelity UI"
            },
            {
              label: "Admin Dashboard UI",
              img: "assets/photobooth/hifi_admin.webp", // Isi path gambar Hi-Fi Admin
              placeholder: "Image Placeholder: Admin High Fidelity UI"
            }
          ]
        },
        {
          type: "webMockup",
          heading: "Website Preview in Mockup",
          desc: "A browser mockup preview of the website designed for customers.",
          img: "assets/photobooth/mockup.webp",
          alt: "Photobooth customer website shown in a browser mockup"
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Explore the Interactive Prototypes",
    desc: "Choose a prototype to explore the customer booking journey or the admin dashboard.",
    prototypes: [
      {
        label: "Customer Prototype",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-6409&viewport=-11084%2C-2025%2C0.36&t=Y1K7gvHBMa4h7GAP-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A6409&show-proto-sidebar=1&page-id=57%3A127"
      },
      {
        label: "Admin Prototype",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1315-8135&viewport=-6579%2C-597%2C0.15&t=elJY5gA8NeoHr1oN-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1315%3A8135&show-proto-sidebar=1&page-id=57%3A127"
      }
    ]
  }
};