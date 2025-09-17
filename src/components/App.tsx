import React from 'react';
import styled from '@emotion/styled';
import { ChatProvider } from '../contexts/ChatContext';
import { ChatContainer } from './ChatContainer';
import { ErrorBoundary } from './ErrorBoundary';

const AppWrapper = styled.div`
  width: 100%;
  height: 100vh;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  font-family: ${props => props.theme?.fonts?.primary || '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'};
`;

export function App() {
  return (
    <ErrorBoundary>
      <ChatProvider>
        <AppWrapper>
          <ChatContainer />
        </AppWrapper>
      </ChatProvider>
    </ErrorBoundary>
  );
}