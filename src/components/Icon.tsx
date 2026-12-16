import { useId } from 'react'
import './icons.css'

const arrows = {
  back: 'M20 12H4m7-7-7 7 7 7',
  forward: 'M4 12h16m-7-7 7 7-7 7',
  external: 'M5 19 19 5M6 5h13v13',
  down: 'M12 4v16m-7-7 7 7 7-7',
  up: 'M12 20V4m-7 7 7-7 7 7',
  chevron: 'm5 9 7 7 7-7',
}
const symbols = {
  plus: ['plus', 0], close: ['plus', 45], minus: ['plus', 0],
} as const
export type IconName = keyof typeof arrows | keyof typeof symbols | 'globe' | 'moon' | 'sun' | 'team' | 'layers' | 'check'

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const id = useId()
  if (name in arrows) {
    return <svg className="ui-icon" data-icon={name} aria-hidden="true" width={size} height={size}
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={arrows[name as keyof typeof arrows]} />
    </svg>
  }
  const symbol = symbols[name as keyof typeof symbols]
  const src = import.meta.env.BASE_URL+'art/miniatures/'+(symbol?.[0] ?? name)+'.webp'
  return <svg className="ui-icon" data-icon={name} aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
    {symbol ? <g transform={`rotate(${symbol[1]} 12 12)`}>
      <mask id={id} style={{ maskType:'alpha' }}>
        <image href={src} width="24" height="24"/>
      </mask>
      <g mask={`url(#${id})`}>
        <rect width="24" y={name==='minus'?9:0} height={name==='minus'?5:24} fill="currentColor"/>
        <image href={src} width="24" height="24" opacity={name==='minus'?0:.14} style={{filter:'contrast(3) brightness(2)'}}/>
      </g>
    </g> : <image href={src} width="24" height="24"/>}
  </svg>
}
