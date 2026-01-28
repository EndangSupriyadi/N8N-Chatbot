
import React, { useRef, useEffect, useState } from 'react';
import { Message } from '../types';
import ChatMessage from './ChatMessage';
import { Loader2, AlertCircle, Clock } from 'lucide-react';

interface ChatListProps {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
}

const ChatList: React.FC<ChatListProps> = ({ messages, isLoading, error }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [showLongWaitMessage, setShowLongWaitMessage] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  useEffect(() => {
    let timer: number;
    if (isLoading) {
      timer = window.setTimeout(() => setShowLongWaitMessage(true), 6000);
    } else {
      setShowLongWaitMessage(false);
    }
    return () => clearTimeout(timer);
  }, [isLoading]);

  return (
    <div className="flex-1 overflow-y-auto px-4 py-8 space-y-2 scroll-smooth">
      <div className="max-w-4xl mx-auto space-y-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}
        
        {isLoading && (
          <div className="flex flex-col items-start mb-6">
            <div className="flex flex-row items-center">
              <div className="flex-shrink-0 h-9 w-9 rounded-full bg-slate-200 flex items-center justify-center mr-3">
                <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
              </div>
              <div className="px-4 py-3 bg-white border border-slate-100 rounded-2xl rounded-tl-none shadow-sm italic text-slate-400 text-sm">
                Menunggu respon n8n...
              </div>
            </div>
            {showLongWaitMessage && (
              <div className="ml-12 mt-2 flex items-center gap-2 text-[10px] text-amber-500 font-medium animate-pulse">
                <Clock className="w-3 h-3" />
                <span>Pertanyaan berat sedang diproses oleh AI n8n, mohon tunggu...</span>
              </div>
            )}
          </div>
        )}
        
        {error && (
          <div className="flex justify-center p-4">
            <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl flex items-center space-x-3 text-sm max-w-md shadow-sm animate-in slide-in-from-top-2">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <p>{error}</p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

export default ChatList;
