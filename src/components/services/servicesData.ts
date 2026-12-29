export type ServiceItem = {
  code: string
  id: string
  category: Exclude<ServiceCategory, "all">
  title: string
  summary: string
  bestFor: string
  timeline: string
  deliverables: string[]
  stack?: string
}
export type ServiceCategory = "all" | "web" | "ai" | "design" | "improve" | "ongoing"
export const SERVICES: ServiceItem[] = [
  {
    code: "01",
    id: "websites-landing-pages",
    category: "web",
    title: "Portfolio, Landing & Business Websites",
    summary:
      "Responsive websites built around your brand, content and business goals, from focused landing pages to multi-page marketing sites and CMS-powered websites.",
    bestFor: "Founders, consultants, service businesses and growing brands",
    timeline: "1–4 weeks",
    deliverables: [
      "Sitemap, page structure and responsive UI",
      "Next.js development and CMS integration where needed",
      "Contact forms, lead capture and analytics setup",
      "Technical SEO foundation and production deployment",
    ],
    stack: "Next.js · React · TypeScript · Tailwind CSS · Sanity",
  },
  {
    code: "02",
    id: "ecommerce-platforms",
    category: "web",
    title: "E-commerce Platforms",
    summary:
      "Online stores with product catalogues, customer accounts, checkout, payments and the operational tools needed to manage orders and inventory.",
    bestFor: "Retailers, D2C brands, wholesalers and digital product businesses",
    timeline: "3–8 weeks",
    deliverables: [
      "Product catalogue, categories, search and filters",
      "Cart, checkout, customer accounts and payment integration",
      "Inventory, order management and admin workflows",
      "Shipping, invoice, email and analytics integrations as scoped",
    ],
    stack: "Next.js · TypeScript · PostgreSQL · Payment and commerce APIs",
  },
  {
    code: "03",
    id: "saas-custom-web-applications",
    category: "web",
    title: "SaaS & Custom Web Applications",
    summary:
      "Custom applications for products and business workflows, including multi-role platforms, internal tools, dashboards, booking systems, CRMs and marketplaces.",
    bestFor: "Startups and businesses building software around their own workflows",
    timeline: "4–12 weeks",
    deliverables: [
      "Application architecture, database design and migrations",
      "Authentication, roles, permissions and protected APIs",
      "Core modules, dashboards and business workflows",
      "Integrations, testing, deployment and handover",
    ],
    stack: "Next.js · TypeScript · Node.js · PostgreSQL · Prisma / Drizzle",
  },
  {
    code: "04",
    id: "enterprise-software",
    category: "web",
    title: "Enterprise Software & Internal Systems",
    summary:
      "Larger systems that need coordinated architecture, complex integrations, custom workflows and a delivery plan shaped around operational requirements.",
    bestFor: "Large organisations and teams with mission-critical workflows",
    timeline: "Discovery-led · multi-month",
    deliverables: [
      "Technical discovery and solution architecture",
      "System integrations and role-based workflows",
      "Security, testing and deployment planning",
      "Milestone-based delivery and technical documentation",
    ],
    stack: "Selected to fit the system, constraints and existing infrastructure",
  },
  {
    code: "05",
    id: "ai-chatbots-support-assistants",
    category: "ai",
    title: "AI Chatbots & Support Assistants",
    summary:
      "AI assistants that answer questions using your business knowledge, support customers or help employees find information across approved documents and systems.",
    bestFor: "Customer support, internal knowledge bases, FAQs and lead qualification",
    timeline: "2–4 weeks",
    deliverables: [
      "Document, website or knowledge-base ingestion",
      "LLM configuration, retrieval and response design",
      "Website or application chat interface",
      "Fallbacks, safety checks and human handoff where required",
    ],
    stack: "LLM APIs · RAG · Embeddings · Vector search · Python / TypeScript",
  },
  {
    code: "06",
    id: "ai-agents-workflow-automation",
    category: "ai",
    title: "AI Agents & Workflow Automation",
    summary:
      "Automations that connect business tools, retrieve context and carry out defined tasks through APIs and controlled workflows, with human approval where appropriate.",
    bestFor: "Teams reducing repetitive operations and connecting disconnected tools",
    timeline: "Scope-dependent",
    deliverables: [
      "Process mapping and automation design",
      "API connectors, tool calling and workflow orchestration",
      "Error handling, approval steps and activity logs",
      "Testing, documentation and handover",
    ],
    stack: "Python · FastAPI · TypeScript · LLM APIs · Third-party APIs",
  },
  {
    code: "07",
    id: "machine-learning-data-systems",
    category: "ai",
    title: "Machine Learning, Data Pipelines & Analytics",
    summary:
      "Data and machine-learning systems for classification, forecasting, recommendations, semantic analysis, reporting and decision support.",
    bestFor: "Teams working with large datasets or decisions that can be improved with data",
    timeline: "3–8 weeks",
    deliverables: [
      "Data-source mapping, cleaning and preparation",
      "ETL pipelines, reporting dashboards and scheduled outputs",
      "Predictive models, recommendations or classification where suitable",
      "Evaluation, API deployment and monitoring as scoped",
    ],
    stack: "Python · FastAPI · SQL · Pandas · ML tooling",
  },
  {
    code: "08",
    id: "custom-ai-applications-rag",
    category: "ai",
    title: "Custom AI Applications & RAG Systems",
    summary:
      "End-to-end AI-enabled products that combine a web application with retrieval, document intelligence, semantic search, recommendations or multi-step AI workflows.",
    bestFor: "Businesses building AI-powered products, internal tools or intelligent SaaS features",
    timeline: "4–12 weeks",
    deliverables: [
      "AI solution architecture and data-layer design",
      "Document processing, embeddings and retrieval pipelines",
      "Application UI, APIs, authentication and integrations",
      "Evaluation, deployment and operational handover",
    ],
    stack: "Next.js · Python · FastAPI · FAISS / Qdrant · LLM APIs",
  },
  {
    code: "09",
    id: "ui-ux-product-design",
    category: "design",
    title: "UI/UX & Product Design",
    summary:
      "Product flows and interface systems designed to make websites and applications easier to understand, navigate and use.",
    bestFor: "Teams validating a product experience or improving an existing interface",
    timeline: "Scope-dependent",
    deliverables: [
      "UX review and user-flow mapping",
      "Wireframes and high-fidelity interface design",
      "Design systems, reusable components and responsive states",
      "Usability findings and prioritised redesign recommendations",
    ],
    stack: "Figma · Design systems · Responsive product interfaces",
  },
  {
    code: "10",
    id: "feature-development-code-modernization",
    category: "improve",
    title: "Feature Development & Codebase Modernization",
    summary:
      "Extend an existing website or application with new modules, integrations and upgrades, or improve a codebase without rebuilding working parts unnecessarily.",
    bestFor: "Businesses with a live product, legacy code or an AI-assisted MVP to stabilise",
    timeline: "3 days–3 weeks",
    deliverables: [
      "Feature modules, dashboards and API integrations",
      "Framework, dependency and database upgrades",
      "Code review, refactoring and architecture improvements",
      "Authentication, security and performance fixes",
    ],
    stack: "TypeScript · React · Next.js · SQL · Python · Docker",
  },
  {
    code: "11",
    id: "engineering-sprints",
    category: "improve",
    title: "Focused Engineering Sprints",
    summary:
      "A time-boxed engagement for a well-defined engineering blocker, feasibility check, database review, targeted feature or proof of concept.",
    bestFor: "Founders and product teams that need a defined technical outcome",
    timeline: "3–7 days",
    deliverables: [
      "A scoped task list and technical trade-off brief",
      "Focused code changes or a working proof of concept",
      "Relevant performance or security fixes",
      "Handover notes and recommended next steps",
    ],
    stack: "Selected to fit the task and existing codebase",
  },
  {
    code: "12",
    id: "technical-seo-performance",
    category: "improve",
    title: "Technical SEO & Performance Optimization",
    summary:
      "Code-level improvements to help search engines discover and understand a website while improving loading performance and technical reliability.",
    bestFor: "Websites with crawl, indexing, rendering or Core Web Vitals issues",
    timeline: "Audit-led",
    deliverables: [
      "Metadata, canonical, robots and sitemap review",
      "Rendering, crawlability and indexing diagnostics",
      "Structured data and internal-linking implementation",
      "Core Web Vitals and frontend performance improvements",
    ],
    stack: "Next.js Metadata API · Schema.org · Search Console · Web Vitals",
  },
  {
    code: "13",
    id: "maintenance-support",
    category: "ongoing",
    title: "Maintenance, Security & On-Demand Support",
    summary:
      "Ongoing care for websites, SaaS products and AI applications, from routine fixes to security updates, monitoring and planned improvements.",
    bestFor: "Teams that need support after launch without hiring a full-time engineer",
    timeline: "Monthly · quarterly · on demand",
    deliverables: [
      "Routine updates and minor fixes",
      "Security and dependency maintenance",
      "Monitoring, backup checks and performance reviews as scoped",
      "Ticket-based support or planned improvement cycles",
    ],
    stack: "Based on the live product's framework and infrastructure",
  },
  {
    code: "14",
    id: "dedicated-engineering-partner",
    category: "ongoing",
    title: "Dedicated Engineering Partner",
    summary:
      "An ongoing engineering relationship for teams that need continuous feature delivery, architecture guidance, maintenance and product improvements.",
    bestFor: "Startups and businesses that need an engineering partner without a full-time hire",
    timeline: "Monthly retainer · custom term",
    deliverables: [
      "Ongoing feature development and iteration",
      "Architecture and technical decision support",
      "Infrastructure, performance and maintenance work",
      "Regular planning, progress updates and handover",
    ],
    stack: "Integrated with your existing tools, repository and workflow",
  },
  {
    code: "15",
    id: "standalone-engineering-tasks",
    category: "improve",
    title: "Standalone Engineering Tasks & Integrations",
    summary:
      "Small, clearly scoped tasks that can be delivered independently without committing to a complete website or application build.",
    bestFor: "Businesses, agencies and founders who need a specific technical task completed",
    timeline: "1–10 business days",
    deliverables: [
      "Payment gateway and third-party API integrations",
      "Authentication, dashboard and feature modules",
      "Hosting, domain, analytics and business-tool setup",
      "Small website changes, audits and targeted fixes",
    ],
    stack: "Depends on your existing application and integration needs",
  },
]

