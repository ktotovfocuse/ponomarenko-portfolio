import { useLayoutEffect, useRef } from 'react'

const targets = [
  '.profile-overview', '.company-section', '.projects-heading', '.filters', '.project-card', '.more',
  '.process-intro', '.process-card', '.about-heading', '.about-lead',
  '.about-experience', '.about-reason', '.about-footer', '.contact-intro', '.contact-method',
  '.x5-heading', '.x5-cover', '.x5-facts > div', '.x5-body > section',
  '.x5-body > .seetoo-screen-section', '.x5-contact', '.x5-next',
  '.case > h1', '.case-coming-soon',
].join(',')

// Observe the existing blocks without wrappers that would change grid or sticky layouts.
export function useScrollReveal(page: string) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window)) return
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    const seen = new WeakSet<HTMLElement>()
    const pending = new Set<HTMLElement>()
    const reveal = (element: HTMLElement) => {
      element.removeAttribute('data-reveal-pending')
      pending.delete(element)
      observer.unobserve(element)
    }
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) reveal(entry.target as HTMLElement)
    }, { threshold: 0.04, rootMargin: '0px 0px -32px 0px' })

    const register = () => {
      for (const element of root.querySelectorAll<HTMLElement>(targets)) {
        if (seen.has(element)) continue
        seen.add(element)
        // Keep initial content and anchor destinations immediately readable.
        if (preference.matches || element.getBoundingClientRect().top < innerHeight - 24) continue
        element.classList.add('scroll-reveal')
        const parent = element.parentElement
        if (parent?.matches('.project-grid, .process-grid, .about-reasons, .contact-methods')) {
          const columns = Math.max(1, getComputedStyle(parent).gridTemplateColumns.split(' ').length)
          const index = Array.from(parent.children).indexOf(element)
          element.style.setProperty('--reveal-delay', `${(index % columns) * 65}ms`)
        }
        element.setAttribute('data-reveal-pending', '')
        pending.add(element)
        observer.observe(element)
      }
      for (const element of pending) if (!root.contains(element)) reveal(element)
    }
    const revealFocused = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const block = event.target.closest<HTMLElement>('[data-reveal-pending]')
        if (block) reveal(block)
      }
    }
    const updatePreference = () => {
      if (preference.matches) for (const element of pending) reveal(element)
    }
    register()
    // Filters and “show all” can mount new cards without changing routes.
    const changes = new MutationObserver(register)
    changes.observe(root, { childList: true, subtree: true })
    root.addEventListener('focusin', revealFocused)
    preference.addEventListener('change', updatePreference)
    return () => {
      changes.disconnect()
      observer.disconnect()
      root.removeEventListener('focusin', revealFocused)
      preference.removeEventListener('change', updatePreference)
      for (const element of root.querySelectorAll<HTMLElement>('.scroll-reveal')) {
        element.classList.remove('scroll-reveal')
        element.removeAttribute('data-reveal-pending')
        element.style.removeProperty('--reveal-delay')
      }
    }
  }, [page])

  return ref
}
