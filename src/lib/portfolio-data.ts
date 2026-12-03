/**
 * Central portfolio content for Ritu Bera.
 * Update this file to keep the website's copy in sync.
 * Every section reads from here so content stays consistent.
 */

export const PROFILE = {
  name: "Ritu Bera",
  title: "MBA Student · Marketing Major · Operations Minor",
  positioning:
    "Aspiring Marketing, Brand Management & Business Development Professional",
  university: "Lovely Professional University (LPU)",
  mbaDuration: "2026 – 2028",
  major: "Marketing",
  minor: "Operations",
  email: "ritubera.work23@gmail.com",
  linkedin: "https://www.linkedin.com/in/ritu-bera-53a47443a/",
  location: "India",
  heroHeadline: ["Building Brands.", "Understanding People.", "Creating Business Impact."],
  heroSupporting:
    "An MBA student passionate about marketing strategy, brand management, consumer behaviour and business growth.",
  intro:
    "I am an MBA student at Lovely Professional University, specializing in Marketing with a minor in Operations. I am passionate about understanding consumer behaviour, building meaningful brands and exploring how strategic marketing can contribute to business growth. Through academic learning and entrepreneurial projects, I am developing my understanding of branding, marketing strategy, customer engagement and business operations. I am eager to translate my knowledge into practical business impact and grow as a marketing professional.",
  statement:
    "I believe successful brands are built by understanding people, delivering value and creating meaningful customer experiences.",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Academic Work", href: "#academic" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Career Interests", href: "#career" },
  { label: "Contact", href: "#contact" },
];

export const ABOUT_PILLARS = [
  {
    title: "Marketing Management",
    description:
      "Studying how brands are positioned, communicated and grown through deliberate strategy rather than chance.",
  },
  {
    title: "Consumer Behaviour",
    description:
      "Curious about why people choose what they choose — and how those insights shape meaningful products and messaging.",
  },
  {
    title: "Brand Building",
    description:
      "Fascinated by identity, storytelling and the discipline of turning an unbranded product into a brand people remember.",
  },
  {
    title: "Operations & Efficiency",
    description:
      "Exploring how operational thinking supports business execution — the bridge between a marketing idea and delivery.",
  },
  {
    title: "Entrepreneurial Learning",
    description:
      "Learning by doing. The SILVAT project taught me what execution really demands beyond the classroom.",
  },
  {
    title: "Communication Roots",
    description:
      "My English background shaped how I think, write and present — storytelling is a marketing skill, not a soft one.",
  },
];

export const EDUCATION = [
  {
    period: "2026 – 2028",
    degree: "Master of Business Administration (MBA)",
    institution: "Lovely Professional University (LPU)",
    detail: "Major: Marketing · Minor: Operations",
    focus: [
      "Marketing Management",
      "Brand Management",
      "Consumer Behaviour",
      "Marketing Strategy",
      "Operations Management",
      "Business Development",
    ],
    note: "Currently building a foundation in strategic marketing, brand thinking and operational execution.",
  },
  {
    period: "Undergraduate",
    degree: "Bachelor of Arts in English",
    institution: "MPC Autonomous College, Odisha",
    detail: "Humanities & Literature",
    focus: [
      "Communication & Expression",
      "Critical Reading",
      "Storytelling & Narrative",
      "Presentation Skills",
    ],
    note: "An English foundation that sharpens how I write, present and craft brand narratives — the human side of marketing.",
  },
];

export const ACADEMIC_WORK = [
  {
    code: "FINM542",
    subject: "Corporate Finance — I",
    title: "Annual Report Analysis & Cost of Capital — Siemens Energy India Limited",
    context: "Unit IV · Cost of Capital analysis of a listed company's annual report.",
    file: "/research/finm542-corporate-finance.pdf",
  },
  {
    code: "HRMM504",
    subject: "Human Resource Management",
    title: "Human Resources Report — Shree Hari Textile",
    context: "Continuous Assessment · HR analysis of a textile firm.",
    file: "/research/hrmm504-human-resources.pdf",
  },
  {
    code: "OPS",
    subject: "Operations Management",
    title: "Live Project Report — Shree Hari Textile",
    context: "Operations Live Project · process & operations analysis.",
    file: "/research/operations-live-project.pdf",
  },
  {
    code: "QTTM",
    subject: "Quantitative Techniques",
    title: "Growth of Digital Payments in India",
    context: "Class Assessment · data-driven study on digital payment adoption.",
    file: "/research/qttm-digital-payments.pdf",
  },
];

