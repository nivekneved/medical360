import React from 'react';
import { sanitizeHtml } from '../../core/services/security.service';

export interface RichContentRendererProps {
  content: string;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Safely renders rich HTML text with DOMPurify sanitization against XSS attacks.
 */
export function RichContentRenderer({ content, className = '', style }: RichContentRendererProps) {
  if (!content) return null;

  const safeContent = sanitizeHtml(content);

  return (
    <div
      className={`rich-content ${className}`.trim()}
      style={{ lineHeight: 1.6, ...style }}
      dangerouslySetInnerHTML={{ __html: safeContent }}
    />
  );
}
