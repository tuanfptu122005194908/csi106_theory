import { BookOpen, ChevronLeft } from "lucide-react";
import { chapters } from "@/data/chapters";

interface ChapterSidebarProps {
  selectedChapter: number | null;
  onSelectChapter: (id: number) => void;
  isOpen: boolean;
  onToggle: () => void;
}

const ChapterSidebar = ({ selectedChapter, onSelectChapter, isOpen, onToggle }: ChapterSidebarProps) => {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-30 lg:hidden" onClick={onToggle} />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-80 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } lg:relative lg:translate-x-0 lg:z-0 lg:h-auto lg:max-h-[calc(100vh-120px)] lg:w-72`}
      >
        <div className="h-full glass-strong rounded-r-2xl lg:rounded-2xl p-4 overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="text-sakura" size={20} />
              <h2 className="font-bold text-foreground">Chương trình học</h2>
            </div>
            <button onClick={onToggle} className="lg:hidden p-1 rounded-lg hover:bg-muted">
              <ChevronLeft size={20} />
            </button>
          </div>

          <div className="space-y-2">
            {chapters.map((chapter) => (
              <button
                key={chapter.id}
                onClick={() => {
                  onSelectChapter(chapter.id);
                  if (window.innerWidth < 1024) onToggle();
                }}
                className={`w-full text-left p-4 rounded-xl transition-all group ${
                  selectedChapter === chapter.id
                    ? "ring-3 ring-sakura shadow-xl scale-[1.03] bg-sakura/10"
                    : "hover:shadow-lg hover:scale-[1.02] hover:bg-sakura/5 border border-border/50"
                }`}
              >
                <div className={`bg-gradient-to-r ${chapter.color} rounded-lg p-3 mb-2 shadow-md`}>
                  <span className="text-sm font-black text-white">
                    Ch. {chapter.id}
                  </span>
                </div>
                <p className="text-base font-bold text-foreground leading-tight mb-1">{chapter.title}</p>
                <p className="text-sm text-muted-foreground font-medium">{chapter.titleVi}</p>
                <div className="flex gap-1 mt-2 flex-wrap">
                  {chapter.clo.map((c) => (
                    <span key={c} className="text-xs px-2 py-1 rounded-full bg-sakura/20 text-sakura font-bold">
                      {c}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
};

export default ChapterSidebar;
