// Message Types
export interface Message {
  id: string;
  type: 'user' | 'ai';
  content: string;
  timestamp: Date;
  isStreaming?: boolean;
  error?: boolean;
}

// Chat State Types
export interface ChatState {
  messages: Message[];
  isStreaming: boolean;
  currentStreamingMessageId: string | null;
  error: Error | null;
  connectionStatus: ConnectionStatus;
}

export type ConnectionStatus = 'connected' | 'disconnected' | 'error';

// Action Types
export type ChatAction =
  | { type: 'ADD_USER_MESSAGE'; payload: { message: string } }
  | { type: 'START_AI_RESPONSE'; payload: { messageId: string } }
  | { type: 'UPDATE_STREAMING_MESSAGE'; payload: { messageId: string; content: string } }
  | { type: 'COMPLETE_AI_RESPONSE'; payload: { messageId: string } }
  | { type: 'SET_ERROR'; payload: { error: Error } }
  | { type: 'CLEAR_ERROR' }
  | { type: 'SET_CONNECTION_STATUS'; payload: { status: ConnectionStatus } }
  | { type: 'CLEAR_CHAT' };

// API Types
export interface StreamChunk {
  content: string;
  isComplete?: boolean;
}

export interface ChatApiResponse {
  id: string;
  content: string;
  timestamp: string;
}

// Error Types
export interface ChatError extends Error {
  code?: string;
  details?: any;
}

// Context Types
export interface ChatContextValue {
  state: ChatState;
  sendMessage: (message: string) => void;
  clearChat: () => void;
  retryLastMessage: () => void;
}

// Component Props Types
export interface MessageProps {
  message: Message;
}

export interface InputAreaProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export interface ConnectionStatusProps {
  status: ConnectionStatus;
}

// Hook Return Types
export interface UseStreamingMessageReturn {
  startStreaming: (message: string) => void;
  stopStreaming: () => void;
  isStreaming: boolean;
  error: Error | null;
}

export interface UseAutoScrollReturn {
  scrollRef: React.RefObject<HTMLDivElement>;
  scrollToBottom: () => void;
}

// Utility Types
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};