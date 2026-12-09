import { gsap, useGsap } from '../lib/gsap.js'

const STAGES = [
  ['Cadastre', 'Suspeitos e evidências do caso', '#como'],
  ['Pese', 'Confiança, direção e peso de cada evidência', '#como'],
  ['Ranking', 'Probabilidades recalculadas a cada evidência', '#transparencia'],
  ['Ação', 'O que investigar primeiro, por ganho de informação', '#acoes'],
  ['Relatório', 'Exportação em CSV ou PDF, com histórico', '#plataforma'],
]

export default function Journey() {
  const root = useGsap(() => {
    gsap.from('.stage-i', { y: 18, opacity: 0, duration: 0.6, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: '.journey', start: 'top 92%' } })
    gsap.to('.journey-line i', { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.journey', start: 'top 85%', end: 'bottom 55%', scrub: true } })
  })
  return (
    <section className="journey-sec" ref={root} aria-label="O caminho de um caso no Priora">
      <div className="wrap">
        <p className="journey-title">O caminho de um caso no Priora</p>
        <ol className="journey">
          {STAGES.map(([t, d, href], i) => (
            <li className="stage-i" key={t}>
              <a href={href}>
                <span className="dotn">{i + 1}</span>
                <b>{t}</b>
                <span>{d}</span>
              </a>
            </li>
          ))}
          <span className="journey-line" aria-hidden="true"><i /></span>
        </ol>
      </div>
    </section>
  )
}
