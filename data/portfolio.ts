export const siteUrl = "https://www.guruvishal.com";

export const profile = {
  name: "Guru Vishal",
  shortName: "Vishal",
  roles: [
    "Cybersecurity Engineer",
    "Threat Intelligence Analyst",
    "Security Researcher",
    "Secure Software Developer",
  ],
  /** Public copy of the resume, without the phone number. */
  resume: "/guru-vishal-resume.pdf",
  location: "Chennai, India",
  email: "gprsguru1777@gmail.com",
  tagline:
    "Tracking ransomware groups and threat actors, turning raw intelligence into actionable guidance, and building the secure software and automation that make it scale.",
  heroLeadHighlight: "Cybersecurity Engineer",
  heroLeadHighlight2: "Threat Intelligence Analyst",
  currentlyWorkingOn: "CONTEXTA",
  socials: {
    github: "https://github.com/guruvishal1005",
    linkedin: "https://www.linkedin.com/in/guruvishal-sr/",
    x: "https://x.com/guruvishalsr",
    instagram: "https://www.instagram.com/guru.vishal10/",
  },
};

export const quote = {
  text: "Security is not a product, but a process.",
  author: "Bruce Schneier",
};

export const aboutParagraphs = [
  "Cybersecurity engineer focused on threat intelligence: dark web monitoring, OSINT, IOC and CVE analysis, and profiling the tactics and infrastructure of ransomware groups.",
  "I back the research with engineering, building CTI collectors, IOC enrichment pipelines and AI-driven SOC tooling, and I ship secure full-stack software end to end.",
  "1st place at the CyberShield 2026 Hackathon (MeitY), 2× national-level hackathon winner, and top 10% globally on LeetCode.",
];

export const aboutIntro =
  "I'm pursuing a B.E. in Computer Science and Engineering (Cyber Security) at Chennai Institute of Technology (2024 to 2028, CGPA 8.69). At CyberXTron Technologies I track ransomware groups and write threat reports, advisories and research blogs, and I build the tools that collect and enrich the intelligence behind them.";

export const interests = [
  "Cyber Threat Intelligence",
  "Ransomware & Threat Actor Research",
  "Dark Web & OSINT Investigations",
  "Vulnerability & CVE Analysis",
  "Digital Forensics & Incident Response",
  "Security Automation & Detection Engineering",
  "Secure Software Development",
  "AI for Security Operations",
];

export type Experience = {
  role: string;
  company: string;
  /** Optional, e.g. "Jun 2025 – Aug 2025". Shown on the timeline when set. */
  period?: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "Cybersecurity Engineer Intern",
    company: "CyberXTron Technologies, Chennai",
    period: "Nov 2025 – Present",
    points: [
      "Tracked 15+ ransomware groups and threat actors through dark web monitoring, OSINT and IOC analysis, profiling their tactics, targets and infrastructure to support proactive threat detection.",
      "Authored 50+ technical threat reports, advisories and research blogs on ransomware campaigns, attack techniques and critical vulnerabilities, turning raw intelligence into actionable guidance for security teams.",
      "Engineered Python-based CTI collectors and an artifact-classification pipeline that passively harvest underground forum and paste-site data, extract IOCs and stream them through RabbitMQ queues with full provenance.",
      "Automated validation of thousands of IOCs against threat-intelligence reputation APIs and built a Playwright-driven enrichment service that syncs alert sources and evidence into Elasticsearch, replacing manual analyst lookups.",
    ],
  },
  {
    role: "Full Stack Developer Intern",
    company: "Universiti Sains Islam Malaysia (USIM), Malaysia",
    period: "Jan 2026 – Jul 2026",
    points: [
      "Led a 4-member engineering team through the design, development and delivery of a production application shipped to university and industry stakeholders, owning architecture and delivery end to end.",
      "Designed and deployed scalable full-stack applications and RESTful APIs, implementing CI/CD pipelines and automated workflows to deliver secure, reliable and maintainable software.",
    ],
  },
];

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlights: string[];
  featured?: boolean;
  links: { label: string; href: string; variant?: "primary" | "ghost" }[];
};

