import { useState, useRef, useEffect } from 'react'

export function useMenu() {
  const [shown, show] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!shown) return
    function away(e: Event) {
      if (!ref.current?.contains(e.target as Node)) show(false)
    }
    function escape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        const restoreFocus = ref.current?.contains(document.activeElement)
        show(false)
        // The header contains utility buttons before the menu trigger.
        if (restoreFocus)
          ref.current?.querySelector<HTMLButtonElement>('button[aria-expanded]')?.focus()
      }
    }
    document.addEventListener('pointerdown', away)
    document.addEventListener('focusin', away)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', away)
      document.removeEventListener('focusin', away)
      document.removeEventListener('keydown', escape)
    }
  }, [shown])
  return { shown, show, ref }
}
