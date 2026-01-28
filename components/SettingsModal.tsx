
import React, { useState } from 'react';
import { AlertCircle, ChevronRight, CheckCircle2, Loader2, Globe, HelpCircle, ShieldAlert } from 'lucide-react';
import { testConnection } from '../services/n8nService';

interface SettingsModalProps {
  webhookUrl: string;
  onUrlChange: (url: string) => void;
  onSave: () => void;
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ webhookUrl, onUrlChange, onSave, onClose }) => {
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'failed'>('idle');

  const handleTestConnection = async () => {
    if (!webhookUrl) return;
    setTestStatus('testing');
    const success = await testConnection(webhookUrl);
    setTestStatus(success ? 'success' : 'failed');
    setTimeout(() => setTestStatus('idle'), 3000);
  };

  const isHttps = webhookUrl.toLowerCase().startsWith('https://');
  const isTestUrl = webhookUrl.toLowerCase().includes('/webhook-test/');

  return (
    <div className="absolute inset-0 z-20 flex items-center justify-center p-4 font-sans text-left">
      <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="px-6 py-5 border-b border-slate-100 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Konfigurasi n8n</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-2xl leading-none">&times;</button>
        </div>
        
        <div className="p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Webhook URL
              </label>
              <div className="flex gap-2">
                {isTestUrl && (
                  <span className="text-[10px] flex items-center gap-1 font-bold text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                    TEST URL
                  </span>
                )}
                {webhookUrl && (
                  <span className={`text-[10px] flex items-center gap-1 font-bold ${isHttps ? 'text-green-600' : 'text-red-600'}`}>
                    <Globe className="w-3 h-3" />
                    {isHttps ? 'HTTPS' : 'HTTP'}
                  </span>
                )}
              </div>
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                placeholder="https://.../webhook/..."
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all outline-none text-sm font-mono bg-slate-50"
                value={webhookUrl}
                onChange={(e) => onUrlChange(e.target.value)}
              />
              <button
                onClick={handleTestConnection}
                disabled={!webhookUrl || testStatus === 'testing'}
                className={`px-4 rounded-xl text-xs font-bold transition-all border ${
                  testStatus === 'success' ? 'bg-green-50 border-green-200 text-green-600' :
                  testStatus === 'failed' ? 'bg-red-50 border-red-200 text-red-600' :
                  'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {testStatus === 'testing' ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 
                 testStatus === 'success' ? <CheckCircle2 className="w-4 h-4 mx-auto" /> :
                 testStatus === 'failed' ? <AlertCircle className="w-4 h-4 mx-auto" /> : 
                 'Test'}
              </button>
            </div>
            {isTestUrl && (
              <p className="text-[11px] text-amber-600 bg-amber-50 p-3 rounded-lg border border-amber-100 leading-relaxed">
                <strong>Penting:</strong> Anda menggunakan URL <b>TEST</b>. Klik <b>"Execute Workflow"</b> di n8n setiap kali mencoba.
              </p>
            )}
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-red-500 uppercase tracking-widest flex items-center gap-2">
              <ShieldAlert className="w-3 h-3" /> Mengatasi "Failed to Fetch" (CORS)
            </h3>
            
            <div className="p-4 bg-red-50 rounded-xl border border-red-100 space-y-3 text-[11px] text-red-800 leading-relaxed">
              <p>Jika muncul error <b>"Failed to fetch"</b>, browser Anda memblokir request karena masalah keamanan (CORS). Cara mengatasinya:</p>
              <ol className="list-decimal ml-4 space-y-1 font-medium">
                <li>Buka file konfigurasi n8n Anda (atau environment variables).</li>
                <li>Tambahkan: <code className="bg-red-100 px-1 rounded">N8N_CORS_ALLOWED_ORIGINS=*</code></li>
                <li>Restart n8n Anda.</li>
                <li>Jika menggunakan <b>ngrok</b>, pastikan tunnel masih aktif.</li>
              </ol>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <HelpCircle className="w-3 h-3" /> Tips Alur n8n
            </h3>
            
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-[11px] text-slate-600 leading-relaxed">
              <ul className="list-disc ml-4 space-y-1">
                <li>Gunakan node <b>Respond to Webhook</b> di akhir.</li>
                <li>Pastikan Webhook menggunakan method <b>POST</b>.</li>
                <li>Gunakan <b>Session ID</b> di n8n untuk memori: <code className="bg-slate-200 px-1 rounded text-indigo-700">{"{{$json.body.sessionId}}"}</code></li>
              </ul>
            </div>
          </div>

          <button 
            onClick={onSave}
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-200 flex items-center justify-center space-x-2"
          >
            <span>Simpan Konfigurasi</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
