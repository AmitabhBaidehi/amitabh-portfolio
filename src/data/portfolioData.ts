export interface Project {
  id: string;
  title: string;
  period: string;
  badge: string;
  tagline?: string;
  summary: string;
  capabilities: string[];
  techStack: string[];
  accent: 'indigo' | 'emerald' | 'amber' | 'coral' | 'slate';
  mockupType:
    | 'appbrief'
    | 'devorbit'
    | 'knowledgedesk'
    | 'itracker'
    | 'qctrack'
    | 'scansharp'
    | 'pinchly';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  employmentType: string;
  period: string;
  location: string;
  projectNote?: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  title: string;
  accent: 'indigo' | 'emerald' | 'amber' | 'coral';
  skills: string[];
}

export interface AwardItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  description: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
}

export const portfolioData = {
  profile: {
    name: 'Amitabh Baidehi',
    monogram: 'AB.',
    headline: 'Senior Software Engineer & Technical Lead',
    statusPill: 'Open to Technical Lead & Senior .NET / AI Roles',
    workModes: 'On-site • Hybrid • Remote',
    location: 'Bengaluru, Karnataka, India',
    networkBadge: 'Bengaluru, India • Senior .NET & AI Lead',
    summary:
      '10+ years building, modernizing, and leading enterprise .NET and SQL Server systems across Wipro and Dell Technologies. Currently leading a 7-member engineering team for Pratt & Whitney while building offline-first AI tools for codebase analysis, RAG knowledge retrieval, and SDLC automation.',
    email: 'amitabh.baidehi@outlook.com',
    linkedin: 'https://www.linkedin.com/in/amitabh-baidehi/',
    github: 'https://github.com/amitabhbaidehi',
    resumeUrl: '/resume/Amitabh_Baidehi_Resume.pdf',
    profileImage: '/images/amitabh-profile.jpg',
    bannerImage: '/images/amitabh-banner.jpg',
  },

  bentoStats: {
    tenure: {
      countTarget: 10,
      suffix: '+ Years',
      title: 'Enterprise .NET & Full-Stack Delivery',
      subtext:
        'Across Wipro, Dell Technologies, WiniT, Dreamline & Linking India.',
    },
    leadership: {
      countTarget: 7,
      suffix: '-Member Team',
      title: 'Technical Lead — Pratt & Whitney Streams',
      subtext:
        'Leading SIM, SafetyBoard & SMS enterprise streams at Wipro.',
    },
    awards: {
      countTarget: 2,
      suffix: 'x Wipro Awards',
      title: 'Best Consultant / Technical Expert Award',
      subtext:
        'Aug 2026 & Habit Flagbearer – Building Trust, plus GitHub Copilot – L3.',
    },
  },

  projects: [
    {
      id: 'appbrief',
      title: 'AppBrief – Codebase Analysis & Documentation',
      period: 'Nov 2026 – Present',
      badge: 'Associated with Wipro',
      tagline: 'Discover. Understand. Document.',
      summary:
        'Offline-first desktop application that analyses .NET codebases and SQL Server databases and converts findings into structured, evidence-backed technical documentation—reducing the effort required to understand, maintain, modernize, and document both small apps and large legacy enterprise systems.',
      capabilities: [
        'Faster Application Understanding: Explores application structure, dependencies, code flows, database objects, and relationships without manual codebase navigation.',
        'Automated Documentation: Generates High-Level Design (HLD), Low-Level Design (LLD), architecture diagrams, and supporting technical documents.',
        'Scalable Staged Analysis: Handles small applications to large multi-project solutions with coverage tracking and traceable findings.',
        'Deterministic & Reliable: Combines deterministic Roslyn code and database analysis with evidence traceability and validation.',
        'Flexible Offline-First AI: Supports local Ollama and compatible cloud providers while keeping AI explanations grounded in verified evidence.',
      ],
      techStack: [
        'C#',
        '.NET 10',
        '.NET Framework',
        'WPF',
        'Roslyn',
        'Microsoft SQL Server',
        'SQLite',
        'Ollama',
        'Software Architecture',
      ],
      accent: 'emerald',
      mockupType: 'appbrief',
    },
    {
      id: 'devorbit-ai',
      title: 'DevOrbit AI – Multi-Agent Software Engineering Platform & SDLC Automation Platform',
      period: 'Aug 2026 – Present',
      badge: 'Flagship Agentic AI',
      summary:
        'Multi-agent engineering platform that brings fragmented SDLC stages into one coordinated, governed AI-driven workflow—transforming natural-language requirements into technical documentation, implementation, automated testing, defect resolution, and release-readiness assessment.',
      capabilities: [
        'Orbit Analyst: Converts requirements into structured tasks, architecture documents, and test scenarios.',
        'Orbit Developer: Implements code and unit tests across Python, .NET, and Node.js with automated fix cycles.',
        'Orbit QA: Executes tests, performs security scans, manages defects, and evaluates release readiness.',
        '12-Stage LangGraph Orchestration Engine: Coordinates agents with human approval gates before development and final release, plus automated defect-fix and regression cycles on failed checks.',
        'Deployment Flexibility: Supports local-first execution (Ollama) and configurable cloud AI providers.',
      ],
      techStack: [
        'Python',
        'FastAPI',
        'LangGraph',
        'React.js',
        'TypeScript',
        'Node.js',
        '.NET 8',
        'SQLite',
        'Ollama',
        'Multi-Agent Systems',
        'Generative AI',
      ],
      accent: 'indigo',
      mockupType: 'devorbit',
    },
    {
      id: 'knowledgedesk',
      title: 'KnowledgeDesk – Offline AI Knowledge Assistant',
      period: 'Aug 2026 – Nov 2026',
      badge: 'Offline AI & RAG',
      summary:
        'Desktop-based offline AI knowledge assistant helping developers and teams search, explore, and understand information stored in local documents and SQL Server databases without relying on cloud AI services.',
      capabilities: [
        'Document Library Q&A: Queries across text-based and scanned PDFs using Retrieval-Augmented Generation (RAG) and local Ollama models (Qwen).',
        'Page-Level Citations: Context-aware answers with exact page-level citations to trace information back to its source.',
        'Read-Only SQL Server Exploration: Inspects live SQL Server databases to understand table relationships and data lineage, with one-click export to Excel.',
        '100% Local & Private: Keeps sensitive enterprise documents and database metadata completely offline.',
      ],
      techStack: ['C#', '.NET 8', 'WPF', 'Ollama', 'Qwen', 'RAG', 'SQL Server', 'SQLite'],
      accent: 'amber',
      mockupType: 'knowledgedesk',
    },
    {
      id: 'itracker',
      title: 'iTracker – Engineering Operations & Delivery Management Platform',
      period: 'Jan 2026 – Sep 2026',
      badge: 'Associated with Wipro',
      summary:
        'Enterprise engineering operations and delivery management platform bringing project execution, code reviews, deployments, defects, issues, and team coordination into one centralized, project-scoped workspace.',
      capabilities: [
        'Engineering Governance: Code Review Management with structured scorecards & discussion threads, Deployment Tracking with release notes generation, and Bug/Defect/Issue Management.',
        'Planning & Capacity: Team Task Management via WorkBoard, Milestone Planning & Gantt-based tracking, Leave/Holiday & Resource Capacity Management, and SLA/Overdue tracking.',
        'Reporting & Intelligence: Automated Daily/Weekly Reports & Campaigns, Resource Directory, Skills Management & Quiz, Operational Dashboards, ChatBot Assistant, Excel/PowerPoint exports, and RBAC authorization.',
      ],
      techStack: [
        'C#',
        'ASP.NET WebForms',
        '.NET Framework 4.8',
        'Microsoft SQL Server',
        'jQuery',
        'Project Management',
        'Project Delivery',
        'Software Architecture',
      ],
      accent: 'indigo',
      mockupType: 'itracker',
    },
    {
      id: 'qctrack',
      title: 'QCTrack – Enterprise Quality Management & Tracking Platform',
      period: 'Feb 2026 – Jul 2026',
      badge: 'Associated with Wipro',
      summary:
        'Enterprise quality management and investigation tracking platform built for intranet/enterprise deployment to replace disconnected spreadsheets and emails with structured quality lifecycle governance.',
      capabilities: [
        'Structured Quality Workflows: End-to-end phase-gated workflows for DIVE, DAISE, and Turnback investigations.',
        'Integrated RCA & Continuous Improvement Tools: Built-in Fishbone, 5-Why, FMEA, and Kaizen tools for root cause analysis, risk assessment, and corrective action tracking.',
        'Analytics & Reporting: Implementation plans, customer validation, quality scorecards, phase-aging reports, MFA feedback assessments, automated email notifications, and automated PowerPoint/Excel reporting.',
      ],
      techStack: [
        'ASP.NET WebForms',
        'C#',
        '.NET Framework 4.8',
        'Microsoft SQL Server',
        'ADO.NET',
        'Stored Procedures',
        'Bootstrap 5',
        'jQuery',
        'Quality Management',
        'Root Cause Analysis',
        'RBAC',
      ],
      accent: 'emerald',
      mockupType: 'qctrack',
    },
    {
      id: 'scansharp',
      title: 'ScanSharp – Enterprise Code Analysis, Database Auditing & SharePoint Migration Assessment',
      period: 'Dec 2025 – May 2026',
      badge: 'Enterprise Auditing',
      summary:
        'Unified offline enterprise desktop platform combining .NET code analysis, live SQL Server database auditing, and SharePoint 2016-to-Subscription Edition migration-readiness assessment in a single tool.',
      capabilities: [
        'Multi-Language & Roslyn Code Analysis: Roslyn-based C# analysis plus scanning across ASP.NET WebForms, JavaScript, CSS, XML, JSON, XAML, PowerShell, and config files.',
        'Live SQL Server Auditing & T-SQL AST Analysis: Discovers tables, columns, foreign keys, indexes, views, stored procedures, and functions; runs version-aware AST SQL analysis via Microsoft ScriptDom (SQL Server 2005–2022).',
        'SharePoint Migration Readiness: Evaluates SharePoint 2016 solutions for migration to SharePoint Subscription Edition with native WSP/CAB extraction, migration rules, blocker detection, and readiness scoring.',
        'Architecture & Audit Reports: Extracts solution structure/dependencies (Cytoscape.js), generates structured PDF & Excel remediation reports, and uses file-hash incremental caching.',
      ],
      techStack: [
        'C#',
        'WPF',
        'Windows Forms',
        '.NET Framework 4.8',
        'Roslyn',
        'SQL Server ScriptDom',
        'SharePoint',
        'Cytoscape.js',
      ],
      accent: 'slate',
      mockupType: 'scansharp',
    },
    {
      id: 'pinchly',
      title: 'Pinchly – AI-Powered Knowledge Clipper & Smart Note Organizer',
      period: 'Oct 2025 – Apr 2026',
      badge: 'Mobile AI & OCR',
      summary:
        'Local-first cross-platform Flutter mobile application that transforms shared URLs, YouTube videos, social media posts, and web articles into structured, searchable personal knowledge notes.',
      capabilities: [
        'Smart Capture & Extraction: Captures URLs via clipboard and Android Share Sheet with automated web content extraction, YouTube transcript processing, and zero-click on-device thumbnail OCR via Google ML Kit.',
        'Dual-Provider AI Note Generation: Uses Google Gemini and Groq with smart provider routing, automatic fallback, secure API key management, and explicit user consent before external AI processing.',
        'Local-First Knowledge Library: Local SQLite (Drift) storage with searchable categories, tags, favourites, Markdown editing, formatted sharing, and light/dark themes.',
      ],
      techStack: [
        'Flutter',
        'Dart',
        'Riverpod',
        'GoRouter',
        'SQLite',
        'Drift',
        'Google Gemini API',
        'Groq API',
        'Google ML Kit OCR',
        'Clean Architecture',
      ],
      accent: 'coral',
      mockupType: 'pinchly',
    },
  ] as Project[],

  experience: [
    {
      id: 'wipro',
      company: 'Wipro',
      role: 'Senior Software Engineer',
      employmentType: 'Full-time',
      period: 'Feb 2022 – Present',
      location: 'Bengaluru, Karnataka, India · Hybrid',
      highlights: [
        'Working on enterprise applications for Pratt & Whitney, leading development, modernization, and production support across multiple application streams.',
        'Lead a 7-member development team across SIM, SafetyBoard, and SMS, managing task allocation, technical guidance, code reviews, and delivery tracking.',
        'Collaborate directly with clients to clarify requirements, evaluate solutions, discuss technical approaches, and conduct regular project demonstrations.',
        'Drive technical design, impact analysis, effort estimation, development, and release coordination; lead modernization of legacy SharePoint 2016 applications using ASP.NET, .NET, and SQL Server.',
        'Manage application enhancements, defect resolution, production support, and technical troubleshooting while mentoring developers.',
      ],
      tags: ['Pratt & Whitney', '7-Member Team Lead', 'SIM / SafetyBoard / SMS', 'SharePoint 2016', 'ASP.NET', 'SQL Server'],
    },
    {
      id: 'dell',
      company: 'Dell Technologies',
      role: 'Senior Software Engineer',
      employmentType: 'Full-time',
      period: 'Jul 2021 – Jan 2022',
      location: 'Bengaluru, Karnataka, India · Remote',
      projectNote: 'Project: VPoD → PCF Application Migration',
      highlights: [
        'Migrated legacy VPoD application to Pivotal Cloud Foundry (PCF), rebuilding UI/UX from Figma designs, implementing CMS-driven multi-language label keys, writing unit tests, and resolving code smells/bugs via SonarQube.',
      ],
      tags: ['PCF Migration', 'Figma UI/UX', 'Multi-Language CMS', 'Unit Testing', 'SonarQube'],
    },
    {
      id: 'winit',
      company: 'WiniT Software Pvt Ltd',
      role: 'Software Engineer',
      employmentType: 'Full-time',
      period: 'Feb 2021 – Jul 2021',
      location: 'Hyderabad, Telangana, India · Remote',
      highlights: [
        'Contributed across presentation and business logic layers of an ASP.NET 3-tier architecture project, performed functional testing, and adhered to QMS practices.',
      ],
      tags: ['ASP.NET', '3-Tier Architecture', 'QMS', 'Testing'],
    },
    {
      id: 'dreamline',
      company: 'Dreamline Technologies',
      role: 'Dotnet Developer',
      employmentType: 'Full-time',
      period: 'Sep 2018 – Jan 2021',
      location: 'Patna, Bihar, India · On-site',
      projectNote: 'Projects: ICDS Bihar MIS (38 districts), Bihar Fisheries Department MIS (Government of Bihar)',
      highlights: [
        'Built secure modules in ASP.NET 4.5, ASP.NET MVC, .NET Core, and C#; worked on the CMMI Implementation Team; served as Master Trainer for PMMVY Scheme and Poshahar DBT Payment Process Flow rollouts.',
      ],
      tags: ['ASP.NET 4.5', 'ASP.NET MVC', '.NET Core', '38 Districts MIS', 'CMMI', 'Master Trainer'],
    },
    {
      id: 'linking-india',
      company: 'Linking India',
      role: 'Dotnet Developer',
      employmentType: 'Full-time',
      period: 'Sep 2017 – Aug 2018',
      location: 'Patna, Bihar, India · On-site',
      projectNote: 'Project: CRM Application for Call Center',
      highlights: [
        'Built an in-house CRM system (.NET, HTML, Bootstrap, jQuery, MS SQL) with dynamic dashboards, gathered client requirements, provided end-user support, and implemented SEO strategies.',
      ],
      tags: ['.NET', 'MS SQL', 'Bootstrap', 'jQuery', 'CRM', 'SEO'],
    },
  ] as ExperienceItem[],

  awards: [
    {
      id: 'best-consultant',
      title: 'Best Consultant / Technical Expert Award',
      issuer: 'Wipro',
      date: 'Aug 2026',
      description:
        'Recognized for ownership, technical expertise, and people leadership managing day-to-day operations across three applications in parallel and serving as primary escalation point as Team Lead.',
    },
    {
      id: 'habit-flagbearer',
      title: 'Habit Flagbearer – Building Trust',
      issuer: 'Wipro',
      description:
        'Recognized for dedication and consistent contributions toward the Pratt & Whitney (PW) project’s success.',
    },
  ] as AwardItem[],

  certifications: [
    {
      id: 'ho-webapi-l3',
      title: 'HO-ASP.Net-WebApi-L3 – Certificate of Achievement',
      issuer: 'Wipro',
      date: 'Apr 2026',
      description: 'Level 3 technical proficiency in ASP.NET Web API.',
    },
    {
      id: 'tca-webapi-l3',
      title: 'TCA-ASP.Net-WebApi-L3 – Certificate of Achievement',
      issuer: 'Wipro',
      date: 'Feb 2026',
      description: 'Level 3 technical proficiency in ASP.NET Web API.',
    },
    {
      id: 'copilot-l3',
      title: 'GitHub Copilot – L3 Certification',
      issuer: 'Wipro',
      description: 'Advanced AI-assisted software engineering and development workflows.',
    },
    {
      id: 'ai-academy',
      title: 'AI Academy | Fundamentals of AI Governance & Generative AI & Python Programming Bootcamp',
      issuer: 'Wipro',
      description: 'AI Governance, Generative AI fundamentals, and Python programming.',
    },
  ] as CertificationItem[],

  skillCategories: [
    {
      title: 'Microsoft & Backend',
      accent: 'indigo',
      skills: [
        'C#',
        '.NET / .NET Core',
        '.NET 8 / .NET 10',
        'ASP.NET MVC & 4.5',
        'ASP.NET Web API',
        'WPF',
        'SharePoint 2016 Modernization',
        'Pivotal Cloud Foundry (PCF)',
        'SonarQube',
      ],
    },
    {
      title: 'Databases',
      accent: 'emerald',
      skills: ['Microsoft SQL Server', 'Stored Procedures', 'Database Design', 'SQLite'],
    },
    {
      title: 'AI-Augmented Engineering',
      accent: 'amber',
      skills: [
        'LangGraph',
        'Multi-Agent Systems',
        'RAG Pipelines',
        'Local LLMs (Ollama / Qwen2.5-Coder / Nomic Embed)',
        'Roslyn Static Analysis',
        'GitHub Copilot',
        'Claude',
        'Codex',
      ],
    },
    {
      title: 'Frontend & Leadership',
      accent: 'coral',
      skills: [
        'Angular',
        'React',
        'TypeScript',
        'JavaScript',
        'Bootstrap / jQuery / HTML5 / CSS3',
        'Technical Leadership',
        'Solution Design',
        'Code Reviews',
        'Client Coordination',
      ],
    },
  ] as SkillCategory[],

  education: [
    {
      id: 'magadh-university',
      institution: 'Magadh University',
      degree: 'Bachelor of Technology (B.Tech.), Computer Science',
      period: 'Aug 2012 – Aug 2016',
    },
    {
      id: 'loyola-patna',
      institution: 'Loyola High School, Patna',
      degree: '10th Standard',
      period: '1999 – 2009',
    },
  ] as EducationItem[],

  languages: [
    { name: 'English', level: 'Full professional proficiency' },
    { name: 'Hindi', level: 'Native or bilingual proficiency' },
  ],
};
