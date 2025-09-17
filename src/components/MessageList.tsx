import React, { useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import type { Message as MessageType } from '../types';
import { Message } from './Message';
import { THEME, UI_CONFIG } from '../constants';

const ListContainer = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: ${THEME.spacing.md};
  scroll-behavior: smooth;

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 8px;
  }

  &::-webkit-scrollbar-track {
    background: var(--bg-tertiary);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 4px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background: var(--scrollbar-thumb-hover);
  }
`;

const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
  color: var(--text-secondary);
`;

const EmptyStateIcon = styled.div`
  font-size: 4rem;
  margin-bottom: ${THEME.spacing.md};
  opacity: 0.3;
`;

const EmptyStateText = styled.p`
  font-size: 1.125rem;
  margin: 0;
`;

const EmptyStateHint = styled.p`
  font-size: 0.875rem;
  margin: ${THEME.spacing.sm} 0 0;
  opacity: 0.7;
`;

const ScrollAnchor = styled.div`
  height: 1px;
`;

interface MessageListProps {
  messages: MessageType[];
}

export function MessageList({ messages }: MessageListProps) {
  const scrollAnchorRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    const scrollToBottom = () => {
      if (scrollAnchorRef.current) {
        scrollAnchorRef.current.scrollIntoView({ behavior: 'smooth', block: 'end' });
      }
    };

    // Delay to ensure DOM updates are complete
    const timeoutId = setTimeout(scrollToBottom, UI_CONFIG.AUTOSCROLL_DELAY);
    return () => clearTimeout(timeoutId);
  }, [messages]);

  if (messages.length === 0) {
    return (
      <ListContainer ref={containerRef}>
        <EmptyState>
          <EmptyStateIcon>💬</EmptyStateIcon>
          <EmptyStateText>No messages yet</EmptyStateText>
          <EmptyStateHint>Start a conversation by typing a message below</EmptyStateHint>
        </EmptyState>
      </ListContainer>
    );
  }

  return (
    <ListContainer ref={containerRef}>
      {messages.map((message) => (
        <Message key={message.id} message={message} />
      ))}
      <ScrollAnchor ref={scrollAnchorRef} />
    </ListContainer>
  );
}