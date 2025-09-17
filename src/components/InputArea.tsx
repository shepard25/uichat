import React, { useState } from 'react';
import styled from '@emotion/styled';
import type { InputAreaProps } from '../types';
import { MessageInput } from './MessageInput';
import { SendButton } from './SendButton';
import { THEME, UI_CONFIG } from '../constants';

const InputContainer = styled.div`
  display: flex;
  align-items: flex-end;
  padding: ${THEME.spacing.md};
  background-color: var(--bg-input);
  border-top: 1px solid var(--border-color);
  gap: ${THEME.spacing.sm};
`;

const InputWrapper = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  background-color: var(--input-bg);
  border: 1px solid var(--input-border);
  border-radius: ${THEME.borderRadius.lg};
  padding: ${THEME.spacing.xs};
  transition: border-color 0.2s ease;

  &:focus-within {
    border-color: var(--input-border-focus);
  }
`;

const CharacterCount = styled.span<{ warning?: boolean }>`
  font-size: 0.75rem;
  color: ${props => props.warning ? 'var(--warning-text)' : 'var(--text-secondary)'};
  margin-right: ${THEME.spacing.sm};
  white-space: nowrap;
`;

export function InputArea({ onSendMessage, disabled }: InputAreaProps) {
  const [message, setMessage] = useState('');
  const isOverLimit = message.length > UI_CONFIG.MAX_MESSAGE_LENGTH;
  const isNearLimit = message.length > UI_CONFIG.MAX_MESSAGE_LENGTH * 0.9;

  const handleSend = () => {
    if (message.trim() && !isOverLimit && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <InputContainer>
      <InputWrapper>
        <MessageInput
          value={message}
          onChange={setMessage}
          onKeyDown={handleKeyPress}
          disabled={disabled}
          placeholder={disabled ? "Waiting for response..." : "Type your message..."}
          maxLength={UI_CONFIG.MAX_MESSAGE_LENGTH + 100} // Allow some overflow for better UX
        />
        {message.length > 0 && (
          <CharacterCount warning={isNearLimit}>
            {message.length} / {UI_CONFIG.MAX_MESSAGE_LENGTH}
          </CharacterCount>
        )}
      </InputWrapper>
      <SendButton 
        onClick={handleSend} 
        disabled={!message.trim() || isOverLimit || disabled}
      />
    </InputContainer>
  );
}