export const SILVAT = {
  name: "SILVAT",
  tagline: "From Unbranded to Branded",
  category: "Academic Entrepreneurship & Branding Project",
  product: "Sarees",
  concept:
    "SILVAT was created as part of a college entrepreneurship project focused on transforming an unbranded product into a branded product. The objective was to give an unbranded saree product a distinct brand identity and present it for sale in the market.",
  metrics: [
    { label: "Units Sold", value: 20, suffix: "", prefix: "" },
    { label: "Sales Revenue", value: 30000, suffix: "", prefix: "₹" },
    { label: "Avg. Selling Price", value: 1500, suffix: "", prefix: "₹" },
  ],
  revenueNote: "₹30,000 represents total sales revenue, not profit.",
  objectives: [
    "Transform an unbranded saree into a product with a distinct, recognizable identity.",
    "Create a brand presence that customers could connect with and remember.",
    "Take the product to market and complete a full sales cycle end-to-end.",
    "Learn what branding, positioning and execution actually demand in practice.",
  ],
  activities: [
    {
      title: "Product Selection & Understanding",
      description:
        "Identifying a product category and understanding its characteristics, audience potential and feasibility for branding.",
    },
    {
      title: "Brand Identity Development",
      description:
        "Shaping the SILVAT name and visual identity to give the product a distinct, ownable presence in the market.",
    },
    {
      title: "Product Positioning & Presentation",
      description:
        "Deciding how SILVAT should be perceived and presenting the product in a way that reflected that positioning.",
    },
    {
      title: "Marketing & Promotional Activities",
      description:
        "Communicating SILVAT to potential customers through considered messaging and promotional effort.",
    },
    {
      title: "Customer Interaction & Engagement",
      description:
        "Engaging directly with customers, understanding questions and objections, and building a real buying conversation.",
    },
    {
      title: "Sales & Selling",
      description:
        "Completing the sales process — from interest to transaction — across a real set of customers.",
    },
    {
      title: "Understanding Preferences",
      description:
        "Observing what customers responded to, what they asked for, and what influenced their decisions.",
    },
    {
      title: "Business Execution Learning",
      description:
        "Experiencing firsthand the coordination, decisions and follow-through that real business execution requires.",
    },
  ],
  learnings: [
    "A brand is a promise made consistently — not just a logo or a name.",
    "Customer conversations are the fastest, most honest market research there is.",
    "Positioning shapes perception long before a sale happens.",
    "Execution — not the idea — is where most of the work lives.",
  ],
};

export const PROFESSIONAL_SKILLS = [
  { name: "Communication", icon: "MessageSquare" },
  { name: "Teamwork", icon: "Users" },
  { name: "Presentation", icon: "Presentation" },
  { name: "Marketing Strategy", icon: "Target" },
  { name: "Brand Management", icon: "Gem" },
  { name: "Consumer Behaviour", icon: "Heart" },
  { name: "Business Development", icon: "TrendingUp" },
  { name: "Strategic Thinking", icon: "Compass" },
  { name: "Customer Engagement", icon: "Handshake" },
];

export const TOOLS = [
  { name: "Microsoft Excel", icon: "Table" },
  { name: "Microsoft PowerPoint", icon: "MonitorPlay" },
  { name: "Canva", icon: "Palette" },
  { name: "Google Analytics", icon: "BarChart3" },
];

export const CERTIFICATIONS = [
  {
    title: "LinkedIn Learning Certificate 1",
    issuer: "LinkedIn Learning",
    description:
      "A verified LinkedIn Learning certificate reflecting focused professional development in a marketing or business-related subject area.",
    url: "https://www.linkedin.com/learning/certificates/a7a4773c9b0f65e25398e6699e74e4164adc0b363dd3427dd1398732865aeb4e",
    label: "Certificate 1",
  },
  {
    title: "LinkedIn Learning Certificate 2",
    issuer: "LinkedIn Learning",
    description:
      "A verified LinkedIn Learning certificate reflecting focused professional development in a marketing or business-related subject area.",
    url: "https://www.linkedin.com/learning/certificates/7351e1d766fb5560446403732e8c7118a962a1c0d6d3e1bb7473c6d2c99a405a",
    label: "Certificate 2",
  },
];

/**
 * Certificate photo gallery — real certificate images displayed as
 * clickable tiles that open a full-screen lightbox.
 *
 * To add a certificate photo:
 *   1. Drop the image into public/certificates/ (e.g. cert-marketing.jpg)
 *   2. Add an entry below: { title, issuer, image, pdf }
 * The gallery + lightbox pick it up automatically.
 */
