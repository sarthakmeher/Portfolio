import React from 'react';

export function TechIcon({ name, size = 16 }) {
  const s = size;
  switch (name) {
    case 'github':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
        </svg>
      );
    case 'leetcode':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M16.5 3.5L7.5 12l9 8.5" stroke="#f59e0b" />
          <path d="M11 12h9" stroke="#ff3366" />
          <path d="M14.5 7.5l-4 4.5 4 4.5" stroke="currentColor" />
        </svg>
      );
    case 'python':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M11.9 2C7.5 2 8 3.9 8 3.9v2h4v.6H6.4S3.5 6.2 3.5 10.6c0 4.4 2.5 4.2 2.5 4.2h1.5v-2.1s-.1-2.5 2.5-2.5h4.1s2.3 0 2.3-2.2V4.3S16.8 2 11.9 2zm-2 1.4c.4 0 .7.3.7.7s-.3.7-.7.7-.7-.3-.7-.7.3-.7.7-.7z" fill="#3776ab" />
          <path d="M12.1 22c4.4 0 3.9-1.9 3.9-1.9v-2h-4v-.6h5.6s2.9.3 2.9-4.1c0-4.4-2.5-4.2-2.5-4.2h-1.5v2.1s.1 2.5-2.5 2.5H9.9s-2.3 0-2.3 2.2v3.7S7.2 22 12.1 22zm2-1.4c-.4 0-.7-.3-.7-.7s.3-.7.7-.7.7.3.7.7-.3.7-.7.7z" fill="#ffd43b" />
        </svg>
      );
    case 'fastapi':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="#05998b" />
          <path d="M13 6l-5 7h4l-1 5 5-7h-4l1-5z" fill="#ffffff" />
        </svg>
      );
    case 'langgraph':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#ff3366" strokeWidth="2" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" fill="#ff3366" />
          <circle cx="18" cy="6" r="2.5" fill="#fb7185" />
          <circle cx="12" cy="18" r="2.5" fill="#ff3366" />
          <path d="M8.5 6h7M7.2 8.2L10.8 15.8M16.8 8.2L13.2 15.8" strokeLinecap="round" />
        </svg>
      );
    case 'langchain':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M10 13a4 4 0 0 0 5.66 0l2.83-2.83a4 4 0 0 0-5.66-5.66L11.2 6.14" />
          <path d="M14 11a4 4 0 0 0-5.66 0l-2.83 2.83a4 4 0 0 0 5.66 5.66l1.62-1.62" />
        </svg>
      );
    case 'postgresql':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="6" rx="7" ry="3" />
          <path d="M5 6v6c0 1.66 3.13 3 7 3s7-1.34 7-3V6" />
          <path d="M5 12v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
        </svg>
      );
    case 'mysql':
    case 'sql':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.5C9 7 7.5 10.5 7.5 14c0 3.2 2 5.4 4.5 6.5 2.5-1.1 4.5-3.3 4.5-6.5 0-3.5-1.5-7-4.5-11.5z" fill="#22c55e" />
          <path d="M12 6v15.5" stroke="#0b2e16" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.5" cy="12" r="6" stroke="#f7931e" strokeWidth="2" />
          <circle cx="15.5" cy="12" r="5" stroke="#38bdf8" strokeWidth="2" />
        </svg>
      );
    case 'docker':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="#2496ed" aria-hidden="true">
          <path d="M13 7h2v2h-2V7zm-3 0h2v2h-2V7zm-3 0h2v2H7V7zm6 3h2v2h-2v-2zm-3 0h2v2h-2v-2zm-3 0h2v2H7v-2zm-3 0h2v2H4v-2zm9-6h2v2h-2V4zm9 8.2c-.5-.4-1.6-.6-2.4-.3-.2-.8-.7-1.4-1.4-1.9l-.3-.2-.2.3c-.4.6-.5 1.5-.3 2.2.1.3.3.6.5.9-.5.3-1.2.4-1.8.4H2.3l-.1.5c-.2 1.7.1 3.4 1.1 4.7 1.1 1.4 2.8 2.1 5 2.1 4.8 0 8.4-2.2 10.1-6.2.7 0 2.1 0 2.9-1.4.1-.1.3-.5.4-.8l-.7-.3z" />
        </svg>
      );
    case 'streamlit':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 4L3 18h18L12 4z" fill="#ff4b4b" />
          <path d="M12 9l-4.5 7h9L12 9z" fill="#ff9f9f" opacity="0.45" />
        </svg>
      );
    case 'powerbi':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="#d97706" />
          <rect x="10" y="9" width="3.5" height="11" rx="1" fill="#f59e0b" />
          <rect x="16" y="4" width="3.5" height="16" rx="1" fill="#fbbf24" />
        </svg>
      );
    case 'tableau':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fb7185" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
          <path d="M12 3v18M3 12h18M6.5 6.5v3M5 8h3M17.5 6.5v3M16 8h3M6.5 14.5v3M5 16h3M17.5 14.5v3M16 16h3" />
        </svg>
      );
    case 'cpp':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#00599c" />
          <text x="6.5" y="15" fontSize="8.5" fontWeight="700" fill="#ffffff" fontFamily="JetBrains Mono, monospace">C++</text>
        </svg>
      );
    case 'r':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="#276dc3" />
          <text x="8.3" y="15.8" fontSize="11" fontWeight="700" fill="#ffffff" fontFamily="Plus Jakarta Sans, sans-serif">R</text>
        </svg>
      );
    case 'git':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="6" cy="6" r="2.5" />
          <circle cx="18" cy="6" r="2.5" />
          <circle cx="6" cy="18" r="2.5" />
          <path d="M6 8.5v7M18 8.5c0 4.5-6 3.5-12 7" />
        </svg>
      );
    case 'render':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="4" fill="#18181b" stroke="#46e3b7" strokeWidth="1.8" />
          <path d="M8 16V8h5a3 3 0 0 1 0 6H8m4 0l4 2" stroke="#46e3b7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'sparkles':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#c084fc" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3l1.8 4.8L18.6 9.6l-4.8 1.8L12 16.2l-1.8-4.8L5.4 9.6l4.8-1.8L12 3z" />
          <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
        </svg>
      );
    case 'brain':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fb7185" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9.5 4a3.5 3.5 0 0 0-3.5 3.5v.5a3 3 0 0 0-2 2.8A3 3 0 0 0 6 13.5V15a3.5 3.5 0 0 0 6 2.4V6.5A2.5 2.5 0 0 0 9.5 4z" />
          <path d="M14.5 4A3.5 3.5 0 0 1 18 7.5v.5a3 3 0 0 1 2 2.8 3 3 0 0 1-2 2.7V15a3.5 3.5 0 0 1-6 2.4V6.5A2.5 2.5 0 0 1 14.5 4z" />
        </svg>
      );
    case 'server':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#22c55e" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="4" width="18" height="6" rx="2" />
          <rect x="3" y="14" width="18" height="6" rx="2" />
          <circle cx="7" cy="7" r="1" fill="#22c55e" />
          <circle cx="7" cy="17" r="1" fill="#22c55e" />
        </svg>
      );
    case 'database':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.8" aria-hidden="true">
          <ellipse cx="12" cy="5" rx="8" ry="3" />
          <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
          <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
        </svg>
      );
    case 'chart':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 3v18h18" />
          <path d="M7 15l4-4 3 3 5-6" />
        </svg>
      );
    case 'cloud':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 9a4 4 0 0 1-.7 10z" />
        </svg>
      );
    case 'terminal':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#f43f5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="4 17 10 11 4 5" />
          <line x1="12" y1="19" x2="20" y2="19" />
        </svg>
      );
    case 'globe':
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="#38bdf8" strokeWidth="1.8" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
        </svg>
      );
    case 'code':
    default:
      return (
        <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
  }
}

export function ArrowUpRight({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function MapPinIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}
