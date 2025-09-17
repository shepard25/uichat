import React from 'react';
import styled from '@emotion/styled';
import { format } from 'date-fns';
import type { MessageProps } from '../types';
import { THEME, MESSAGE_CONFIG } from '../constants';

const MessageContainer = styled.div`
  max-width: 70%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
`;

const MessageBubble = styled.div`
  background-color: var(--message-user-bg);
  color: var(--message-user-text);
  padding: ${THEME.spacing.sm} ${THEME.spacing.md};
  border-radius: ${THEME.borderRadius.lg} ${THEME.borderRadius.lg} ${THEME.borderRadius.sm} ${THEME.borderRadius.lg};
  word-wrap: break-word;
  white-space: pre-wrap;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
`;

const MessageTime = styled.span`
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: ${THEME.spacing.xs};
  margin-right: ${THEME.spacing.xs};
`;

export function UserMessage({ message }: MessageProps) {
  return (
    <MessageContainer>
      <MessageBubble>{message.content}</MessageBubble>
      <MessageTime>
        {format(message.timestamp, MESSAGE_CONFIG.DATE_FORMAT)}
      </MessageTime>
    </MessageContainer>
  );
}