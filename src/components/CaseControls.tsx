import { useEffect, useRef, useState } from 'react'

export function Chapters({ labels, name }: { labels: string[]; name: string }) {
  const ref = useRef<HTMLElement>(null)
  const [active, select] = useState(0)
  useEffect(() => {
    const nav = ref.current!
    const body = nav.parentElement!
    const chapters = [...body.querySelectorAll<HTMLElement>('[data-chapter]')]
    const update = () => {
      const bounds = body.getBoundingClientRect()
      nav.style.setProperty('--read', String(Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - innerHeight)))))
      select(Math.max(0, chapters.filter(el => el.getBoundingClientRect().top <= Math.max(180, innerHeight * .3)).length - 1))
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  useEffect(() => {
    const row = ref.current!.firstElementChild!
    const button = row.children[active] as HTMLElement
    if (button) row.scrollLeft = button.offsetLeft - (row.clientWidth - button.clientWidth) / 2
  }, [active])
  return <nav className="xp-nav" ref={ref} aria-label={name}><div>{labels.map((label,i) =>
    <button key={label} aria-current={active === i ? 'location' : undefined}
      onClick={() => ref.current!.parentElement!.querySelectorAll('[data-chapter]')[i].scrollIntoView()}>{label}</button>)}</div></nav>
}

export function Choices({ items, value, change }: { items: string[]; value: number; change: (index:number)=>void }) {
  return <div className="xp-options">{items.map((item,i) =>
    <button key={item} aria-pressed={i===value} onClick={()=>change(i)}>{item}</button>)}</div>
}
