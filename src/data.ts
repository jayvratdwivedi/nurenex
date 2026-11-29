// Centralized website content and configuration for Nurenex.
// Edit here to add, remove, or change any item used across the site.

export const site = {
  name: "Nurenex",
  tagline: "Engineering Digital Solutions",
  description:
    "Nurenex builds digital products, software systems, and automated solutions that help businesses move forward.",
  url: "https://nurenex.com",
  email: "hello@nurenex.com",
  logo: "/images/nurenex-logo.png",
  favicon: "/favicon.svg",
  copyrightOwner: "Nurenex",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", hasDropdown: true },
  { href: "/solutions", label: "Solutions" },
  { href: "/technologies", label: "Technologies" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const servicesDropdown = [
  { href: "/services/web-development", label: "Web Development" },
  { href: "/services/enterprise-software", label: "Enterprise Software" },
  { href: "/services/mobile-development", label: "Mobile Development" },
  { href: "/services/ai-ml", label: "AI & Machine Learning" },
  { href: "/services/bot-development", label: "Bot Development" },
  { href: "/services/software-consulting", label: "Software Consulting" },
];

export const footerNavGroups = [
  {
    title: "Services",
    items: servicesDropdown,
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Technologies", href: "/technologies" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms and Conditions", href: "#" },
    ],
  },
];

export const hero = {
  badge: "Engineering Digital Solutions",
  headline: "Engineering Digital Solutions That Move Businesses Forward.",
  description:
    "From powerful web platforms and enterprise software to mobile applications, AI-driven solutions, and intelligent automation, Nurenex builds technology that helps businesses move forward.",
  primary: { label: "Start a Project", href: "/contact" },
  secondary: { label: "Explore Our Services", href: "/services" },
};

export const capabilities = [
  {
    title: "Custom Software Engineering",
    description:
      "Tailored software built around your business requirements — from concept through deployment and ongoing support.",
  },
  {
    title: "Enterprise Solutions",
    description:
      "Scalable business applications, ERPs, and CRMs that unify operations and grow with your organization.",
  },
  {
    title: "Web & Mobile Applications",
    description:
      "Responsive web platforms and native mobile apps that deliver great experiences on every device.",
  },
  {
    title: "AI & Intelligent Automation",
    description:
      "Machine learning, AI assistants, and workflow automation that reduce manual work and surface insights.",
  },
  {
    title: "API & System Integrations",
    description:
      "Secure connections between your systems, third-party services, and data sources for seamless flow.",
  },
];

export const services = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Custom websites, SaaS platforms, web applications, e-commerce, and full-stack systems built for performance and scale.",
    href: "/services/web-development",
    capabilities: ["Custom websites", "SaaS platforms", "APIs", "Full-stack apps"],
    stack: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Astro", "Tailwind CSS", "Node.js", "REST APIs"],
  },
  {
    id: "enterprise-software",
    title: "Enterprise Software",
    description:
      "ERP, CRM, and business management systems that unify operations and scale with your organization.",
    href: "/services/enterprise-software",
    capabilities: ["ERP solutions", "CRM development", "Business process automation"],
    stack: ["Java", "Spring", "Spring Boot", "Node.js", "REST APIs", "PostgreSQL", "Docker"],
  },
  {
    id: "mobile-development",
    title: "Mobile Applications",
    description:
      "iOS, Android, and cross-platform mobile apps with native performance and clean user experiences.",
    href: "/services/mobile-development",
    capabilities: ["iOS", "Android", "Cross-platform", "Enterprise mobile"],
    stack: ["Android", "iOS", "Cross-platform development", "TypeScript", "Node.js", "REST APIs"],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description:
      "AI-powered applications, intelligent automation, chatbots, and data analytics built into your software.",
    href: "/services/ai-ml",
    capabilities: ["AI applications", "ML solutions", "Chatbots", "Data analytics"],
    stack: ["Python", "Machine Learning", "Data Analytics", "AI integrations", "Node.js", "REST APIs"],
  },
  {
    id: "bot-development",
    title: "Bot Development",
    description:
      "Telegram, Discord, and custom automation bots that manage communities, moderate, and deliver alerts.",
    href: "/services/bot-development",
    capabilities: ["Telegram bots", "Discord bots", "Automation bots", "API integrations"],
    stack: ["Node.js", "Python", "REST APIs", "Webhooks", "Telegram API", "Discord API"],
  },
  {
    id: "software-consulting",
    title: "Software Consulting",
    description:
      "Architecture consulting, legacy modernization, third-party integrations, and ongoing maintenance.",
    href: "/services/software-consulting",
    capabilities: ["Architecture", "Modernization", "Integrations", "Maintenance"],
    stack: ["Git", "GitHub", "Docker", "Cloud technologies", "Databases", "REST APIs"],
  },
];

