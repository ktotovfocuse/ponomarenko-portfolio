import { useId } from 'react'

export function BrandMark() {
  const id = useId()
  return <svg className="brand-mark" viewBox="0 0 36 42" fill="none" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="90%" y2="100%">
        <stop stopColor="#ff695d" />
        <stop offset=".48" stopColor="currentColor" />
        <stop offset="1" stopColor="#d50060" />
      </linearGradient>
      <linearGradient id={id + '-fold'} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop stopColor="#ad0047" />
        <stop offset="1" stopColor="currentColor" />
      </linearGradient>
    </defs>
    <path fill={`url(#${id}-fold)`} d="M2 14h11v16A11 11 0 0 1 2 41Z" />
    <path fill={`url(#${id})`} d="M2 26V14A13 13 0 0 1 15 1h6a13.5 13.5 0 0 1 0 27h-8l5-10h3a3.5 3.5 0 1 0 0-7h-5a3 3 0 0 0-3 3v1A11 11 0 0 1 2 26Z" />
  </svg>
}
