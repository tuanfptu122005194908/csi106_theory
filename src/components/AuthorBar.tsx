import { Facebook, Youtube, Settings, LogOut } from "lucide-react";
import { useAI } from "@/contexts/AIContext";

interface AuthorBarProps {
  onOpenSettings: () => void;
}

const AuthorBar = ({ onOpenSettings }: AuthorBarProps) => {
  const { isConfigured, config, clearConfig } = useAI();

  return (
    <div className="glass-strong sticky top-0 z-50 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-foreground">
            Author: <span className="gradient-text font-bold">Tuấn và Quân</span>
          </span>
          <a
            href="https://www.facebook.com/tuanvaquan"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ocean hover:text-ocean/80 transition-colors"
          >
            <Facebook size={18} />
          </a>
          <a
            href="https://www.youtube.com/@tuanvaquanfptu"
            target="_blank"
            rel="noopener noreferrer"
            className="text-destructive hover:text-destructive/80 transition-colors"
          >
            <Youtube size={18} />
          </a>
        </div>

        <div className="flex items-center gap-3">
          {isConfigured && (
            <span className="text-xs px-2 py-1 rounded-full bg-mint/20 text-mint font-medium">
              {config?.provider === "openai" ? "OpenAI" : "Groq"}
            </span>
          )}
          <button
            onClick={onOpenSettings}
            className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            <Settings size={18} />
          </button>
          {isConfigured && (
            <button
              onClick={clearConfig}
              className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
              title="Đăng xuất API"
            >
              <LogOut size={18} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthorBar;
