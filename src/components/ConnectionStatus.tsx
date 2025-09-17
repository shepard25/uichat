import React from 'react';
import styled from '@emotion/styled';
import type { ConnectionStatusProps } from '../types';
import { THEME } from '../constants';

const StatusContainer = styled.div`
  display: flex;
  align-items: center;
  gap: ${THEME.spacing.sm};
  padding: ${THEME.spacing.xs} ${THEME.spacing.md};
  border-radius: ${THEME.borderRadius.xl};
  background-color: var(--bg-tertiary);
  font-size: 0.875rem;
`;

const StatusIndicator = styled.span<{ status: ConnectionStatusProps['status'] }>`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background-color: ${props => {
    switch (props.status) {
      case 'connected':
        return '#28a745';
      case 'disconnected':
        return '#6c757d';
      case 'error':
        return '#dc3545';
      default:
        return '#6c757d';
    }
  }};
  animation: ${props => props.status === 'connected' ? 'pulse 2s infinite' : 'none'};

  @keyframes pulse {
    0% {
      box-shadow: 0 0 0 0 rgba(40, 167, 69, 0.4);
    }
    70% {
      box-shadow: 0 0 0 6px rgba(40, 167, 69, 0);
    }
    100% {
      box-shadow: 0 0 0 0 rgba(40, 167, 69, 0);
    }
  }
`;

const StatusText = styled.span<{ status: ConnectionStatusProps['status'] }>`
  color: ${props => {
    switch (props.status) {
      case 'connected':
        return '#28a745';
      case 'disconnected':
        return '#6c757d';
      case 'error':
        return '#dc3545';
      default:
        return 'var(--text-secondary)';
    }
  }};
  font-weight: 500;
  text-transform: capitalize;
`;

export function ConnectionStatus({ status }: ConnectionStatusProps) {
  return (
    <StatusContainer>
      <StatusIndicator status={status} />
      <StatusText status={status}>
        {status}
      </StatusText>
    </StatusContainer>
  );
}