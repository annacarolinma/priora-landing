import { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export { gsap, ScrollTrigger }

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Cria um gsap.context escopado ao elemento retornado pelo ref.
 * A função recebe o elemento raiz e pode devolver uma função de limpeza.
 * Com "reduzir movimento" ativo no sistema, nenhuma animação roda.
 */
export function useGsap(setup, deps = []) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    if (prefersReduced() || !ref.current) return
    let cleanup
    const ctx = gsap.context(() => {
      cleanup = setup(ref.current)
    }, ref)
    return () => {
      if (cleanup) cleanup()
      ctx.revert()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
  return ref
}
