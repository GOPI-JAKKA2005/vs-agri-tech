import { useMemo, useState } from "react";
import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { FiMessageCircle, FiSend, FiX } from "react-icons/fi";
import { company } from "../data/siteData";

const apiBaseUrl =
  import.meta.env.VITE_API_BASE_URL || (import.meta.env.DEV ? "http://127.0.0.1:5000/api" : "/api");

const initialMessages = [
  {
    role: "assistant",
    text: "Hi, I can help with products, crop issues, contact options, and admin uploads."
  }
];

function buildWhatsAppUrl() {
  const text = encodeURIComponent("Hello VS AGRI TECH, I need help with crop solutions.");
  return `https://wa.me/${company.whatsappNumber}?text=${text}`;
}

export default function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const whatsappUrl = useMemo(() => buildWhatsAppUrl(), []);

  const sendMessage = async (messageText = input) => {
    const text = messageText.trim();
    if (!text || sending) return;

    setInput("");
    setSending(true);
    setMessages((current) => [...current, { role: "user", text }]);

    try {
      const response = await fetch(`${apiBaseUrl}/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text })
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || "Chat request failed.");
      }
      setMessages((current) => [...current, { role: "assistant", text: data.reply }]);
    } catch (error) {
      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          text: error.message || "Chat is unavailable right now. Please use WhatsApp or the contact form."
        }
      ]);
    } finally {
      setSending(false);
    }
  };

  const quickPrompts = ["Products", "Crop problem", "Contact team"];

  return (
    <div className="fixed bottom-5 right-5 z-[70] flex items-end gap-3">
      {open ? (
        <section className="w-[min(92vw,380px)] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-soft">
          <header className="flex items-center justify-between bg-agri-ink px-4 py-3 text-white">
            <div>
              <p className="text-sm font-black">VS AGRI Assistant</p>
              <p className="text-xs text-slate-300">Crop and product support</p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-md bg-white/10 text-white hover:bg-white/20"
              aria-label="Close chat"
            >
              <FiX aria-hidden="true" />
            </button>
          </header>

          <div className="max-h-80 space-y-3 overflow-y-auto bg-agri-field p-4">
            {messages.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={`rounded-lg px-3 py-2 text-sm leading-6 ${
                  message.role === "user"
                    ? "ml-auto max-w-[86%] bg-agri-green text-white"
                    : "mr-auto max-w-[90%] bg-white text-slate-700 shadow-sm"
                }`}
              >
                {message.text}
              </div>
            ))}
            {sending ? <p className="text-xs font-bold text-slate-500">Typing...</p> : null}
          </div>

          <div className="border-t border-slate-200 p-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickPrompts.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="focus-ring rounded-md bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-700 hover:bg-green-100 hover:text-agri-green"
                >
                  {prompt}
                </button>
              ))}
            </div>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                sendMessage();
              }}
              className="flex gap-2"
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask a question"
                className="focus-ring h-11 min-w-0 flex-1 rounded-md border border-slate-200 px-3 text-sm"
              />
              <button
                type="submit"
                disabled={sending}
                className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md bg-agri-green text-white hover:bg-green-700 disabled:opacity-60"
                aria-label="Send message"
              >
                <FiSend aria-hidden="true" />
              </button>
            </form>
          </div>
        </section>
      ) : null}

      <div className="flex flex-col gap-2">
        <a
          href={company.instagramUrl}
          target="_blank"
          rel="noreferrer"
          className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-md bg-pink-600 text-white shadow-soft transition hover:bg-pink-700"
          aria-label="Open Instagram"
          title="Instagram"
        >
          <FaInstagram size={22} aria-hidden="true" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noreferrer"
          className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-md bg-[#25D366] text-white shadow-soft transition hover:bg-[#1EAE56]"
          aria-label="Open WhatsApp"
          title="WhatsApp"
        >
          <FaWhatsapp size={24} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring inline-flex h-12 w-12 items-center justify-center rounded-md bg-agri-ink text-white shadow-soft transition hover:bg-agri-blue"
          aria-label="Open AI chat"
          title="AI Chat"
        >
          <FiMessageCircle size={22} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