export const whyChooseNurenex = [
  {
    title: "Solutions tailored to business requirements",
    description:
      "We start from your objectives and constraints, not from a template. Every architecture decision maps to a business outcome.",
  },
  {
    title: "Engineering-first approach",
    description:
      "Clean architecture, typed code, automated tests, and maintainable systems — built to be understood and extended by your team.",
  },
  {
    title: "Scalable and maintainable architecture",
    description:
      "Systems designed to grow with your traffic, your data, and your team — without a rewrite every time you scale.",
  },
  {
    title: "Modern technology stack",
    description:
      "Web, mobile, backend, AI, and automation tooling chosen for long-term support and hiring ease, not hype.",
  },
  {
    title: "Focus on performance and reliability",
    description:
      "Fast load times, high availability, and observability so your product stays up and responsive under load.",
  },
  {
    title: "End-to-end development support",
    description:
      "From discovery and design through delivery and ongoing evolution, we stay partnered with you after launch.",
  },
];

export const processStages = [
  { step: "01", title: "Discover", description: "Understand the business, objectives, requirements, and challenges." },
  { step: "02", title: "Strategize", description: "Define the architecture, technology stack, and implementation roadmap." },
  { step: "03", title: "Design", description: "Create intuitive user experiences and thoughtful interfaces." },
  { step: "04", title: "Develop", description: "Build reliable, scalable, and maintainable software." },
  { step: "05", title: "Deliver", description: "Test, optimize, deploy, and launch the solution." },
  { step: "06", title: "Evolve", description: "Maintain, improve, and scale the product as requirements grow." },
];

export const techStack = {
  Frontend: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Astro", "Tailwind CSS"],
  Backend: ["Java", "Spring", "Spring Boot", "Node.js", "REST APIs"],
  Mobile: ["Android", "iOS", "Cross-platform development"],
  "AI & Data": ["Python", "Machine Learning", "Data Analytics", "AI integrations"],
  "Infrastructure & Tools": ["Git", "GitHub", "Docker", "Cloud technologies", "Databases"],
};

export const solutions = [
  "Business process automation",
  "Digital transformation",
  "Enterprise workflow management",
  "Customer-facing applications",
  "Internal business systems",
  "SaaS product development",
  "Community and messaging automation",
  "Data-driven business solutions",
];

export const cta = {
  headline: "Have an idea? Let's engineer it together.",
  description:
    "Whether you're building a new digital product, modernizing existing software, or automating business operations, let's discuss how Nurenex can help.",
  primary: { label: "Start a Project", href: "/contact" },
  secondary: { label: "Contact Us", href: "/contact" },
};

export const clients = [
  { name: "Beiersdorf", image: "/images/beiersdorf-logo.svg" },
  { name: "BoxForward", image: "/images/boxforward-logo.svg" },
  { name: "DexAI", image: "/images/dexai-logo.svg" },
  { name: "LPSolution", image: "/images/lpsolution-logo.svg" },
  { name: "SMI", image: "/images/smi-logo.svg" },
  { name: "Tartle", image: "/images/tartle-logo.svg" },
  { name: "TLNIKA", image: "/images/tlnika-logo.svg" },
  { name: "Toyota", image: "/images/toyota-logo.svg" },
];

export const footer = {
  company: {
    name: site.name,
    description:
      "We build digital products, software systems, and automated solutions that help businesses move forward.",
  },
  contactLabel: "Get in touch",
  contactEmail: site.email,
  contactNote: "Placeholder contact details — configure before launch.",
  socials: [
    { label: "GitHub", href: "#" },
    { label: "LinkedIn", href: "#" },
    { label: "Twitter", href: "#" },
  ],
};
