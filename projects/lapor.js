export const lapor = {
  id: "lapor",
  title: "LAPOR (Laboratory Monitoring & Records Operations) App Design",
  categories: ["uiux", "mobile"],
  tint: "tint-blue",

  // Tema warna eksklusif LAPOR (Calm Teal & Warm Coral Orange)
  accentColor: "#329999",
  secondaryColor: "#FF8144",

  summary:
    "A maintenance management Android application for the computer laboratories of the Faculty of Economics and Business at Universitas Negeri Surabaya. It streamlines issue reporting, monitoring, and follow up workflows.",
  tags: ["UI/UX Design", "Mobile App Design", "Design System", "Prototyping"],
  image: "assets/lapor/lapor.png",
  previewLabel: "LAPOR App Cover",
  link: "project-detail.html?id=lapor",

  goal:
    "The main objective was to develop a maintenance management application for the computer laboratories at the Faculty of Economics and Business, Universitas Negeri Surabaya. It simplifies how students, lab staff, and administrators report, monitor, and follow up on equipment issues.",
  howIDidIt:
    "In a collaborative team project for the Mobile Application Programming course (2024), I contributed as a UI/UX Designer and assisted with frontend implementation. I translated user needs across students, lab staff, and administrators into flowcharts, wireframes, a design system, and an interactive prototype before Android development.",

  aboutProject:
    "LAPOR (Lab Pemantauan & Operasi Rekam) is a mobile application built for a Mobile Application Programming course to connect students, lab staff, and administrators through a shared reporting workflow. It replaces scattered manual reports with structured issue tracking, visible equipment status, and clear resolution actions. Working in a three-person team, I served as the UI/UX Designer while also supporting the two developers with frontend implementation and database setup.",

  details: {
    category: "UI/UX Design, Mobile App Design (Android)",
    industry: "Higher Education & Campus Facility Management",
    duration: "3 Months (Course Project, 2024)",
    role: "UI/UX Designer & Frontend Support",
    tools: "Figma, Android Studio, Photoshop, Illustrator"
  },

  services: [
    "User Research",
    "Problem Definition",
    "Information Architecture",
    "User Flow",
    "Wireframing",
    "Design System",
    "Interactive Prototyping",
    "Frontend Support"
  ],

  challengeGoal: {
    challenge:
      "Students, lab staff, and administrators all take part when a computer lab has an issue, yet reporting, equipment monitoring, and repair follow up lacked a simple, shared digital channel.",
    goals: [
      "Enable students to report broken lab equipment quickly with photo evidence",
      "Provide lab staff with an organized inbox to review, confirm, and resolve reports",
      "Give administrators clear visibility into lab conditions and ongoing maintenance",
      "Deliver an intuitive, high contrast Android interface ready for implementation"
    ]
  },

  designFlow: {
    title: "Design Process",
    desc:
      "The project followed a user centered sequence, moving from discovery across three campus user roles to problem definition, information architecture, reporting user flows, wireframes, a design system, high fidelity prototyping, Android implementation, and project outcomes.",
    steps: [
      "Research",
      "Define",
      "Information Architecture & User Flow",
      "Wireframe",
      "Design System",
      "Prototype",
      "Android Implementation",
      "Result"
    ]
  },

  // 8 Stage Terpisah Sesuai Alur Design Process
  phases: [
    {
      step: "STAGE 01",
      title: "Research",
      blocks: [
        {
          type: "research",
          heading: "Discovery & User Perspectives",
          intro:
            "To understand how students, lab staff, and administrators report and track lab issues, I focused on where communication breaks down when hardware fails. Discovery included user interviews, a review of the existing manual workflow, and direct lab walkthroughs:",
          findings: [
            {
              title: "The Student Reporter",
              desc: "Needs a fast, obvious way to report a broken computer or peripheral with a short description and photo, plus confirmation that the report was received."
            },
            {
              title: "The Lab Staff Member",
              desc: "Needs incoming complaints organized in a clear inbox with lab location, timestamp, and photo context so repairs can be verified and marked as handled."
            },
            {
              title: "The Administrator",
              desc: "Needs a centralized overview of every computer laboratory to monitor device conditions and see which equipment is currently under maintenance."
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
          heading: "Problem Statement & HMW",
          intro:
            "This step translates the needs of students, lab staff, and administrators into a shared design challenge. The problem statement connects reporting, equipment visibility, and repair follow up, while the HMW questions explore how each role can take action through one clear workflow.",
          statement:
            "Students, lab staff, and administrators need one clear way to report computer lab issues, check equipment condition, and follow each report through to resolution without depending on scattered, manual channels.",
          hmw: [
            "How might we let students submit a complete lab issue report in just a few taps?",
            "How might we give lab staff an organized inbox with clear confirm and resolve actions?",
            "How might we keep lab equipment conditions and maintenance lists transparent for everyone?"
          ],
          conclusion:
            "The framing sets three priorities for the app: make issue reports simple to submit, give staff clear tools to review and resolve reports, and help administrators monitor equipment and maintenance across the laboratories."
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
          desc: "Organized around four primary areas: Home (Report an issue, Find a lab, Account actions), Labs (List of labs, Equipment per lab, Maintenance list), Reports (Inbox, Report detail, Confirm or delete), and Equipment (Condition status, Edit or delete).",
          img: "assets/lapor/ia.png",
          placeholder: "Image Placeholder: LAPOR Information Architecture"
        },
        {
          type: "imageSlot",
          heading: "Primary Report and Follow Up Flow",
          desc: "Maps the core loop from reporting to resolution (Log in → Report an issue → Fill form with lab, complaint & photo → Submit → Staff review inbox → Confirm or delete), alongside a supporting Lab & Equipment lookup journey.",
          img: "assets/lapor/user_flow.png",
          placeholder: "Image Placeholder: Primary Report Flow & Supporting Journey"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Wireframe",
      blocks: [
        {
          type: "imageSlot",
          heading: "Low Fidelity Mobile Wireframes",
          desc: "Four connected wireframes cover the Home, Report Form, Inbox, and Report Detail. They emphasize quick access to reporting, easy to scan inbox entries, and clear confirmation or deletion actions for each report.",
          img: "assets/lapor/lofi.png",
          placeholder: "Image Placeholder: Low Fidelity Wireframes (Home, Report Form, Inbox, Detail)"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Design System",
      blocks: [
        {
          type: "imageSlot",
          heading: "Typography, Color Palette & UI Components",
          desc: "Pairs Neue Plak Wide display headlines with clean Poppins UI copy. The palette uses Teal (#329999), Warm Orange (#FAA839), Coral (#FF8144), Off White (#F5F5F5), and Ink (#232323), with reusable action buttons, form inputs, and lab tiles.",
          img: "assets/lapor/design_system.png",
          placeholder: "Image Placeholder: LAPOR Design System (Typography, Colors & Components)"
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "High Fidelity UI & Prototype",
          desc: "The high fidelity screens connect one tap reporting, inbox follow up, and lab equipment tracking in the interactive Figma prototype.",
          img: "assets/lapor/hifi.png",
          placeholder: "Image Placeholder: LAPOR High Fidelity Mobile Screens"
        }
      ]
    },
    {
      step: "STAGE 07",
      title: "Android Implementation",
      blocks: [
        {
          type: "imageSlot",
          desc: "The team implemented the LAPOR interface as a functional Android application, bringing the reporting, laboratory lookup, and maintenance workflows into the app.",
          img: "assets/lapor/implementation.png",
          placeholder: "Image Placeholder: LAPOR Android Implementation",
          alt: "LAPOR Android implementation screens shown in device mockups"
        }
      ]
    },
    {
      step: "STAGE 08",
      title: "Result",
      blocks: [
        {
          type: "research",
          heading: "Project Outcomes",
          intro:
            "The project brought laboratory reporting and maintenance into an Android application, connecting students, laboratory staff, and administrators through a shared system.",
          findings: [
            {
              title: "Structured issue reporting",
              desc: "Students can submit a laboratory issue with its location, description, and photo in one report."
            },
            {
              title: "Clear staff follow up",
              desc: "A dedicated inbox helps staff review reports, confirm details, and track issues through resolution."
            },
            {
              title: "Shared maintenance visibility",
              desc: "The administrator view brings laboratory conditions, equipment, and ongoing maintenance into one place."
            }
          ]
        }
      ]
    }
  ],

  prototypeCta: {
    heading: "Explore the Interactive Prototype",
    desc: "Walk through the LAPOR reporting flow, lab equipment directory, and staff inbox in Figma.",
    prototypes: [
      {
        label: "Open Interactive Prototype in Figma",
        url: "https://www.figma.com/proto/Qma6g9rlNw5q0mwqEM95wK/Wisnu-s-Portfolio?node-id=1462-159&viewport=-2258%2C91%2C0.38&t=5vcuWnDYxweklTTW-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1462%3A150&page-id=160%3A201" // Ganti dengan link prototype Figma LAPOR kamu
      }
    ]
  }
};