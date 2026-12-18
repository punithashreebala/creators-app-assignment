import { useEffect } from 'react'

const paths = {
  back: 'M19 12H5M12 19l-7-7 7-7',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 6z',
  eyeOff: 'M17.9 17.9A10.4 10.4 0 0112 19c-6.5 0-10-7-10-7a18 18 0 014.1-5M9.9 5.2A9.7 9.7 0 0112 5c6.5 0 10 7 10 7a18 18 0 01-2.2 3.2M1 1l22 22M14.1 14.1a3 3 0 01-4.2-4.2',
  phone: 'M7 2h10a1 1 0 011 1v18a1 1 0 01-1 1H7a1 1 0 01-1-1V3a1 1 0 011-1zM11 18h2',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  x: 'M18 6L6 18M6 6l12 12',
  warn: 'M12 3l10 18H2L12 3zM12 10v5M12 18v.01',
  plus: 'M12 5v14M5 12h14',
  user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM5 20a7 7 0 0114 0',
  right: 'M9 6l6 6-6 6',
  left: 'M15 6l-6 6 6 6',
  down: 'M6 9l6 6 6-6',
  up: 'M6 15l6-6 6 6',
  calendar: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',
  check: 'M5 12l5 5 9-10',
  home: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  chat: 'M4 5h16v11H9l-5 4z',
  chart: 'M5 20V10M12 20V4M19 20v-7',
  handshake: 'M3 12l4-4 5 2 5-2 4 4-8 8zM8 14l2 2M11 12l3 3',
  bolt: 'M13 2L4 14h7l-1 8 9-12h-7z',
  image: 'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M9 9a1 1 0 100-2 1 1 0 000 2z',
  wallet: 'M3 7h18v12H3zM3 7l2-3h14l2 3M16 13h2',
  book: 'M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7z',
  link: 'M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3A4 4 0 0011 18.7l1-1',
  globe: 'M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  clock: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',
  video: 'M3 6h12v12H3zM15 10l6-3v10l-6-3z',
  sparkle: 'M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 3v4M17 5h4',
  bell: 'M6 16V11a6 6 0 1112 0v5l2 2H4zM10 21h4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  external: 'M7 17L17 7M8 7h9v9',
  trend: 'M3 17l6-6 4 4 8-8M15 7h6v6',
  signal: 'M12 13a1 1 0 100-2 1 1 0 000 2zM8.5 8.5a5 5 0 000 7M15.5 8.5a5 5 0 010 7M5.5 5.5a9 9 0 000 13M18.5 5.5a9 9 0 010 13',
  dollar: 'M12 21a9 9 0 100-18 9 9 0 000 18zM14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.2 0-2.2-.6-2.7-1.6M12 6.5V8M12 16v1.5',
  more: 'M5 12h.01M12 12h.01M19 12h.01',
  copy: 'M9 9h11v11H9zM5 15V4h11',
  card: 'M3 6h18v12H3zM3 10h18',
}

export function Icon({ name, size = 16, className = '', stroke = 1.6 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  )
}

export function Google({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.2C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.2 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.6a14.5 14.5 0 010-9.2l-7.9-6.2a24 24 0 000 21.6z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.9l-7.9 6.2C6.5 42.6 14.6 48 24 48z" />
    </svg>
  )
}

export function Apple({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M16.4 12.6c0-2.5 2-3.7 2.1-3.8-1.2-1.7-3-1.9-3.6-2-1.5-.2-3 .9-3.8.9s-2-.9-3.3-.9c-1.7 0-3.3 1-4.2 2.5-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.3.8c1.4 0 2.3-1.2 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.8-1.1-2.8-4zM14 5.1c.7-.9 1.2-2 1.1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.1.1 2.3-.6 3-1.5z" />
    </svg>
  )
}

export function Btn({ variant = 'dark', className = '', ...props }) {
  const styles = {
    dark: 'bg-ink text-white hover:bg-black disabled:bg-[#e5e5e8] disabled:text-[#a3a3ad]',
    brand: 'bg-brand text-white hover:bg-[#4a22e6] disabled:bg-[#e5e5e8] disabled:text-[#a3a3ad]',
    light: 'bg-white text-ink border border-line hover:bg-[#fafafa]',
    danger: 'bg-danger text-white hover:bg-[#cc3a3e]',
    outlineDanger: 'bg-white text-danger border border-danger hover:bg-[#fff5f5]',
  }
  return <button className={`inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors ${styles[variant]} ${className}`} {...props} />
}

export function Overlay({ children, onClose, className = '', tint = 'bg-black/30', z = 50 }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose?.()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className={`fixed inset-0 flex items-center justify-center anim-fade ${tint} ${className}`} style={{ zIndex: z }} onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      {children}
    </div>
  )
}

export function Avatar({ letter, src, size = 32, className = '' }) {
  return src ? (
    <img src={src} alt="" width={size} height={size} className={`rounded-full object-cover ${className}`} style={{ width: size, height: size }} />
  ) : (
    <span className={`inline-flex items-center justify-center rounded-full bg-[#ebeaf0] text-text font-medium shrink-0 ${className}`} style={{ width: size, height: size, fontSize: size * 0.38 }}>
      {letter}
    </span>
  )
}
