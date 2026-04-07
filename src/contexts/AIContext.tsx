import React, { createContext, useContext, useState, useCallback } from "react";

export type AIProvider = "openai" | "groq";

interface AIConfig {
  provider: AIProvider;
  apiKey: string;
}

interface AIContextType {
  config: AIConfig | null;
  setConfig: (config: AIConfig) => void;
  clearConfig: () => void;
  isConfigured: boolean;
  generateContent: (prompt: string) => Promise<string>;
  isLoading: boolean;
}

const AIContext = createContext<AIContextType | null>(null);

export const useAI = () => {
  const ctx = useContext(AIContext);
  if (!ctx) throw new Error("useAI must be used within AIProvider");
  return ctx;
};

const getEndpoint = (provider: AIProvider) => {
  if (provider === "groq") return "https://api.groq.com/openai/v1/chat/completions";
  return "https://api.openai.com/v1/chat/completions";
};

const getModel = (provider: AIProvider) => {
  if (provider === "groq") return "llama-3.3-70b-versatile";
  return "gpt-4o-mini";
};

export const AIProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfigState] = useState<AIConfig | null>(() => {
    const saved = localStorage.getItem("ai_config");
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState(false);

  const setConfig = useCallback((c: AIConfig) => {
    setConfigState(c);
    localStorage.setItem("ai_config", JSON.stringify(c));
  }, []);

  const clearConfig = useCallback(() => {
    setConfigState(null);
    localStorage.removeItem("ai_config");
  }, []);

  const generateContent = useCallback(
    async (prompt: string): Promise<string> => {
      if (!config) throw new Error("AI not configured");
      setIsLoading(true);
      try {
        const res = await fetch(getEndpoint(config.provider), {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${config.apiKey}`,
          },
          body: JSON.stringify({
            model: getModel(config.provider),
            messages: [
              {
                role: "system",
                content: `Bạn là một giảng viên đại học chuyên về Khoa học Máy tính tại FPT University. 
Nhiệm vụ: Tạo nội dung lý thuyết bám sát giáo trình "Foundations of Computer Science" của Behrouz Forouzan.
Yêu cầu:
- Trình bày bằng tiếng Việt, rõ ràng, dễ hiểu cho sinh viên đại học
- Sử dụng Markdown format
- Chia thành tiêu đề chính, mục nhỏ, gạch đầu dòng
- Có ví dụ minh họa khi phù hợp
- Phân chia logic từ cơ bản → nâng cao
- Văn phong giống tài liệu giảng dạy chính thức
- Nhấn mạnh nội dung quan trọng bằng **bold**
- Không bịa thêm kiến thức ngoài giáo trình`,
              },
              { role: "user", content: prompt },
            ],
            max_tokens: 4000,
            temperature: 0.3,
          }),
        });

        if (!res.ok) {
          const err = await res.text();
          throw new Error(`API Error ${res.status}: ${err}`);
        }

        const data = await res.json();
        return data.choices[0]?.message?.content || "Không thể tạo nội dung.";
      } finally {
        setIsLoading(false);
      }
    },
    [config]
  );

  return (
    <AIContext.Provider
      value={{
        config,
        setConfig,
        clearConfig,
        isConfigured: !!config,
        generateContent,
        isLoading,
      }}
    >
      {children}
    </AIContext.Provider>
  );
};
