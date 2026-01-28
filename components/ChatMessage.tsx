
import React from 'react';
import { Message } from '../types';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) {
    return (
      <div className="flex justify-center w-full my-4">
        <div className="px-4 py-1.5 bg-slate-100 rounded-full text-[11px] text-slate-500 font-medium uppercase tracking-widest flex items-center gap-2 border border-slate-200/50">
          <span className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></span>
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {message.message}
          </ReactMarkdown>
          <span className="w-1 h-1 bg-slate-400 rounded-full animate-pulse"></span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex w-full mb-6 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[85%] sm:max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`flex-shrink-0 h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold shadow-sm ${
          isUser ? 'bg-indigo-600 text-white ml-3' : 'bg-slate-200 text-slate-600 mr-3'
        }`}>
          {isUser ? 'U' : 'AI'}
        </div>
        
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`px-4 py-3 rounded-2xl shadow-sm text-sm sm:text-base leading-relaxed ${
            isUser 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none'
          }`}>
            <div className={`prose ${isUser ? 'text-white' : 'text-slate-800'}`}>
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {message.message}
              </ReactMarkdown>
            </div>
          </div>
          <span className="text-[10px] text-slate-400 mt-1 uppercase tracking-wider font-medium">
            {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
