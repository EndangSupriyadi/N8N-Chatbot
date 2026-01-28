
import React, { useState, useCallback, useEffect } from 'react';
import { Message, ChatState } from './types';
import { sendMessageToN8n } from './services/n8nService';
import Header from './components/Header';
import ChatList from './components/ChatList';
import ChatInput from './components/ChatInput';
import SettingsModal from './components/SettingsModal';

const DEFAULT_WEBHOOK = 'https://unseparative-unescheatable-yvonne.ngrok-free.dev/webhook-test/chat-bot';

// Helper untuk membuat ID unik sederhana
const generateSessionId = () => `sess-${Math.random().toString(36).substring(2, 15)}`;

const App: React.FC = () => {
  const [state, setState] = useState<ChatState>({
    messages: [
      {
        id: 'initial-greeting',
        role: 'assistant',
        message: 'Halo! Ada yang bisa saya bantu hari ini?',
        timestamp: new Date(),
      },
    ],
    isLoading: false,
    error: null,
    webhookUrl: localStorage.getItem('n8n_webhook_url') || DEFAULT_WEBHOOK,
    sessionId: localStorage.getItem('n8n_session_id') || generateSessionId(),
  });

  const [inputValue, setInputValue] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  // Simpan sessionId agar tidak berubah saat refresh jika diinginkan
  useEffect(() => {
    localStorage.setItem('n8n_session_id', state.sessionId);
  }, [state.sessionId]);

  const handleSaveSettings = () => {
    localStorage.setItem('n8n_webhook_url', state.webhookUrl);
    setShowSettings(false);
  };

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    const messageText = inputValue.trim();
    if (!messageText || state.isLoading) return;

    if (!state.webhookUrl) {
      setState(prev => ({ ...prev, error: 'Atur Webhook URL di pengaturan.' }));
      setShowSettings(true);
      return;
    }

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      role: 'user',
      message: messageText,
      timestamp: new Date(),
    };

    // Ambil riwayat percakapan asli (tanpa salam pembuka)
    const actualHistory = state.messages.filter(
      m => m.id !== 'initial-greeting' && m.role !== 'system'
    );

    const historyPayload = actualHistory.map(m => ({ 
      role: m.role === 'assistant' ? 'ai' : 'human', 
      content: m.message 
    }));

    // Update UI
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));
    setInputValue('');

    try {
      // Kirim pesan ke n8n dengan Session ID
      const responseText = await sendMessageToN8n(
        state.webhookUrl, 
        messageText, 
        historyPayload,
        state.sessionId
      );

      const assistantMessage: Message = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        message: responseText,
        timestamp: new Date(),
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, assistantMessage],
        isLoading: false,
      }));
    } catch (err) {
      setState(prev => ({
        ...prev,
        isLoading: false,
        error: err instanceof Error ? err.message : 'Gagal menghubungi n8n.',
      }));
    }
  };

  const clearChat = useCallback(() => {
    if (window.confirm('Hapus semua percakapan dan reset sesi?')) {
      const newSessionId = generateSessionId();
      setState(prev => ({
        ...prev,
        messages: [
          {
            id: 'initial-greeting',
            role: 'assistant',
            message: 'Halo! Ada yang bisa saya bantu hari ini?',
            timestamp: new Date(),
          },
        ],
        error: null,
        sessionId: newSessionId
      }));
    }
  }, []);

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 overflow-hidden font-sans">
      <Header 
        isConnected={!!state.webhookUrl} 
        showSettings={showSettings}
        onToggleSettings={() => setShowSettings(!showSettings)}
        onClearChat={clearChat}
      />

      <main className="flex-1 flex overflow-hidden relative">
        {showSettings && (
          <SettingsModal 
            webhookUrl={state.webhookUrl}
            onUrlChange={(url) => setState(prev => ({ ...prev, webhookUrl: url }))}
            onSave={handleSaveSettings}
            onClose={() => setShowSettings(false)}
          />
        )}

        <div className="flex-1 flex flex-col min-w-0 bg-white sm:bg-slate-50">
          <ChatList 
            messages={state.messages} 
            isLoading={state.isLoading} 
            error={state.error} 
          />

          <ChatInput 
            value={inputValue}
            onChange={setInputValue}
            onSubmit={handleSendMessage}
            isLoading={state.isLoading}
            disabled={!state.webhookUrl}
          />
        </div>
      </main>
    </div>
  );
};

export default App;
