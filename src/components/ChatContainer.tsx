import React from 'react';
import styled from '@emotion/styled';
import { Header } from './Header';
import { MessageList } from './MessageList';
import { InputArea } from './InputArea';
import { useChatContext } from '../contexts/ChatContext';
import { THEME } from '../constants';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  max-width: 1200px;
  margin: 0 auto;
  background-color: var(--bg-secondary);
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const ErrorMessage = styled.div`
  padding: ${THEME.spacing.md};
  margin: ${THEME.spacing.md};
  background-color: var(--error-bg);
  color: var(--error-text);
  border-radius: ${THEME.borderRadius.md};
  text-align: center;
`;

export function ChatContainer() {
  const { state, sendMessage } = useChatContext();

  return (
    <Container>
      <Header />
      <MainContent>
        {state.error && (
          <ErrorMessage>
            {state.error.message || 'An error occurred'}
          </ErrorMessage>
        )}
        <MessageList messages={state.messages} />
        <InputArea 
          onSendMessage={sendMessage} 
          disabled={state.isStreaming}
        />
      </MainContent>
    </Container>
  );
}