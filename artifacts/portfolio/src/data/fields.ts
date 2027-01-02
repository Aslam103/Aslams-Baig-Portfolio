import { BriefcaseBusiness, Cpu, GraduationCap, Lightbulb, type LucideIcon } from "lucide-react";

export type FieldId = "business" | "technology" | "people" | "ideas";

export interface Field {
  id: FieldId;
  word: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const fields: Field[] = [
  {
    id: "business",
    word: "Business",
    icon: BriefcaseBusiness,
    title: "Business and strategy",
    description:
      "Business coordination, operations, cross-functional projects, management systems and organisational problem-solving.",
  },
  {
    id: "technology",
    word: "Technology",
    icon: Cpu,
    title: "AI and technology",
    description:
      "Applied AI, automation, data analytics, software projects and the systems that hold them together.",
  },
  {
    id: "people",
    word: "People",
    icon: GraduationCap,
    title: "Education and people",
    description:
      "Teaching, mentoring, English coaching, overseas interview preparation, curriculum design and learner development.",
  },
  {
    id: "ideas",
    word: "Ideas",
    icon: Lightbulb,
    title: "Research and ideas",
    description:
      "History, philosophy, society and critical thinking, worked out in public on Apex Aslam and Pages of Impact.",
  },
];

export type WorkStatus = "Ongoing" | "Completed" | "Built";

export interface WorkItem {
  title: string;
  detail: string;
  fields: FieldId[];
  status: WorkStatus;
  href: string;
}

// Which fields each piece of work draws on. Status keeps finished, running and
// built-but-still-developing work apart; plans live in `plans` below.
export const work: WorkItem[] = [
  {
    title: "Capital Group coordination",
    detail: "Working across approximately 15 companies",
    fields: ["business", "technology", "people"],
    status: "Ongoing",
    href: "#now",
  },
  {
    title: "Office CRM for The Capital Group",
    detail: "Clients, visa cases, papers, tasks and reports",
    fields: ["business", "technology"],
    status: "Built",
    href: "#work",
  },
  {
    title: "Content and PDF manager for TWG",
    detail: "Made with Google Apps Script and HTML",
    fields: ["technology"],
    status: "Built",
    href: "#work",
  },
  {
    title: "Website pages for the group’s companies",
    detail: "Company pages on 1909.co.in",
    fields: ["business", "technology"],
    status: "Built",
    href: "#websites",
  },
  {
    title: "Resume Intelligence System",
    detail: "Turns résumés into reviewed, structured data",
    fields: ["business", "technology"],
    status: "Built",
    href: "#work",
  },
  {
    title: "Student support chatbot",
    detail: "Self-hosted on n8n and Docker",
    fields: ["technology", "people"],
    status: "Built",
    href: "#work",
  },
  {
    title: "Course programmes",
    detail: "From computer basics to data analytics",
    fields: ["business", "technology", "people"],
    status: "Built",
    href: "#teaching",
  },
  {
    title: "Data analytics training",
    detail: "Excel, Power BI and practice with real datasets",
    fields: ["business", "technology", "people"],
    status: "Built",
    href: "#teaching",
  },
  {
    title: "Full stack learning track",
    detail: "Java and MERN, from first build to deployment",
    fields: ["technology", "people"],
    status: "Built",
    href: "#teaching",
  },
  {
    title: "Websites for small businesses",
    detail: "Designed and maintained in WordPress",
    fields: ["business", "technology"],
    status: "Completed",
    href: "#experience",
  },
  {
    title: "English and interview coaching",
    detail: "For learners preparing to go overseas",
    fields: ["people"],
    status: "Ongoing",
    href: "#teaching",
  },
  {
    title: "Apex Aslam",
    detail: "Technology, money and systems, on YouTube",
    fields: ["business", "technology", "ideas"],
    status: "Ongoing",
    href: "#ideas",
  },
  {
    title: "Pages of Impact",
    detail: "Society, history and books, on YouTube",
    fields: ["people", "ideas"],
    status: "Ongoing",
    href: "#ideas",
  },
  {
    title: "Zakat Center India, Hyderabad",
    detail: "Office coordination, accounts and counselling",
    fields: ["business", "people"],
    status: "Completed",
    href: "#experience",
  },
];

export const plans: string[] = [
  "New practical courses",
  "More student-friendly content",
  "A stronger, better-informed chatbot",
  "A digital teaching system for learners",
  "A linked document library on this site",
  "Clearer dashboards for data",
];
