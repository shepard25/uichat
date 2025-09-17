// API Configuration
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080',
  CHAT_STREAM_ENDPOINT: '/api/chat/stream',
  TIMEOUT: 30000,
  RETRY_ATTEMPTS: 3,
  RETRY_DELAY: 1000,
};

// UI Constants
export const UI_CONFIG = {
  MAX_MESSAGE_LENGTH: 4000,
  AUTOSCROLL_DELAY: 100,
  TYPING_INDICATOR_DELAY: 300,
  ERROR_DISPLAY_DURATION: 5000, // 5 seconds
  CONNECTION_CHECK_INTERVAL: 10000, // 10 seconds
};

// Message Constants
export const MESSAGE_CONFIG = {
  USER_MESSAGE_PREFIX: 'user-',
  AI_MESSAGE_PREFIX: 'ai-',
  DATE_FORMAT: 'HH:mm:ss',
  LONG_DATE_FORMAT: 'PPpp',
};

// WebSocket/EventSource Configuration
export const STREAM_CONFIG = {
  RECONNECT_INTERVAL: 5000, // 5 seconds
  MAX_RECONNECT_ATTEMPTS: 5,
  HEARTBEAT_INTERVAL: 30000, // 30 seconds
};

// Theme Constants
export const THEME = {
  colors: {
    primary: '#007bff',
    secondary: '#6c757d',
    success: '#28a745',
    danger: '#dc3545',
    warning: '#ffc107',
    info: '#17a2b8',
    light: '#f8f9fa',
    dark: '#343a40',
  },
  spacing: {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    xl: '1rem',
  },
  fonts: {
    primary: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    monospace: 'Consolas, Monaco, "Andale Mono", "Ubuntu Mono", monospace',
  },
};

// Local Storage Keys
export const STORAGE_KEYS = {
  CHAT_HISTORY: 'chat_history',
  USER_PREFERENCES: 'user_preferences',
  THEME_PREFERENCE: 'theme_preference',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Unable to connect to the server. Please check your internet connection.',
  STREAM_ERROR: 'Error receiving response from the server. Please try again.',
  VALIDATION_ERROR: 'Please enter a valid message.',
  TIMEOUT_ERROR: 'Request timed out. Please try again.',
  GENERIC_ERROR: 'An unexpected error occurred. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  MESSAGE_SENT: 'Message sent successfully',
  CHAT_CLEARED: 'Chat history cleared',
  CONNECTION_RESTORED: 'Connection restored',
};

// Regex Patterns
export const PATTERNS = {
  URL: /https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)/gi,
  EMAIL: /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/gi,
  CODE_BLOCK: /```[\s\S]*?```/g,
};

// Feature Flags (can be toggled based on environment)
export const FEATURES = {
  ENABLE_MARKDOWN: true,
  ENABLE_CODE_HIGHLIGHTING: true,
  ENABLE_FILE_UPLOAD: false,
  ENABLE_VOICE_INPUT: false,
  ENABLE_CHAT_EXPORT: true,
  ENABLE_THEME_SWITCHER: true,
};

// Development Configuration
export const DEV_CONFIG = {
  ENABLE_LOGGING: import.meta.env.DEV,
  ENABLE_MOCK_API: import.meta.env.VITE_ENABLE_MOCK_API === 'true',
  MOCK_RESPONSE_DELAY: 1000,
};