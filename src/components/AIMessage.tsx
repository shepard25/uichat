import React from 'react';
import styled from '@emotion/styled';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { format } from 'date-fns';
import type { MessageProps } from '../types';
import { THEME, MESSAGE_CONFIG, FEATURES } from '../constants';

const MessageContainer = styled.div`
  max-width: 70%;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
`;

const MessageBubble = styled.div<{ isStreaming?: boolean }>`
  background-color: var(--message-ai-bg);
  color: var(--message-ai-text);
  padding: ${THEME.spacing.sm} ${THEME.spacing.md};
  border-radius: ${THEME.borderRadius.lg} ${THEME.borderRadius.lg} ${THEME.borderRadius.lg} ${THEME.borderRadius.sm};
  word-wrap: break-word;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.1);
  position: relative;
  
  ${props => props.isStreaming && `
    &::after {
      content: '';
      display: inline-block;
      width: 3px;
      height: 1em;
      background-color: currentColor;
      margin-left: 2px;
      animation: blink 1s infinite;
    }
  `}

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }
`;

const MessageTime = styled.span`
  font-size: 0.75rem;
  color: var(--text-secondary);
  margin-top: ${THEME.spacing.xs};
  margin-left: ${THEME.spacing.xs};
`;

const StreamingIndicator = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 2px;
  margin-left: ${THEME.spacing.xs};

  span {
    width: 4px;
    height: 4px;
    background-color: var(--text-secondary);
    border-radius: 50%;
    animation: pulse 1.4s infinite ease-in-out both;
  }

  span:nth-of-type(2) {
    animation-delay: -0.16s;
  }

  span:nth-of-type(3) {
    animation-delay: -0.32s;
  }

  @keyframes pulse {
    0%, 80%, 100% {
      transform: scale(0);
      opacity: 0.5;
    }
    40% {
      transform: scale(1);
      opacity: 1;
    }
  }
`;

const MarkdownContent = styled.div`
  /* Markdown styles */
  p {
    margin: 0 0 ${THEME.spacing.sm};
    &:last-child {
      margin-bottom: 0;
    }
  }

  h1, h2, h3, h4, h5, h6 {
    margin: ${THEME.spacing.md} 0 ${THEME.spacing.sm};
    font-weight: 600;
    line-height: 1.25;
  }

  h1 { font-size: 1.5rem; }
  h2 { font-size: 1.25rem; }
  h3 { font-size: 1.125rem; }
  h4 { font-size: 1rem; }
  h5 { font-size: 0.875rem; }
  h6 { font-size: 0.75rem; }

  ul, ol {
    margin: ${THEME.spacing.sm} 0;
    padding-left: ${THEME.spacing.lg};
  }

  li {
    margin: ${THEME.spacing.xs} 0;
  }

  code {
    background-color: var(--code-bg);
    padding: 2px 4px;
    border-radius: ${THEME.borderRadius.sm};
    font-family: ${THEME.fonts.monospace};
    font-size: 0.875em;
  }

  pre {
    background-color: var(--code-bg);
    padding: ${THEME.spacing.md};
    border-radius: ${THEME.borderRadius.md};
    overflow-x: auto;
    margin: ${THEME.spacing.sm} 0;

    code {
      background-color: transparent;
      padding: 0;
      font-size: 0.875rem;
    }
  }

  blockquote {
    border-left: 4px solid var(--border-color);
    padding-left: ${THEME.spacing.md};
    margin: ${THEME.spacing.sm} 0;
    color: var(--text-secondary);
  }

  a {
    color: var(--link-color);
    text-decoration: underline;
    &:hover {
      color: var(--link-hover-color);
    }
  }

  table {
    border-collapse: collapse;
    width: 100%;
    margin: ${THEME.spacing.sm} 0;
  }

  th, td {
    border: 1px solid var(--border-color);
    padding: ${THEME.spacing.xs} ${THEME.spacing.sm};
    text-align: left;
  }

  th {
    background-color: var(--bg-tertiary);
    font-weight: 600;
  }

  hr {
    border: none;
    border-top: 1px solid var(--border-color);
    margin: ${THEME.spacing.md} 0;
  }
`;

export function AIMessage({ message }: MessageProps) {
  const showStreamingIndicator = message.isStreaming && !message.content;

  return (
    <MessageContainer>
      <MessageBubble isStreaming={message.isStreaming}>
        {showStreamingIndicator ? (
          <StreamingIndicator>
            <span />
            <span />
            <span />
          </StreamingIndicator>
        ) : FEATURES.ENABLE_MARKDOWN ? (
          <MarkdownContent>
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {message.content}
            </ReactMarkdown>
          </MarkdownContent>
        ) : (
          message.content
        )}
      </MessageBubble>
      <MessageTime>
        {format(message.timestamp, MESSAGE_CONFIG.DATE_FORMAT)}
      </MessageTime>
    </MessageContainer>
  );
}