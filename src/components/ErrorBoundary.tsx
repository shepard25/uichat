import React, { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import styled from '@emotion/styled';
import { THEME } from '../constants';

const ErrorContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  padding: ${THEME.spacing.xl};
  background-color: var(--bg-primary);
  color: var(--text-primary);
  text-align: center;
`;

const ErrorIcon = styled.div`
  font-size: 4rem;
  margin-bottom: ${THEME.spacing.lg};
  color: var(--error-text);
`;

const ErrorTitle = styled.h1`
  font-size: 2rem;
  font-weight: 600;
  margin: 0 0 ${THEME.spacing.md};
  color: var(--text-primary);
`;

const ErrorMessage = styled.p`
  font-size: 1.125rem;
  margin: 0 0 ${THEME.spacing.lg};
  color: var(--text-secondary);
  max-width: 600px;
`;

const ErrorDetails = styled.details`
  margin-top: ${THEME.spacing.lg};
  padding: ${THEME.spacing.md};
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: ${THEME.borderRadius.md};
  text-align: left;
  max-width: 800px;
  width: 100%;
`;

const ErrorDetailsTitle = styled.summary`
  cursor: pointer;
  font-weight: 500;
  color: var(--text-primary);
  padding: ${THEME.spacing.sm};
  margin: -${THEME.spacing.sm};
  border-radius: ${THEME.borderRadius.sm};

  &:hover {
    background-color: var(--bg-tertiary);
  }
`;

const ErrorStack = styled.pre`
  margin-top: ${THEME.spacing.md};
  padding: ${THEME.spacing.md};
  background-color: var(--code-bg);
  border-radius: ${THEME.borderRadius.md};
  overflow-x: auto;
  font-family: ${THEME.fonts.monospace};
  font-size: 0.875rem;
  color: var(--error-text);
  white-space: pre-wrap;
  word-break: break-word;
`;

const ReloadButton = styled.button`
  padding: ${THEME.spacing.sm} ${THEME.spacing.lg};
  background-color: var(--button-primary);
  color: var(--button-text);
  border: none;
  border-radius: ${THEME.borderRadius.md};
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;

  &:hover {
    background-color: var(--button-primary-hover);
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }
`;

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

interface ErrorBoundaryProps {
  children: ReactNode;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { hasError: true };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <ErrorContainer>
          <ErrorIcon>⚠️</ErrorIcon>
          <ErrorTitle>Oops! Something went wrong</ErrorTitle>
          <ErrorMessage>
            We encountered an unexpected error. The application may not work correctly.
            Please try reloading the page.
          </ErrorMessage>
          <ReloadButton onClick={this.handleReload}>
            Reload Page
          </ReloadButton>
          {this.state.error && (
            <ErrorDetails>
              <ErrorDetailsTitle>Error Details</ErrorDetailsTitle>
              <ErrorStack>
                {this.state.error.toString()}
                {this.state.errorInfo && '\n\n' + this.state.errorInfo.componentStack}
              </ErrorStack>
            </ErrorDetails>
          )}
        </ErrorContainer>
      );
    }

    return this.props.children;
  }
}