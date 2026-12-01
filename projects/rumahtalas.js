export const rumahtalas = {
  id: "rumahtalas",
  title: "Rumah Talas Bogor’s Website Design",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Tema warna eksklusif Rumah Talas Bogor (Dark Green & Moss)
  accentColor: "#1E442F",
  secondaryColor: "#4B6959",

  summary:
    "A responsive e-commerce website design for Rumah Talas Bogor, a local souvenir brand known for its taro brownies. The project aims to improve the online shopping experience while strengthening brand identity and product education across desktop and mobile.",
  tags: ["UI/UX Design", "Website Design", "Wireframing", "Design System", "Prototyping"],
  image: "assets/rumahtalas/rumahtalas.webp", // Isi path gambar cover utama nanti, misal: "assets/rumahtalas/cover.webp"
  previewLabel: "Rumah Talas Bogor Online Store Website Preview",
  link: "project-detail.html?id=rumahtalas",

  goal:
    "To design a responsive online store for Rumah Talas Bogor with an intuitive shopping flow, a clear local identity, and online ordering across desktop and mobile devices.",
  howIDidIt:
    "As part of a design team, I worked from user research and problem definition through information architecture, user flows, wireframing, design system creation, and interactive high fidelity prototyping. The result was a structured interface ready for development.",

  aboutProject:
    "This e-commerce website project was created by a two-person UI/UX design team during an internship at Kreavoks, a digital agency. Designed for Rumah Talas Bogor, a local souvenir brand known for its taro brownies, it aims to strengthen brand identity, educate visitors on the product range, and provide an accessible platform to explore and purchase souvenirs.",

  details: {
    category: "UI/UX Design, Web Design, Responsive Design",
    industry: "Food & Beverage, Local Souvenir",
    duration: "2 Months",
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

  // Section Problem & Goal (2 kolom warna Dark Green & Moss)
  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Presenting Products, Brand Identity, and Taro Education in One Experience",
    challenge:
      "Rumah Talas Bogor offers various taro specialties, including brownies and bolu. The challenge was to present its products clearly, communicate the brand identity, and educate visitors about taro while encouraging purchases.",
    rightBadge: "Goal",
    rightHeading: "Creating a Website That Showcases Products, Brand Identity, and Taro Education",
    goalText:
      "The goal was to create a website that showcases products clearly, strengthens brand identity, and educates customers about products made with taro through an engaging exploration and ordering experience."
  },

  designFlow: {
    title: "Design Process",
    desc:
      "The project began by identifying business and user needs through research and problem definition, then organizing the experience with information architecture and customer user flows. The interface was developed through a design system, wireframes, and high fidelity prototypes for desktop and mobile.",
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
            "To understand how customers discover, compare, and decide to buy local souvenir foods, I conducted user interviews and competitor analysis to uncover what information they look for before ordering:",
          findings: [
            {
              title: "Products need clearer presentation",
              desc: "Customers want to see product types, flavors, and prices at a glance before deciding to order."
            },
            {
              title: "The brand story is hard to find",
              desc: "Visitors struggle to connect with Rumah Talas Bogor’s local identity and its focus on taro beyond the product listing."
            },
            {
              title: "Taro is unfamiliar to many",
              desc: "Users want to learn what taro is and why it makes a memorable Bogor souvenir before purchasing."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Personas",
          desc: "Representing Rani (28, Office worker · Online gift buyer) who wants quick mobile browsing and pricing clarity, and Rizki (34, Visitor to Bogor · Souvenir hunter) who looks for authentic local stories and outlet locations.",
          img: "assets/rumahtalas/persona.webp",
          placeholder: "Image Placeholder: User Personas (Rani & Rizki)"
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
            "This step translates customer research into a focused design challenge. The problem statement connects the need to understand taro products, the brand, and purchasing information, while the HMW questions invite ideas for making those details easier to explore.",
          statement:
            "Customers of Rumah Talas Bogor need a clear and engaging way to explore products made with taro, understand the brand, and learn about taro in one place, so they feel confident placing an order.",
          hmw: [
            "How might we present products made with taro clearly so customers can choose and order with confidence?",
            "How might we communicate Rumah Talas Bogor’s brand identity throughout the website experience?",
            "How might we educate customers about taro in a way that encourages them to explore and buy?"
          ],
          conclusion:
            "The questions set three design priorities: present taro products clearly, make the Rumah Talas Bogor story easier to recognize, and explain taro in a way that supports confident purchase decisions."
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
          desc: "The sitemap organizes the website into five main destinations: Home, Products (Catalog, Search & Filter, Product Detail), About Us (Brand Story & Taro Education), Articles, and Contact (Outlet Info & Marketplace Links).",
          img: "assets/rumahtalas/ia.webp",
          placeholder: "Image Placeholder: Information Architecture / Sitemap"
        },
        {
          type: "imageSlot",
          heading: "User Flows",
          desc: "Two primary journeys were mapped: the Customer Purchase Flow (Homepage → Browse Products → Product Detail → Click “Buy Now” → Choose Marketplace → Order Confirmed) and the Brand & Education Flow (Homepage → Brand Story → Learn About Taro → Find Nearest Outlet).",
          img: "assets/rumahtalas/user_flow.webp",
          placeholder: "Image Placeholder: Customer Purchase Flow & Brand Education Flow"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Palette & UI Components",
          desc: "The palette combines Rumah Talas Bogor’s Dark Green (#1E442F), Moss (#4B6959), and Cream (#F0EBC3). Crimson Text serif headings add local warmth, paired with clean Inter body typography and reusable UI components.",
          img: "assets/rumahtalas/design_system.webp",
          placeholder: "Image Placeholder: Design System (Typography, Colors & UI Components)"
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
          desc: "Low fidelity wireframes established the layout, hero hierarchy, product showcase, and taro education sections across desktop and mobile screens before visual styling.",
          img: "assets/rumahtalas/wireframe.webp",
          placeholder: "Image Placeholder: Low Fidelity Wireframes (Desktop & Mobile)"
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype & Outcome",
      blocks: [
        {
          type: "imageSlot",
          heading: "High Fidelity Prototype",
          desc: "High fidelity screens were connected into an interactive prototype so product browsing, taro education, and marketplace checkout could be tested across desktop and mobile.",
          img: "assets/rumahtalas/hifi.webp",
          placeholder: "Image Placeholder: High Fidelity Prototype (Desktop & Mobile)"
        },
        {
          type: "webMockup",
          heading: "Website Preview in Mockup",
          desc: "A desktop and mobile preview of the Rumah Talas Bogor website design.",
          img: "assets/rumahtalas/mockup.webp",
          alt: "Rumah Talas Bogor website shown on desktop and mobile mockups",
          siteName: "Rumah Talas Bogor"
        },
        {
          type: "research",
          heading: "Result",
          intro:
            "The project delivered a complete, responsive online store design that brings products, brand identity, and taro education together in one cohesive experience:",
          findings: [
            {
              title: "Responsive across devices",
              desc: "Consistent desktop and mobile layouts tailored for both quick phone ordering and detailed browsing."
            },
            {
              title: "Scalable design system",
              desc: "Documented typography, color tokens, and reusable components ready for developer handoff."
            },
            {
              title: "A Complete Design Process",
              desc: "Grounded in six stages from user research and information architecture to interactive prototyping."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Walk through the responsive product catalog, taro education pages, and ordering flow in Figma.",
    figmaUrl: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=86-24599&viewport=3721%2C-3387%2C0.25&t=X14WzISQdyvp0N83-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=86%3A24599&page-id=85%3A18069", // Ganti dengan link prototype Figma Rumah Talas Bogor
    buttonLabel: "Open Prototype in Figma"
  }
};