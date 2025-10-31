'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Info, DollarSign, HelpCircle } from 'lucide-react';
import SubmitIcon from '@/assets/custom-icons/SubmitIcon';
import TruckIcon from '@/assets/custom-icons/TruckIcon';
import axios from 'axios';

const suggestions = [
  { icon: <Info className="w-3 h-3 mr-1 text-primary-500" />, label: '🤔 What is WappGPT?' },
  { icon: <DollarSign className="w-3 h-3 mr-1 text-primary-500" />, label: '💰 Pricing' },
  { icon: <HelpCircle className="w-3 h-3 mr-1 text-primary-500" />, label: '🙋‍♂️ FAQs' },
];

type ChatWidgetProps = {
  isOpen: boolean;
  closeChat: () => void;
  chatType: 'general' | 'sell';
};

export default function ChatWidget({ isOpen, closeChat, chatType }: ChatWidgetProps) {
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'ai'; content: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const getSessionKey = (type: string) => `chatSessionId_${type}`;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setSessionId(null);
      setMessages([]);
      setMessage('');
      setHasStarted(false);
    }
  }, [isOpen, chatType]);

  useEffect(() => {
    if (isOpen && !sessionId) {
      const sessionKey = getSessionKey(chatType);
      const stored = localStorage.getItem(sessionKey);
      const id = stored || crypto.randomUUID();
      localStorage.setItem(sessionKey, id);
      setSessionId(id);

      if (chatType === 'general') {
        setMessages([{ role: 'ai', content: 'Hi! I am your RV assistant. How can I help you today?' }]);
      }
    }
  }, [isOpen, chatType, sessionId]);

  useEffect(() => {
    const startSellFlow = async () => {
      if (!sessionId || chatType !== 'sell' || hasStarted) return;
      try {
        const res = await axios.post('http://localhost:5000/api/sellrv', {
          userId: sessionId,
        });

        if (res.data?.nextQuestion) {
          setMessages([{ role: 'ai', content: res.data.nextQuestion }]);
          setHasStarted(true);
        }
      } catch (err) {
        console.error('Error starting Sell RV session:', err);
      }
    };
    startSellFlow();
  }, [sessionId, chatType, hasStarted]);

  const endChat = () => {
    localStorage.removeItem(getSessionKey(chatType));
    setSessionId(null);
    setMessages([]);
    setMessage('');
    setHasStarted(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    const userMsg = message.trim();
    setMessages((prev) => [...prev, { role: 'user', content: userMsg }]);
    setMessage('');
    setIsLoading(true);

    try {
      const endpoint =
        chatType === 'general'
          ? 'http://localhost:5000/api/chatbot'
          : 'http://localhost:5000/api/sellrv';

      const payload =
        chatType === 'general'
          ? {
              message: userMsg,
              userId: sessionId || crypto.randomUUID(),
            }
          : {
              message: userMsg,
              userId: sessionId || crypto.randomUUID(),
            };

      const res = await axios.post(endpoint, payload);

      if (chatType === 'general') {
        const reply = res.data.reply || res.data.aiReply || res.data.message || 'No reply';
        setMessages((prev) => [...prev, { role: 'ai', content: reply }]);
      } else if (chatType === 'sell') {
        if (res.data.nextQuestion) {
          setMessages((prev) => [...prev, { role: 'ai', content: res.data.nextQuestion }]);
        } else if (res.data.done || res.data.completed) {
          setMessages((prev) => [...prev, { role: 'ai', content: res.data.message || 'Thank you for completing the form!' }]);
        }
      }
    } catch (err) {
      console.error('Error:', err);
      setMessages((prev) => [...prev, { role: 'ai', content: 'Sorry, something went wrong.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  return (
    <div className="fixed right-0 bottom-0 z-50 w-full sm:right-4 sm:max-w-md md:right-6 md:max-w-lg lg:max-w-xl">
      {isOpen && (
        <div className="w-full h-[90vh] bg-black rounded-t-2xl sm:rounded-2xl overflow-hidden flex flex-col animate-fade-in pointer-events-auto shadow-lg">
          <div className="flex items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
            <div className="flex items-center space-x-2 sm:space-x-3">
              <TruckIcon className="w-6 h-6 sm:w-8 sm:h-8" />
              <span className="text-sm font-semibold text-primary-500 sm:text-xl">
                AI Qualification Chat <span className="text-white">({chatType})</span>
              </span>
            </div>
            <button
              onClick={closeChat}
              className="hover:bg-white/10 p-1 rounded-full transition-colors duration-200"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </button>
          </div>

          <div className="flex-1 px-4 py-2 overflow-y-auto flex flex-col gap-4 sm:px-6 sm:gap-6">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[70vw] sm:max-w-xs text-xs shadow-md px-3 py-2 rounded-2xl ${
                    msg.role === 'user'
                      ? 'bg-dark-50 text-white rounded-br-none'
                      : 'bg-primary-500 text-black rounded-bl-none'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-primary-500 text-black text-xs px-3 py-2 rounded-2xl shadow-md">
                  Typing...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex flex-wrap gap-2 px-4 pt-4 pb-3 sm:px-6 sm:pt-6 sm:gap-3 sm:pb-4">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => setMessage(s.label)}
                className="flex items-center bg-dark-50 text-white px-3 py-1 rounded-full text-[0.6rem] sm:text-[0.62rem] font-semibold border border-dark-50 hover:bg-[#333]"
              >
                {s.icon}
                {s.label}
              </button>
            ))}
          </div>

          <div className="px-4 pb-4 sm:px-6 sm:pb-6">
            <form onSubmit={handleSendMessage} className="relative w-full">
              <textarea
                ref={inputRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type your message here..."
                rows={2}
                className="flex-1 px-3 py-3 sm:py-4 rounded-2xl bg-dark-50 text-white placeholder:text-xs sm:placeholder:text-[0.93rem] placeholder-white focus:outline-none text-sm sm:text-base resize-none min-h-[60px] sm:min-h-[80px] max-h-32 sm:max-h-40 border-t-[0.83px] border-white w-full pr-12 sm:pr-16"
                style={{ lineHeight: '1.6' }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage(e as any);
                  }
                }}
              />
              <button
                type="submit"
                className="absolute bottom-3 right-3 sm:top-3 sm:right-4 hover:bg-black p-2 sm:p-3 rounded-2xl flex items-center justify-center h-8 w-8 sm:h-11 sm:w-11"
                aria-label="Send"
              >
                <SubmitIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
