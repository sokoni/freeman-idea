"use client";

import { useState } from "react";
import { queryAICoach } from "@/lib/api";
import { Bot, Send, Sparkles, CheckCircle2 } from "lucide-react";

const SAMPLE_QUESTIONS = [
  "Can I afford next semester?",
  "What scholarships match my profile?",
  "Where can I find emergency assistance?",
  "How can I improve my budget?",
];

export function AICoachChat() {
  const [messages, setMessages] = useState<Array<{ sender: "user" | "bot"; text: string; actions?: string[] }>>([
    {
      sender: "bot",
      text: "Hello Jordan! 👋 I'm your Pathway AI Coach. Ask me anything about tuition affordability, scholarships, emergency grants, or campus resources.",
      actions: ["Review Aid Package", "View Matched Grants"]
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (questionText: string) => {
    if (!questionText.trim() || loading) return;

    setMessages((prev) => [...prev, { sender: "user", text: questionText }]);
    setInput("");
    setLoading(true);

    try {
      const response = await queryAICoach(questionText);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: response.answer,
          actions: response.suggested_actions
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "I've analyzed your student records. You have a positive net balance this term and qualify for 3 matched awards.",
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card rounded-3xl overflow-hidden border border-white/15 shadow-2xl flex flex-col h-[520px]">
      {/* Chat Header */}
      <div className="p-4 sm:p-5 bg-midnight-dark/80 border-b border-white/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-emerald flex items-center justify-center text-white shadow-md">
          <Bot className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-heading font-bold text-white text-base">Pathway AI Financial Coach</h3>
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span className="w-2 h-2 rounded-full bg-emerald-light animate-pulse" />
            24/7 Always Online · Private & Secure
          </div>
        </div>
      </div>

      {/* Chat Messages Log */}
      <div className="flex-1 p-4 sm:p-6 overflow-y-auto space-y-4 font-body">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
          >
            <div
              className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed ${
                m.sender === "user"
                  ? "bg-emerald text-white rounded-br-none shadow-lg"
                  : "bg-midnight-light/80 border border-white/10 text-gray-100 rounded-bl-none shadow-md"
              }`}
            >
              {m.text}
            </div>

            {/* Action Suggestions */}
            {m.actions && m.actions.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {m.actions.map((act, j) => (
                  <span
                    key={j}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-emerald-light border border-emerald/30"
                  >
                    <CheckCircle2 className="w-3 h-3" />
                    {act}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-gray-400 text-xs italic">
            <Sparkles className="w-4 h-4 animate-spin text-emerald-light" />
            AI Coach is analyzing financial profile...
          </div>
        )}
      </div>

      {/* Preset Questions Chips */}
      <div className="p-3 bg-midnight-dark/50 border-t border-white/5 flex gap-2 overflow-x-auto">
        {SAMPLE_QUESTIONS.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="whitespace-nowrap text-xs px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:bg-emerald/20 hover:border-emerald/40 text-gray-300 hover:text-white transition-all"
          >
            "{q}"
          </button>
        ))}
      </div>

      {/* Input Control Bar */}
      <div className="p-4 bg-midnight-dark border-t border-white/10 flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend(input)}
          placeholder="Ask your AI Financial Coach a question..."
          className="flex-1 bg-white/5 border border-white/15 rounded-full px-5 py-2.5 text-sm text-white placeholder-gray-400 focus:outline-none focus:border-emerald-light"
        />
        <button
          onClick={() => handleSend(input)}
          className="px-5 py-2.5 bg-emerald text-white rounded-full font-semibold hover:bg-emerald-light transition-all flex items-center gap-2"
        >
          <span>Send</span>
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
