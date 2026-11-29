export const lokality = {
  id: "lokality",
  title: "Lokality’s Website Redesign & Redevelopment",
  categories: ["uiux", "web"],
  tint: "tint-yellow",

  // Tema warna eksklusif Lokality
  accentColor: "#689F38",
  secondaryColor: "#E65100",

  summary:
    "A website redesign and WordPress redevelopment for Lokality, a brand specializing in gluten free foods. It makes product information easier to understand and gives retail customers and B2B partners clear next steps.",
  tags: ["UI/UX Design", "Web Development", "SEO Optimization"],
  image: "assets/lokality/lokality.webp",
  previewLabel: "Lokality Website Redesign Cover",
  link: "project-detail.html?id=lokality",
  liveUrl: "https://lokality.id",

  goal:
    "Improve the website’s product presentation and information structure to make Lokality’s gluten-free noodle products easier to understand, establish a more consistent brand identity across the website, and provide clearer navigation and calls to action for retail customers and B2B partners.",
  howIDidIt:
    "I applied Design Thinking and SDLC Prototyping, moving from user research and requirements analysis to information architecture, wireframes, and iterative high fidelity prototypes. I then implemented the responsive website in WordPress. The evaluation after launch is summarized in the results section below.",

  aboutProject:
    "The lokality.id redesign serves two audiences: retail customers looking for product information and B2B partners exploring collaboration. The project covers product education, company information, purchase paths, and partnership inquiries.",

  details: {
    category: "UI/UX Design, Web Development, SEO Optimization",
    industry: "F&B, Gluten free products",
    duration: "8 Months",
    role: "UX Research, UX Design, UI Design, Wireframing, Prototyping",
    tools: "Figma, Photoshop, Illustrator, WordPress"
  },

  services: [
    "UX Research",
    "UI Design",
    "Information Architecture",
    "User Flow",
    "Design System",
    "Wireframe",
    "Prototype",
    "Website Development",
    "SEO Optimization"
  ],

  designFlow: {
    desc:
      "The work follows a clear sequence, from understanding audience needs and organizing information and user journeys to prototyping, refining, and implementing the website in WordPress.",
    diagramImg: "assets/lokality/sdlc.webp",
    diagramLabel: "Design & Development Flow Diagram (SDLC Prototyping × Design Thinking)"
  },

  // Pengelompokan Langkah Eksklusif Proyek Lokality
  phases: [
    {
      step: "STAGE 01",
      title: "Research & Requirements",
      subtitle: "Design Thinking: Empathize & Define",
      blocks: [
        {
          type: "research",
          heading: "Research",
          intro:
            "I reviewed the existing website to understand what made product information and next steps difficult to find. Interviews, a competitor review, and a short survey with retail buyers and B2B partners surfaced three recurring issues:",
          findings: [
            {
              title: "Products are hard to understand",
              desc: "Visitors had to read long blocks of text to learn what makes the noodles free from gluten and how to use them."
            },
            {
              title: "Brand feels unfamiliar",
              desc: "The website visuals did not reflect Lokality’s identity, and there was little proof of credibility such as certifications."
            },
            {
              title: "Next step is unclear",
              desc: "Buyers and partners could not quickly find where to purchase or how to contact the team."
            }
          ]
        },
        {
          type: "problemDef",
          heading: "Problem Definition",
          intro:
            "This step turns the research findings from retail buyers and B2B partners into a clear design challenge. The problem statement brings their shared need for understandable product information and credible brand details together, while the HMW questions explore ways to improve discovery, trust, and contact paths.",
          statement:
            "Retail buyers and B2B partners need a clear, credible way to understand Lokality’s products made without gluten and take the next step. The current website relies on dense text, lacks brand identity and proof of trust, and makes it unclear where to buy or how to get in touch.",
          hmw: [
            "How might we make product information easier and more engaging to understand?",
            "How might we build brand credibility through consistent visuals and documentation?",
            "How might we create clear paths for customers to buy and for partners to get in touch?"
          ],
          conclusion:
            "These questions set three priorities for the redesign: make product information easier to understand, strengthen trust in the brand, and make purchase and partnership paths easier to find."
        },
        {
          type: "imageSlot",
          heading: "User Personas",
          desc: "Two personas represent the target audiences: Sari Wulandari (35), a health conscious retail buyer, and Budi (35), a B2B catering owner.",
          layout: "side-by-side",
          images: [
            {
              label: "Retail Buyer: Sari",
              img: "assets/lokality/UX%20Persona%20Sari.png",
              placeholder: "Persona Placeholder: Sari, Health Conscious Retail Buyer"
            },
            {
              label: "B2B Partner: Budi",
              img: "assets/lokality/UX%20Persona%20Budi.png",
              placeholder: "Persona Placeholder: Budi, B2B Catering Owner"
            }
          ]
        },
        {
          type: "problemsSolutions",
          heading: "Problems & Solutions",
          items: [
            {
              num: "01",
              problemTitle: "Product Information Was Hard to Understand",
              problemDesc:
                "The website relied heavily on text to explain Lokality’s products made without gluten, making product education less engaging and harder to digest.",
              solutionTitle: "Make Product Education More Engaging",
              solutionDesc:
                "I used a clearer information hierarchy, visual content, and dedicated educational sections to make the products easier to understand."
            },
            {
              num: "02",
              problemTitle: "The Brand Lacked Strong Digital Presence",
              problemDesc:
                "The website did not consistently reflect Lokality’s visual identity and lacked authentic visual assets to build credibility.",
              solutionTitle: "Build a Stronger Brand Experience",
              solutionDesc:
                "I developed a consistent design system and added company documentation, certifications, awards, and a profile video to strengthen credibility."
            },
            {
              num: "03",
              problemTitle: "Information & Navigation Were Not Well Structured",
              problemDesc:
                "Information lacked a clear hierarchy, making it harder for users to explore products, educational content, and company information.",
              solutionTitle: "Restructure the Website Experience",
              solutionDesc:
                "I organized the website into six sections: Home, About, Products, Partnership, Blog, and Contact. This makes information easier to navigate."
            },
            {
              num: "04",
              problemTitle: "The Conversion Journey Was Unclear",
              problemDesc:
                "The purchasing and partnership flow was confusing, with limited CTAs and direct access to purchasing or communication channels.",
              solutionTitle: "Create Clearer Paths to Action",
              solutionDesc:
                "I added clearer calls to action, WhatsApp integration, marketplace links, and structured partnership pages."
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 02",
      title: "Information Architecture & Wireframes",
      subtitle: "Design Thinking: Ideate & Prototype",
      blocks: [
        {
          type: "imageSlot",
          heading: "Information Architecture",
          desc: "The sitemap organizes the website into six sections: Home, About, Products, Partnership, Blog, and Contact. It also provides a dedicated path for B2B partners.",
          img: "assets/lokality/lokality_information_architecture.webp",
          placeholder: "Image Placeholder: Information Architecture / Sitemap"
        },
        {
          type: "imageSlot",
          heading: "User Flow",
          desc: "Four user flows map how visitors build trust, learn about Lokality products, shop as retail customers, and connect as potential B2B partners.",
          images: [
            {
              label: "Credibility Flow",
              img: "assets/lokality/Flow%201_%20Credibility.png",
              placeholder: "User Flow Placeholder: Building Brand Credibility"
            },
            {
              label: "Product Education Flow",
              img: "assets/lokality/Flow%202_%20Education.png",
              placeholder: "User Flow Placeholder: Exploring Product Education"
            },
            {
              label: "Customer Shopping Flow",
              img: "assets/lokality/Flow%203_%20Customer%20Shopping.png",
              placeholder: "User Flow Placeholder: Retail Customer Shopping"
            },
            {
              label: "B2B Partnership Flow",
              img: "assets/lokality/Flow%204_%20Prospective%20B2B%20Partner.png",
              placeholder: "User Flow Placeholder: B2B Partnership Inquiry"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Low Fidelity Wireframes",
          desc: "I translated the user flows into low fidelity wireframes to validate page structure and content hierarchy before visual design.",
          img: "assets/lokality/lokality_wireframe.webp",
          placeholder: "Image Placeholder: Low Fidelity Wireframes"
        }
      ]
    },
    {
      step: "STAGE 03",
      title: "Visual Design & Prototyping",
      subtitle: "Design System & High Fidelity UI",
      blocks: [
        {
          type: "imageSlot",
          heading: "Design System",
          desc: "The design system pairs Poppins and Inter typography with Lokality’s organic greens and warm earth tones.",
          img: "assets/lokality/design_system_lokality.webp",
          placeholder: "Image Placeholder: Design System (Typography, Colors & Components)"
        },
        {
          type: "imageSlot",
          heading: "High Fidelity Prototype",
          desc: "Interactive high fidelity screens in Figma show the responsive experience across desktop and mobile.",
          img: "assets/lokality/hifi_lokality.webp",
          placeholder: "Image Placeholder: High Fidelity Prototype Screens"
        }
      ]
    },
    {
      step: "STAGE 04 & 05",
      title: "Evaluation & Refinement",
      subtitle: "Design Thinking: Test · Iterative Feedback Loop",
      compactImages: true,
      blocks: [
        {
          type: "textBlock",
          heading: "Iterative Testing & Refinement",
          desc: "Feedback from users and stakeholders informed refinements to visual hierarchy, product education, and WhatsApp and marketplace calls to action before development."
        },
        {
          type: "research",
          heading: "Iteration 1: High-Fidelity Design Refinements",
          intro:
            "Based on the agreed revision list from stakeholder feedback, a series of visual and structural refinements were implemented on the high-fidelity prototype and validated through follow-up interviews before development:",
          findings: [
            {
              title: "1. Global Interface Elements",
              desc: "Converted the documentation photo collage into a slider/carousel layout and updated footer social links by replacing X with TikTok and adding LinkedIn."
            },
            {
              title: "2. Partnership",
              desc: "Added a dedicated partnership benefits section on the HoReCa (Hotel, Restaurant, and Catering) page and updated the product showcase with Freemie culinary dish visuals."
            },
            {
              title: "3. About Us",
              desc: "Added narrative introducing Lokality and Freemie under the company umbrella with the Freemie logo at the start of the story section, and revised the target segment from pregnant women to vegan consumers."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Global Refinements (Iteration 1)",
          desc: "Visual updates applied across documentation galleries and footer social links.",
          images: [
            {
              label: "1.1 Documentation Gallery Slider/Carousel",
              desc: "Converted the static documentation photo collage into a slider/carousel layout to keep the gallery cleaner and easier to browse.",
              img: "assets/lokality/iterations/slider.webp",
              placeholder: "Image Placeholder: Photo Collage Converted to Slider/Carousel"
            },
            {
              label: "1.2 Footer Social Media Icons (TikTok & LinkedIn)",
              desc: "Updated the footer social links by replacing the X icon with TikTok and adding LinkedIn to reflect Lokality’s active platforms.",
              img: "assets/lokality/iterations/footer.webp",
              placeholder: "Image Placeholder: Updated Footer Social Media List (TikTok & LinkedIn)"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Partnership Refinements (Iteration 1)",
          desc: "Added a dedicated HoReCa partnership benefits section and updated product showcase visuals with Freemie dishes.",
          images: [
            {
              label: "2.1 HoReCa Partnership Benefits Section",
              desc: "Added a dedicated section on the HoReCa page outlining key partnership benefits for prospective business clients.",
              img: "assets/lokality/iterations/horeca_benefits.webp",
              placeholder: "Image Placeholder: Added HoReCa Partnership Benefits Section"
            },
            {
              label: "2.2 Freemie Culinary Product Visuals",
              desc: "Updated the product showcase section with culinary dish photos prepared using Freemie noodle products.",
              img: "assets/lokality/iterations/culinary_visuals.webp",
              placeholder: "Image Placeholder: Updated Product Dishes Section with Freemie Visuals"
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "About Us Refinements (Iteration 1)",
          desc: "Updated brand architecture narrative with the Freemie logo and refined the target consumer segment to vegan consumers.",
          images: [
            {
              label: "3.1 Brand Narrative & Freemie Logo",
              desc: "Added narrative stating that the company houses two brands—Lokality and Freemie—and placed the Freemie logo at the start of the story section.",
              img: "assets/lokality/iterations/brand_narratives_logo.webp",
              placeholder: "Image Placeholder: Added Lokality & Freemie Brand Explanation Section"
            },
            {
              label: "3.2 Revised Target Audience (Vegan Consumers)",
              desc: "Revised the target market segment from pregnant women to vegan consumers to better align with product positioning.",
              img: "assets/lokality/iterations/vegan.webp",
              placeholder: "Image Placeholder: Revised Target Market to Vegan Consumers"
            }
          ]
        },
        {
          type: "research",
          heading: "Iteration 2: Extreme Prototype Visual Refinements",
          intro:
            "Following black-box testing that confirmed all system functionalities worked properly, final visual refinements were applied to the WordPress extreme prototype before public release:",
          findings: [
            {
              title: "1. Homepage",
              desc: "Updated the Lokality logo in the brand introduction section and re-aligned the Best Seller section headline from left-aligned to center-aligned."
            },
            {
              title: "2. About Us",
              desc: "Updated the Lokality logo in the “Our Company” section on the “Our Story” sub-page to maintain visual consistency."
            },
            {
              title: "3. Partnership",
              desc: "Added a product serving video link on the HoReCa page to showcase culinary applications."
            }
          ]
        },
        {
          type: "imageSlot",
          heading: "Extreme Prototype Visual Refinements (Iteration 2)",
          desc: "Final logo updates, headline alignment adjustment, and HoReCa video link prior to launch.",
          images: [
            {
              label: "1.1 Homepage Brand Introduction Logo Update",
              desc: "Updated the Lokality logo in the brand introduction section on the homepage for visual consistency.",
              img: "assets/lokality/iterations/brand_introduction_logo.webp",
              placeholder: "Image Placeholder: Extreme Prototype Logo Revision on Homepage"
            },
            {
              label: "1.2 Centered Best Seller Headline",
              desc: "Re-aligned the Best Seller section headline on the homepage from left-aligned to center-aligned for better visual balance.",
              img: "assets/lokality/iterations/centered_best_seller.webp",
              placeholder: "Image Placeholder: Re-aligned Best Seller Headline to Center"
            },
            {
              label: "2.1 Our Story Sub-Page Logo Update",
              desc: "Updated the Lokality logo in the “Our Company” section on the “Our Story” sub-page to match the latest brand assets.",
              img: "assets/lokality/iterations/our_story_logo_update.webp",
              placeholder: "Image Placeholder: Extreme Prototype Logo Revision on Our Story Sub-Page"
            },
            {
              label: "3.1 HoReCa Product Serving Video Link",
              desc: "Added a video link showcasing prepared product dishes on the HoReCa page to enrich culinary presentation.",
              img: "assets/lokality/iterations/serving_video.webp",
              placeholder: "Image Placeholder: Added Product Dishes Video Link on HoReCa Page"
            }
          ]
        }
      ]
    },
    {
      step: "STAGE 06",
      title: "Implementation & Evaluation After Launch",
      subtitle: "WordPress Development & Evaluation After Launch",
      blocks: [
        {
          type: "imageSlot",
          heading: "Live Website",
          desc: "The WordPress site includes responsive layouts, bilingual support, and search engine optimization on each page.",
          img: "assets/lokality/live_lokality.webp",
          placeholder: "Image Placeholder: Live Website (lokality.id)"
        },
        {
          type: "result",
          heading: "Usability Testing Results",
          intro:
            "After launching the redesigned website on WordPress, I evaluated it with 30 respondents across three aspects: product education, ease of use, and brand recognition.",
          stats: [
            { value: "88%", label: "“Very Good” rating" },
            { value: "30", label: "Respondents" },
            { value: "3", label: "Aspects evaluated" }
          ],
          outcomes: [
            {
              num: "1",
              title: "Clearer product education",
              desc: "Visual content and structured sections make the gluten free product range easier to understand."
            },
            {
              num: "2",
              title: "Easier to navigate",
              desc: "A reorganized sitemap and clearer CTAs help visitors find products, information, and contact options faster."
            },
            {
              num: "3",
              title: "Stronger brand recognition",
              desc: "A consistent design system, documentation, and certifications build credibility for B2C and B2B audiences."
            }
          ]
        }
      ]
    }
  ],
  prototypeCta: {
    heading: "Explore the Desktop Prototype",
    desc: "View the interactive desktop prototype for the Lokality website.",
    figmaUrl: "https://www.figma.com/proto/Ac8PaadMbEa9BaMkdu2bku/Lokality-Web-Prototype-Design?node-id=2138-10221&viewport=-210%2C333%2C0.34&t=KpWxE7iCDv64uVdz-1&scaling=contain&content-scaling=fixed&starting-point-node-id=2138%3A10221&show-proto-sidebar=1&page-id=2138%3A10220",
    buttonLabel: "Open Desktop Prototype in Figma ↗"
  }
};