import { useCallback, useMemo, useState } from 'react'

export function useSlides(length: number) {
  const [index, setIndex] = useState(0)
  const move = useCallback((by: number) => setIndex((n) => (n + by + length) % length), [length])
  return useMemo(() => ({ index, move, length }), [index, move, length])
}
