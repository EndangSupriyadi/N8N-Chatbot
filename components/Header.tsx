
import React from 'react';
import { MessageSquare, Trash2, Settings } from 'lucide-react';

interface HeaderProps {
  isConnected: boolean;
  showSettings: boolean;
  onToggleSettings: () => void;
  onClearChat: () => void;
}

const Header: React.FC<HeaderProps> = ({ isConnected, showSettings, onToggleSettings, onClearChat }) => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-white border-b border-slate-200 z-10 shadow-sm">
      <div className="flex items-center space-x-3">
        <div className="bg-indigo-600 p-2 rounded-lg shadow-indigo-200 shadow-lg">
          <MessageSquare className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-lg text-slate-800">n8n Chatbot</h1>
          <div className="flex items-center space-x-1">
            <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
            <span className="text-[10px] text-slate-500 font-medium uppercase tracking-tighter">
              {isConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <button 
          onClick={onClearChat}
          className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors rounded-full"
          title="Clear Chat"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <button 
          onClick={onToggleSettings}
          className={`p-2 transition-colors rounded-full ${showSettings ? 'text-indigo-600 bg-indigo-50' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'}`}
          title="Settings"
        >
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
