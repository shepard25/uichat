import React from 'react';
import styled from '@emotion/styled';
import type { MessageProps } from '../types';
import { UserMessage } from './UserMessage';
import { AIMessage } from './AIMessage';
import { THEME } from '../constants';

const MessageWrapper = styled.div<{ type: 'user' | 'ai' }>`
  display: flex;
  margin-bottom: ${THEME.spacing.md};
  justify-content: ${props => props.type === 'user' ? 'flex-end' : 'flex-start'};
  animation: fadeIn 0.3s ease-in;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export function Message({ message }: MessageProps) {
  return (
    <MessageWrapper type={message.type}>
      {message.type === 'user' ? (
        <UserMessage message={message} />
      ) : (
        <AIMessage message={message} />
      )}
    </MessageWrapper>
  );
}