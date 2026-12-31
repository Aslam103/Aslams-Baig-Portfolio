export type CourseCategory = "core" | "specialization" | "modular";

export interface Course {
  id: string;
  name: string;
  category: CourseCategory;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  keyTopics: string[];
}

export const courses: Course[] = [
  {
    id: "icfai",
    name: "Computer Foundation with AI (ICFAI)",
    category: "core",
    duration: "12 weeks",
    level: "Beginner",
    keyTopics: ["Computer fundamentals", "Office productivity", "Intro to AI tools", "Digital workflows", "Practical labs"]
  },
  {
    id: "fame",
    name: "Financial Analysis and Management (FAME)",
    category: "core",
    duration: "16 weeks",
    level: "Intermediate",
    keyTopics: ["Financial statements", "Ratio analysis", "Tally + FOCUS 9", "Reconciliation", "Business reporting"]
  },
  {
    id: "data-analytics",
    name: "Data Analytics",
    category: "core",
    duration: "14 weeks",
    level: "Intermediate",
    keyTopics: ["Excel for analytics", "SQL basics", "Power BI dashboards", "Storytelling with data", "Cohort project"]
  },
  {
    id: "full-stack",
    name: "Full Stack Java / MERN",
    category: "core",
    duration: "20 weeks",
    level: "Advanced",
    keyTopics: ["Java + OOP", "Spring fundamentals", "React + Node", "REST APIs", "Deployment"]
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing",
    category: "specialization",
    duration: "10 weeks",
    level: "Intermediate",
    keyTopics: ["SEO/SEM", "Social Media", "Digital Literacy", "Campaigns"]
  },
  {
    id: "graphic-design",
    name: "Graphic Design",
    category: "specialization",
    duration: "8 weeks",
    level: "Beginner",
    keyTopics: ["Design principles", "Photoshop", "Illustrator", "Asset creation"]
  },
  {
    id: "adv-finance",
    name: "Advanced Finance",
    category: "specialization",
    duration: "12 weeks",
    level: "Advanced",
    keyTopics: ["Complex modeling", "Auditing", "Advanced reconciliation", "Financial strategy"]
  },
  {
    id: "power-bi",
    name: "Power BI",
    category: "modular",
    duration: "4 weeks",
    level: "Intermediate",
    keyTopics: ["Data modeling", "DAX essentials", "Interactive dashboards", "Publishing & sharing"]
  },
  {
    id: "frontend",
    name: "Frontend Development",
    category: "modular",
    duration: "6 weeks",
    level: "Beginner",
    keyTopics: ["HTML/CSS basics", "JavaScript fundamentals", "Responsive design", "UI components"]
  },
  {
    id: "vibe",
    name: "Visual Identity and Branding (VIBE)",
    category: "modular",
    duration: "4 weeks",
    level: "Beginner",
    keyTopics: ["Brand foundations", "Color & type systems", "Logo & identity", "Asset kit delivery"]
  }
];