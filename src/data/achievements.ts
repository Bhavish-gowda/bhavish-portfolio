import { JourneyMilestone } from "@/types";

// ─── Achievement ──────────────────────────────────────────────
export interface Achievement {
  id: string;
  title: string;
  organization: string;
  badge: string;
  description: string;
  highlights: string[];
  icon: string;
  isHackathon?: boolean;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "code-carnage-2",
    title: "2nd Place — CODE CARNAGE 2.0",
    organization: "National Hackathon",
    badge: "2nd Place",
    description:
      "Secured 2nd Place at CODE CARNAGE 2.0 National Hackathon competing against top engineering teams across AI, full-stack, and systems engineering tracks.",
    highlights: [
      "National Level Hackathon Podium Winner",
      "Rapid prototyping, high-impact execution under pressure",
    ],
    icon: "Trophy",
    isHackathon: true,
  },
  {
    id: "build-for-bengaluru",
    title: "3rd Place — Build for Bengaluru 2.0",
    organization: "Among 100 Teams",
    badge: "3rd Place · 100 Teams",
    description:
      "Achieved 3rd Place among 100+ competing tech teams in Build for Bengaluru 2.0, building scalable real-world urban technology solutions.",
    highlights: [
      "Top 3 rank out of 100 competing teams",
      "Recognized for technical depth, UI polish, and backend design",
    ],
    icon: "Award",
    isHackathon: true,
  },
  {
    id: "incseption-organizer",
    title: "Core Organizing Team — InCSEption 2.0",
    organization: "BMSIT Computer Science Department",
    badge: "Leadership",
    description:
      "Served as a Core Organizing Team Member for InCSEption 2.0, directing technical operations, event logistics, and student engagement.",
    highlights: [
      "Technical event organization & student leadership",
      "Large-scale coordination across cross-functional teams",
    ],
    icon: "Users",
    isHackathon: false,
  },
  {
    id: "os-code-club",
    title: "Technical Team Member — OS Code Club",
    organization: "BMS Institute of Technology & Management",
    badge: "Technical Club",
    description:
      "Active technical team member contributing to coding sessions, open-source workshops, and technical skill development initiatives.",
    highlights: [
      "Active involvement in technical coding club activities",
      "Peer mentoring in C++, DSA, and modern application development",
    ],
    icon: "Code2",
    isHackathon: false,
  },
  {
    id: "leetcode-mastery",
    title: "300+ LeetCode Problems & 2 Badges",
    organization: "LeetCode Competitive Platform",
    badge: "300+ Solved",
    description:
      "Consistent problem solver with 300+ algorithmic problems solved across Data Structures, Algorithms, Dynamic Programming, and Graph Traversals.",
    highlights: [
      "Earned 2 official LeetCode achievement badges",
      "Strong problem-solving discipline and algorithmic foundation",
    ],
    icon: "Brain",
    isHackathon: false,
  },
];

// ─── LeetCode ─────────────────────────────────────────────────
export const LEETCODE_STATS = {
  totalSolved: 300,
  badges: 2,
  profileUrl: "https://leetcode.com/u/BHSVISH/",
  handle: "BHSVISH",
};

// ─── Developer Toolkit ────────────────────────────────────────
export const TOOLKIT_DATA = [
  {
    category: "Development",
    tools: [
      { name: "VS Code", icon: "Code" },
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "Postman", icon: "Send" },
    ],
  },
  {
    category: "AI",
    tools: [
      { name: "Ollama", icon: "Cpu" },
      { name: "Gemini", icon: "Sparkles" },
      { name: "LangChain", icon: "Link" },
    ],
  },
  {
    category: "Backend",
    tools: [
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Zap" },
    ],
  },
  {
    category: "Database",
    tools: [
      { name: "MySQL", icon: "Database" },
      { name: "Firebase", icon: "Flame" },
    ],
  },
  {
    category: "Web Development / Mobile",
    tools: [
      { name: "HTML", icon: "FileCode" },
      { name: "CSS", icon: "Layout" },
      { name: "JavaScript", icon: "Code" },
      { name: "React", icon: "Code2" },
      { name: "Flutter", icon: "Smartphone" },
    ],
  },
];

