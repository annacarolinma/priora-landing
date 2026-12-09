import { gsap, useGsap } from '../lib/gsap.js'
import Simulator from './Simulator.jsx'

export default function How() {
  const root = useGsap(() => {
    gsap.from('.step', { y: 50, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.steps', start: 'top 82%' } })
    gsap.to('.rail i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.steps', start: 'top 70%', end: 'bottom 30%', scrub: true } })
    gsap.from('.sim>div', { y: 50, opacity: 0, duration: 0.9, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: '.sim', start: 'top 85%' } })
  })
  return (
    <section id="como" ref={root}>
      <div className="wrap">
        <span className="eyebrow">Como funciona</span>
        <h2>Três passos, um raciocínio claro.</h2>
        <div className="steps">
          <div className="step glass"><span className="k">PASSO 1</span><h3>Cadastre</h3><p>Suspeitos e evidências de qualquer natureza: depoimentos, laudos, registros digitais.</p></div>
          <div className="step glass"><span className="k">PASSO 2</span><h3>Pese</h3><p>Quão confiável é a evidência, quanto ela aponta para cada suspeito e se incrimina ou inocenta.</p></div>
          <div className="step glass"><span className="k">PASSO 3</span><h3>Decida</h3><p>O ranking probabilístico se atualiza e mostra onde concentrar esforços.</p></div>
        </div>
        <div className="rail" aria-hidden="true"><i /></div>
        <p className="lead" style={{ marginTop: 26 }}>
          Por trás, inferência bayesiana: cada suspeito é uma hipótese e cada evidência atualiza as probabilidades,
          normalizadas entre todos os suspeitos.
        </p>
        <Simulator />
      </div>
    </section>
  )
}
