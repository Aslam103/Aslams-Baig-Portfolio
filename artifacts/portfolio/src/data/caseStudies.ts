export interface CaseStudy {
  id: string;
  title: string;
  /** The question that opens the case, before any mention of the system. */
  hook: string;
  problem: string;
  approach: string;
  result: string;
  flowLabel: string;
  flow: { step: string; note: string }[];
  tools: string[];
  evidence?: { label: string; url: string };
  openPoint: string;
}

// Every claim here can be checked against the linked repository or against
// this one. No outcome numbers: none have been measured and published yet.
export const caseStudies: CaseStudy[] = [
  {
    id: "resume-intelligence",
    title: "Resume Intelligence System",
    hook: "Turns résumés into structured data that a person reviews and approves.",
    problem:
      "Résumés arrive as PDFs, scans and photos. Reading them by hand is slow, and two people rarely record the same thing.",
    approach:
      "Each stage does one job and hands a defined schema to the next. The original reading is never overwritten, and a person can accept, change, reject or defer every extracted claim.",
    result:
      "A Python and FastAPI pipeline that ends in structured JSON, with a confidence score beside each field and a record of who reviewed it. It works with the AI step switched off.",
    flowLabel: "How a résumé moves through the system",
    flow: [
      { step: "Extract", note: "Text from PDF, or OCR from a scan" },
      { step: "Arrange", note: "Pages, blocks and lines put in order" },
      { step: "Parse", note: "Education, experience and skills found" },
      { step: "Interpret", note: "Fields read, each with a confidence score" },
      { step: "Review", note: "A person confirms or corrects" },
    ],
    tools: ["Python", "FastAPI", "Tesseract OCR", "pdfplumber", "OpenCV", "Pydantic"],
    evidence: { label: "Read the code on GitHub", url: "https://github.com/Aslam103/resume_system" },
    openPoint: "Accuracy has not been measured and published yet.",
  },
  {
    id: "support-chatbot",
    title: "Student support chatbot",
    hook: "Answers students’ common questions at any hour and passes the rest to a person.",
    problem: "Students ask the same questions again and again, and one person can only answer one of them at a time.",
    approach:
      "An n8n workflow receives each message, checks it against a knowledge base and answers. What it cannot settle goes to a person.",
    result: "A self-hosted chatbot running in Docker, so the data and the workflow stay under local control.",
    flowLabel: "How a question is handled",
    flow: [
      { step: "Receive", note: "Webhook takes the message" },
      { step: "Route", note: "Workflow decides what it is about" },
      { step: "Answer", note: "Reply drawn from the knowledge base" },
      { step: "Hand over", note: "Complex cases go to a person" },
    ],
    tools: ["n8n", "Docker", "Webhooks"],
    openPoint: "No public demo yet.",
  },
  {
    id: "portfolio-cms",
    title: "This site and its content manager",
    hook: "This website and its admin panel, with drafts kept apart from what is published.",
    problem: "A portfolio goes stale when every small change needs a developer.",
    approach:
      "An admin panel edits a draft, previews it and publishes it through an API. The content is stored in Supabase, with a local file as a fallback.",
    result: "One TypeScript workspace holding the site, the API and the admin panel, developed with AI coding tools.",
    flowLabel: "How content is published",
    flow: [
      { step: "Edit", note: "Sections and projects in the admin panel" },
      { step: "Preview", note: "Draft kept apart from live content" },
      { step: "Publish", note: "API replaces the published version" },
    ],
    tools: ["React", "TypeScript", "Express", "Supabase"],
    evidence: {
      label: "Read the code on GitHub",
      url: "https://github.com/Aslam103/Aslams-Baig-Portfolio",
    },
    openPoint: "The public page is not connected to the content manager yet.",
  },
];
