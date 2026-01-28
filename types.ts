
export type Role = 'user' | 'assistant' | 'system';

export interface Message {
  id: string;
  role: Role;
  message: string;
  timestamp: Date;
}

export interface ChatState {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  webhookUrl: string;
  sessionId: string;
}

export interface N8nResponse {
  output?: string;
  text?: string;
  message?: string;
  response?: string;
}
