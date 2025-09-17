import React from 'react';
import styled from '@emotion/styled';
import { ConnectionStatus } from './ConnectionStatus';
import { useChatContext } from '../contexts/ChatContext';
import { THEME } from '../constants';

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${THEME.spacing.md} ${THEME.spacing.lg};
  background-color: var(--bg-header);
  border-bottom: 1px solid var(--border-color);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: var(--text-primary);
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: ${THEME.spacing.md};
`;

const ClearButton = styled.button`
  padding: ${THEME.spacing.sm} ${THEME.spacing.md};
  background-color: var(--button-secondary);
  color: var(--text-primary);
  border: none;
  border-radius: ${THEME.borderRadius.md};
  font-size: 0.875rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--button-secondary-hover);
  }

  &:active {
    transform: scale(0.98);
  }
`;

export function Header() {
  const { state, clearChat } = useChatContext();

  const handleClearChat = () => {
    if (state.messages.length > 0 && window.confirm('Are you sure you want to clear the chat history?')) {
      clearChat();
    }
  };

  return (
    <HeaderContainer>
      <Title> Lostapp chat </Title>
      <Actions>
        {state.messages.length > 0 && (
          <ClearButton onClick={handleClearChat}>
            Clear Chat
          </ClearButton>
        )}
        <ConnectionStatus status={state.connectionStatus} />
      </Actions>
    </HeaderContainer>
  );
}