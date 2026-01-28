
import { N8nResponse } from '../types';

export const sendMessageToN8n = async (
  webhookUrl: string,
  message: string,
  history: { role: string; content: string }[],
  sessionId: string
): Promise<string> => {
  if (!webhookUrl) throw new Error('Webhook URL is required.');

  const cleanUrl = webhookUrl.trim();
  
  try {
    const response = await fetch(cleanUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'ngrok-skip-browser-warning': 'true',
      },
      body: JSON.stringify({
        sessionId: sessionId,
        chatInput: message,
        query: message,
        prompt: message,
        chatHistory: history,
        timestamp: new Date().toISOString(),
      }),
    });

    const rawBody = await response.text();

    if (!response.ok) {
      if (response.status === 404) throw new Error('URL WEBHOOK SALAH (404): Pastikan URL Production/Test sudah benar.');
      throw new Error(`n8n Error ${response.status}: ${rawBody || 'Koneksi ditolak'}`);
    }

    if (!rawBody || rawBody.trim() === '') {
      return `⚠️ **n8n tidak mengirim data.**\n\n**Solusi:** Di n8n, pastikan node **"Respond to Webhook"** diletakkan **SETELAH** node AI Agent.`;
    }

    let responseData;
    try {
      responseData = JSON.parse(rawBody);
    } catch (e) {
      responseData = rawBody;
    }

    const extractText = (data: any): string => {
      if (typeof data === 'string') return data;
      if (!data) return '';
      if (Array.isArray(data)) return extractText(data[0]);
      const targets = ['output', 'text', 'response', 'message', 'content', 'data'];
      for (const t of targets) {
        if (data[t] && typeof data[t] === 'string') return data[t];
      }
      if (data.json) return extractText(data.json);
      if (data.body) return extractText(data.body);
      return typeof data === 'object' ? JSON.stringify(data, null, 2) : String(data);
    };

    const finalResult = extractText(responseData);

    if (!finalResult || finalResult === '{}' || finalResult === '[]') {
      return `⚠️ **Respon Kosong.** Cek "Execution Log" di n8n untuk melihat apakah workflow berjalan sampai akhir.`;
    }

    return finalResult;
  } catch (error) {
    console.error('N8N Service Error:', error);
    
    // Penanganan khusus untuk "Failed to fetch" yang biasanya adalah masalah CORS atau Jaringan
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw new Error(
        'MASALAH KONEKSI (Failed to fetch): Biasanya ini disebabkan oleh CORS. \n\n' +
        'Solusi: Di n8n, set environment variable N8N_CORS_ALLOWED_ORIGINS=* atau pastikan n8n mengizinkan request dari browser ini.'
      );
    }
    
    throw error;
  }
};

export const testConnection = async (url: string): Promise<boolean> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);
    
    const response = await fetch(url.trim(), {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json', 
        'ngrok-skip-browser-warning': 'true' 
      },
      body: JSON.stringify({ action: 'ping', sessionId: 'test' }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response.ok;
  } catch {
    return false;
  }
};
