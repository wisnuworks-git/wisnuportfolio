export const festix = {
  id: "festix",
  title: "Festix - Festival Ticketing Website Design",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  accentColor: "#FFD21A",
  secondaryColor: "#1A1A1A",
  accentTextColor: "#212121",
  accentInkColor: "#212121",

  summary:
    "A concert and music festival ticketing website that brings event discovery, ticket booking, informative content, and music communities together in one platform.",
  tags: [
    "UI/UX Design",
    "Web Development",
    "Wireframing",
    "Design System",
    "Prototyping",
    "Dashboard Design"
  ],
  image: "assets/festix/festix.png",
  previewLabel: "Festix Festival Ticketing Website Cover",
  link: "project-detail.html?id=festix",

  goal:
    "The objective was to design Festix, a ticketing and music event discovery website for events across Indonesia, alongside an admin dashboard for managing events and orders. The platform helps music enthusiasts find comprehensive event information, purchase tickets securely, and connect through their preferred music communities.",
  howIDidIt:
    "As part of the team, I contributed to UI/UX design and web development. I followed the five Design Thinking stages—Empathize, Define, Ideate, Prototype, and Test—alongside user research, competitor analysis, flowcharts, user flows, wireframing, design system work, and high-fidelity prototyping. I also contributed to frontend development with HTML, CSS, and JavaScript, and backend development with Node.js and MySQL.",

  aboutProject:
    "Festix is a festival ticketing website concept for discovering concerts and music festivals across Indonesia. It brings event details, venue and ticket options, informative content, and community features together in one experience.",

  details: {
    category: "UI/UX Design, Website Design, Web Development",
    industry: "Music, Entertainment & Live Events",
    role: "UI/UX Designer & Web Developer (Team Project)",
    tools: "Figma, HTML, CSS, JavaScript, Node.js, MySQL"
  },

  services: [
    "User Research",
    "Competitor Analysis",
    "Information Architecture",
    "User Flow",
    "Wireframing",
    "Design System",
    "Prototyping",
    "Frontend & Backend Development"
  ],

  challengeGoal: {
    leftBadge: "Challenge",
    rightBadge: "Project Goals",
    challenge:
      "Music fans need to move between event discovery, event information, ticket options, and community content. Festix brings these parts of the festival experience into one connected website.",
    goals: [
      "Help users discover concerts and festivals across Indonesia",
      "Present event, venue, and ticket information clearly",
      "Support a straightforward and secure ticket-booking journey",
      "Connect users through music communities and informative content"
    ]
  },

  designFlow: {
    title: "Design Thinking Process",
    desc:
      "Festix followed the five core Design Thinking stages: understanding festival-goers, defining the problem, exploring information architecture, user flows and wireframes, prototyping the design system and experience, then testing with users.",
    steps: ["Empathize", "Define", "Ideate", "Prototype", "Test"]
  },

  phases: [
    {
      step: "STAGE 01",
      title: "Empathize",
      subtitle: "Understanding how music fans discover events and decide what to attend",
      blocks: [
        {
          type: "research",
          heading: "Understanding Festival-Goers",
          intro:
            "The Empathize stage explores how people find concerts and festivals, what information they need before buying tickets, and how they connect with other fans. User research and competitor analysis help surface needs across the event discovery and booking journey.",
          findings: [
            {
              title: "Event discovery",
              desc: "Explore how fans find events that match their preferred music genres, locations, and dates."
            },
            {
              title: "Purchase confidence",
              desc: "Understand which event, venue, lineup, and ticket details people look for before booking."
            },
            {
              title: "Music community",
              desc: "Learn how fans discover informative content and connect with people who share their interests."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Define",
      subtitle: "Turning user needs into a clear problem statement and design opportunities",
      blocks: [
        {
          type: "problemDef",
          layout: "split",
          heading: "Problem Statement & HMW",
          statement:
            "Music fans need one reliable place to discover festivals, understand event and ticket details, and connect with their music communities, so they can choose and book events with confidence.",
          hmw: [
            "How might we help fans discover events that fit their interests and location?",
            "How might we make event details and ticket options easy to understand before booking?",
            "How might we connect event discovery with useful content and music communities?"
          ]
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Ideate",
      subtitle: "Shaping the information architecture, user flows, and wireframes",
      blocks: [
        {
          type: "problemsSolutions",
          items: [
            {
              num: "01",
              problemTitle: "Finding relevant events",
              problemDesc:
                "Fans need an easier way to browse a wide range of concerts and festivals.",
              solutionTitle: "Curated event discovery",
              solutionDesc:
                "Organize events with clear categories and discovery paths based on music interests and location."
            },
            {
              num: "02",
              problemTitle: "Choosing tickets confidently",
              problemDesc:
                "Important event, venue, and ticket information should be easy to compare.",
              solutionTitle: "Informative event pages",
              solutionDesc:
                "Bring event details and ticket options together to support an informed booking decision."
            },
            {
              num: "03",
              problemTitle: "Staying connected to music",
              problemDesc:
                "Event discovery can be more engaging when it includes useful content and shared interests.",
              solutionTitle: "Community features",
              solutionDesc:
                "Include music-focused content and community spaces alongside ticket discovery."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "The sitemap organizes event discovery, ticketing, community, and account areas.",
          img: "assets/festix/ia.png",
          placeholder: "Image Placeholder — Festix Information Architecture"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          placeholder: "Image Placeholder — Festix User Flow"
        },
        {
          type: "imageSlot",
          heading: "Low-Fidelity Wireframes",
          desc:
            "Early page layouts organize the event listing, event details, ticket selection, booking, and community views before visual styling. The wireframes focus on clear navigation, scannable event information, and a straightforward path to booking.",
          img: "assets/festix/wirefarme.png",
          alt: "Festix low-fidelity website wireframes"
        }
      ]
    },
    {
      step: "STAGE 04",
      title: "Prototype",
      subtitle: "Bringing the event discovery and ticket-booking concept into a connected experience",
      blocks: [
        {
          type: "research",
          heading: "Design System",
          intro:
            "The visual system carries Festix’s energetic festival identity across event discovery, ticketing, and community pages.",
          findings: [
            {
              title: "Color",
              desc: "Use vivid yellow as the signature highlight, balanced with charcoal text and clean white surfaces."
            },
            {
              title: "Typography",
              desc: "Pair bold, expressive display headings with clear sans-serif text for event details and booking information."
            },
            {
              title: "Reusable components",
              desc: "Keep event cards, genre labels, ticket options, and community elements consistent throughout the site."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "High-Fidelity Website UI",
          desc:
            "The high-fidelity designs cover the customer event discovery experience and the admin dashboard for managing events and orders.",
          images: [
            {
              label: "Customer Website UI",
              img: "assets/festix/cust_hifi.png",
              placeholder: "Image Placeholder — Festix Customer Website UI"
            },
            {
              label: "Admin Dashboard UI",
              img: "assets/festix/admin_hifi.png",
              placeholder: "Image Placeholder — Festix Admin Dashboard UI"
            }
          ]
        },
        {
          type: "webMockup",
          heading: "Website Preview in Mockup",
          desc: "A desktop mockup showcasing the Festix event discovery website.",
          img: "assets/festix/mockup.png",
          alt: "Festix festival ticketing website presented in a desktop mockup"
        }
      ]
    },
    {
      step: "STAGE 05",
      title: "Test",
      subtitle: "Checking whether users can find events and understand the booking journey",
      blocks: [
        {
          type: "research",
          heading: "Usability Testing Focus",
          intro:
            "Testing evaluates the prototype with representative music fans. Observations can be used to identify friction and refine the event discovery and ticket-booking experience.",
          findings: [
            {
              title: "Find an event",
              desc: "Check whether users can locate a relevant concert or festival and understand its key details."
            },
            {
              title: "Review ticket options",
              desc: "Observe how easily users compare ticket choices and find the information needed to proceed."
            },
            {
              title: "Explore community content",
              desc: "Evaluate whether users can discover the content and community features connected to the events."
            }
          ]
        }
      ]
    }
  ]
};
