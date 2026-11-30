export const nesaserve = {
  id: "nesaserve",
  title: "NesaServe: Student Mobility & Services App",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Tema warna eksklusif NesaServe (NesaServe Blue & Dark Grey)
  accentColor: "#1D4ED8",
  secondaryColor: "#212121",

  summary:
    "A mobile transportation app prototype designed for students of Universitas Negeri Surabaya, offering services such as ride-hailing, food delivery, daily errands, and print delivery. This project focuses on providing a convenient all-in-one campus service experience through an intuitive and user-friendly interface.",
  tags: [
    "UI/UX Design",
    "Mobile App Design",
    "Wireframing",
    "Design System",
    "Prototyping"
  ],
  image: "assets/nesaserve/nesaserve.webp",
  previewLabel: "NesaServe Student Mobility & Services App Cover",
  link: "project-detail.html?id=nesaserve",

  goal:
    "The objective of this project was to design an integrated campus service application to simplify students’ daily activities. Developed as part of the Design Thinking and Innovation course, the application integrates transportation, food delivery, daily errands, and print delivery services into a single platform to support students’ activities on campus.",
  howIDidIt:
    "In this team project, I contributed primarily to the UI Design process using the Design Thinking method. My work included wireframing, design system development, and high-fidelity prototyping using Figma, while also supporting the UX process through idea and feature brainstorming and user research. The project resulted in an interactive prototype.",

  aboutProject:
    "NesaServe is a mobile service app prototype designed for university students, combining ride-hailing, food delivery, daily errands, and print delivery into one convenient platform. The project focuses on creating an intuitive and accessible campus related service.",

  details: {
    category: "UI/UX Design, Mobile App Prototype",
    industry: "Campus Mobility & Daily Services",
    role: "UI Designer with UX Support (Team Project)",
    tools: "Figma"
  },

  services: [
    "UX Research",
    "Problem Definition",
    "Ideation",
    "Information Architecture",
    "Wireframing",
    "User Flow",
    "Design System",
    "UI Design",
    "High-fidelity Prototyping",
    "Usability Test Plan"
  ],

  challengeGoal: {
    leftBadge: "Problem",
    leftHeading: "Campus Needs Require More Convenient, Student-Focused Services",
    challenge:
      "Existing service platforms provide various everyday services, but they are not specifically tailored to the mobility and daily needs of university students within the campus environment.",
    rightBadge: "Solution",
    rightHeading: "Designing an All-in-One Campus Service Experience",
    goalText:
      "NesaServe brings transportation, food delivery, daily errands, and print delivery into one student-focused platform designed around everyday campus related activities."
  },

  designFlow: {
    title: "Design Thinking Process",
    desc:
      "NesaServe followed five core Design Thinking stages: understanding students’ campus mobility and service needs, defining the problem statement and opportunities, brainstorming core services alongside information architecture, user flows, and wireframes, building the design system and high-fidelity prototype, and summarizing project outcomes.",
    steps: ["Empathize", "Define", "Ideate", "Prototype", "Result"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      subtitle: "Understanding how students move around campus, order food, and handle daily errands",
      blocks: [
        {
          type: "research",
          heading: "Research Plan & Proposed Methods",
          intro:
            "Interview records, survey data, and usability results were not included in the original case study. The methods and user profiles below are proposed working hypotheses—not reported research findings—structuring early discovery into a repeatable plan:",
          findings: [
            {
              title: "User interviews",
              desc: "Explore a recent campus errand: how students chose a service, what slowed them down, and where they felt uncertain."
            },
            {
              title: "Competitor review",
              desc: "Compare ride-hailing, food delivery, and print services across campus coverage, ordering steps, pricing clarity, and order tracking."
            },
            {
              title: "Campus journey mapping",
              desc: "Map a typical student day from class to canteen to print shop to home, and note where each service is needed."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "User Persona",
          desc:
            "Represents NesaServe’s primary target user: an undergraduate student living in a boarding house near campus who commutes between campus buildings and nearby areas while juggling classes, meals, daily errands, and printing tasks—needing one unified platform with clear pickup points, estimated times, and transparent pricing.",
          img: "assets/nesaserve/persona.webp",
          placeholder: "Image Placeholder: NesaServe User Persona"
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      subtitle: "Turning campus mobility and daily errand needs into a clear problem statement",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          intro:
            "This step brings students’ everyday campus mobility, food, errand, and printing challenges into a clear design focus. The problem statement highlights the friction of fragmented general-purpose platforms, while the HMW questions explore ways to unify the experience.",
          statement:
            "University students need one dependable way to get around campus, order food, run daily errands, and send print jobs—because existing platforms are built for general users and split these needs across separate flows.",
          hmw: [
            "How might we help students reach any campus service from a single, familiar starting point?",
            "How might we make pickup, delivery, and order status clear so students can plan around their class schedule?",
            "How might we keep pricing and merchant information transparent before a student confirms an order?"
          ],
          conclusion:
            "Together, these questions set three priorities: unify campus services on one starting screen, keep pickup and order status clear around class schedules, and maintain transparent pricing and merchant details before order confirmation."
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      subtitle: "Brainstorming student services and shaping the architecture, user flows, and wireframes",
      blocks: [
        {
          type: "research",
          heading: "Feature Brainstorming: Four Core Services",
          intro:
            "Brainstorming turned the problem into four student-focused services. Ideas were grouped by the student need they answer, then narrowed into one core flow for the prototype:",
          findings: [
            {
              title: "01 · Ride-hailing",
              desc: "Request a ride between campus buildings, boarding houses, and nearby places, with a route preview and live status."
            },
            {
              title: "02 · Food delivery",
              desc: "Browse nearby merchants with rating, estimated time, and delivery fee, then order without leaving the app."
            },
            {
              title: "03 · Daily errands",
              desc: "Delegate small tasks such as buying or collecting items, with a clear description, drop-off point, and price estimate."
            },
            {
              title: "04 · Print delivery",
              desc: "Send a document for printing and receive it at a chosen campus location."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc:
            "Proposed app structure organizing services, search, active orders, and account information into four core areas: Home (Service shortcuts, NesaServe News, Food picks), Search (Search merchants & places, Recommendations, Merchant detail), Orders (Active order, Order status & map, Order history), and Account (Profile, Saved locations, Login & settings).",
          img: "assets/nesaserve/ia.webp",
          placeholder: "Image Placeholder: NesaServe Information Architecture"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc:
            "Maps the primary order flow (Log in → Choose service → Set location or merchant → Confirm order → Track order → Complete) along with fallback handling for unfound locations or unavailable drivers/merchants, plus a supporting journey from Search to Merchant detail and Orders.",
          img: "assets/nesaserve/userflow.webp",
          placeholder: "Image Placeholder: NesaServe Primary & Supporting User Flows"
        },
        {
          type: "imageSlot",
          heading: "Low-Fidelity Wireframes",
          desc:
            "Four connected mobile layouts reconstructed from the final prototype flow—Home, Food List, Order Status, and Orders—emphasizing hierarchy, single-tap service discovery, upfront merchant/route/price clarity, and live order tracking before visual polish.",
          img: "assets/nesaserve/wireframe.webp",
          alt: "NesaServe low-fidelity mobile wireframes",
          placeholder: "Image Placeholder: Low-Fidelity Wireframes (Home, Food List, Order Status & Orders)"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Prototype",
      subtitle: "Building the design system and interactive high-fidelity mobile experience",
      blocks: [
        {
          type: "research",
          heading: "Design System",
          intro:
            "Keep NesaServe approachable and consistent across every service flow through clear typography, confident blue accents, and reusable mobile components:",
          findings: [
            {
              title: "Color Palette",
              desc: "Use confident Blue (#1D4ED8) as the primary highlight paired with clean Off-White (#F5F5F5) and White (#FFFFFF) surfaces, Gray (#C1C7D0) borders, and Dark Grey (#212121) text."
            },
            {
              title: "Typography",
              desc: "Use Mulish across Regular, Medium, SemiBold, and Bold weights for clear section headings, scannable merchant cards, and readable service information."
            },
            {
              title: "UI Components & Elevation",
              desc: "Apply rounded 8px corners, soft blue-tinted shadows, and consistent top bars, search inputs, service shortcuts, bottom navigation, food cards, and order cards."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "High-Fidelity Mobile UI",
          desc:
            "The high-fidelity prototype was built in Figma as an interactive prototype bringing login, service shortcuts, food discovery, and live order tracking together in NesaServe’s blue-and-white interface (interface presented in Indonesian).",
          img: "assets/nesaserve/hifi.webp",
          alt: "NesaServe high-fidelity mobile UI screens",
          placeholder: "Image Placeholder: NesaServe High-Fidelity Mobile Screens"
        },
        {
          type: "appMockup",
          appName: "NesaServe",
          heading: "App Preview in Mockup",
          desc:
            "A mobile mockup showcase highlighting NesaServe’s login, home service shortcuts, food discovery, and live order tracking screens.",
          img: "assets/nesaserve/mockup.webp",
          alt: "NesaServe student mobility and services app presented in mobile mockups",
          placeholder: "Image Placeholder: NesaServe App Preview Mockup"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Result",
      subtitle: "Delivering an all-in-one campus mobility and daily service prototype",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro:
            "The project brought everyday campus mobility, food delivery, errands, and printing together into a unified mobile prototype supported by proposed research hypotheses and a usability test plan:",
          findings: [
            {
              title: "Service discovery",
              desc: "The home screen groups ride, food, errand, and print shortcuts alongside NesaServe News and food recommendations within a single tap."
            },
            {
              title: "Order tracking",
              desc: "A dedicated map view and order card keep the route, estimated arrival time, driver details, and order progress visible after confirmation."
            },
            {
              title: "Visual continuity",
              desc: "The N logo, confident blue accents (#1D4ED8), Mulish typography, and off-white surfaces carry consistently through the login, home, and order screens."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Mobile Prototype",
    desc: "Interact with NesaServe’s service shortcuts, food discovery, and live order tracking flow directly in Figma.",
    figmaUrl: "https://www.figma.com/proto/vIhGFv45vCYBrLFQYBYEDl/-Remake--NesaServe-Prototype--Copy-?node-id=2734-1479&viewport=-960%2C12135%2C1.16&t=YyrK8r95Wzr6hqM2-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=2734%3A1479&page-id=760%3A842", // Ganti dengan link prototype Figma NesaServe
    buttonLabel: "Open Prototype in Figma"
  }
};