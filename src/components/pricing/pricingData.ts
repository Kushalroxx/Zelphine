import {
  Shield, Code2, Server, FileText, Lock, Smartphone
} from "lucide-react";

export const includedGuarantees = [
  { icon: Smartphone, title: "Responsive Development", desc: "Flawless on all devices." },
  { icon: Server, title: "Production Deployment", desc: "Configured cloud hosting." },
  { icon: Shield, title: "30-Day Bug Warranty", desc: "Free fixes post-launch." },
  { icon: FileText, title: "Technical Documentation", desc: "Hire-ready codebases." },
  { icon: Lock, title: "Security Best Practices", desc: "Data and auth secured." },
  { icon: Code2, title: "Source Code Ownership", desc: "100% yours upon completion." }
];

// --- 1. WEB DEVELOPMENT ---
export const webDevelopment = [
  {
    id: "1.1",
    title: "Portfolio & Landing Websites",
    description:
      "Modern, responsive websites designed to establish your online presence and generate leads.",
    bestFor:
      "Freelancers, creators, consultants, startups, portfolios, event pages, and small businesses.",
    indicativeTotal: "Starting from ₹12,000",
    timeline: "1–2 Weeks",
    sections: [
      {
        name: "Planning & Design",
        items: [
          {
            name: "Discovery & Content Planning",
            desc: "Requirement gathering, sitemap, and content structure.",
            price: "₹1,000–3,000"
          },
          {
            name: "Responsive UI Design",
            desc: "Modern layouts optimized for desktop, tablet, and mobile.",
            price: "₹3,000–8,000"
          }
        ]
      },
      {
        name: "Development",
        items: [
          {
            name: "Website Development",
            desc: "Responsive website built with modern technologies.",
            price: "₹6,000–12,000"
          },
          {
            name: "SEO & Lead Generation",
            desc: "Contact forms, metadata, sitemap, analytics, and basic SEO.",
            price: "₹2,000–5,000"
          }
        ]
      }
    ]
  },

  {
    id: "1.2",
    title: "Business & Marketing Websites",
    description:
      "Professional websites built to generate enquiries, strengthen your brand, and support business growth.",
    bestFor:
      "Growing businesses, agencies, service providers, healthcare, education, real estate, and corporate websites.",
    indicativeTotal: "Starting from ₹20,000",
    timeline: "2–4 Weeks",
    sections: [
      {
        name: "Strategy & Design",
        items: [
          {
            name: "Content Strategy",
            desc: "Site structure, page planning, and conversion-focused layouts.",
            price: "₹2,000–5,000"
          },
          {
            name: "Custom UI/UX Design",
            desc: "Professional page designs with reusable components.",
            price: "₹6,000–15,000"
          }
        ]
      },
      {
        name: "Development",
        items: [
          {
            name: "Website Development",
            desc: "CMS or custom-built responsive website.",
            price: "₹8,000–18,000"
          },
          {
            name: "SEO & Performance",
            desc: "Technical SEO, analytics, speed optimization, and deployment.",
            price: "₹3,000–8,000"
          }
        ]
      }
    ]
  },

  {
    id: "1.3",
    title: "E-commerce Platforms",
    description:
      "Secure online stores with product management, payments, inventory, and order tracking.",
    bestFor:
      "Retail stores, D2C brands, wholesalers, manufacturers, and digital product businesses.",
    indicativeTotal: "Starting from ₹35,000",
    timeline: "3–8 Weeks",
    sections: [
      {
        name: "Storefront",
        items: [
          {
            name: "Product Catalog & UI",
            desc: "Categories, product pages, search, filters, and responsive storefront.",
            price: "₹10,000–20,000"
          },
          {
            name: "Shopping Experience",
            desc: "Cart, checkout, wishlist, reviews, coupons, and user accounts.",
            price: "₹10,000–25,000"
          }
        ]
      },
      {
        name: "Backend & Operations",
        items: [
          {
            name: "Payments & Admin",
            desc: "Payment gateway, inventory, order management, and admin dashboard.",
            price: "₹10,000–25,000"
          },
          {
            name: "Integrations",
            desc: "Shipping, SMS, email notifications, invoices, and analytics.",
            price: "₹5,000–15,000"
          }
        ]
      }
    ]
  },

  {
    id: "1.4",
    title: "SaaS & Custom Web Applications",
    description:
      "Scalable web applications designed for startups and businesses with complex workflows and custom functionality.",
    bestFor:
      "SaaS platforms, startup MVPs, admin dashboards, CRM, ERP, booking systems, marketplaces, internal tools, and business automation.",
    indicativeTotal: "Starting from ₹60,000",
    timeline: "4–12 Weeks",
    sections: [
      {
        name: "Architecture & Foundation",
        items: [
          {
            name: "System Architecture",
            desc: "Database design, authentication, APIs, security, and scalable backend.",
            price: "₹10,000–25,000"
          },
          {
            name: "UI/UX Design",
            desc: "Application dashboard, workflows, and responsive interface.",
            price: "₹10,000–25,000"
          }
        ]
      },
      {
        name: "Application Development",
        items: [
          {
            name: "Core Business Features",
            desc: "Custom modules, dashboards, reports, workflows, and integrations.",
            price: "₹30,000–80,000"
          },
          {
            name: "Deployment & Quality Assurance",
            desc: "Testing, cloud deployment, monitoring, and production launch.",
            price: "₹8,000–20,000"
          }
        ]
      }
    ]
  },

  {
    id: "1.5",
    title: "Feature Development & System Upgrades",
    description:
      "Extend, improve, or modernize your existing application without rebuilding it from scratch.",
    bestFor:
      "Businesses needing new features, API integrations, dashboards, migrations, code refactoring, or performance improvements.",
    indicativeTotal: "Starting from ₹15,000",
    timeline: "3 Days – 3 Weeks",
    sections: [
      {
        name: "Development",
        items: [
          {
            name: "Feature Development",
            desc: "New modules, dashboards, workflows, APIs, and integrations.",
            price: "₹8,000–30,000"
          },
          {
            name: "Optimization & Refactoring",
            desc: "Performance improvements, AI-assisted refactoring, framework upgrades, and bug fixes.",
            price: "₹5,000–20,000"
          }
        ]
      }
    ]
  },

  {
    id: "1.6",
    title: "Enterprise Software",
    description:
      "Large-scale platforms requiring custom architecture, compliance, advanced integrations, and long-term engineering support.",
    bestFor:
      "Large organizations, enterprises, government projects, and mission-critical business systems.",
    indicativeTotal: "Custom Quote",
    timeline: "2–6+ Months",
    isEnterprise: true
  }
];

