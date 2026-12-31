import { useEffect, useRef, useState, type FormEvent } from "react";
import { MessageCircle } from "lucide-react";
import { Modal } from "@/components/fx/Modal";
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
  const [open, setOpen] = useState(false);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    log.current?.scrollTo({ top: log.current.scrollHeight });
  }, [messages, waiting, open]);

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
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="btn btn-brass fixed bottom-4 right-4 z-30 gap-2 rounded-full max-sm:size-12 max-sm:p-0 shadow-lg"
        data-testid="btn-chatbot-open"
      >
        <MessageCircle className="size-5" aria-hidden />
        <span className="max-sm:sr-only">Ask</span>
      </button>
      <Modal open={open} onClose={() => setOpen(false)} label="Ask a question">
        <h2 className="pr-12 font-display text-2xl font-medium">Ask a question</h2>
        <p className="mt-1 text-band-ink-2">Short automatic answers, drawn from what is on this page.</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {SUGGESTIONS.map((question) => (
            <li key={question}>
              <button
                type="button"
                onClick={() => void send(question)}
                disabled={waiting}
                className="focus-mark min-h-10 cursor-pointer rounded-full border border-band-rule px-4 text-left hover:border-brass disabled:cursor-not-allowed"
              >
                {question}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex h-[min(24rem,46svh)] flex-col">
          <div
            ref={log}
            role="log"
            aria-label="Conversation"
            tabIndex={0}
            className="focus-mark flex flex-1 flex-col gap-4 overflow-y-auto py-5"
          >
            {messages.map((message, index) => (
              <p
                key={index}
                className={`max-w-[85%] whitespace-pre-line rounded-sm px-4 py-3 leading-relaxed ${
                  message.role === "user"
                    ? "self-end bg-(image:--metal) text-band"
                    : "self-start bg-band-rule"
                }`}
              >
                {message.content}
              </p>
            ))}
            {waiting && <p className="text-band-ink-2">Writing an answer…</p>}
          </div>
          <form onSubmit={submit} className="flex gap-3 border-t border-band-rule pt-4">
            <label htmlFor="chat-input" className="sr-only">
              Your question
            </label>
            <input
              id="chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Type a question"
              autoComplete="off"
              className="focus-mark h-12 min-w-0 flex-1 rounded-sm border border-band-ink-2 bg-transparent px-4 placeholder:text-band-ink-2"
              data-testid="input-chatbot"
            />
            <button
              type="submit"
              className="btn btn-brass"
              disabled={waiting || !input.trim()}
              data-testid="btn-chatbot-send"
            >
              Send
            </button>
          </form>
        </div>
      </Modal>
    </>
  );
}
