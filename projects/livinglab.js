export const livinglab = {
  id: "livinglab",
  title: "Living Lab: Surabaya Smart City Web Design",
  categories: ["uiux", "web"],
  tint: "tint-blue",

  // Tema warna eksklusif Living Lab Surabaya (Navy Blue & Indigo)
  accentColor: "#280099",
  secondaryColor: "#4F35B5",

  summary:
    "A responsive website prototype designed for Living Lab, a digital platform supporting Surabaya’s smart city program. The project consolidates digital services, public information, and city innovations into a single, accessible platform.",
  tags: ["UI/UX Design", "Website Design", "Wireframing", "Design System", "Prototyping"],
  image: "", // Isi path gambar cover utama nanti, misal: "assets/livinglab/cover.webp"
  previewLabel: "Living Lab: Surabaya Smart City Website Preview",
  link: "project-detail.html?id=livinglab",

  goal:
    "The primary objective was to design a desktop website prototype for Living Lab, the Surabaya Smart City project. It brings Surabaya’s digital ecosystem, public services, and smart city innovations together in a clear, intuitive digital hub.",
  howIDidIt:
    "We worked collaboratively to analyze the requirements of Surabaya’s digital public services, organize the platform’s information architecture, and develop wireframes, a structured design system, and interactive high fidelity prototypes.",

  aboutProject:
    "Living Lab, the Surabaya Smart City project, serves as a digital platform for residents and the general public. The website brings public services, civic innovation programs, and city information together in one structured interface that is easy to navigate.",

  details: {
    category: "UI/UX Design, Responsive Web Design",
    industry: "Government & Public Digital Services",
    duration: "2 Months",
    role: "UX Researcher, UI Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UI/UX Design",
    "Information Architecture",
    "Wireframing",
    "Design System",
    "Prototyping",
    "Responsive Web Design"
  ],

  // Section The Challenge (Problem & Solution)
  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Digital Services and Information Were Scattered Across Different Sources",
    challenge:
      "Information about Surabaya’s digital services, public programs, and smart city initiatives was spread across separate platforms, making it difficult for residents to find and access what they needed.",
    rightBadge: "Solution",
    rightHeading: "Bringing Digital Services and Smart City Information Into One Platform",
    goalText:
      "Designed a centralized website that organizes digital services, public information, and smart city innovations into a clear, intuitive structure for easier discovery and access."
  },

  // 5 Tahap Design Process sesuai alur proyek ini
  designFlow: {
    title: "Design Process",
    desc:
      "The project began with defining the platform concept and analyzing Surabaya’s digital public service needs, followed by structuring the information architecture, wireframing, building a design system, and creating an interactive prototype.",
    steps: [
      "Idea",
      "Research",
      "Wireframing",
      "Design System",
      "Prototyping"
    ]
  },

  // 5 Stage Terpisah Sesuai Alur Design Process
  phases: [
    {
      step: "STAGE 01",
      title: "Idea",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Concept & Problem Framing",
          statement:
            "Surabaya residents and visitors need a single, reliable portal to explore smart city initiatives and access public digital services without searching across disconnected government websites.",
          hmw: [
            "How might we group diverse city services so citizens can find them within seconds?",
            "How might we present smart city innovations in a clear, approachable format for the general public?",
            "How might we create a consistent navigation experience across all public information pages?"
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Key Findings",
          intro:
            "By reviewing existing Surabaya public service portals and mapping citizen information needs, three main usability gaps emerged:",
          findings: [
            {
              title: "Fragmented service directories",
              desc: "Public services and smart city programs lived on separate portals with inconsistent navigation patterns."
            },
            {
              title: "Dense, bureaucratic presentation",
              desc: "Important civic updates and digital initiatives were hard to scan quickly for everyday residents."
            },
            {
              title: "Unclear entry points",
              desc: "First time visitors lacked clear categories for public services, innovation showcases, and city news."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "Reorganized Surabaya’s digital ecosystem into clear top level categories: Home, Public Services, Smart City Innovations, News & Updates, and About Living Lab. This helps users reach key services in fewer clicks.",
          img: "",
          placeholder: "Image Placeholder: Information Architecture / Sitemap"
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Wireframing",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low Fidelity Wireframes",
          desc: "Created low fidelity wireframes to establish a clear visual hierarchy for service cards, smart city program highlights, and accessible desktop navigation.",
          img: "",
          placeholder: "Image Placeholder: Low Fidelity Wireframes"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Tokens & Components",
          desc: "Built around Poppins typography (Regular, Medium, SemiBold, Bold) and a palette of Navy Blue (#280099), soft lavender and blue (#EAE6F5), off white (#F5F5F5), and dark grey (#212121) for readability and civic trust.",
          img: "",
          placeholder: "Image Placeholder: Design System (Poppins, Navy Blue Palette & Components)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Prototyping",
      blocks: [
        {
          type: "imageSlot",
          heading: "High Fidelity UI & Interactive Prototype",
          desc: "Connected the high fidelity screens into an interactive prototype for service discovery, smart city innovations, and public information.",
          img: "",
          placeholder: "Image Placeholder: High Fidelity Prototype Screens"
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Explore the desktop prototype for Living Lab, the Surabaya Smart City project, directly in Figma.",
    figmaUrl: "https://www.figma.com/", // Ganti dengan link prototype Figma Living Lab
    buttonLabel: "Open Prototype in Figma"
  }
};