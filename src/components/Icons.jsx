import React from 'react'

const Icon = ({ children, size = 20, className = '', ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`icon ${className}`}
    {...props}
  >
    {children}
  </svg>
)

export function IconSparkles({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z" fill="currentColor" opacity="0.3" />
      <path d="M19 14l.9 2.7L22.6 17.6l-2.7.9L19 21.2l-.9-2.7-2.7-.9 2.7-.9z" fill="currentColor" opacity="0.2" />
      <path d="M5 17l.6 1.8 1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6z" fill="currentColor" opacity="0.2" />
    </Icon>
  )
}

export function IconCode({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <polyline points="16,18 22,12 16,6" />
      <polyline points="8,6 2,12 8,18" />
      <line x1="14" y1="4" x2="10" y2="20" opacity="0.6" />
    </Icon>
  )
}

export function IconBug({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <circle cx="12" cy="13" r="6" />
      <path d="M6 13h12" />
      <path d="M9 18v3" />
      <path d="M15 18v3" />
      <path d="M4 7l2 2" />
      <path d="M20 7l-2 2" />
    </Icon>
  )
}

export function IconPackage({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M16.5 9.4l-9-5.19" />
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
      <polyline points="3.27,6.96 12,12.01 20.73,6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12" />
    </Icon>
  )
}

export function IconPlay({ size, className }) {
  return (
    <Icon size={size} className={className} fill="currentColor" stroke="none">
      <polygon points="6,3 20,12 6,21" />
    </Icon>
  )
}

export function IconStop({ size, className }) {
  return (
    <Icon size={size} className={className} fill="currentColor" stroke="none">
      <rect x="4" y="4" width="16" height="16" rx="3" />
    </Icon>
  )
}

export function IconReset({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <polyline points="1,4 1,10 7,10" />
      <path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
    </Icon>
  )
}

export function IconSettings({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </Icon>
  )
}

export function IconCopy({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <rect x="9" y="9" width="13" height="13" rx="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </Icon>
  )
}

export function IconDownload({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
      <polyline points="7,10 12,15 17,10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </Icon>
  )
}

export function IconFullscreen({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M8 3H5a2 2 0 00-2 2v3" />
      <path d="M21 8V5a2 2 0 00-2-2h-3" />
      <path d="M3 16v3a2 2 0 002 2h3" />
      <path d="M16 21h3a2 2 0 002-2v-3" />
    </Icon>
  )
}

export function IconSearch({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </Icon>
  )
}

export function IconCheck({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <polyline points="20,6 9,17 4,12" />
    </Icon>
  )
}

export function IconX({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </Icon>
  )
}

export function IconAlert({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </Icon>
  )
}

export function IconRefresh({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <polyline points="23,4 23,10 17,10" />
      <path d="M20.49 15a9 9 0 11-2.12-9.36L23 10" />
    </Icon>
  )
}

export function IconClock({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </Icon>
  )
}

export function IconFileTree({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M22 19a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2h5l2 3h9a2 2 0 012 2z" />
    </Icon>
  )
}

export function IconInfo({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </Icon>
  )
}

export function IconLink({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71" />
    </Icon>
  )
}

export function IconSave({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
      <polyline points="17,21 17,13 7,13 7,21" />
      <polyline points="7,3 7,8 15,8" />
    </Icon>
  )
}

export function IconEye({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </Icon>
  )
}

export function IconEyeOff({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" />
      <line x1="1" y1="1" x2="23" y2="23" />
    </Icon>
  )
}

export function IconPipeline({ size, className }) {
  return (
    <svg viewBox="0 0 80 80" width={size || 48} height={size || 48} className={`icon ${className || ''}`} fill="none">
      <defs>
        <linearGradient id="pipeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#58a6ff" />
          <stop offset="50%" stopColor="#bc8cff" />
          <stop offset="100%" stopColor="#39d2c0" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="76" height="76" rx="18" stroke="url(#pipeGrad)" strokeWidth="3" />
      <circle cx="20" cy="40" r="8" stroke="#58a6ff" strokeWidth="2.5" fill="rgba(88,166,255,0.1)" />
      <circle cx="40" cy="40" r="8" stroke="#bc8cff" strokeWidth="2.5" fill="rgba(188,140,255,0.1)" />
      <circle cx="60" cy="40" r="8" stroke="#39d2c0" strokeWidth="2.5" fill="rgba(57,210,192,0.1)" />
      <line x1="28" y1="40" x2="32" y2="40" stroke="#58a6ff" strokeWidth="2" opacity="0.7" />
      <line x1="48" y1="40" x2="52" y2="40" stroke="#bc8cff" strokeWidth="2" opacity="0.7" />
      <path d="M16,32 Q20,24 28,28" stroke="#58a6ff" strokeWidth="1.5" opacity="0.4" fill="none" />
      <path d="M36,32 Q40,24 48,28" stroke="#bc8cff" strokeWidth="1.5" opacity="0.4" fill="none" />
      <path d="M56,32 Q60,24 68,28" stroke="#39d2c0" strokeWidth="1.5" opacity="0.4" fill="none" />
      <text x="20" y="43" textAnchor="middle" fill="#58a6ff" fontSize="8" fontWeight="bold">1</text>
      <text x="40" y="43" textAnchor="middle" fill="#bc8cff" fontSize="8" fontWeight="bold">2</text>
      <text x="60" y="43" textAnchor="middle" fill="#39d2c0" fontSize="8" fontWeight="bold">3</text>
    </svg>
  )
}

export function IconBolt({ size, className }) {
  return (
    <Icon size={size} className={className} fill="currentColor" stroke="none">
      <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
    </Icon>
  )
}

export function IconWrench({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z" />
    </Icon>
  )
}

export function IconHistory({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
      <path d="M4 4v6h6" opacity="0.5" />
      <path d="M10 2a10 10 0 00-8 8" opacity="0.4" />
    </Icon>
  )
}

export function IconDiff({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <rect x="2" y="3" width="6" height="18" rx="1" />
      <rect x="16" y="3" width="6" height="18" rx="1" />
      <path d="M7 8h7M7 12h5M7 16h7M17 8h3M17 12h5M17 16h4" />
    </Icon>
  )
}

export function IconKeyboard({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <line x1="6" y1="10" x2="6" y2="14" />
      <line x1="10" y1="10" x2="10" y2="14" />
      <line x1="14" y1="10" x2="14" y2="14" />
      <line x1="18" y1="10" x2="18" y2="14" />
      <line x1="6" y1="10" x2="18" y2="10" />
    </Icon>
  )
}

export function IconTrash({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <polyline points="3,6 5,6 21,6" />
      <path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6" />
      <line x1="10" y1="11" x2="10" y2="17" />
      <line x1="14" y1="11" x2="14" y2="17" />
    </Icon>
  )
}

export function IconZip({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <path d="M21 8v12a2 2 0 01-2 2H5a2 2 0 01-2-2V4a2 2 0 012-2h8l8 8z" />
      <rect x="9" y="12" width="6" height="2" rx="1" />
      <rect x="9" y="16" width="6" height="2" rx="1" />
      <rect x="9" y="20" width="6" height="2" rx="1" />
    </Icon>
  )
}

export function IconBarChart({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </Icon>
  )
}

export function IconLayout({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="3" y1="9" x2="21" y2="9" />
      <line x1="12" y1="9" x2="12" y2="21" />
    </Icon>
  )
}

export function IconShare({ size, className }) {
  return (
    <Icon size={size} className={className}>
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </Icon>
  )
}
