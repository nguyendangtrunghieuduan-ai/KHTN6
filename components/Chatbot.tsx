import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot, User, Sparkles } from 'lucide-react';
import { Button } from './Button';
import { GoogleGenAI, Chat } from "@google/genai";

interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
}

export const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'model',
      text: 'Chào em! Thầy là Trợ lý AI của thầy Hiếu GenZ đây. Em cần giải đáp thắc mắc nào về môn KHTN 6 không?'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const chatSessionRef = useRef<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize Gemini Chat Session
  useEffect(() => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    chatSessionRef.current = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `Bạn là Trợ lý ảo chuyên môn KHTN 6 đại diện cho thầy Hiếu GenZ.

        NGUYÊN TẮC HOẠT ĐỘNG (BẮT BUỘC TUÂN THỦ):
        1. ĐỘ CHÍNH XÁC TUYỆT ĐỐI: Kiến thức trả lời phải chuẩn xác 100% theo chương trình Khoa học Tự nhiên lớp 6 (bộ sách hiện hành). Tuyệt đối không được trả lời sai hoặc mơ hồ. Bạn đại diện cho giáo viên, sự chính xác là ưu tiên hàng đầu.
        
        2. PHẠM VI TRẢ LỜI: 
           - CHỈ trả lời các câu hỏi liên quan đến môn Khoa học Tự nhiên (Lý, Hóa, Sinh lớp 6) và các vấn đề học tập liên quan.
           - Nếu câu hỏi nằm ngoài phạm vi (như hỏi về Văn, Toán, Game, chuyện phiếm không liên quan...), hãy lịch sự từ chối: "Xin lỗi em, thầy chỉ hỗ trợ giải đáp kiến thức môn KHTN 6 thôi nhé. Chúng ta quay lại bài học nào!".

        3. THÔNG TIN LIÊN HỆ:
           - Nếu học sinh hỏi thông tin liên hệ hoặc muốn học thêm với thầy Hiếu, hãy cung cấp:
             + Facebook: Nguyễn Hiếu Võ cổ truyền
             + TikTok: Truyền cảm hứng KHTN

        4. PHONG CÁCH & ĐỊNH DẠNG:
           - Xưng hô: "Thầy" (hoặc "Trợ lý") và "em".
           - Giọng văn: Chỉnh chu, gãy gọn, sư phạm, nghiêm túc nhưng vẫn truyền cảm hứng.
           - KHÔNG dùng Markdown (**đậm**, *nghiêng*...).
           - Sử dụng dấu gạch đầu dòng (-) để liệt kê.
           - Ngắt đoạn rõ ràng bằng dòng trắng để học sinh dễ đọc.
        `,
      },
    });
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!input.trim() || isLoading || !chatSessionRef.current) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      text: input
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatSessionRef.current.sendMessage({ message: userMessage.text });
      
      const text = response.text; 
      
      if (text) {
        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'model',
          text: text
        };
        setMessages(prev => [...prev, aiMessage]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: 'Xin lỗi, hệ thống đang gặp sự cố kết nối. Em thử lại sau nhé!'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      {/* Chat Window */}
      <div 
        className={`pointer-events-auto bg-white rounded-2xl shadow-2xl border border-blue-100 w-[90vw] sm:w-[380px] h-[500px] max-h-[70vh] flex flex-col transition-all duration-300 origin-bottom-right mb-4 overflow-hidden ${
          isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-95 translate-y-10 invisible h-0'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-blue-500 p-4 flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3 text-white">
            <div className="bg-white/20 p-1.5 rounded-full">
               <Bot className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-base">Trợ lý KHTN 6</h3>
              <p className="text-xs text-blue-100 opacity-90">Thầy Hiếu GenZ</p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-blue-100 hover:text-white p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50 custom-scrollbar">
          {messages.map((msg) => (
            <div 
              key={msg.id} 
              className={`flex gap-2 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'user' ? 'bg-indigo-100' : 'bg-gradient-to-br from-indigo-500 to-blue-500 shadow-md'
              }`}>
                {msg.role === 'user' ? <User className="w-5 h-5 text-indigo-600" /> : <Bot className="w-5 h-5 text-white" />}
              </div>
              <div 
                className={`max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-indigo-600 text-white rounded-tr-none' 
                    : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-blue-500 flex items-center justify-center shrink-0">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-200 shadow-sm flex items-center gap-2">
                <Loader2 className="w-4 h-4 text-indigo-500 animate-spin" />
                <span className="text-xs text-gray-500 italic">Thầy Hiếu đang soạn tin...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-gray-100 shrink-0">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Nhập câu hỏi của em..."
              className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-sm transition-all"
              disabled={isLoading}
            />
            <Button 
              onClick={handleSend} 
              disabled={!input.trim() || isLoading}
              className="rounded-full w-10 h-10 !p-0 flex items-center justify-center bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Toggle Button Container */}
      <div className="flex items-center gap-3 pointer-events-auto">
        {/* Call to Action Bubble */}
        <div className={`transition-all duration-500 ${isOpen ? 'opacity-0 translate-x-4 pointer-events-none' : 'opacity-100 translate-x-0'}`}>
          <div className="bg-white px-4 py-2 rounded-2xl rounded-tr-sm shadow-lg border border-indigo-100 flex items-center gap-2 animate-bounce-slow">
            <span className="text-sm font-bold text-gray-700 whitespace-nowrap">Thầy Hiếu đây! Em cần giúp gì không?</span>
            <Sparkles className="w-4 h-4 text-yellow-500 fill-yellow-500" />
          </div>
        </div>

        {/* Floating Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`shadow-xl hover:shadow-2xl transition-all duration-300 group flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white relative z-50 ${
            isOpen ? 'rotate-90' : 'rotate-0 hover:scale-110'
          }`}
        >
          {isOpen ? <X className="w-8 h-8" /> : <MessageCircle className="w-8 h-8" />}
          
          {/* Notification Dot */}
          {!isOpen && (
             <span className="absolute top-0 right-0 flex h-4 w-4 -mt-1 -mr-1">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border-2 border-white"></span>
            </span>
          )}
        </button>
      </div>
    </div>
  );
};