// ─── Journey Timeline ─────────────────────────────────────────
export const JOURNEY: JourneyMilestone[] = [
  {
    year: "2024",
    title: "Started Bachelor of Engineering",
    subtitle: "Computer Science & Engineering — BMS Institute of Technology",
    description:
      "Initiated undergraduate computer science degree, focusing on core fundamentals, Data Structures & Algorithms, C++, and Object-Oriented System Design.",
    type: "education",
  },
  {
    year: "2024",
    title: "Software & Mobile Development",
    subtitle: "Flutter & Firebase Architecture",
    description:
      "Expanded into cross-platform mobile engineering. Built AgroShare and Visitor Management System (VMS) with real-time Firebase backend and FCM push workflows.",
    type: "project",
  },
  {
    year: "2024 – 2025",
    title: "Full-Stack Web Systems & DBMS",
    subtitle: "React.js, Node.js, Express & MySQL",
    description:
      "Architected the ICC Cricket Management System full-stack platform, writing relational MySQL schemas, RESTful Express APIs, and responsive React dashboards.",
    type: "project",
  },
  {
    year: "2025",
    title: "AI / RAG Engineering & Systems",
    subtitle: "C++ Vector Engine & Mobile AI Learning",
    description:
      "Engineered Nexora AI personalized mobile learning platform with RAG & Gemini API, and implemented EchoVault local C++ vector search assistant using Ollama, HNSW, and KD-Tree.",
    type: "project",
  },
  {
    year: "2025",
    title: "Hackathon Podiums & Recognition",
    subtitle: "CODE CARNAGE 2.0 & Build for Bengaluru 2.0",
    description:
      "Secured 2nd Place in CODE CARNAGE 2.0 National Hackathon and 3rd Place out of 100 teams in Build for Bengaluru 2.0.",
    type: "achievement",
  },
  {
    year: "2026",
    title: "DSA Mastery & Leadership",
    subtitle: "300+ Solved, 2 Badges & Core Team Roles",
    description:
      "Achieved 300+ solved problems on LeetCode with 2 badges. Core Organizing Member for InCSEption 2.0 and Technical Team Member for OS Code Club.",
    type: "milestone",
  },
];

// ─── GitHub Repos ─────────────────────────────────────────────
export const GITHUB_REPOS = [
  {
    name: "EchoVault",
    description:
      "A local AI-powered knowledge assistant built around C++ vector search, Ollama, HNSW, and KD-Tree offline retrieval.",
    technology: "C++ / RAG / Ollama / HNSW",
    url: "https://github.com/Bhavish-gowda/EchoVault",
  },
  {
    name: "AgroShare",
    description:
      "Location-based agricultural equipment sharing platform enabling farmers to rent and share equipment efficiently.",
    technology: "Flutter / Firebase",
    url: "https://github.com/Bhavish-gowda/Agro-Share",
  },
  {
    name: "VMS",
    description:
      "Production-ready visitor management application for residential communities — QR authentication, FCM push approvals, and role-based access.",
    technology: "Flutter / Firebase / FCM",
    url: "https://github.com/Bhavish-gowda/VMS",
  },
  {
    name: "ICC Cricket Management System",
    description:
      "Full-stack cricket management web application for managing players, teams, matches, schedules, and tournament analytics.",
    technology: "React.js / Node.js / Express / MySQL",
    url: "https://github.com/Bhavish-gowda/icc_management_system",
  },
  {
    name: "One Card One Nation",
    description:
      "Unified national digital identity card platform simplifying citizen verification and card consolidation.",
    technology: "Full-Stack / Identity Portal",
    url: "https://github.com/Bhavish-gowda/one-card",
  },
];
