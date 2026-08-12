import { SkillCategory } from "@/types";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C++", level: "Expert", highlight: true, iconName: "Cpu" },
      { name: "C", level: "Advanced", iconName: "Code" },
      { name: "Python", level: "Intermediate", highlight: true, iconName: "Terminal" },
      { name: "Dart", level: "Advanced", highlight: true, iconName: "Smartphone" },
      { name: "SQL", level: "Advanced", iconName: "Database" },
    ],
  },
  {
    title: "Web Technologies",
    skills: [
      { name: "React.js", level: "Expert", highlight: true, iconName: "Atom" },
      { name: "JavaScript", level: "Expert", highlight: true, iconName: "FileCode" },
      { name: "HTML5 / CSS3", level: "Expert", iconName: "Layout" },
      { name: "Node.js", level: "Intermediate", iconName: "Server" },
    ],
  },
  {
    title: "Mobile & Backend",
    skills: [
      { name: "Flutter", level: "Expert", highlight: true, iconName: "Smartphone" },
      { name: "Firebase", level: "Advanced", highlight: true, iconName: "Flame" },
    ],
  },
  {
    title: "AI & ML Frameworks",
    skills: [
      { name: "RAG Architecture", level: "Advanced", highlight: true, iconName: "BrainCircuit" },
      { name: "LangChain", level: "Advanced", highlight: true, iconName: "Link" },
      { name: "Ollama", level: "Advanced", iconName: "Bot" },
      { name: "Gemini API", level: "Advanced", highlight: true, iconName: "Sparkles" },
    ],
  },
  {
    title: "Databases & Developer Tools",
    skills: [
      { name: "MySQL", level: "Advanced", iconName: "Database" },
      { name: "Git & GitHub", level: "Expert", highlight: true, iconName: "GitBranch" },
      { name: "Postman", level: "Advanced", iconName: "Send" },
    ],
  },
  {
    title: "Core Computer Science",
    skills: [
      { name: "Data Structures & Algorithms", level: "Expert", highlight: true, iconName: "Binary" },
      { name: "Object-Oriented Programming (OOP)", level: "Expert", highlight: true, iconName: "Box" },
      { name: "Database Management Systems (DBMS)", level: "Advanced", iconName: "Layers" },
      { name: "Operating Systems", level: "Advanced", iconName: "HardDrive" },
    ],
  },
];
