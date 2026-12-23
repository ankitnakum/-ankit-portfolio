import { Code2, Database, Server, Globe, Layers, Braces } from 'lucide-react';

export function TechLogo({ iconKey, className = 'h-7 w-7' }: { iconKey: string; className?: string }) {
  const key = iconKey.toLowerCase();

  if (key.includes('html')) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path fill="#E44D26" d="M5.9 27.6 3.5 2h25l-2.4 25.6L16 30.5z" />
        <path fill="#F16529" d="M16 28.3l8.1-2.2 2-22H16z" />
        <path
          fill="#FFF"
          d="M16 13.4h-4l-.3-3.2H16V7H8.2l.8 9.6H16zm0 8.3l-3.4-.9-.2-2.4H9.2l.4 4.8L16 25zm0-8.3v3.2h3.7l-.4 4-3.3.9V25l6.3-1.8.9-9.8zm0-6.4v3.2h7.6l.3-3.2z"
        />
      </svg>
    );
  }
  if (key.includes('css')) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path fill="#264DE4" d="M5.9 27.6 3.5 2h25l-2.4 25.6L16 30.5z" />
        <path fill="#2965F1" d="M16 28.3l8.1-2.2 2-22H16z" />
        <path
          fill="#FFF"
          d="M16 13.4H8.9l.3 3.2H16zm0-6.4H8.2l.3 3.2H16zm0 14.7l-3.4-.9-.2-2.4H9.2l.4 4.8L16 25zm0-8.3v3.2h3.7l-.4 4-3.3.9V25l6.3-1.8.9-9.8zm0-6.4v3.2h7.6l.3-3.2z"
        />
      </svg>
    );
  }
  if (key.includes('javascript') || key === 'js') {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <rect width="28" height="28" x="2" y="2" rx="4" fill="#F7DF1E" />
        <path
          fill="#111"
          d="M18.6 22.8c.6 1 1.4 1.7 2.8 1.7 1.2 0 1.9-.6 1.9-1.4 0-1-.8-1.3-2.1-1.9l-.7-.3c-2.1-.9-3.4-2-3.4-4.3 0-2.1 1.6-3.7 4.1-3.7 1.8 0 3.1.6 4 2.2l-2.2 1.4c-.5-.9-1-1.2-1.8-1.2s-1.4.5-1.4 1.2c0 .9.5 1.2 1.7 1.7l.7.3c2.4 1 3.8 2.1 3.8 4.4 0 2.5-2 3.9-4.6 3.9-2.6 0-4.2-1.2-5-2.9zm-8.9.2c.4.8.8 1.4 1.8 1.4.9 0 1.5-.4 1.5-1.8v-9.6h2.8v9.7c0 2.9-1.7 4.3-4.2 4.3-2.2 0-3.6-1.2-4.2-2.6z"
        />
      </svg>
    );
  }
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <circle cx="16" cy="16" r="2.6" fill="#22D3EE" />
        <g fill="none" stroke="#22D3EE" strokeWidth="1.6">
          <ellipse cx="16" cy="16" rx="12" ry="4.8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" />
        </g>
      </svg>
    );
  }
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path fill="#539E43" d="M16 2.5 28 9.4v13.2L16 29.5 4 22.6V9.4z" />
        <text x="16" y="20" textAnchor="middle" fill="#fff" fontSize="9" fontWeight="700" fontFamily="monospace">
          JS
        </text>
      </svg>
    );
  }
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
        <path
          fill="#47A248"
          d="M16.1 3c.2 0 .4.2.5.4 1.6 3.5 5.4 7.7 5.4 13.8 0 5.4-3.2 8.7-5 10-.1.1-.3.2-.4.3l-.3 2.5h-.8l-.3-2.5c-.2-.1-.3-.2-.5-.3-1.8-1.3-5-4.6-5-10 0-6.1 3.8-10.3 5.4-13.8.1-.2.3-.4.5-.4z"
        />
        <path fill="#E8F5E9" opacity=".35" d="M16 3.4v23.8c1.8-1.3 5-4.6 5-10 0-5.9-3.6-10-5-13.8z" />
      </svg>
    );
  }

  switch (key) {
    case 'server':
      return <Server className={className} />;
    case 'database':
      return <Database className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'layers':
      return <Layers className={className} />;
    case 'braces':
      return <Braces className={className} />;
    default:
      return <Code2 className={className} />;
  }
}
