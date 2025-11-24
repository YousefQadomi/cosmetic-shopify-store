import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, ChevronRight } from 'lucide-react';
import { getBeautyAdvice } from '../services/geminiService';
import { MOCK_PRODUCTS } from '../constants';
import { AiMessage } from '../types';

const SUGGESTED_QUESTIONS = [
  "I have very dry skin",
  "How to fix acne?",
  "Anti-aging routine?",
  "My hair is damaged"
];

export const BeautyAdvisor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiMessage[]>([
    { role: 'model', text: 'Bonjour! I am your personal Lumière Skin Consultant. Tell me a little about your skin or hair concerns today?' }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (textOverride?: string) => {
    const textToSend = textOverride || input;
    if (!textToSend.trim()) return;

    const userMsg: AiMessage = { role: 'user', text: textToSend };
    
    // Optimistically update UI
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    // Prepare context
    const productContext = MOCK_PRODUCTS.map(p => 
      `- ${p.name} (${p.category}): $${p.price}. ${p.description}. Key tags: ${p.tags.join(', ')}`
    ).join('\n');
    
    // Get response with full history
    const currentHistory = [...messages, userMsg];
    const advice = await getBeautyAdvice(currentHistory, productContext);
    
    setMessages(prev => [...prev, { role: 'model', text: advice }]);
    setIsLoading(false);
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-40 bg-brand-900 text-white p-4 rounded-full shadow-xl hover:bg-brand-800 transition-all duration-300 hover:scale-105 ${isOpen ? 'hidden' : 'flex'} items-center gap-3 group`}
        aria-label="Open Beauty Advisor"
      >
        <Sparkles className="w-6 h-6 group-hover:animate-pulse" />
        <span className="font-serif font-medium tracking-wide pr-1 hidden md:inline">Expert Advice</span>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-[90vw] md:w-[400px] bg-white rounded-2xl shadow-2xl border border-brand-100 flex flex-col overflow-hidden animate-fade-in-up h-[600px] max-h-[80vh]">
          {/* Header */}
          <div className="bg-brand-900 p-5 flex justify-between items-center text-white shadow-md">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 p-2 rounded-full">
                <Sparkles className="w-5 h-5 text-brand-100" />
              </div>
              <div>
                <h3 className="font-serif text-lg font-medium">Lumière Advisor</h3>
                <p className="text-xs text-brand-200 font-light tracking-wide">AI-Powered Dermatologist</p>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="hover:bg-white/10 p-2 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 bg-gradient-to-b from-brand-50/50 to-white space-y-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start animate-fade-in'}`}>
                <div className={`max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                    ? 'bg-brand-900 text-white rounded-br-none' 
                    : 'bg-white border border-brand-100 text-gray-800 rounded-bl-none'
                }`}>
                  {/* Simple markdown-like parsing for bullet points if needed, otherwise plain text */}
                  {msg.text.split('\n').map((line, i) => (
                    <p key={i} className={line.trim().startsWith('-') ? 'ml-4 list-disc' : 'mb-1 last:mb-0'}>
                      {line}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            
            {/* Suggested Questions (Only show if few messages) */}
            {messages.length === 1 && !isLoading && (
              <div className="mt-8">
                <p className="text-xs text-gray-400 font-medium uppercase tracking-widest mb-3 text-center">Tell me about your concern</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      onClick={() => handleSend(q)}
                      className="bg-white border border-brand-200 text-brand-900 text-xs px-4 py-2 rounded-full hover:bg-brand-50 hover:border-brand-300 transition-colors shadow-sm flex items-center gap-1"
                    >
                      {q} <ChevronRight size={12} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white border border-brand-100 p-4 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1.5 w-16 justify-center">
                  <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1.5 h-1.5 bg-brand-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex items-center gap-2 bg-gray-50 rounded-full border border-gray-200 px-2 py-2 focus-within:ring-1 focus-within:ring-brand-300 focus-within:border-brand-300 transition-all shadow-inner">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask about skincare, products, or tips..."
                className="flex-1 bg-transparent px-4 text-sm focus:outline-none text-gray-800 placeholder-gray-400"
              />
              <button 
                onClick={() => handleSend()}
                disabled={!input.trim() || isLoading}
                className="p-2 bg-brand-900 text-white rounded-full hover:bg-brand-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};