// --- 2. ADD-ONS & STANDALONE SERVICES ---
export const addOns = [
  {
    id: "5",
    title: "Standalone Services & Add-Ons",
    description:
      "Need help with a specific feature or technical task? Our standalone engineering services can be added to an existing project or delivered independently.",
    bestFor:
      "Businesses, startups, agencies, and founders looking for targeted improvements without committing to a full product build.",
    indicativeTotal: "Starting from ₹2,000",
    timeline: "1–10 Business Days",
    sections: [
      {
        name: "Design & Website",
        items: [
          {
            name: "Landing Page Development",
            desc: "Fully responsive landing page matching your existing website or brand.",
            price: "₹5,000–15,000"
          },
          {
            name: "Additional Website Page",
            desc: "New page with UI implementation, responsive layout, and animations if required.",
            price: "₹3,000–8,000"
          },
          {
            name: "Hosting, Domain & Business Email Setup",
            desc: "Hosting deployment, SSL, DNS configuration, and professional email setup.",
            price: "₹2,000–5,000"
          }
        ]
      },

      {
        name: "Development & Integrations",
        items: [
          {
            name: "Payment Gateway Integration",
            desc: "Razorpay, Stripe, Cashfree, PhonePe or similar payment providers.",
            price: "₹6,000–15,000"
          },
          {
            name: "Third-Party API Integration",
            desc: "CRM, SMS, Email, Maps, Shipping, Analytics, ERP, or custom APIs.",
            price: "₹5,000–20,000"
          },
          {
            name: "Authentication System",
            desc: "Email/password, Google login, OTP, JWT, RBAC, and session management.",
            price: "₹8,000–20,000"
          },
          {
            name: "Admin Dashboard Module",
            desc: "CRUD panels, analytics, role management, and data tables.",
            price: "₹10,000–30,000"
          }
        ]
      },

      {
        name: "Performance & Engineering",
        items: [
          {
            name: "Performance Optimization",
            desc: "Improve Core Web Vitals, caching, bundle size, database queries, and API performance.",
            price: "₹5,000–20,000"
          },
          {
            name: "Technical SEO",
            desc: "Metadata, schema, sitemap, indexing, structured data, and performance improvements.",
            price: "₹4,000–12,000"
          },
          {
            name: "Security Audit & Hardening",
            desc: "Authentication review, API security, headers, dependency audit, and vulnerability fixes.",
            price: "₹8,000–25,000"
          },
          {
            name: "Code Review & Refactoring",
            desc: "Improve architecture, readability, scalability, and maintainability of existing codebases.",
            price: "₹8,000–30,000"
          }
        ]
      },

      {
        name: "AI & Automation",
        items: [
          {
            name: "AI Chatbot Integration",
            desc: "Integrate GPT/Gemini/Claude-powered chat into your application.",
            price: "₹10,000–35,000"
          },
          {
            name: "AI Feature Development",
            desc: "Recommendations, document search, summarization, classification, or custom AI workflows.",
            price: "₹15,000–50,000"
          },
          {
            name: "Workflow Automation",
            desc: "Automate business processes using APIs, AI, and background workflows.",
            price: "₹10,000–40,000"
          },
          {
            name: "Technical Consultation",
            desc: "Architecture reviews, product planning, technology selection, and engineering guidance.",
            price: "₹2,500–5,000 / hour"
          }
        ]
      }
    ]
  }
];

