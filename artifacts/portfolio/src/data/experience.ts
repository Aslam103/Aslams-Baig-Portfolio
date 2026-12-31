export interface ExperienceItem {
  title: string;
  company: string;
  period: string;
  /** Length of the role as stated on the résumé; left out where it is not known. */
  years?: number;
  description: string;
}

export const experience: ExperienceItem[] = [
  {
    title: "Group coordination",
    company: "Capital Group, Hyderabad",
    period: "Current",
    description:
      "Coordinating across approximately 15 companies, with different teams and leadership.",
  },
  {
    title: "Technical training and learning systems",
    company: "TWG International, Hyderabad",
    period: "From 2025",
    description:
      "Technical training programmes and course design across data analytics, AI tools and digital skills.",
  },
  {
    title: "Office coordinator and administrator",
    company: "Zakat Center India, Hyderabad",
    period: "2 years",
    years: 2,
    description:
      "Daily operations, accounts and reconciliation, events and skill programmes, interviews, and counselling for beneficiaries.",
  },
  {
    title: "Computer instructor",
    company: "Sunrise English Medium School",
    period: "2 years",
    years: 2,
    description: "ICT, computer science and science for grades 5 to 8.",
  },
  {
    title: "Teacher",
    company: "Crescent English Medium School",
    period: "3 years",
    years: 3,
    description: "Computer basics and ICT for grades 5 to 10.",
  },
  {
    title: "Teacher",
    company: "Jamia Darul Huda English Medium School",
    period: "1 year",
    years: 1,
    description: "Social studies for grades 4 to 10.",
  },
  {
    title: "Assistant manager and accountant",
    company: "MMI Book Distribution, sub depot",
    period: "2 years",
    years: 2,
    description: "Stock distribution and depot accounts.",
  },
  {
    title: "Digital marketing",
    company: "Freelance",
    period: "2 years",
    years: 2,
    description: "Social media, visual content and video for clients.",
  },
  {
    title: "PC repair and networking",
    company: "Freelance",
    period: "10 years",
    years: 10,
    description: "Hardware, printers and networks for small businesses.",
  },
  {
    title: "Lab assistant",
    company: "Elegant IT, Yavatmal",
    period: "2 years",
    years: 2,
    description: "Lab equipment and practical help for students.",
  },
];

export const qualifications = [
  { name: "MS-CIT", detail: "Maharashtra State Certificate in Information Technology, 84%" },
  { name: "ADFA", detail: "Advanced Diploma in Financial Accounting and Auditing" },
];