export const FILTERS: Array<{ key: ServiceCategory; label: string }> = [
  { key: "all", label: "All services" },
  { key: "web", label: "Web & software" },
  { key: "ai", label: "AI & data" },
  { key: "design", label: "UI/UX design" },
  { key: "improve", label: "Improvements & sprints" },
  { key: "ongoing", label: "Ongoing support" },
]

export const COLLABORATION_MODELS = [
  {
    number: "01",
    title: "Build a new product",
    description:
      "Start with a business website, e-commerce store, SaaS platform, AI application or internal system. We define the scope, architecture, milestones and delivery plan before implementation.",
    cta: "Plan a new build",
  },
  {
    number: "02",
    title: "Improve an existing product",
    description:
      "Add features, integrate AI, fix performance problems, modernise a codebase or improve technical SEO without replacing working parts unnecessarily.",
    cta: "Improve my product",
  },
  {
    number: "03",
    title: "Work with an ongoing engineering partner",
    description:
      "Set up a continuing engagement for feature delivery, technical guidance, maintenance and infrastructure improvements. Scope and capacity are agreed up front.",
    cta: "Discuss an ongoing engagement",
  },
]

export const CASE_STUDIES = [
  {
    number: "01",
    title: "CareerSathi AI",
    type: "AI-powered career guidance platform",
    metric: "Google GenAI Hackathon · Top 10",
    description:
      "A career guidance product with personalised roadmaps, learning plans and recommendations based on each student's profile and goals.",
  },
  {
    number: "02",
    title: "HireWise Pipeline",
    type: "AI candidate discovery and ranking",
    metric: "100K+ resumes",
    description:
      "A semantic candidate evaluation pipeline that matches job requirements with resumes and surfaces evidence behind candidate rankings.",
  },
  {
    number: "03",
    title: "Aegis AI",
    type: "Responsible AI governance",
    metric: "Bias and safety controls",
    description:
      "An AI governance concept and system for dataset auditing, bias detection, prompt safety and policy-based interaction checks.",
  },
]

