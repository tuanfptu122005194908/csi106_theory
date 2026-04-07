import { motion } from "framer-motion";
import { BookOpen, Sparkles, GraduationCap, Code, Database, Shield } from "lucide-react";

const highlights = [
  { icon: BookOpen, label: "13 Chương", desc: "Từ cơ bản đến nâng cao", color: "text-sakura" },
  { icon: Code, label: "Algorithms", desc: "Thuật toán & Lập trình", color: "text-ocean" },
  { icon: Database, label: "Database", desc: "Cơ sở dữ liệu", color: "text-lavender" },
  { icon: Shield, label: "Security", desc: "Bảo mật & Đạo đức", color: "text-mint" },
  { icon: GraduationCap, label: "FPT University", desc: "Giáo trình chính thức", color: "text-peach" },
  { icon: Sparkles, label: "AI-Powered", desc: "Tạo nội dung tự động", color: "text-sakura" },
];

const WelcomeScreen = () => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    className="flex-1 flex flex-col items-center justify-center p-8 text-center"
  >
    <motion.div
      initial={{ scale: 0.8 }}
      animate={{ scale: 1 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="w-20 h-20 rounded-2xl gradient-sakura flex items-center justify-center mb-6 animate-pulse-glow"
    >
      <BookOpen className="text-primary-foreground" size={36} />
    </motion.div>

    <h2 className="text-3xl font-bold gradient-text mb-2">Chào mừng đến CSI106</h2>
    <p className="text-muted-foreground mb-8 max-w-md">
      Chọn một chương từ menu bên trái để bắt đầu học. AI sẽ giúp bạn tạo nội dung lý thuyết chi tiết.
    </p>

    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-lg">
      {highlights.map((h, i) => (
        <motion.div
          key={h.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="glass p-4 rounded-xl text-center"
        >
          <h.icon className={`${h.color} mx-auto mb-2`} size={24} />
          <p className="font-semibold text-sm text-foreground">{h.label}</p>
          <p className="text-xs text-muted-foreground">{h.desc}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default WelcomeScreen;