export const CERTIFICATE_PHOTOS: {
  title: string;
  issuer: string;
  image: string;
  pdf?: string;
}[] = [
  {
    title: "Entrepreneurship & Innovation",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-entrepreneurship-innovation.jpg",
    pdf: "/certificates/cert-entrepreneurship-innovation.pdf",
  },
  {
    title: "Design Thinking & UX/UI Fundamentals",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-design-thinking-ux-ui.jpg",
    pdf: "/certificates/cert-design-thinking-ux-ui.pdf",
  },
  {
    title: "Prompt Engineering for Study and Work",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-prompt-engineering.jpg",
    pdf: "/certificates/cert-prompt-engineering.pdf",
  },
  {
    title: "Agentic AI",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-agentic-ai.jpg",
    pdf: "/certificates/cert-agentic-ai.pdf",
  },
  {
    title: "AI in Creativity",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-ai-creativity.jpg",
    pdf: "/certificates/cert-ai-creativity.pdf",
  },
  {
    title: "AI for Productivity",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-ai-for-productivity.jpg",
    pdf: "/certificates/cert-ai-for-productivity.pdf",
  },
  {
    title: "AI Literacy Essentials",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-ai-literacy-essentials.jpg",
    pdf: "/certificates/cert-ai-literacy-essentials.pdf",
  },
  {
    title: "AI in Spreadsheets",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-ai-in-spreadsheets.jpg",
    pdf: "/certificates/cert-ai-in-spreadsheets.pdf",
  },
  {
    title: "AI Powered Cybersecurity",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-ai-powered-cybersecurity.jpg",
    pdf: "/certificates/cert-ai-powered-cybersecurity.pdf",
  },
  {
    title: "Information & Media Literacy",
    issuer: "Ernst & Young Associates LLP",
    image: "/certificates/cert-information-media-literacy.jpg",
    pdf: "/certificates/cert-information-media-literacy.pdf",
  },
  {
    title: "Statistics Foundations 3: Using Data Sets",
    issuer: "LinkedIn Learning",
    image: "/certificates/cert-statistics-foundations-3.jpg",
    pdf: "/certificates/cert-statistics-foundations-3.pdf",
  },
  {
    title: "Statistics Foundations 4: Advanced Topics",
    issuer: "LinkedIn Learning",
    image: "/certificates/cert-statistics-foundations-4.jpg",
    pdf: "/certificates/cert-statistics-foundations-4.pdf",
  },
];

export const CAREER = {
  roles: [
    {
      title: "Marketing Executive",
      description:
        "Supporting brand campaigns, market understanding and go-to-market activity across channels and customer segments.",
    },
    {
      title: "Brand Executive",
      description:
        "Helping shape and steward brand identity, consistency and storytelling across touchpoints and audiences.",
    },
    {
      title: "Business Development Executive",
      description:
        "Identifying opportunities, building relationships and converting conversations into measurable business outcomes.",
    },
  ],
  industries: [
    {
      title: "Fashion & Lifestyle",
      description: "Where brand storytelling and consumer aspiration meet tangible products.",
    },
    {
      title: "FMCG & Consumer Goods",
      description: "High-velocity brands where consumer insight and distribution decide winners.",
    },
    {
      title: "Retail & E-commerce",
      description: "The new frontline of customer experience, discovery and conversion.",
    },
    {
      title: "Digital Marketing & Advertising",
      description: "Where strategy, creativity and measurement move together at speed.",
    },
    {
      title: "Brand Management",
      description: "The discipline of building long-term equity, not just short-term sales.",
    },
    {
      title: "Consumer-Focused Businesses",
      description: "Any business that wins by genuinely understanding the people it serves.",
    },
  ],
};

export const PERSONALITY = [
  {
    title: "Continuous Learning",
    statement: "I treat every project, conversation and failure as input for the next, better version of my thinking.",
    icon: "BookOpen",
  },
  {
    title: "Creativity",
    statement: "I look for the angle others haven't tried — the idea that makes a brand worth paying attention to.",
    icon: "Sparkles",
  },
  {
    title: "Communication",
    statement: "I work to make complex ideas simple, persuasive and human — in writing, in rooms and on slides.",
    icon: "MessagesSquare",
  },
  {
    title: "Strategic Thinking",
    statement: "I prefer to understand the why before the what — strategy first, tactics second.",
    icon: "Lightbulb",
  },
  {
    title: "Adaptability",
    statement: "Markets move. I stay curious, stay flexible, and adjust without losing the bigger objective.",
    icon: "RefreshCw",
  },
  {
    title: "Team Collaboration",
    statement: "I believe the best outcomes come from honest, generous teams — and I work to be a reliable one.",
    icon: "Users",
  },
  {
    title: "Customer-Focused Thinking",
    statement: "I start from the customer's reality, not the company's assumptions. People first, always.",
    icon: "UserRound",
  },
  {
    title: "Entrepreneurial Mindset",
    statement: "I take ownership, move with urgency and treat resources as if they were my own.",
    icon: "Rocket",
  },
];
