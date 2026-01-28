
import React from 'react';
import { Send, Loader2, ExternalLink } from 'lucide-react';

interface ChatInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  disabled: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({ value, onChange, onSubmit, isLoading, disabled }) => {
  return (
    <div className="p-4 sm:p-6 bg-white sm:bg-transparent">
      <form onSubmit={onSubmit} className="max-w-4xl mx-auto relative group">
        <div className="flex items-center glass-panel rounded-2xl shadow-xl shadow-slate-200 border border-slate-200 overflow-hidden focus-within:ring-2 focus-within:ring-indigo-500/20 focus-within:border-indigo-300 transition-all">
          <input
            type="text"
            placeholder={disabled ? "Harap setel Webhook URL di pengaturan" : "Ketik pesan untuk n8n..."}
            disabled={disabled || isLoading}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="flex-1 px-5 py-4 bg-transparent outline-none text-slate-800 placeholder:text-slate-400 text-sm sm:text-base"
          />
          <button
            type="submit"
            disabled={!value.trim() || isLoading || disabled}
            className={`flex items-center justify-center h-10 w-10 sm:h-12 sm:w-12 rounded-xl mr-2 transition-all ${
              value.trim() && !isLoading && !disabled
                ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-200'
                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
            }`}
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
        <div className="mt-2 text-[10px] text-center text-slate-400 flex items-center justify-center space-x-1">
          <span>Terhubung ke n8n melalui Webhook POST request</span>
          <span className="text-slate-300">•</span>
          <a href="https://n8n.io" target="_blank" rel="noreferrer" className="hover:text-indigo-500 transition-colors flex items-center">
            Docs <ExternalLink className="w-2 h-2 ml-0.5" />
          </a>
        </div>
      </form>
    </div>
  );
};

export default ChatInput;
