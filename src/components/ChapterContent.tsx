import { useState, useEffect } from "react";
import { Sparkles, BookOpen, Loader2, FileText } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { chapters, type Section } from "@/data/chapters";
import { useAI } from "@/contexts/AIContext";
import AIChat from "./AIChat";

interface ChapterContentProps {
  chapterId: number;
  onOpenSettings: () => void;
}

const ChapterContent = ({ chapterId, onOpenSettings }: ChapterContentProps) => {
  const chapter = chapters.find((c) => c.id === chapterId)!;
  const { isConfigured, generateContent, isLoading } = useAI();
  const [selectedSection, setSelectedSection] = useState<Section | null>(null);
  const [theoryContent, setTheoryContent] = useState<Record<string, string>>({});
  const [showChat, setShowChat] = useState(false);

  // Load cached content on mount
  useEffect(() => {
    const cached = localStorage.getItem(`theory-chapter-${chapterId}`);
    if (cached) {
      try {
        setTheoryContent(JSON.parse(cached));
      } catch (e) {
        // Ignore invalid cache
      }
    }
  }, [chapterId]);

  const handleGenerateTheory = async (section: Section) => {
    if (!isConfigured) {
      onOpenSettings();
      return;
    }
    setSelectedSection(section);

    // Check cache first
    if (theoryContent[section.id]) {
      setSelectedSection(section);
      return;
    }

    try {
      const prompt = `Tạo nội dung lý thuyết chi tiết cho phần "${section.id} ${section.title}" trong chương "${chapter.id}. ${chapter.title}" của môn CSI106 - Introduction to Computer Science (FPT University).

Mô tả: ${section.description}

Giáo trình tham khảo: "Foundations of Computer Science" - Behrouz Forouzan, Cengage, 2017, 4th Edition.

Yêu cầu:
- Trình bày đầy đủ các khái niệm quan trọng
- Có ví dụ minh họa cụ thể
- Giải thích rõ ràng từ cơ bản đến nâng cao
- Highlight các điểm cần nhớ cho kỳ thi
- Định dạng Markdown rõ ràng`;

      const content = await generateContent(prompt);
      const newContent = { ...theoryContent, [section.id]: content };
      setTheoryContent(newContent);
      
      // Cache to localStorage
      localStorage.setItem(`theory-chapter-${chapterId}`, JSON.stringify(newContent));
    } catch (err: any) {
      const newContent = { ...theoryContent, [section.id]: `Lỗi: ${err.message}\n\nVui lòng kiểm tra API key và thử lại.` };
      setTheoryContent(newContent);
    }
  };

  return (
    <div className="flex-1 min-w-0">
      {/* Chapter Header */}
      <div key={chapterId} className="bg-white rounded-2xl p-6 mb-4 shadow-lg border border-gray-100">
        <div className="flex items-start gap-4">
          <div className={`bg-gradient-to-br ${chapter.color} p-4 rounded-xl shadow-md`}>
            <BookOpen className="text-white" size={32} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className={`text-sm font-black px-3 py-1 rounded-full bg-gradient-to-r ${chapter.color} text-white shadow-md`}>
                Chapter {chapter.id}
              </span>
              {chapter.clo.map((c) => (
                <span key={c} className="text-sm px-2 py-1 rounded-full bg-lavender/20 text-lavender font-bold">
                  {c}
                </span>
              ))}
            </div>
            <h2 className="text-3xl font-black text-gray-900 mb-2">{chapter.title}</h2>
            <p className="text-gray-600 font-medium">{chapter.titleVi} • Sessions {chapter.sessions}</p>
          </div>
        </div>
      </div>

      {/* Sections Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {chapter.sections.map((section) => (
          <button
            key={section.id}
            onClick={() => handleGenerateTheory(section)}
            className={`bg-white text-left p-5 rounded-xl transition-all hover:shadow-xl hover:scale-[1.02] border-2 group ${
              selectedSection?.id === section.id 
                ? "border-sakura ring-2 ring-sakura/20 shadow-lg" 
                : "border-gray-200 hover:border-sakura/50"
            }`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg bg-gradient-to-r ${chapter.color} shadow-md`}>
                <FileText size={18} className="text-white" />
              </div>
              <span className="text-sm font-black text-sakura">{section.id}</span>
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">{section.title}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{section.description}</p>
            {theoryContent[section.id] && (
              <div className="mt-3 flex items-center gap-1 text-green-600 text-xs font-medium">
                <Sparkles size={14} />
                Đã tạo nội dung
              </div>
            )}
          </button>
        ))}
      </div>

      {/* Theory Content */}
      {selectedSection && (
        <div className="bg-white rounded-2xl p-8 mb-6 shadow-lg border border-gray-100">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-sakura/10 rounded-xl">
              <Sparkles className="text-sakura" size={24} />
            </div>
            <div>
              <h3 className="font-black text-2xl text-gray-900">
                {selectedSection.id} — {selectedSection.title}
              </h3>
              <p className="text-sm text-gray-600 mt-1">Nội dung được tạo bởi AI</p>
            </div>
          </div>

          {isLoading && !theoryContent[selectedSection.id] ? (
            <div className="flex flex-col items-center py-16 text-gray-600">
              <Loader2 className="animate-spin text-sakura mb-4" size={40} />
              <p className="text-lg font-medium">Đang tạo nội dung lý thuyết...</p>
              <p className="text-sm text-gray-500 mt-2">Vui lòng đợi trong giây lát</p>
            </div>
          ) : theoryContent[selectedSection.id] ? (
            <div className="prose-learning max-w-none">
              <ReactMarkdown>{theoryContent[selectedSection.id]}</ReactMarkdown>
            </div>
          ) : null}
        </div>
      )}

      {/* AI Chat Toggle */}
      <div className="mb-6">
        <button
          onClick={() => {
            if (!isConfigured) {
              onOpenSettings();
              return;
            }
            setShowChat(!showChat);
          }}
          className="bg-sakura text-white px-6 py-3 rounded-xl font-bold hover:bg-sakura/90 transition-colors shadow-lg flex items-center gap-2"
        >
          <Sparkles size={20} />
          {showChat ? "Ẩn AI Chat" : "Hỏi AI về chương này"}
        </button>
      </div>

      {showChat && isConfigured && (
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
          <AIChat chapterTitle={`${chapter.id}. ${chapter.title}`} />
        </div>
      )}
    </div>
  );
};

export default ChapterContent;
