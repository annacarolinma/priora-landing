import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced } from '../lib/gsap.js'

export default function Results() {
  const n88 = useRef(null)
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReduced()) return
    const ctx = gsap.context(() => {
      const el = n88.current
      const o = { v: 0 }
      ScrollTrigger.create({
        trigger: el,
        start: 'top 85%',
        once: true,
        onEnter: () => {
          gsap.to(o, { v: 88, duration: 2, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v) + '%' } })
          gsap.from('.matrix i', { scale: 0, opacity: 0, duration: 0.4, stagger: 0.045, ease: 'back.out(2)', delay: 0.2 })
        },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section id="resultado" ref={root}>
      <div className="wrap">
        <span className="eyebrow">Funciona de verdade?</span>
        <h2>Testamos em 25 casos reais.</h2>
        <div className="result">
          <div className="big glass">
            <span className="n" ref={n88} aria-label="88 por cento">88%</span>
            <p className="t">dos casos tinham o autor entre os dois primeiros suspeitos indicados.</p>
            <p className="note">
              Casos reais já resolvidos; pesos atribuídos por avaliadores cegos ao resultado. Regras simples de
              contagem de evidências obtêm 72,5% a 76,0% em primeiro lugar nesta amostra. Amostra pequena: indica
              viabilidade, não validação definitiva.
            </p>
          </div>
          <div className="side">
            <div className="stat glass">
              <div className="matrix" style={{ gridTemplateColumns: 'repeat(5,1fr)' }} role="img" aria-label="22 de 25 casos destacados">
                {Array.from({ length: 25 }, (_, i) => <i key={i} className={i < 22 ? 'on' : undefined} />)}
              </div>
              <p className="matrix-c">22 de 25 casos com o autor entre os dois primeiros.</p>
            </div>
            <div className="stat glass">
              <p style={{ fontFamily: 'var(--display)', fontSize: '1.5rem', lineHeight: 1.2, letterSpacing: '-.02em' }}>
                O Priora não precisa acertar sempre. Precisa direcionar a investigação.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
