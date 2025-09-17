import React, { useRef, useEffect } from 'react';
import styled from '@emotion/styled';
import { THEME } from '../constants';

const StyledTextarea = styled.textarea`
  flex: 1;
  background: transparent;
  border: none;
  padding: ${THEME.spacing.sm} ${THEME.spacing.md};
  font-family: ${THEME.fonts.primary};
  font-size: 1rem;
  line-height: 1.5;
  resize: none;
  outline: none;
  color: var(--text-primary);
  min-height: 24px;
  max-height: 120px;
  overflow-y: auto;

  &::placeholder {
    color: var(--text-secondary);
  }

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 4px;
  }

  &::-webkit-scrollbar-track {
    background: transparent;
  }

  &::-webkit-scrollbar-thumb {
    background: var(--scrollbar-thumb);
    border-radius: 2px;
  }
`;

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  disabled?: boolean;
  placeholder?: string;
  maxLength?: number;
}

export function MessageInput({
  value,
  onChange,
  onKeyDown,
  disabled,
  placeholder,
  maxLength
}: MessageInputProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea based on content
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value]);

  // Focus on mount
  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus();
    }
  }, [disabled]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange(e.target.value);
  };

  return (
    <StyledTextarea
      ref={textareaRef}
      value={value}
      onChange={handleChange}
      onKeyDown={onKeyDown}
      disabled={disabled}
      placeholder={placeholder}
      maxLength={maxLength}
      rows={1}
    />
  );
}