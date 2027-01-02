import {
  BookOpen,
  BrainCircuit,
  Calculator,
  ClipboardCheck,
  Globe2,
  GraduationCap,
  Megaphone,
  Microscope,
  Monitor,
  MonitorPlay,
  Network,
  School,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { FieldId } from "@/data/fields";

export interface ExperienceItem {
  title: string;
  icon: LucideIcon;
  /** Sets the colour of the entry. */
  field: FieldId;
  company: string;
  period: string;
  /** Length of the role as stated on the résumé; left out where it is not known. */
  years?: number;
  description: string;
  /** The day-to-day work, opened on request. */
  details?: string[];
}

export const experience: ExperienceItem[] = [
  {
    title: "Group coordination",
    icon: Network,
    field: "business",
    company: "Capital Group, Hyderabad",
    period: "Current",
    description:
      "Coordinating across approximately 15 companies, with different teams and leadership.",
  },
  {
    title: "Technical training and learning systems",
    icon: BrainCircuit,
    field: "technology",
    company: "Training organisation, Hyderabad",
    period: "From 2025",
    description:
      "Technical training programmes and course design across data analytics, AI tools and digital skills.",
    details: [
      "Designed modular courses with hands-on labs and project work",
      "Brought AI tools such as ChatGPT, Copilot and Windsurf into the lessons",
      "Mentored learners on practical projects",
      "Built n8n and Docker workflows for course operations",
    ],
  },
  {
    title: "Office coordinator and administrator",
    icon: ClipboardCheck,
    field: "business",
    company: "Zakat Center India, Hyderabad",
    period: "2 years",
    years: 2,
    description:
      "Daily operations, accounts and reconciliation, events and skill programmes, interviews, and counselling for beneficiaries.",
    details: [
      "Managed daily administration, documentation and office operations",
      "Handled vouchers, expense tracking, accounting records and reconciliation",
      "Coordinated events, educational programmes and skill development",
      "Organised interviews, Level 1 and Level 2 screening and document verification",
      "Counselled beneficiaries on education, self-employment and skills",
      "Kept reports, databases and MIS in Microsoft Excel and Google Sheets",
      "Made banners, presentations and promotional videos",
      "Developed an internal Android app for staff",
    ],
  },
  {
    title: "Computer instructor",
    icon: MonitorPlay,
    field: "technology",
    company: "Sunrise English Medium School",
    period: "2 years",
    years: 2,
    description: "ICT, computer science and science for grades 5 to 8.",
  },
  {
    title: "Teacher",
    icon: BookOpen,
    field: "people",
    company: "Crescent English Medium School",
    period: "3 years",
    years: 3,
    description: "Computer basics and ICT for grades 5 to 10.",
  },
  {
    title: "Teacher",
    icon: Globe2,
    field: "people",
    company: "Jamia Darul Huda English Medium School",
    period: "1 year",
    years: 1,
    description: "Social studies for grades 4 to 10.",
  },
  {
    title: "Tutor",
    icon: Users,
    field: "people",
    company: "Photon Institute",
    period: "Various",
    description: "Social studies and computer science.",
  },
  {
    title: "Assistant manager and accountant",
    icon: Calculator,
    field: "business",
    company: "MMI Book Distribution, sub depot",
    period: "2 years",
    years: 2,
    description: "Stock distribution and depot accounts.",
  },
  {
    title: "Digital marketing",
    icon: Megaphone,
    field: "ideas",
    company: "Freelance",
    period: "2 years",
    years: 2,
    description: "Social media, visual content and video for clients.",
    details: [
      "Ran campaigns across SEO, paid search and social media",
      "Designed and maintained WordPress websites for small businesses",
      "Edited promotional videos",
    ],
  },
  {
    title: "PC repair and networking",
    icon: Wrench,
    field: "technology",
    company: "Freelance",
    period: "10 years",
    years: 10,
    description: "Hardware, printers and networks for small businesses.",
    details: ["Repaired and maintained PCs and printers", "Set up and supported office networks"],
  },
  {
    title: "Lab assistant",
    icon: Microscope,
    field: "technology",
    company: "Elegant IT, Yavatmal",
    period: "2 years",
    years: 2,
    description: "Lab equipment and practical help for students.",
  },
];

export const qualifications = [
  { name: "B.C.A.", icon: GraduationCap, detail: "Bachelor of Computer Applications, pursuing" },
  { name: "MS-CIT", icon: Monitor, detail: "Maharashtra State Certificate in Information Technology, 84%" },
  { name: "ADFA", icon: Calculator, detail: "Advanced Diploma in Financial Accounting and Auditing" },
  { name: "H.S.C. and S.S.C.", icon: School, detail: "Amravati Board, 2008 and 2006" },
];
