import { useEffect, useRef, useState, type FormEvent } from "react";
import { sendMessageToAI, type ChatMessage } from "@/lib/chatbot";

const SUGGESTIONS = [
  "What do you do at Capital Group?",
  "Which projects can I check myself?",
  "How do you teach?",
  "How do I get in touch?",
];

const WELCOME: ChatMessage = {
  role: "assistant",
  content: "Ask about the work, teaching, channels or how to get in touch.",
};

export function Assistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [waiting, setWaiting] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, waiting]);

  const send = async (text: string) => {
    const message = text.trim();
    if (!message || waiting) return;
    const history = messages;
    setMessages([...history, { role: "user", content: message }]);
    setInput("");
    setWaiting(true);
    const reply = await sendMessageToAI(message, history);
    setMessages((current) => [...current, { role: "assistant", content: reply }]);
    setWaiting(false);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    void send(input);
  };

  return (
    <section id="chatbot" className="section" aria-labelledby="chatbot-title">
      <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="chatbot-title" className="section-title">
            Ask before you write
          </h2>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-ink-2">
            Short automatic answers, drawn from what is on this page.
          </p>
          <ul className="mt-8 grid justify-items-start gap-3">
            {SUGGESTIONS.map((question) => (
              <li key={question}>
                <button
                  type="button"
                  onClick={() => void send(question)}
                  disabled={waiting}
                  className="link min-h-8 cursor-pointer text-left font-semibold text-emerald disabled:cursor-not-allowed disabled:text-ink-2"
                >
                  {question}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex h-[30rem] flex-col rounded-sm border border-rule lg:col-span-7">
          <div
            ref={log}
            role="log"
            aria-label="Conversation"
            tabIndex={0}
            className="focus-mark flex flex-1 flex-col gap-4 overflow-y-auto p-5 md:p-7"
          >
            {messages.map((message, index) => (
              <p
                key={index}
                className={`max-w-[85%] whitespace-pre-line rounded-sm px-4 py-3 leading-relaxed ${
                  message.role === "user"
                    ? "self-end bg-emerald text-emerald-ink"
                    : "self-start bg-paper-2"
                }`}
              >
                {message.content}
              </p>
            ))}
            {waiting && <p className="text-ink-2">Writing an answer…</p>}
          </div>
          <form onSubmit={submit} className="flex gap-3 border-t border-rule p-4">
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a question"
              autoComplete="off"
              className="focus-mark h-12 min-w-0 flex-1 rounded-sm border border-ink-2 bg-paper px-4 placeholder:text-ink-2"
              data-testid="input-chatbot"
            />
            <button
              type="submit"
              className="btn"
              disabled={waiting || !input.trim()}
              data-testid="btn-chatbot-send"
            >
              Send
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
