export type ProjectCategory =
  | "AI & Automation"
  | "Database & Systems"
  | "Full-Stack"
  | "Mobile & Labs";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  category: ProjectCategory;
  description: string;
  highlights: string[];
  stack: string[];
  /** Optional GitHub repo name (e.g. "SM-MERN") to hydrate live star/fork counts */
  githubRepo?: string;
  liveUrl?: string;
  repoUrl?: string;
  /** Shown when a work project is internal/private */
  internalLabel?: string;
  accent: string;
  surfaceTint: string;
  pixelMotif: "spark" | "terminal" | "grid" | "orb";
  featured?: boolean;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
  bullets: string[];
  tags: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  coursework: string[];
}

export interface CertificateItem {
  title: string;
  issuer: string;
}

export interface HackathonItem {
  name: string;
  venue: string;
  result: string;
}

export interface SkillGroup {
  label: string;
  code: string;
  items: string[];
}

export interface ProfileConfig {
  name: string;
  monogram: string;
  handle: string;
  role: string;
  location: string;
  timezone: string;
  availability: {
    open: boolean;
    label: string;
  };
  tagline: string;
  heroSummary: string;
  aiTools: string[];
  aboutHeadline: string;
  aboutBio: string[];
  email: string;
  siteUrl: string;
  /** Live GitHub username */
  githubUsername: string;
  /** Optional LeetCode username (swap in whenever ready or test live on the page) */
  leetcodeUsername: string;
  socials: {
    github: string;
    leetcode: string;
    linkedin: string;
    instagram: string;
  };
  currently: {
    building: string;
    exploring: string;
    aiStack: string;
    focus: string;
  };
  pillars: {
    index: string;
    title: string;
    description: string;
  }[];
  experience: ExperienceItem[];
  education: EducationItem;
  certificates: CertificateItem[];
  hackathons: HackathonItem[];
  skills: SkillGroup[];
  projects: ProjectItem[];
}

/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH — SHAUNAK SASTIKAR PORTFOLIO CONFIG
 * ============================================================================
 * Tip: Add your LeetCode handle to `leetcodeUsername` below (or via
 * NEXT_PUBLIC_LEETCODE_USERNAME in Vercel) whenever you want live LC stats.
 */
