export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

/**
 * Expected n8n webhook contract:
 * POST {VITE_N8N_WEBHOOK_URL}
 * Body: { "message": string, "history": [{ "role": "user" | "assistant", "content": string }] }
 * Response: { "reply": string }
 */

export async function sendMessageToAI(message: string, history: ChatMessage[]): Promise<string> {
  const webhookUrl = import.meta.env.VITE_N8N_WEBHOOK_URL;

  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });

      if (response.ok) {
        const data = await response.json();
        if (data && data.reply) {
          return data.reply;
        }
      }
    } catch (error) {
      console.error("Webhook failed, falling back to local responder", error);
    }
  }

  return getLocalResponse(message);
}

// Used when no webhook is configured. Every answer repeats something the page
// itself says, so keep the two in step.
const LOCAL_ANSWERS: { words: string[]; reply: string }[] = [
  {
    words: ["crm", "apps script", "pdf", "case sheet"],
    reply:
      "I built the office CRM for The Capital Group: clients, visa cases, papers, payments, tasks and reports. I also made a content and PDF manager for TWG with Google Apps Script and HTML. Open either one in the projects section; the CRM screens there use invented people.",
  },
  {
    words: ["contact", "email", "phone", "number", "whatsapp", "touch", "connect", "hire"],
    reply:
      "Use “Show email address” in the contact section at the end of this page. You can also reach me on Instagram at @pages_of_impact.",
  },
  {
    words: ["capital", "group", "current", "role", "company", "companies", "business"],
    reply:
      "I coordinate across approximately 15 companies in the Capital Group, working with different teams and leadership. My role is coordination; decisions rest with the group’s leadership.",
  },
  {
    words: ["twg", "technoworld"],
    reply:
      "From 2025 I worked on technical training programmes and course design at TWG International in Hyderabad.",
  },
  {
    words: ["project", "check", "code", "resume parser", "résumé", "github", "chatbot", "n8n", "docker", "automation"],
    reply:
      "I have built five systems: an office CRM, a content and PDF manager, a résumé system, a student chatbot and this website. Two have public code on GitHub (@Aslam103): the Resume Intelligence System and this website with its content manager. The student support chatbot runs on n8n and Docker.",
  },
  {
    words: ["teach", "course", "learn", "english", "interview", "ielts", "student", "philosophy"],
    reply:
      "I teach English, prepare learners for overseas interviews, and have designed courses in computer basics, accounting, data analytics and more. I start with why something works, then move to practice. The teaching section lists the course programmes.",
  },
  {
    words: ["youtube", "channel", "apex", "pages", "video", "history", "book", "idea"],
    reply:
      "Apex Aslam looks at technology, money and systems. Pages of Impact looks at society, history and books. Both are on YouTube and linked in the ideas section.",
  },
  {
    words: ["sport", "football", "karate", "taekwondo"],
    reply: "I enjoy football, played Taekwondo at college and have some experience of Karate.",
  },
];

function getLocalResponse(message: string): string {
  const text = message.toLowerCase();
  const match = LOCAL_ANSWERS.find(({ words }) => words.some((word) => text.includes(word)));
  return (
    match?.reply ??
    "I do not have an answer for that here. Try asking about my current role, projects, teaching, channels or how to get in touch."
  );
}
