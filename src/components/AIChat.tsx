import { useState, useRef, useEffect } from "react";
import { Send, Loader2, Bot, User } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useAI } from "@/contexts/AIContext";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface AIChatProps {
  chapterTitle: string;
}

const AIChat = ({ chapterTitle }: AIChatProps) => {
  const { generateContent, isLoading } = useAI();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);

    try {
      const prompt = `Trong bối cảnh chương "${chapterTitle}" của môn CSI106 - Introduction to Computer Science (FPT University), hãy trả lời câu hỏi sau:\n\n${userMsg}`;
      const response = await generateContent(prompt);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    } catch (err: any) {
      setMessages((prev) => [...prev, { role: "assistant", content: `Lỗi: ${err.message}` }]);
    }
  };

  return (
    <div className="glass rounded-2xl overflow-hidden">
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Bot className="text-sakura" size={20} />
          <h3 className="font-semibold text-foreground">AI Assistant</h3>
          <span className="text-xs text-muted-foreground">— {chapterTitle}</span>
        </div>
      </div>

      <div ref={scrollRef} className="h-80 overflow-y-auto custom-scrollbar p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-muted-foreground text-sm py-8">
            Hãy đặt câu hỏi về chương này...
          </div>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "justify-end" : ""}`}>
            {msg.role === "assistant" && (
              <div className="shrink-0 w-7 h-7 rounded-full gradient-sakura flex items-center justify-center">
                <Bot size={14} className="text-primary-foreground" />
              </div>
            )}
            <div
              className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                msg.role === "user"
                  ? "gradient-sakura text-primary-foreground rounded-br-md"
                  : "bg-muted rounded-bl-md"
              }`}
            >
              {msg.role === "assistant" ? (
                <div className="prose-learning text-sm">
                  <ReactMarkdown>{msg.content}</ReactMarkdown>
                </div>
              ) : (
                msg.content
              )}
            </div>
            {msg.role === "user" && (
              <div className="shrink-0 w-7 h-7 rounded-full bg-ocean flex items-center justify-center">
                <User size={14} className="text-primary-foreground" />
              </div>
            )}
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-3">
            <div className="shrink-0 w-7 h-7 rounded-full gradient-sakura flex items-center justify-center">
              <Bot size={14} className="text-primary-foreground" />
            </div>
            <div className="bg-muted p-3 rounded-2xl rounded-bl-md">
              <Loader2 className="animate-spin text-sakura" size={18} />
            </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-border">
        <div className="flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Nhập câu hỏi..."
            className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-sakura/50 transition-all text-sm"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="p-2.5 rounded-xl gradient-sakura text-primary-foreground hover:opacity-90 disabled:opacity-50 transition-all"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