export const DELIVERY_STEPS = [
  {
    number: "01",
    title: "Understand the problem",
    description:
      "We review the business goal, users, existing systems, constraints and priorities before proposing a solution.",
  },
  {
    number: "02",
    title: "Agree on scope and architecture",
    description:
      "You receive a written scope, technical approach, milestones, dependencies and estimate before development begins.",
  },
  {
    number: "03",
    title: "Build in reviewable increments",
    description:
      "Work is delivered in agreed stages with progress updates and opportunities to review the implementation.",
  },
  {
    number: "04",
    title: "Test, deploy and hand over",
    description:
      "The agreed release is tested, deployed and documented. Code, repositories and account access are handed over according to the project agreement.",
  },
]

export const FAQS = [
  {
    question: "Do I need a complete technical specification before contacting Zelphine?",
    answer:
      "No. A clear description of the business problem, intended users and desired outcome is enough to begin a discussion. Requirements and technical scope can be developed during discovery.",
  },
  {
    question: "Can you work on an existing website or application?",
    answer:
      "Yes. Existing products can be extended with new features, API integrations, AI capabilities, performance work, security improvements or codebase modernisation. A review is needed before estimating unfamiliar codebases.",
  },
  {
    question: "Do you build e-commerce stores, internal tools and enterprise systems?",
    answer:
      "Yes. These are scoped according to catalogue size, workflows, integrations, user roles, compliance needs and operational requirements. Larger systems require a separate discovery and proposal.",
  },
  {
    question: "Can you provide AI chatbots, agents and predictive systems separately?",
    answer:
      "Yes. Smaller support assistants, workflow automations, predictive models, data pipelines and larger AI applications are different scopes. The right approach depends on the available data, systems to connect and the outcome required.",
  },
  {
    question: "Do you provide maintenance after launch?",
    answer:
      "Maintenance and support plans are available. The agreement should state the covered systems, update frequency, monitoring, backups, response expectations and whether new feature work is included.",
  },
  {
    question: "Who owns the source code and infrastructure accounts?",
    answer:
      "Ownership, handover and access terms are stated in the project agreement. Where possible, domains, hosting, databases and third-party services should be created under the client's accounts, with access shared for delivery.",
  },
  {
    question: "Are hosting, third-party subscriptions and AI API costs included?",
    answer:
      "These are separate project dependencies unless they are explicitly included in the agreed scope. The proposal identifies the accounts, subscriptions and third-party services required for delivery.",
  },
]