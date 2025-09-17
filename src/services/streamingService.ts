import { API_CONFIG, ERROR_MESSAGES } from '../constants';
import type { ConnectionStatus, ChatError } from '../types';

export interface StreamingCallbacks {
  onMessage?: (content: string) => void;
  onError?: (error: ChatError) => void;
  onComplete?: () => void;
  onConnectionChange?: (status: ConnectionStatus) => void;
}

export interface StreamingService {
  start: () => void;
  close: () => void;
  isConnected: () => boolean;
}

export function createStreamingService(
  message: string,
  callbacks: StreamingCallbacks
): StreamingService {
  let controller: AbortController | null = null;
  let reader: ReadableStreamDefaultReader<Uint8Array> | null = null;
  let connected = false;

  const buildUrl = (message: string): string => {
    const baseUrl = `${API_CONFIG.BASE_URL}${API_CONFIG.CHAT_STREAM_ENDPOINT}`;
    const encodedMessage = encodeURIComponent(message);
    return `${baseUrl}?message=${encodedMessage}`;
  };

  const start = () => {
    if (connected) return;

    controller = new AbortController();
    const url = buildUrl(message);

    callbacks.onConnectionChange?.('connected');
    connected = true;

    fetch(url, { signal: controller.signal })
      .then(response => {
        if (!response.ok || !response.body) {
          throw new Error(ERROR_MESSAGES.STREAM_ERROR);
        }
        reader = response.body.getReader();
        const decoder = new TextDecoder('utf-8');

        const readChunk = () => {
          if (!reader) return;
          reader.read().then(({ value, done }) => {
            if (done) {
              callbacks.onComplete?.();
              close();
              return;
            }
            const chunk = decoder.decode(value, { stream: true });
            callbacks.onMessage?.(chunk);
            readChunk();
          }).catch(err => {
            const chatError = err as ChatError;
            chatError.code = 'STREAM_ERROR';
            callbacks.onError?.(chatError);
            close();
          });
        };

        readChunk();
      })
      .catch(err => {
        const chatError = err as ChatError;
        if (!chatError.code) {
          chatError.code = 'CONNECTION_ERROR';
        }
        callbacks.onError?.(chatError);
        callbacks.onConnectionChange?.('error');
        connected = false;
      });
  };

  const close = () => {
    if (controller) {
      controller.abort();
      controller = null;
    }
    if (reader) {
      reader.cancel();
      reader = null;
    }
    if (connected) {
      callbacks.onConnectionChange?.('disconnected');
    }
    connected = false;
  };

  const isConnected = (): boolean => {
    return connected;
  };

  return {
    start,
    close,
    isConnected,
  };
}

// Promise-based helper
export function streamMessage(
  message: string,
  onMessage: (content: string) => void,
  onConnectionChange?: (status: ConnectionStatus) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const service = createStreamingService(message, {
      onMessage,
      onConnectionChange,
      onComplete: () => {
        service.close();
        resolve();
      },
      onError: (error) => {
        service.close();
        reject(error);
      },
    });

    service.start();
  });
}