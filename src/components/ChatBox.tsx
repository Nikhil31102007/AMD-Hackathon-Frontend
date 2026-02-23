import { useState, useRef, useEffect, useCallback } from "react";
import { Send } from "lucide-react";
import type { LaptopRecommendation } from "@/data/mockData";
import axios from "axios";
import ReactMarkdown from "react-markdown";
import styles from "./ChatBox.module.css";

interface Message {
  id: number;
  text: string;
  role: "user" | "assistant";
}

interface Props {
  recommended_laptops: LaptopRecommendation[];
  user_query: string | null;
}

const ChatBox = ({ recommended_laptops, user_query }: Props) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(0);

  const sendInitialExplanation = useCallback(async () => {
    try {
      setTyping(true);

      const response = await axios.post(
        "https://amd-hackathon-backend.onrender.com/api/llm/Why",
        {
          user_query,
          recommended_laptops,
          user_message: "Explain why these laptops were selected."
        }
      );

      setMessages([
        {
          id: ++idRef.current,
          text: response.data.reply,
          role: "assistant"
        }
      ]);
    } catch {
      setMessages([
        {
          id: ++idRef.current,
          text: "Server error. The explanation model is currently unavailable.",
          role: "assistant"
        }
      ]);
    } finally {
      setTyping(false);
    }
  }, [user_query, recommended_laptops]);

  useEffect(() => {
    if (recommended_laptops && user_query) {
      sendInitialExplanation();
    }
  }, [recommended_laptops, user_query, sendInitialExplanation]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: ++idRef.current,
      text: input,
      role: "user"
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setTyping(true);

    try {
      const response = await axios.post(
        "https://amd-hackathon-backend.onrender.com/api/llm/Why",
        {
          user_query,
          recommended_laptops,
          user_message: input
        }
      );

      setMessages(prev => [
        ...prev,
        {
          id: ++idRef.current,
          text: response.data.reply,
          role: "assistant"
        }
      ]);
    } catch {
      setMessages(prev => [
        ...prev,
        {
          id: ++idRef.current,
          text: "Server error. The explanation model is currently unavailable.",
          role: "assistant"
        }
      ]);
    } finally {
      setTyping(false);
    }
  };

  return (
<div className={`${styles.container} w-full`}>
  <div className={`${styles.scrollArea} px-6 py-4 space-y-4`}>

        {/* Header */}
        <div className="px-6 py-4 border-b border-border">
          <h3 className="text-sm font-semibold text-foreground">
            Recommendation Analysis
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Ask questions about why these laptops were selected
          </p>
        </div>

        {/* Messages */}
        <div className="px-6 py-4 space-y-4">
          {messages.map(msg => (
            <div
              key={msg.id}
              className={`flex ${
                msg.role === "user" ? "justify-start" : "justify-end"
              }`}
            >
              <div
                className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-muted text-foreground"
                    : "bg-primary/10 text-foreground border border-primary/20"
                }`}
              >
                <ReactMarkdown>{msg.text}</ReactMarkdown>
              </div>
            </div>
          ))}
        </div>

        {typing && (
          <div className="flex justify-end">
            <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse-subtle" />
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div className="px-4 py-3 border-t border-border flex gap-2">
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSend()}
          placeholder="Ask about the recommendations..."
          className="flex-1 bg-muted rounded-lg px-4 py-2.5 text-sm text-foreground outline-none focus:ring-1 focus:ring-primary/50"
        />
        <button
          onClick={handleSend}
          className="btn-primary-glow rounded-lg px-4 py-2.5"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};

export default ChatBox;