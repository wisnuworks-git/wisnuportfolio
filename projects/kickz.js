export const kickz = {
  id: "kickz",
  title: "KickZ: Online Shoes Store App Design",
  categories: ["uiux", "mobile"],
  tint: "tint-red",

  // Tema warna eksklusif KickZ (KickZ Red & Charcoal Black)
  accentColor: "#FF0000",
  secondaryColor: "#212121",

  summary:
    "A mobile marketplace application designed for shoe seekers and buyers. The project streamlines the shopping journey, from catalog discovery and size filtering to a clear and convenient checkout process.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/kickz/kickz.png", // Isi path gambar cover utama nanti, misal: "assets/kickz/cover.webp"
  previewLabel: "KickZ Mobile App UI & Mockup Preview",
  link: "project-detail.html?id=kickz",

  goal:
    "To design a mobile marketplace application tailored for shoe enthusiasts, creating an intuitive shopping experience that helps users easily browse, compare, and purchase footwear.",
  howIDidIt:
    "I designed the KickZ mobile app around core shopping needs. The process moved from discovery research and user flow mapping to a scalable design system, low fidelity wireframes, and interactive high fidelity prototypes in Figma.",

  aboutProject:
    "KickZ is a mobile footwear marketplace built to simplify product discovery, size selection, and checkout. The interface focuses on clear catalog organization, responsive filtering, and upfront cost transparency on mobile screens.",

  details: {
    category: "UI/UX Design, Mobile App Design, Design System",
    industry: "Ecommerce & Footwear Retail",
    duration: "1 Month",
    role: "UI/UX Designer",
    tools: "Figma, Photoshop, Illustrator"
  },

  services: [
    "UX Research",
    "Problem Definition",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "UI Design",
    "Prototype"
  ],

  // Section The Challenge (Problem & Solution)
  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Finding and Purchasing the Right Shoes Can Take Too Long",
    challenge:
      "Online shoe shopping involves browsing through numerous models and comparing specifications, making it difficult for users to quickly narrow down suitable sizes, verify availability, and complete their purchase.",
    rightBadge: "Solution",
    rightHeading: "Creating a More Efficient Shoe Shopping Experience",
    goalText:
      "KickZ organizes footwear through a structured product catalog, targeted filtering system, clear size availability, and a streamlined checkout flow so users can buy with confidence."
  },

  // 7 Tahap Design Process sesuai alur proyek KickZ
  designFlow: {
    title: "Design Process",
    desc:
      "The project focused on understanding shoe shoppers’ needs and translating them into an intuitive mobile journey. Work included discovery research, problem definition, information architecture, purchase user flows, a UI system, wireframing, prototyping, and validation planning.",
    steps: [
      "Research",
      "Define",
      "Information Architecture & User Flow",
      "UI System",
      "Wireframe",
      "Prototype",
      "Test"
    ]
  },

  // 7 Stage Terpisah Sesuai Alur Design Process
  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Discovery Plan & Proposed Methods",
          intro:
            "To understand how shoppers discover shoes, judge sizing, and decide to buy on mobile, three discovery methods were structured to validate assumptions from the project brief:",
          findings: [
            {
              title: "User interviews",
              desc: "Reviewing recent shoe purchases helps identify product discovery, style comparison, sizing confidence, and checkout friction."
            },
            {
              title: "Competitor review",
              desc: "Benchmark catalog structures, filter controls, size guidance, stock visibility, and clear order costs across sneaker marketplaces."
            },
            {
              title: "Task observation",
              desc: "Observe a mobile purchase journey to spot navigation hesitation and key details buyers check before paying."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Proto Personas",
          desc: "Two working profiles derived from the brief: The Focused Buyer (wants a specific style within budget and preferred size without repeated browsing) and The Exploratory Shopper (compares new footwear options and needs clear product details and a transparent cart).",
          img: "",
          placeholder: "Image Placeholder: Proto Personas (Focused Buyer & Exploratory Shopper)"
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
          heading: "Problem Statement & HMW",
          statement:
            "Online shoe shoppers need a clear way to narrow down products, check fit and availability, and understand the full cost before purchasing, so they can choose with confidence.",
          hmw: [
            "How might we help shoppers find shoes that match their style, size, and budget?",
            "How might we reduce uncertainty about fit and product availability?",
            "How might we make checkout clear and predictable from cart to confirmation?"
          ]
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
          desc: "Structured around five core mobile destinations: Home (Featured shoes, Collections, Promotions), Catalog (Search & filters, Product detail, Size & availability), Wishlist (Saved products), Cart (Review items, Checkout, Order summary), and Account (Profile, Address, Order status).",
          img: "",
          placeholder: "Image Placeholder: KickZ Information Architecture"
        },
        {
          type: "userFlowDiagram",
          heading: "User Flow",
          desc: "Three connected journeys cover account access, the main shoe purchase, and supporting wishlist and profile tasks.",
          lanes: [
            {
              title: "Onboarding & Authentication",
              badge: "AUTH FLOW",
              sections: [
                {
                  type: "sequence",
                  steps: [
                    { label: "Splash Screen", detail: "KickZ", tone: "start" },
                    { label: "Sign In / Create Account", detail: "Email and password or Google sign in" },
                    { label: "Home Screen", tone: "end" }
                  ]
                }
              ]
            },
            {
              title: "Primary Purchase Flow",
              badge: "PRIMARY FLOW",
              sections: [
                {
                  type: "sequence",
                  steps: [
                    { label: "Home", detail: "Banner · Popular Brands · New Arrivals", tone: "start" },
                    { label: "Discover Products", detail: "Pria · Wanita · Sports · Anak or Search" },
                    { label: "Catalog List", detail: "Filter & Sort: Semua · Baru · Promo · Best Seller" },
                    { label: "Product Detail", detail: "Select a color and size from 38 to 43", tone: "key" }
                  ]
                },
                {
                  type: "branches",
                  decision: "Choose a purchase path",
                  branches: [
                    {
                      label: "PATH A · ADD TO TAS",
                      steps: [
                        { label: "Add to Tas (Cart)", tone: "action" },
                        { label: "Review Cart & Promo Code" },
                        { label: "Checkout", detail: "Shipping Address · Payment Method · JNE / SiCepat / J&T · Cost Summary", tone: "key" }
                      ]
                    },
                    {
                      label: "PATH B · BUY NOW",
                      steps: [
                        { label: "Buy Now", tone: "action" },
                        { label: "Checkout", detail: "Shipping Address · Payment Method · JNE / SiCepat / J&T · Cost Summary", tone: "key" }
                      ]
                    }
                  ]
                },
                {
                  type: "sequence",
                  connectorLabel: "Both paths continue to place the order",
                  steps: [
                    { label: "Place Order", detail: "Tap “Buy”", tone: "end", key: true }
                  ]
                }
              ]
            },
            {
              title: "Wishlist & Account",
              badge: "SECONDARY FLOW",
              subflows: [
                {
                  title: "Wishlist Flow",
                  sections: [
                    {
                      type: "sequence",
                      steps: [
                        { label: "Product Detail / Catalog", tone: "start" },
                        { label: "Save to Wishlist", tone: "action" },
                        { label: "Wishlist Tab", detail: "Semua / Diskon" },
                        { label: "Product Detail" },
                        { label: "Add to Tas", tone: "end" }
                      ]
                    }
                  ]
                },
                {
                  title: "Profile Management",
                  sections: [
                    {
                      type: "sequence",
                      steps: [
                        { label: "Profile", tone: "start" }
                      ]
                    },
                    {
                      type: "branches",
                      decision: "Choose a profile section",
                      branches: [
                        { label: "ORDERS", steps: [{ label: "My Orders" }] },
                        { label: "ADDRESSES", steps: [{ label: "My Addresses" }] },
                        { label: "REVIEWS", steps: [{ label: "My Reviews" }] },
                        { label: "RECENTLY VIEWED", steps: [{ label: "Terakhir Dilihat" }] }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "UI System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Palette & UI Components",
          desc: "Pairs Neue Plak display headings with clean Poppins UI copy on an eight point spacing rhythm. The palette uses KickZ Red (#FF0000), Black (#212121), Gray (#5B5B5B), and Light Gray (#F5F5F5), with clear unavailable size states and accessible action buttons.",
          img: "assets/kickz/design_system.png",
          placeholder: "Image Placeholder: KickZ Design System (Typography, Colors & Components)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low Fidelity Mobile Flow",
          desc: "Four connected wireframes cover the Catalog, Product Detail, Cart, and Checkout. They validate scannable search filters, size selection before adding to cart, and clear shipping and total costs.",
          img: "assets/kickz/lofi.png",
          placeholder: "Image Placeholder: Low Fidelity Wireframes (Catalog, Detail, Cart & Checkout)"
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "High Fidelity UI & Mobile Mockups",
          desc: "The high fidelity screens bring KickZ’s energetic red and white visual identity into a focused mobile shopping prototype connecting discovery, size selection, and checkout.",
          img: "assets/kickz/hifi.png",
          placeholder: "Image Placeholder: KickZ High Fidelity Mobile Screens"
        },
        {
          type: "appMockup",
          heading: "App Preview in Mockup",
          desc: "A focused preview of the KickZ home screen presented on a mobile device.",
          img: "assets/kickz/mockup.png",
          placeholder: "Image Placeholder: KickZ App Preview Mockup",
          alt: "KickZ mobile home screen shown in a phone mockup"
        }
      ]
    },
    {
      step: "STAGE 07",
      title: "Test",
      blocks: [
        {
          type: "textBlock",
          heading: "Usability Validation Focus",
          desc: "To verify the prototype before engineering handoff, usability testing focuses on three core tasks: filtering footwear by size and budget, identifying unavailable sizes, and reviewing final shipping totals before payment."
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Mobile Prototype",
    desc: "Interact with the KickZ catalog, size selector, and checkout flow directly in Figma.",
    figmaUrl: "https://www.figma.com/proto/6WkXTSqi0aSZtteUObu2AB/KickZ-E-Commerce-App-UI?node-id=282-784&viewport=340%2C2787%2C0.55&t=nv7RvhtWyHRtcNXk-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=87%3A4449&show-proto-sidebar=1&page-id=0%3A1", // Ganti dengan link prototype Figma KickZ
    buttonLabel: "Open Prototype in Figma"
  }
};