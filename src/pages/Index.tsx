import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import { AIProvider } from "@/contexts/AIContext";
import HeroBanner from "@/components/HeroBanner";
import AuthorBar from "@/components/AuthorBar";
import ChapterSidebar from "@/components/ChapterSidebar";
import ChapterContent from "@/components/ChapterContent";
import WelcomeScreen from "@/components/WelcomeScreen";
import APIKeyModal from "@/components/APIKeyModal";

const Index = () => {
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(true); // Open on first load

  // Check if API key is already configured
  useEffect(() => {
    const savedConfig = localStorage.getItem('ai_config');
    if (savedConfig) {
      try {
        const config = JSON.parse(savedConfig);
        if (config.apiKey) {
          setSettingsOpen(false); // Close if API key exists
        }
      } catch (e) {
        // Keep open if config is invalid
      }
    }
  }, []);

  return (
    <AIProvider>
      <div className="min-h-screen bg-background">
        <HeroBanner />
        <AuthorBar onOpenSettings={() => setSettingsOpen(true)} />

        {/* Mobile menu button */}
        <div className="lg:hidden fixed bottom-6 left-6 z-40">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-4 rounded-full bg-sakura text-white shadow-2xl border-2 border-white/50"
          >
            <Menu size={28} />
          </button>
        </div>

        <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
          <ChapterSidebar
            selectedChapter={selectedChapter}
            onSelectChapter={setSelectedChapter}
            isOpen={sidebarOpen}
            onToggle={() => setSidebarOpen(!sidebarOpen)}
          />

          {selectedChapter ? (
            <ChapterContent
              chapterId={selectedChapter}
              onOpenSettings={() => setSettingsOpen(true)}
            />
          ) : (
            <WelcomeScreen />
          )}
        </div>

        <APIKeyModal open={settingsOpen} onClose={() => setSettingsOpen(false)} />
      </div>
    </AIProvider>
  );
};

export default Index;
