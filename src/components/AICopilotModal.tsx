import { useState, useRef, useEffect } from 'react';
import { Sparkles, X, Send, Bot, User, RefreshCw, MessageSquare } from 'lucide-react';
import { useApp } from '../lib/store';
import { askCampusCopilot } from '../lib/ai';
import type { ChatMessage } from '../types';

interface AICopilotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_PROMPTS = [
  'Which algorithms textbook is listed on campus?',
  'What are the best study tips for CS201?',
  'Compare Cormen vs Kleinberg algorithms',
  'How much can I save on calculus books?',
];

export default function AICopilotModal({ isOpen, onClose }: AICopilotModalProps) {
  const { listings } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content:
        '👋 Hi! I am your **Campus AI Copilot** powered by Google Gemini 3.7. Ask me about textbook recommendations, syllabus topics, fair pricing, or study tips for any course on campus!',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (queryText?: string) => {
    const text = (queryText || input).trim();
    if (!text || isLoading) return;

    const userMsg: ChatMessage = {
      id: crypto.randomUUID(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map((m) => ({ role: m.role, content: m.content }));
      const reply = await askCampusCopilot(text, history, listings);

      const botMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Copilot error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: 'assistant',
          content: 'Sorry, I ran into an issue connecting to the AI model. Please try asking again!',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FAF7F2] border border-[#E0D8CC] rounded-3xl w-full max-w-2xl h-[620px] max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#1A1817] text-[#FAF7F2] flex items-center justify-between border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#BD8E36] text-[#1A1817] flex items-center justify-center font-bold shadow-sm">
              <Sparkles size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif text-lg font-normal text-white leading-none">
                  Campus AI Copilot
                </h3>
                <span className="text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-white/15 text-[#DFD8CE]">
                  Gemini 3.7
                </span>
              </div>
              <p className="text-[11px] text-[#8A8175] mt-1">
                Academic & textbook assistant with inventory awareness
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-[#DFD8CE] hover:text-white flex items-center justify-center transition-colors border-none cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Message List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.role === 'assistant' && (
                <div className="w-8 h-8 rounded-full bg-[#1A1817] text-[#FAF7F2] flex items-center justify-center shrink-0 mt-1">
                  <Bot size={15} />
                </div>
              )}

              <div
                className={`max-w-[82%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed space-y-2 ${
                  m.role === 'user'
                    ? 'bg-[#1A1817] text-[#FAF7F2] rounded-tr-sm'
                    : 'bg-white border border-[#E0D8CC] text-[#1A1817] rounded-tl-sm shadow-sm'
                }`}
              >
                <div className="whitespace-pre-wrap">{m.content}</div>
                <div
                  className={`text-[10px] ${
                    m.role === 'user' ? 'text-[#8A8175] text-right' : 'text-[#8A8175]'
                  }`}
                >
                  {m.timestamp}
                </div>
              </div>

              {m.role === 'user' && (
                <div className="w-8 h-8 rounded-full bg-[#C25741] text-white flex items-center justify-center shrink-0 mt-1">
                  <User size={15} />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start items-center">
              <div className="w-8 h-8 rounded-full bg-[#1A1817] text-[#FAF7F2] flex items-center justify-center shrink-0">
                <Bot size={15} />
              </div>
              <div className="bg-white border border-[#E0D8CC] rounded-2xl rounded-tl-sm p-4 text-xs text-[#8A8175] flex items-center gap-2 shadow-sm">
                <RefreshCw size={14} className="animate-spin text-[#C25741]" />
                <span>Thinking and analyzing campus inventory...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        {messages.length < 3 && (
          <div className="px-4 sm:px-6 pb-2">
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#8A8175] mb-2">
              <MessageSquare size={12} /> Suggested Questions
            </div>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="text-xs py-1.5 px-3 rounded-full bg-white border border-[#E0D8CC] hover:border-[#1A1817] text-[#1A1817] transition-all cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="p-4 bg-[#F6F1E9] border-t border-[#E0D8CC]">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about books, syllabus topics, or course codes (e.g., CS201)..."
              className="flex-1 bg-white border border-[#E0D8CC] rounded-full px-4 py-3 text-xs sm:text-sm text-[#1A1817] placeholder:text-[#8A8175] focus:outline-none focus:border-[#1A1817]"
              disabled={isLoading}
            />

            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="w-11 h-11 rounded-full bg-[#1A1817] hover:bg-[#C25741] text-[#FAF7F2] flex items-center justify-center transition-all disabled:opacity-40 disabled:cursor-not-allowed border-none cursor-pointer shrink-0 shadow-sm"
            >
              <Send size={16} />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
