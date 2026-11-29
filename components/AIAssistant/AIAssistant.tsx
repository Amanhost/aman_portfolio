"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Role = "user" | "assistant";

interface ChatMessage {
  id: string;
  role: Role;
  content: string;
}

const quickReplies = [
  "Tell me about Aman",
  "What skills does he have?",
  "Show me his projects",
  "How to contact him?",
  "Show resume",
  "LinkedIn profile",
  "Current company",
  "How much experience does he have?",
];

const responses = {
  about: `Aman Prakash is an AI Software Engineer and frontend specialist with 5+ years of experience building intelligent systems, cloud-native platforms, and AI-powered applications. He works with React, Next.js, Node.js, and modern web technologies.`,
  skills: `Aman's core skills include:\n• Frontend: React.js, Next.js, Tailwind CSS, Vue.js\n• Backend: Node.js, Express, Python, Django\n• DevOps: Docker, AWS, CI/CD, GitHub Actions\n• Database: MongoDB, PostgreSQL, Redis`,
  projects: `Aman's portfolio highlights 8 shipped systems, including NBFC lending platforms, document verification, a real-time chat app, IAM/RBAC, contract signing, payment flows, and the Uvation Service Platform. Open /projects for the full explorer.`,
  contact: `You can reach Aman at:\n📧 amanprakash1639@gmail.com\n📱 Phone: +(91) 8303299351\n📱 WhatsApp: +91 8739071486\n🔗 GitHub: github.com/Amanhost\n🔗 LinkedIn: linkedin.com/in/im-aman-prakash`,
  resume: `You can view Aman's resume at /resume. It includes his experience, projects, skills, and career timeline in a dedicated layout.`,
  linkedin: `Aman's LinkedIn profile is: linkedin.com/in/im-aman-prakash\nYou can use it to review his professional background, roles, and network.`,
  currentCompany: `Aman is currently working as a Software Engineer at Uvation India Pvt Ltd. (Delhi) since January 2024. He has been leading platform work, RBAC, and backup service integrations there.`,
  experience: `Aman has 5+ years of professional experience. His roles include:\n• Software Engineer at Uvation India Pvt Ltd. (01/2024 – Present)\n• Associate Software Engineer 3 at SYNORIQ R&D Pvt Ltd. (01/2022 – 01/2024)\n• Software Developer Intern at SOFTPRO INDIA COMPUTER TECHNOLOGY Pvt Ltd. (05/2021 – 12/2021)`,
  greeting: `Hi! You can ask me about Aman's resume, LinkedIn, current company, experience, projects, skills, or contact details.`,
  fallback: `I can help with Aman's resume, LinkedIn profile, current company, work experience, projects, skills, and contact details. Try asking something like “show resume”, “current company”, or “how much experience does he have?”.`,
} as const;

const includesAny = (text: string, terms: string[]) => terms.some((term) => text.includes(term));

const getResponse = (input: string): string => {
  const lower = input.toLowerCase();
  if (/\b(hi|hello|hey)\b/.test(lower)) return responses.greeting;
  if (includesAny(lower, ["resume", "cv", "profile pdf"])) return responses.resume;
  if (includesAny(lower, ["linkedin", "linked in", "professional profile"])) return responses.linkedin;
  if (
    includesAny(lower, [
      "current company",
      "current organization",
      "where does he work",
      "where is he working",
      "company",
    ])
  )
    return responses.currentCompany;
  if (includesAny(lower, ["experience", "exp", "years", "career"])) return responses.experience;
  if (includesAny(lower, ["about", "aman", "who"])) return responses.about;
  if (includesAny(lower, ["skill", "tech", "stack"])) return responses.skills;
  if (includesAny(lower, ["project", "work", "portfolio"])) return responses.projects;
  if (includesAny(lower, ["contact", "email", "reach", "hire", "phone", "whatsapp"]))
    return responses.contact;
  return responses.fallback;
};