// --- 3. AI & AUTOMATION ---
export const aiAutomation = [
  {
    id: "2.1",
    title: "AI Chatbots & Support Assistants",
    description:
      "Custom AI assistants that answer questions, automate customer support, and help employees using your own business knowledge.",
    bestFor:
      "Customer support, internal knowledge bases, FAQs, lead generation, and business process automation.",
    indicativeTotal: "Starting from ₹25,000",
    timeline: "2–4 Weeks",
    sections: [
      {
        name: "AI Foundation",
        items: [
          {
            name: "Knowledge Base Integration",
            desc: "Connect documents, PDFs, websites, manuals, or internal company data.",
            price: "₹8,000–20,000"
          },
          {
            name: "AI Model Configuration",
            desc: "Prompt engineering, conversation design, and response optimization.",
            price: "₹5,000–12,000"
          }
        ]
      },
      {
        name: "Deployment & Features",
        items: [
          {
            name: "Website & Platform Integration",
            desc: "Deploy on websites, dashboards, WhatsApp, or other supported platforms.",
            price: "₹5,000–12,000"
          },
          {
            name: "Analytics & Human Handoff",
            desc: "Conversation analytics, fallback handling, and live-agent escalation.",
            price: "₹5,000–12,000"
          }
        ]
      }
    ]
  },

  {
    id: "2.2",
    title: "AI Models & Predictive Systems",
    description:
      "Custom machine learning systems built with Python to analyze data, automate decisions, and generate business insights.",
    bestFor:
      "Prediction, recommendation systems, classification, forecasting, analytics, NLP, and computer vision projects.",
    indicativeTotal: "Starting from ₹40,000",
    timeline: "3–8 Weeks",
    sections: [
      {
        name: "Model Development",
        items: [
          {
            name: "Custom ML Models",
            desc: "Classification, regression, recommendation engines, forecasting, and anomaly detection.",
            price: "₹20,000–60,000"
          },
          {
            name: "Data Preparation",
            desc: "Data cleaning, preprocessing, feature engineering, and model training.",
            price: "₹10,000–30,000"
          }
        ]
      },
      {
        name: "Deployment & Optimization",
        items: [
          {
            name: "Model Deployment",
            desc: "REST APIs, cloud deployment, inference pipelines, and monitoring.",
            price: "₹10,000–30,000"
          },
          {
            name: "Model Evaluation",
            desc: "Performance analysis, retraining strategy, and continuous improvement.",
            price: "₹8,000–20,000"
          }
        ]
      }
    ]
  },

  {
    id: "2.3",
    title: "Custom AI Applications",
    description:
      "End-to-end AI products that combine intelligent automation, modern web applications, and scalable cloud infrastructure.",
    bestFor:
      "Startups and businesses building AI-powered SaaS products, internal tools, recommendation systems, AI search, or intelligent workflow platforms.",
    indicativeTotal: "Starting from ₹80,000",
    timeline: "4–12 Weeks",
    sections: [
      {
        name: "Architecture & Planning",
        items: [
          {
            name: "Solution Architecture",
            desc: "System design, AI workflows, integrations, and technical planning.",
            price: "₹10,000–20,000"
          },
          {
            name: "Knowledge & Data Layer",
            desc: "Vector databases, document processing, semantic search, and retrieval pipelines.",
            price: "₹15,000–35,000"
          }
        ]
      },
      {
        name: "Application Development",
        items: [
          {
            name: "AI Features",
            desc: "AI agents, recommendations, document intelligence, workflow automation, or custom ML capabilities.",
            price: "₹30,000–80,000"
          },
          {
            name: "Platform Development",
            desc: "Authentication, APIs, dashboards, deployment, testing, and production launch.",
            price: "₹25,000–60,000"
          }
        ]
      }
    ]
  },

  {
    id: "2.4",
    title: "AI Engineering & Code Modernization",
    description:
      "Improve existing applications using AI-assisted development, code refactoring, architecture modernization, and performance optimization.",
    bestFor:
      "Businesses with existing software that needs modernization, technical debt reduction, AI integration, or engineering improvements.",
    indicativeTotal: "Starting from ₹15,000",
    timeline: "1–4 Weeks",
    sections: [
      {
        name: "Modernization",
        items: [
          {
            name: "AI-Assisted Code Refactoring",
            desc: "Improve code quality, maintainability, architecture, and reduce technical debt.",
            price: "₹8,000–25,000"
          },
          {
            name: "Framework & Dependency Upgrades",
            desc: "Upgrade outdated frameworks, libraries, and project dependencies safely.",
            price: "₹5,000–20,000"
          }
        ]
      },
      {
        name: "Engineering Improvements",
        items: [
          {
            name: "Performance Optimization",
            desc: "Optimize databases, APIs, frontend performance, caching, and application speed.",
            price: "₹5,000–20,000"
          },
          {
            name: "Architecture Review",
            desc: "Identify bottlenecks and provide scalable engineering recommendations.",
            price: "₹5,000–15,000"
          }
        ]
      }
    ]
  }
];

