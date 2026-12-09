import { useLayoutEffect, useRef } from 'react'
import { gsap, ScrollTrigger, prefersReduced, useGsap } from '../lib/gsap.js'

export function CountUp({ end, suffix = '', className = 'n' }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    el.textContent = end + suffix
    if (prefersReduced()) return
    const o = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () =>
        gsap.fromTo(o, { v: 0 }, {
          v: end,
          duration: 1.6,
          ease: 'power2.out',
          onUpdate: () => { el.textContent = Math.round(o.v) + suffix },
        }),
    })
    return () => st.kill()
  }, [end, suffix])
  return <div className={className} ref={ref}>{end}{suffix}</div>
}

export default function Heard() {
  const root = useGsap(() => {
    gsap.utils.toArray('.heard-grid .stat').forEach((el, i) => {
      gsap.from(el, { y: 40, opacity: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
  })
  return (
    <section id="ouvimos" ref={root}>
      <div className="wrap">
        <span className="eyebrow">Antes de construir, perguntamos</span>
        <h2>Começamos ouvindo quem investiga.</h2>
        <div className="heard-grid">
          <div className="stat glass"><CountUp end={21} /><p>profissionais responderam à pesquisa de campo, a maioria da segurança pública.</p></div>
          <div className="stat glass"><CountUp end={100} suffix="%" /><p>acreditam que o sistema pode auxiliar o processo investigativo.</p></div>
          <div className="stat glass"><CountUp end={100} suffix="%" /><p>consideram importante ou extremamente importante explicar o cálculo.</p></div>
        </div>
        <p className="note" style={{ marginTop: 18 }}>
          Pesquisa realizada entre 6 e 14 de abril de 2026. Amostra pequena: indica tendências de receptividade e não permite generalizar.
        </p>
      </div>
    </section>
  )
}