const welcomeMessage: ChatMessage = {
  id: "welcome-message",
  role: "assistant",
  content:
    "Hi! I'm Aman's AI assistant. Ask me about his resume, LinkedIn, current company, projects, skills, or experience!",
};

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const replyTimers = useRef<number[]>([]);
  const messageCount = useRef(0);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages]);

  useEffect(() => {
    const timers = replyTimers.current;
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  const handleSend = (text?: string) => {
    const userMessage = text ?? input.trim();
    if (!userMessage) return;
    messageCount.current += 1;
    const stamp = messageCount.current;

    setMessages((prev) => [...prev, { id: `${stamp}-user`, role: "user", content: userMessage }]);
    setInput("");
    setIsTyping(true);

    const timer = window.setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `${stamp}-assistant`, role: "assistant", content: getResponse(userMessage) },
      ]);
      setIsTyping(false);
      replyTimers.current = replyTimers.current.filter((id) => id !== timer);
    }, 800);
    replyTimers.current.push(timer);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25 flex items-center justify-center"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label="Toggle AI Assistant"
        aria-expanded={isOpen}
        aria-controls="ai-assistant-panel"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.svg
              key="close"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </motion.svg>
          ) : (
            <motion.svg
              key="chat"
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
              />
            </motion.svg>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="ai-assistant-panel"
            role="dialog"
            aria-label="AI Assistant"
            className="fixed bottom-24 right-6 z-[60] w-[min(360px,calc(100vw-3rem))] max-h-[min(500px,calc(100dvh-8rem))] rounded-2xl bg-brand-bg/95 backdrop-blur-xl border border-white/[0.08] shadow-2xl shadow-black/40 flex flex-col overflow-hidden"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-white/[0.06] bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <div
                  className="w-8 h-8 rounded-full bg-linear-to-r from-emerald-500 to-teal-500 flex items-center justify-center text-white text-xs font-bold"
                  aria-hidden="true"
                >
                  AI
                </div>
                <div>
                  <p className="text-white font-semibold text-sm font-display">AI Assistant</p>
                  <p className="text-emerald-400 text-xs flex items-center gap-1">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                    <span>Online</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[250px] max-h-[320px]"
              role="log"
              aria-live="polite"
              aria-busy={isTyping}
            >
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-linear-to-r from-emerald-500 to-teal-500 text-white rounded-br-md"
                        : "bg-white/[0.05] text-neutral-300 border border-white/[0.06] rounded-bl-md"
                    }`}
                  >
                    <span className="sr-only">{msg.role === "user" ? "You: " : "Assistant: "}</span>
                    {msg.content}
                  </div>
                </motion.div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="px-4 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.06] rounded-bl-md flex gap-1">
                    <span className="sr-only">Assistant is typing</span>
                    <span className="w-2 h-2 rounded-full bg-emerald-400/60 animate-bounce [animation-delay:0ms]" aria-hidden="true" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/60 animate-bounce [animation-delay:150ms]" aria-hidden="true" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/60 animate-bounce [animation-delay:300ms]" aria-hidden="true" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((reply) => (
                  <button
                    key={reply}
                    type="button"
                    onClick={() => handleSend(reply)}
                    className="px-3 py-1.5 rounded-full text-xs bg-white/[0.05] border border-white/[0.08] text-neutral-400 hover:text-emerald-400 hover:border-emerald-500/30 transition-all"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="px-4 py-3 border-t border-white/[0.06] bg-white/[0.02]">
              <div className="flex gap-2">
                <label htmlFor="ai-assistant-input" className="sr-only">
                  Ask the AI assistant a question
                </label>
                <input
                  id="ai-assistant-input"
                  type="text"
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask me anything..."
                  autoComplete="off"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-white text-sm placeholder:text-neutral-500 focus:outline-hidden focus:border-emerald-500/50 transition-colors"
                />
                <motion.button
                  type="button"
                  onClick={() => handleSend()}
                  className="px-4 rounded-xl bg-linear-to-r from-emerald-500 to-teal-500 text-white"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label="Send message"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
