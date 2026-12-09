import { gsap, useGsap } from '../lib/gsap.js'

export default function Final() {
  const root = useGsap(() => {
    gsap.from('.final h2', { y: 60, opacity: 0, duration: 1.1, ease: 'power4.out', scrollTrigger: { trigger: '.final', start: 'top 75%' } })
  })
  return (
    <section className="final" id="contato" ref={root}>
      <div className="wrap">
        <span className="eyebrow">Priora · TCC 2026</span>
        <h2>Menos incerteza.<br /><span className="lime">Mais direção.</span></h2>
        <div className="contact">
          <div><p>Engenharia de Software · PUC Campinas</p></div>
        </div>
      </div>
    </section>
  )
}