export const projects: Project[] = [
  {
    title: "CONTEXTA",
    subtitle:
      "Autonomous Context-Aware Threat Intelligence & Business Risk Platform",
    description:
      "An AI-driven SOC platform where an orchestrator coordinates 5 specialized LLM agents (intel, analysis, forensics, business, response), ingesting live CISA KEV and NVD CVE feeds and automating playbook-driven incident response.",
    tags: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Gemini", "NetworkX"],
    highlights: [
      "Multi-agent threat analysis across intel, forensics and response",
      "Live CISA KEV and NVD CVE ingestion",
      "Business-Weighted Vulnerability Scoring (BWVS) beyond CVSS",
      "Digital twin attack path simulation",
      "Blockchain audit ledger for forensic traceability",
    ],
    featured: true,
    links: [
      { label: "GitHub", href: "https://github.com/guruvishal1005/Contexta", variant: "primary" },
    ],
  },
  {
    title: "CYBERTRACE",
    subtitle: "AI-Assisted Digital Evidence Management & Forensic Investigation Platform",
    description:
      "A full-lifecycle forensic platform covering evidence acquisition, encrypted storage, explainable IOC correlation, timeline reconstruction and signed forensic reports.",
    tags: ["FastAPI", "React", "TypeScript", "PostgreSQL", "Docker"],
    highlights: [
      "AES-256-GCM encrypted evidence storage",
      "SHA-256 hash-chained, append-only chain of custody",
      "Explainable IOC correlation and timeline reconstruction",
      "Ed25519-signed forensic reports",
      "RBAC with row-level scoping, Argon2id and rate-limited login",
    ],
    featured: true,
    links: [
      {
        label: "GitHub",
        href: "https://github.com/guruvishal1005/AI-Powered-DEMS",
        variant: "primary",
      },
    ],
  },
  {
    title: "CyberScan 1005",
    subtitle: "Multithreaded network port scanner",
    description:
      "A multithreaded network port scanner with banner grabbing, service detection and basic vulnerability checks.",
    tags: ["Python", "Socket Programming", "Networking"],
    highlights: [
      "Concurrent scanning engine",
      "Banner grabbing and service detection",
      "Basic vulnerability checks",
      "CIDR network support",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/guruvishal1005/CyberScan-1005",
        variant: "primary",
      },
    ],
  },
  {
    title: "Lendora AI",
    subtitle: "AI-Powered Decentralized Lending Protocol",
    description:
      "A DeFi lending protocol where autonomous CrewAI agents (Llama 3) negotiate loan terms in real time, with privacy-preserving credit scoring via zero-knowledge proofs and Solidity contracts settling on Ethereum Layer-2.",
    tags: ["Solidity", "Circom", "CrewAI", "FastAPI", "React"],
    highlights: [
      "Autonomous AI loan negotiation agents",
      "Zero-knowledge credit scoring (Circom, SnarkJS)",
      "Ethereum Layer-2 settlement",
      "Privacy-preserving financial verification",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/guruvishal1005/Lendora-AI",
        variant: "primary",
      },
    ],
  },
  {
    title: "College Attendance System",
    subtitle: "Smart, secure attendance management",
    description:
      "A smart attendance platform using location verification, QR authentication and facial recognition for secure attendance management.",
    tags: ["MERN", "Face Recognition", "Geolocation"],
    highlights: [
      "Dynamic QR authentication",
      "Geolocation verification",
      "Face recognition integration",
      "Role-based access control",
    ],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/guruvishal1005/college-attendance",
        variant: "primary",
      },
    ],
  },
];

export type SkillGroup = {
  title: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Threat Intelligence",
    items: [
      "Ransomware & Threat Actor Tracking",
      "Dark Web Monitoring",
      "OSINT",
      "IOC Analysis & Enrichment",
      "CVE Analysis",
      "Threat Reports & Advisories",
    ],
  },
  {
    title: "Security Operations",
    items: [
      "Penetration Testing",
      "Digital Forensics",
      "Vulnerability Assessment",
      "Incident Response",
      "Elasticsearch",
    ],
  },
  {
    title: "Security Automation",
    items: ["Python", "CTI Collectors", "RabbitMQ", "Playwright", "REST APIs"],
  },
  {
    title: "Languages",
    items: ["Python", "C++", "JavaScript", "TypeScript", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    items: [
      "LLMs",
      "Agentic AI",
      "Multi-Agent Orchestration",
      "NLP",
      "RAG",
    ],
  },
  {
    title: "Secure Development",
    items: [
      "FastAPI",
      "React.js",
      "Next.js",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Databases",
    items: ["PostgreSQL", "MongoDB", "Elasticsearch"],
  },
  {
    title: "DevOps & Tools",
    items: ["Docker", "Linux", "Git", "GitHub Actions", "CI/CD", "Postman"],
  },
  {
    title: "Blockchain & Web3",
    items: ["Solidity", "Ethereum", "Smart Contracts", "Hardhat", "IPFS", "ZKP"],
  },
];

export type Achievement = { icon: "trophy" | "code" | "rocket"; text: string };

export const achievements: Achievement[] = [
  {
    icon: "trophy",
    text: "1st Place, CyberShield 2026 Hackathon, organized by MeitY, Government of India",
  },
  { icon: "trophy", text: "2× National-Level Hackathon Winner" },
  { icon: "rocket", text: "50+ threat reports, advisories and research blogs published" },
  { icon: "code", text: "Top 10% globally on LeetCode" },
];

export type Certificate = { name: string; issuer: string };

export const certificates: Certificate[] = [
  { name: "CyberOps Associate", issuer: "Cisco" },
  { name: "Google Cybersecurity Professional Certificate", issuer: "Google (Coursera)" },
  { name: "Introduction to Networks", issuer: "Cisco" },
  { name: "Introduction to Cybersecurity", issuer: "Cisco" },
  { name: "MongoDB Basics for Students", issuer: "MongoDB" },
];

export const personalStatement =
  "I enjoy hunting down how threat actors operate and building the tooling that turns that research into defense. I'm open to roles and collaborations in threat intelligence, security research and security engineering.";