// --- 5. MAINTENANCE & SUPPORT ---
export const maintenanceSupport = [
  {
    id: "4.2",
    title: "Maintenance & Support",
    description:
      "Keep your product secure, reliable, and evolving after launch. Choose a maintenance plan for routine updates or an engineering retainer for continuous product development.",
    bestFor:
      "Business websites, e-commerce stores, SaaS platforms, AI applications, and growing digital products.",
    indicativeTotal: "Plans starting from ₹2,000 / month",
    timeline: "Monthly • Quarterly • Long-Term",
    sections: [
      {
        name: "Maintenance Plans",
        items: [
          {
            name: "Business Website Care",
            desc: "Security updates, backups, uptime monitoring, bug fixes, content updates, SSL assistance, and compatibility checks.",
            price: "From ₹2,000 / month"
          },
          {
            name: "E-commerce Maintenance",
            desc: "Everything in Website Care plus checkout testing, payment gateway monitoring, product updates, order flow verification, and performance improvements.",
            price: "From ₹5,000 / month"
          },
          {
            name: "SaaS & AI Product Maintenance",
            desc: "Application monitoring, dependency updates, security patches, database maintenance, backups, production issue resolution, and performance optimization.",
            price: "From ₹8,000 / month"
          }
        ]
      },
      {
        name: "Engineering Retainers",
        items: [
          {
            name: "Growth Retainer",
            desc: "Continuous feature development, API integrations, AI enhancements, architecture improvements, technical consulting, and priority engineering support.",
            price: "From ₹15,000 / month"
          },
          {
            name: "Dedicated Engineering Team",
            desc: "A long-term engineering partnership with dedicated developers for large products requiring continuous development, scaling, DevOps, infrastructure, and architecture support.",
            price: "Custom Quote"
          }
        ]
      }
    ]
  }
];

