import { useState } from "react";
import { X, Key, Zap, Brain, Copy, Check, ExternalLink } from "lucide-react";
import { useAI, type AIProvider as AIProviderType } from "@/contexts/AIContext";

interface APIKeyModalProps {
  open: boolean;
  onClose: () => void;
}

const APIKeyModal = ({ open, onClose }: APIKeyModalProps) => {
  const { setConfig, config } = useAI();
  const [provider, setProvider] = useState<AIProviderType>(config?.provider || "groq");
  const [apiKey, setApiKey] = useState(config?.apiKey || "");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (!apiKey.trim()) {
      setError("Vui lòng nhập API Key");
      return;
    }
    if (provider === "openai" && !apiKey.startsWith("sk-")) {
      setError("OpenAI API key phải bắt đầu bằng 'sk-'");
      return;
    }
    if (provider === "groq" && !apiKey.startsWith("gsk_")) {
      setError("Groq API key phải bắt đầu bằng 'gsk_'");
      return;
    }
    setConfig({ provider, apiKey: apiKey.trim() });
    setError("");
    onClose();
  };

  return open ? (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-white rounded-3xl p-8 w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-sakura/10 rounded-xl">
                <Key className="text-sakura" size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Cấu hình AI</h2>
                <p className="text-sm text-gray-600">Bắt đầu với AI-powered learning</p>
              </div>
            </div>
            <button onClick={onClose} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
              <X size={24} className="text-gray-600" />
            </button>
          </div>

          {/* Provider Selection */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Chọn nhà cung cấp AI</h3>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => { setProvider("groq"); setError(""); }}
                className={`p-5 rounded-2xl border-2 transition-all text-left ${
                  provider === "groq"
                    ? "border-sakura bg-sakura/5 shadow-lg ring-2 ring-sakura/20"
                    : "border-gray-200 hover:border-sakura/40 hover:bg-gray-50"
                }`}
              >
                <Zap className={`mb-3 ${provider === "groq" ? "text-sakura" : "text-gray-600"}`} size={32} />
                <div className="font-bold text-base mb-1">Groq</div>
                <div className="text-sm text-gray-600">Miễn phí • Nhanh chóng • Độ tin cậy cao</div>
                {provider === "groq" && (
                  <div className="mt-2 text-xs text-sakura font-semibold">Đã chọn</div>
                )}
              </button>
              <button
                onClick={() => { setProvider("openai"); setError(""); }}
                className={`p-5 rounded-2xl border-2 transition-all text-left ${
                  provider === "openai"
                    ? "border-ocean bg-ocean/5 shadow-lg ring-2 ring-ocean/20"
                    : "border-gray-200 hover:border-ocean/40 hover:bg-gray-50"
                }`}
              >
                <Brain className={`mb-3 ${provider === "openai" ? "text-ocean" : "text-gray-600"}`} size={32} />
                <div className="font-bold text-base mb-1">OpenAI</div>
                <div className="text-sm text-gray-600">GPT-4o mini • Chất lượng cao • Chi phí thấp</div>
                {provider === "openai" && (
                  <div className="mt-2 text-xs text-ocean font-semibold">Đã chọn</div>
                )}
              </button>
            </div>
          </div>

          {/* API Key Input */}
          <div className="mb-8">
            <label className="text-base font-bold text-gray-900 mb-2 block">
              {provider === "groq" ? "Groq" : "OpenAI"} API Key
            </label>
            <div className="relative">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => { setApiKey(e.target.value); setError(""); }}
                placeholder={provider === "groq" ? "gsk_..." : "sk-..."}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-sakura/50 focus:border-sakura transition-all text-base"
              />
              {apiKey && (
                <button
                  type="button"
                  onClick={() => handleCopy(apiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-lg hover:bg-gray-100 transition-colors"
                >
                  {copied ? <Check size={16} className="text-green-600" /> : <Copy size={16} className="text-gray-600" />}
                </button>
              )}
            </div>
            {error && <p className="text-sm text-red-600 mt-2 font-medium">{error}</p>}
          </div>

          {/* Detailed Setup Guide */}
          <div className="mb-8">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Hướng dẫn lấy API Key</h3>
            
            {provider === "groq" ? (
              <div className="space-y-4">
                <div className="bg-sakura/5 border border-sakura/20 rounded-xl p-4">
                  <h4 className="font-bold text-sakura mb-2 flex items-center gap-2">
                    <Zap size={18} /> Groq (Khuyên dùng)
                  </h4>
                  <ol className="space-y-3 text-sm text-gray-700">
                    <li className="flex gap-2">
                      <span className="font-bold text-sakura">1.</span>
                      <div>
                        <p className="font-medium">Truy cập <a href="https://console.groq.com" target="_blank" rel="noopener noreferrer" className="text-sakura underline hover:text-sakura/80 flex items-center gap-1">console.groq.com <ExternalLink size={12} /></a></p>
                        <p className="text-gray-600 text-xs mt-1">Đăng nhập bằng Google, GitHub hoặc email</p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-sakura">2.</span>
                      <div>
                        <p className="font-medium">Vào mục "API Keys" ở menu bên trái</p>
                        <p className="text-gray-600 text-xs mt-1">Hoặc truy cập trực tiếp: <a href="https://console.groq.com/keys" target="_blank" rel="noopener noreferrer" className="text-sakura underline hover:text-sakura/80 flex items-center gap-1">console.groq.com/keys <ExternalLink size={12} /></a></p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-sakura">3.</span>
                      <div>
                        <p className="font-medium">Nhấn "Create API Key"</p>
                        <p className="text-gray-600 text-xs mt-1">Đặt tên cho API key (ví dụ: "CSI106 Learning")</p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-sakura">4.</span>
                      <div>
                        <p className="font-medium">Sao chép API key</p>
                        <p className="text-gray-600 text-xs mt-1">API key sẽ có dạng: <code className="bg-gray-100 px-2 py-1 rounded text-xs">gsk_xxx...</code></p>
                        <p className="text-red-600 text-xs mt-1 font-medium">Lưu ngay API key vì sẽ không hiển thị lại!</p>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-xs text-green-800 font-medium">Groq miễn phí và rất nhanh cho việc học tập!</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-ocean/5 border border-ocean/20 rounded-xl p-4">
                  <h4 className="font-bold text-ocean mb-2 flex items-center gap-2">
                    <Brain size={18} /> OpenAI
                  </h4>
                  <ol className="space-y-3 text-sm text-gray-700">
                    <li className="flex gap-2">
                      <span className="font-bold text-ocean">1.</span>
                      <div>
                        <p className="font-medium">Truy cập <a href="https://platform.openai.com" target="_blank" rel="noopener noreferrer" className="text-ocean underline hover:text-ocean/80 flex items-center gap-1">platform.openai.com <ExternalLink size={12} /></a></p>
                        <p className="text-gray-600 text-xs mt-1">Đăng nhập bằng Google, GitHub hoặc email</p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-ocean">2.</span>
                      <div>
                        <p className="font-medium">Vào mục "API Keys" ở menu bên trái</p>
                        <p className="text-gray-600 text-xs mt-1">Hoặc truy cập: <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-ocean underline hover:text-ocean/80 flex items-center gap-1">platform.openai.com/api-keys <ExternalLink size={12} /></a></p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-ocean">3.</span>
                      <div>
                        <p className="font-medium">Nhấn "Create new secret key"</p>
                        <p className="text-gray-600 text-xs mt-1">Đặt tên và chọn permissions (mặc định là đủ)</p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-ocean">4.</span>
                      <div>
                        <p className="font-medium">Sao chép API key</p>
                        <p className="text-gray-600 text-xs mt-1">API key sẽ có dạng: <code className="bg-gray-100 px-2 py-1 rounded text-xs">sk-xxx...</code></p>
                        <p className="text-red-600 text-xs mt-1 font-medium">Lưu ngay API key vì sẽ không hiển thị lại!</p>
                      </div>
                    </li>
                    <li className="flex gap-2">
                      <span className="font-bold text-ocean">5.</span>
                      <div>
                        <p className="font-medium">Nạp tiền vào tài khoản</p>
                        <p className="text-gray-600 text-xs mt-1">Cần nạp tối thiểu $5 để sử dụng API</p>
                      </div>
                    </li>
                  </ol>
                  <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-xs text-blue-800 font-medium">OpenAI có phí nhưng chất lượng rất cao</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition-colors"
            >
              Để sau
            </button>
            <button
              onClick={handleSave}
              className="flex-1 py-3 rounded-xl bg-sakura text-white font-bold hover:bg-sakura/90 transition-colors shadow-lg"
            >
              Lưu và bắt đầu học
            </button>
          </div>
          
          <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <p className="text-xs text-amber-800">
              API key của bạn được lưu an toàn trên trình duyệt và không bao giờ được chia sẻ với bên thứ ba.
            </p>
          </div>
        </div>
      </div>
    ) : null;
};

export default APIKeyModal;