export const profile: ProfileConfig = {
  name: "Shaunak Sastikar",
  monogram: "SS",
  handle: "@Shaun-Sas",
  role: "Junior Software Engineer · Database Integration & AI Enthusiast",
  location: "Mumbai, India",
  timezone: "Asia/Kolkata",
  availability: {
    open: true,
    label: "Building data systems & AI tooling",
  },
  tagline: "Reliable database engineering meets AI-native developer workflows.",
  heroSummary:
    "Junior Software Engineer specializing in Database Integration, automated datapatch utilities, and AI-powered engineering pipelines — building custom MCP servers, agent skills, and clean full-stack tools with Claude, Antigravity, and Codex.",
  aiTools: ["Claude", "Antigravity", "Codex (ChatGPT)", "MCP Servers", "Agent Skills"],
  aboutHeadline:
    "Engineering dependable database pipelines and AI-accelerated developer workflows.",
  aboutBio: [
    "I'm Shaunak Sastikar, a Junior Software Engineer working in Database Integration and an avid AI enthusiast. Day-to-day, I build automation that bridges complex customer databases with fast, reliable production engineering — from metadata discrepancy analyzers to automated hotfix generators.",
    "I'm deeply excited about practical agentic engineering. Using Claude, Antigravity, and Codex (ChatGPT), I design custom agent skills, MCP servers, and Jira-integrated pipelines that pull requirements, enhancements, bugs, and subtasks directly into developer workflows.",
    "With a B.E. in Electronics and Computer Science (CGPA 8.5/10), strong foundations in Python, SQL/PostgreSQL, AWS, and modern web tech, I enjoy turning messy operational bottlenecks into clean, fast tools.",
  ],
  email: "shaunak.sastikar@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://shaunaksastikar.dev",
  githubUsername: process.env.NEXT_PUBLIC_GITHUB_USERNAME || "Shaun-Sas",
  leetcodeUsername:
    process.env.NEXT_PUBLIC_LEETCODE_USERNAME || "your-leetcode-username",
  socials: {
    github: "https://github.com/Shaun-Sas",
    leetcode: "https://leetcode.com/",
    linkedin: "https://www.linkedin.com/in/shaunak-sastikar-29a746261/",
    instagram: "https://www.instagram.com/sssastikar/",
  },
  currently: {
    building: "DI Utility automation & Jira-connected MCP agent pipelines",
    exploring: "Agentic workflows, structured tool calling & database diagnostics",
    aiStack: "Claude, Antigravity & Codex (ChatGPT) in daily engineering",
    focus: "Fast incident resolution, clean datapatches & resilient systems",
  },
  pillars: [
    {
      index: "01",
      title: "AI-Native Engineering",
      description:
        "Designing custom MCP servers, reusable agent skills, and Jira pipelines using Claude, Antigravity, and Codex to eliminate repetitive engineering friction.",
    },
    {
      index: "02",
      title: "Database Precision",
      description:
        "Diagnosing metadata discrepancies and shipping safe, verifiable datapatches and hotfixes that protect customer data integrity at scale.",
    },
    {
      index: "03",
      title: "Speed with Ownership",
      description:
        "Delivering critical support tickets, bug fixes, and enhancements quickly while keeping codebases readable, tested, and easy to extend.",
    },
  ],
  experience: [
    {
      period: "June 2025 — Present",
      role: "Junior Software Engineer (Database Integration)",
      company: "Database Integration Engineering",
      location: "Mumbai, India",
      summary:
        "Building internal database automation utilities, AI-assisted Jira developer pipelines, and delivering rapid resolutions for production customer issues.",
      bullets: [
        "Created custom agent skills, MCP servers, and automated pipelines to fetch requirements, coding enhancements, bugs, and subtasks directly from Jira.",
        "Resolved multiple production bugs and feature enhancements, consistently delivering critical support tickets with fast turnaround.",
        "Developed DI Utility from scratch to automatically analyze metadata discrepancies in customer data and generate ready-to-apply datapatches and hotfixes.",
      ],
      tags: [
        "Database Integration",
        "MCP Servers",
        "Agent Skills",
        "Jira Pipelines",
        "SQL / PostgreSQL",
        "Claude · Antigravity · Codex",
      ],
    },
  ],
  education: {
    institution: "Shree L. R. Tiwari College of Engineering",
    degree: "Bachelor of Engineering — Major in Electronics and Computer Science",
    period: "Graduated June 2025",
    gpa: "8.5 / 10",
    coursework: [
      "Data Analysis",
      "Software Engineering",
      "Operating Systems",
      "Algorithms",
      "Artificial Intelligence",
      "Computer Networks",
      "Web Technologies",
      "Robotics",
      "Computer Organization & Architecture",
    ],
  },
  certificates: [
    {
      title: "AWS Academy Cloud Foundations",
      issuer: "Amazon Web Services (AWS)",
    },
    {
      title: "Web Dev Bootcamp",
      issuer: "Udemy",
    },
    {
      title: "Python DSA",
      issuer: "Udemy",
    },
  ],
  hackathons: [
    {
      name: "KNOWCODE'24",
      venue: "KJSIT",
      result: "Top 10 Teams out of 30",
    },
    {
      name: "TECHNOVANZA",
      venue: "VJTI",
      result: "Participated",
    },
  ],
  skills: [
    {
      label: "Languages",
      code: "LNG.01",
      items: ["Python", "JavaScript", "HTML / CSS", "Dart", "C / C++", "Java"],
    },
    {
      label: "Databases & DI",
      code: "DB.02",
      items: [
        "SQL",
        "PostgreSQL",
        "MongoDB",
        "Firebase",
        "Metadata Diagnostics",
        "Datapatch & Hotfix Automation",
      ],
    },
    {
      label: "AI Tooling & Cloud",
      code: "AI.03",
      items: [
        "Claude",
        "Antigravity",
        "Codex (ChatGPT)",
        "MCP Servers & Skills",
        "Jira Automation Pipelines",
        "Amazon Web Services (AWS)",
      ],
    },
    {
      label: "Soft Skills & Craft",
      code: "CORE.04",
      items: [
        "Collaboration",
        "Communication",
        "Teamwork",
        "Adaptability & Flexibility",
        "Rapid Incident Triage",
        "Hardworking Ownership",
      ],
    },
  ],
  projects: [
    {
      id: "di-utility",
      slug: "di-utility",
      title: "DI Utility",
      subtitle: "Automated Metadata Discrepancy & Hotfix Engine",
      year: "2025–26",
      category: "Database & Systems",
      description:
        "Built from scratch to inspect customer database metadata, pinpoint schema and data discrepancies automatically, and generate safe, ready-to-apply datapatches and hotfixes.",
      highlights: [
        "Eliminates manual cross-checking across customer metadata tables with automated discrepancy detection",
        "Generates deterministic datapatch scripts and hotfix bundles for faster production ticket resolution",
        "Dramatically reduces turnaround time on critical database integration support incidents",
      ],
      stack: ["SQL", "PostgreSQL", "Python", "Metadata Analysis", "Automation"],
      internalLabel: "Production Engineering Tool",
      accent: "#D94E2A",
      surfaceTint: "rgba(217, 78, 42, 0.08)",
      pixelMotif: "terminal",
      featured: true,
    },
    {
      id: "jira-mcp-pipeline",
      slug: "jira-mcp-pipeline",
      title: "Jira MCP & Agent Pipeline",
      subtitle: "AI Skills & Context Bridge for Engineering Tickets",
      year: "2025–26",
      category: "AI & Automation",
      description:
        "Custom Model Context Protocol (MCP) servers, reusable AI agent skills, and structured pipelines that fetch requirements, coding enhancements, bugs, and subtasks directly from Jira.",
      highlights: [
        "Streams structured Jira issue context, acceptance criteria, and subtasks straight into AI coding sessions",
        "Built for seamless daily use across Claude, Antigravity, and Codex (ChatGPT) workflows",
        "Accelerates triage, root-cause investigation, and enhancement delivery across engineering sprints",
      ],
      stack: ["MCP", "Agent Skills", "Jira API", "Claude", "Antigravity", "Codex"],
      internalLabel: "Internal AI Workflow",
      accent: "#2563EB",
      surfaceTint: "rgba(37, 99, 235, 0.08)",
      pixelMotif: "spark",
      featured: true,
    },
    {
      id: "learn-ai",
      slug: "learn-ai",
      title: "Learn AI Lab",
      subtitle: "Applied Machine Learning & AI Notebooks",
      year: "2024",
      category: "AI & Automation",
      description:
        "An open hands-on repository documenting experiments, model explorations, and practical AI concepts implemented in structured Jupyter Notebooks.",
      highlights: [
        "Covers foundational AI concepts, data preprocessing, and iterative model experimentation",
        "Clean, reproducible Python notebook workflows built for continuous learning and prototyping",
        "Publicly tracked on GitHub alongside ongoing AI agent explorations",
      ],
      stack: ["Python", "Jupyter Notebook", "Machine Learning", "Data Analysis"],
      githubRepo: "Learn_aI",
      repoUrl: "https://github.com/Shaun-Sas/Learn_aI",
      accent: "#16A34A",
      surfaceTint: "rgba(22, 163, 74, 0.08)",
      pixelMotif: "orb",
      featured: true,
    },
    {
      id: "sm-mern",
      slug: "sm-mern",
      title: "SM-MERN",
      subtitle: "Full-Stack Social Media Web App",
      year: "2024",
      category: "Full-Stack",
      description:
        "A full-stack JavaScript web platform built on the MERN architecture featuring RESTful API endpoints, MongoDB persistence, and interactive client views.",
      highlights: [
        "End-to-end JavaScript stack connecting React frontend views with Node/Express & MongoDB",
        "Structured API routes for user content, state updates, and clean data modeling",
        "Open-source repository showcasing full-stack web fundamentals",
      ],
      stack: ["MongoDB", "Express", "React", "Node.js", "JavaScript"],
      githubRepo: "SM-MERN",
      repoUrl: "https://github.com/Shaun-Sas/SM-MERN",
      accent: "#D97706",
      surfaceTint: "rgba(217, 119, 6, 0.08)",
      pixelMotif: "grid",
      featured: true,
    },
    {
      id: "food-calorie-flask",
      slug: "food-calorie-flask",
      title: "Food Calorie Flask",
      subtitle: "Lightweight Nutrition & Calorie Web App",
      year: "2024",
      category: "Full-Stack",
      description:
        "A Python Flask web application designed to help track meals and estimate food calorie intake through a fast, minimalist server-rendered interface.",
      highlights: [
        "Clean Python Flask routing and backend logic for food and calorie lookup",
        "Focused, distraction-free UI built for quick daily logging",
        "Easy to extend with computer-vision or LLM nutrition parsing pipelines",
      ],
      stack: ["Python", "Flask", "HTML / CSS", "Web Tech"],
      githubRepo: "food-calorie-flask",
      repoUrl: "https://github.com/Shaun-Sas/food-calorie-flask",
      accent: "#0D9488",
      surfaceTint: "rgba(13, 148, 136, 0.08)",
      pixelMotif: "spark",
      featured: true,
    },
    {
      id: "flutter-flash-cards",
      slug: "flutter-flash-cards",
      title: "Flutter Flash Cards",
      subtitle: "Cross-Platform Study & Recall App",
      year: "2024",
      category: "Mobile & Labs",
      description:
        "A tactile Flutter & Dart mobile application built for active-recall flashcard studying with snappy card-flip transitions and clean deck organization.",
      highlights: [
        "Cross-platform Flutter codebase targeting smooth 60fps card animations",
        "Modular Dart widget structure for creating and reviewing study decks",
        "Built as part of hands-on mobile UI and state-management exploration",
      ],
      stack: ["Flutter", "Dart", "Mobile UI", "State Management"],
      githubRepo: "Flutter-flash-cards",
      repoUrl: "https://github.com/Shaun-Sas/Flutter-flash-cards",
      accent: "#7C3AED",
      surfaceTint: "rgba(124, 58, 237, 0.08)",
      pixelMotif: "grid",
      featured: true,
    },
  ],
};

export function isPlaceholderUsername(username: string): boolean {
  const normalized = username.trim().toLowerCase();
  return (
    !normalized ||
    normalized.startsWith("your-") ||
    normalized === "placeholder" ||
    normalized === "demo"
  );
}
