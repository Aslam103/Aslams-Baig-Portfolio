import { personalInfo } from "./personalInfo";

export interface ResumeSection {
  heading: string;
}

export interface ResumeExperienceEntry {
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
}

export interface ResumeProjectEntry {
  name: string;
  stack: string;
  bullets: string[];
}

export interface ResumeEducationEntry {
  degree: string;
  institution: string;
  detail?: string;
}

export interface ResumeData {
  name: string;
  title: string;
  contact: {
    location: string;
    email: string;
    github: string;
  };
  summary: string;
  coreCompetencies: string[];
  technicalSkills: { group: string; items: string[] }[];
  experience: ResumeExperienceEntry[];
  projects: ResumeProjectEntry[];
  education: ResumeEducationEntry[];
  languages: string[];
}

// Only statements the owner has made about their own work. No outcome numbers,
// vendor certificates or titles without proof. The phone number is left out on
// purpose: this file ships in the public bundle and the PDF is public.
export const resumeData: ResumeData = {
  name: personalInfo.name,
  title: personalInfo.fields,
  contact: {
    location: personalInfo.location,
    email: personalInfo.email,
    github: "github.com/Aslam103",
  },
  summary:
    "I connect business thinking, technology, education and people to build practical systems. I currently coordinate across approximately 15 companies in the Capital Group, working with different teams and leadership. My background joins school and technical teaching, office administration, accounts, IT support and software projects.",
  coreCompetencies: [
    "Cross-company coordination",
    "Office operations and administration",
    "Accounts and reconciliation",
    "Curriculum design",
    "Teaching and mentoring",
    "English and interview coaching",
    "Workflow automation",
    "Video and visual content",
  ],
  technicalSkills: [
    {
      group: "AI and automation",
      items: ["n8n", "Docker", "Webhook workflows", "ChatGPT", "GitHub Copilot", "Windsurf", "Chatbots"],
    },
    {
      group: "Data and finance",
      items: ["Advanced Excel", "Power BI", "DAX", "SQL basics", "Tally", "FOCUS 9", "Busy", "Miracle", "Google Sheets"],
    },
    {
      group: "Software projects",
      items: ["Python", "FastAPI", "React", "TypeScript", "Node.js", "REST APIs", "Java basics", "JavaScript", "HTML and CSS", "WordPress", "VS Code", "Git"],
    },
    {
      group: "Media and hardware",
      items: ["Photoshop", "Illustrator", "CorelDRAW", "Canva", "Adobe Premiere", "DaVinci Resolve", "Filmora", "PC repair", "Networking", "Linux"],
    },
  ],
  experience: [
    {
      role: "Group coordination",
      company: "Capital Group",
      location: "Hyderabad",
      period: "Current",
      bullets: [
        "Coordinate across approximately 15 companies, working with different teams and leadership.",
        "Support cross-functional projects, operations and organisational problem-solving.",
      ],
    },
    {
      role: "Technical training and learning systems",
      company: "TWG International",
      location: "Hyderabad",
      period: "From 2025",
      bullets: [
        "Worked on technical training programmes across data analytics, AI tools and digital skills.",
        "Designed modular course material with practical labs and projects.",
      ],
    },
    {
      role: "Office coordinator and administrator",
      company: "Zakat Center India",
      location: "Hyderabad",
      period: "2 years",
      bullets: [
        "Managed daily office operations, documentation, events and skill development programmes.",
        "Handled accounting records, vouchers, expense tracking and reconciliation.",
        "Organised interviews, screened candidates and beneficiaries, and verified documents.",
        "Counselled beneficiaries on education, self-employment and skill development.",
        "Kept reports, databases and MIS in Microsoft Excel and Google Sheets.",
        "Developed an internal Android app for staff.",
      ],
    },
    {
      role: "Teacher and computer instructor",
      company: "Crescent, Sunrise and Jamia Darul Huda English Medium Schools",
      location: "Various",
      period: "6 years",
      bullets: ["Taught ICT, computer science, science and social studies across grades 4 to 10."],
    },
    {
      role: "Tutor",
      company: "Photon Institute",
      location: "Various",
      period: "Various",
      bullets: ["Tutored social studies and computer science."],
    },
    {
      role: "Lab assistant",
      company: "Elegant IT",
      location: "Yavatmal",
      period: "2 years",
      bullets: ["Maintained lab equipment and helped students with practical tasks."],
    },
    {
      role: "Assistant manager and accountant",
      company: "MMI Book Distribution, sub depot",
      location: "Various",
      period: "2 years",
      bullets: ["Managed stock distribution and depot accounts."],
    },
    {
      role: "Freelance IT support and digital marketing",
      company: "Small businesses",
      location: "Various",
      period: "Various",
      bullets: [
        "Repaired PCs and printers and set up networks.",
        "Produced social media, visual content and video.",
        "Designed and maintained WordPress websites for small businesses.",
      ],
    },
  ],
  projects: [
    {
      name: "Office CRM for The Capital Group",
      stack: "Node.js, Express, SQLite, JavaScript",
      bullets: [
        "Private system for clients, visa cases, papers, payments, tasks and reports, with a separate view for each role.",
        "Opens the case, sets the first tasks and a closing date automatically. Developed with AI coding tools.",
      ],
    },
    {
      name: "Content and PDF manager for TWG",
      stack: "Google Apps Script, HTML",
      bullets: ["CRM-style tool for managing content and PDF files."],
    },
    {
      name: "Resume Intelligence System",
      stack: "Python, FastAPI, Tesseract OCR, pdfplumber, OpenCV, Pydantic",
      bullets: [
        "Turns PDF and scanned resumes into structured JSON through separate extraction, parsing and interpretation stages.",
        "Keeps the original reading and lets a person accept, change, reject or defer each extracted claim.",
        "Code: github.com/Aslam103/resume_system",
      ],
    },
    {
      name: "Student support chatbot",
      stack: "n8n, Docker, webhooks",
      bullets: ["Answers repeated questions from a knowledge base and passes complex cases to a person."],
    },
    {
      name: "Portfolio and content manager",
      stack: "React, TypeScript, Express, Supabase",
      bullets: [
        "Admin panel with draft, preview and publish steps, developed with AI coding tools.",
        "Code: github.com/Aslam103/Aslams-Baig-Portfolio",
      ],
    },
  ],
  education: [
    { degree: "Bachelor of Computer Applications (B.C.A.)", institution: "Pursuing" },
    { degree: "MS-CIT", institution: "Maharashtra State Certificate in Information Technology", detail: "84%" },
    { degree: "ADFA", institution: "Advanced Diploma in Financial Accounting and Auditing" },
    { degree: "H.S.C. and S.S.C.", institution: "Amravati Board", detail: "2008 and 2006" },
  ],
  languages: [...personalInfo.languages],
};
