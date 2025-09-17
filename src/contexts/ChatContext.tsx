import React, { createContext, useContext, useReducer, useCallback, useRef, useEffect } from 'react';
import type { ReactNode } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type {
  ChatState,
  ChatAction,
  ChatContextValue,
  Message,
  ConnectionStatus
} from '../types';
import { streamMessage } from '../services';

// Initial state
const initialState: ChatState = {
  messages: [],
  isStreaming: false,
  currentStreamingMessageId: null,
  error: null,
  connectionStatus: 'disconnected',
};

// Reducer function
function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'ADD_USER_MESSAGE': {
      const newMessage: Message = {
        id: `user-${uuidv4()}`,
        type: 'user',
        content: action.payload.message,
        timestamp: new Date(),
      };
      return {
        ...state,
        messages: [...state.messages, newMessage],
        error: null,
      };
    }

    case 'START_AI_RESPONSE': {
      const newMessage: Message = {
        id: action.payload.messageId,
        type: 'ai',
        content: '',
        timestamp: new Date(),
        isStreaming: true,
      };
      return {
        ...state,
        messages: [...state.messages, newMessage],
        isStreaming: true,
        currentStreamingMessageId: action.payload.messageId,
        error: null,
      };
    }

    case 'UPDATE_STREAMING_MESSAGE': {
      // console.log(
      //   `[chatReducer] UPDATE_STREAMING_MESSAGE id=${action.payload.messageId} content="${action.payload.content}"`
      // );
      return {
        ...state,
        messages: state.messages.map(msg =>
          msg.id === action.payload.messageId
            ? { ...msg, content: action.payload.content }
            : msg
        ),
      };
    }

    case 'COMPLETE_AI_RESPONSE': {
      return {
        ...state,
        messages: state.messages.map(msg =>
          msg.id === action.payload.messageId
            ? { ...msg, isStreaming: false }
            : msg
        ),
        isStreaming: false,
        currentStreamingMessageId: null,
      };
    }

    case 'SET_ERROR': {
      return {
        ...state,
        error: action.payload.error,
        isStreaming: false,
        currentStreamingMessageId: null,
      };
    }

    case 'CLEAR_ERROR': {
      return {
        ...state,
        error: null,
      };
    }

    case 'SET_CONNECTION_STATUS': {
      return {
        ...state,
        connectionStatus: action.payload.status,
      };
    }

    case 'CLEAR_CHAT': {
      return {
        ...initialState,
        connectionStatus: state.connectionStatus,
      };
    }

    default:
      return state;
  }
}

// Create context
const ChatContext = createContext<ChatContextValue | undefined>(undefined);

// Provider component
export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);
  const activeStreamRef = useRef<Promise<void> | null>(null);

  // Send message function with real streaming
  const sendMessage = useCallback(async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    dispatch({ type: 'ADD_USER_MESSAGE', payload: { message } });

    // Create AI message ID
    const messageId = `ai-${uuidv4()}`;
    
    // Start AI response
    dispatch({ type: 'START_AI_RESPONSE', payload: { messageId } });

    let accumulatedContent = '';

    try {
      // Create streaming promise and store reference for cleanup
      const streamPromise = streamMessage(
        message,
        // onMessage callback
        (content: string) => {
          // console.log(`[ChatContext:onMessage] raw chunk: "${content}"`);
          accumulatedContent += content;
          // console.log(`[ChatContext:onMessage] accumulated content: "${accumulatedContent}"`);
          dispatch({
            type: 'UPDATE_STREAMING_MESSAGE',
            payload: {
              messageId,
              content: accumulatedContent,
            },
          });
        },
        // onConnectionChange callback
        (status: ConnectionStatus) => {
          dispatch({ type: 'SET_CONNECTION_STATUS', payload: { status } });
        }
      );

      activeStreamRef.current = streamPromise;

      // Wait for streaming to complete
      await streamPromise;
      
      // Complete the AI response
      dispatch({ type: 'COMPLETE_AI_RESPONSE', payload: { messageId } });
      
    } catch (error) {
      // Handle errors
      const errorObject = error instanceof Error ? error : new Error('An unknown error occurred');
      
      dispatch({
        type: 'SET_ERROR',
        payload: { error: errorObject }
      });
      
      // Mark the message as complete even if there was an error
      dispatch({ type: 'COMPLETE_AI_RESPONSE', payload: { messageId } });
    } finally {
      activeStreamRef.current = null;
    }
  }, []);

  // Clear chat function
  const clearChat = useCallback(() => {
    dispatch({ type: 'CLEAR_CHAT' });
  }, []);

  // Retry last message function
  const retryLastMessage = useCallback(() => {
    // Find the last user message
    const lastUserMessage = [...state.messages]
      .reverse()
      .find(msg => msg.type === 'user');
    
    if (lastUserMessage) {
      sendMessage(lastUserMessage.content);
    }
  }, [state.messages, sendMessage]);

  // Cleanup active stream on unmount
  useEffect(() => {
    return () => {
      if (activeStreamRef.current) {
        // The promise will handle its own cleanup through the service.close() call
        activeStreamRef.current = null;
      }
    };
  }, []);

  const value: ChatContextValue = {
    state,
    sendMessage,
    clearChat,
    retryLastMessage,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

// Custom hook to use the chat context
export function useChatContext() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChatContext must be used within a ChatProvider');
  }
  return context;
}