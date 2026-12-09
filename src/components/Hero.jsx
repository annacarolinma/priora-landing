import Pic from './Pic.jsx'
import { gsap, useGsap } from '../lib/gsap.js'

export default function Hero() {
  const root = useGsap((el) => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })
    tl.from('.h1 .w>span', { yPercent: 110, duration: 1.1, stagger: 0.1 })
      .from('.hero-in', { y: 28, opacity: 0, duration: 0.9, stagger: 0.12 }, '-=.7')
      .from('.chip', { scale: 0.8, opacity: 0, y: 20, duration: 0.8, ease: 'back.out(1.6)' }, '-=.5')

    // inclinação da tela acompanha o mouse (só com mouse de verdade)
    let onMove
    if (window.matchMedia('(pointer:fine)').matches) {
      const tilt = el.querySelector('.tilt')
      const rx = gsap.quickTo(tilt, 'rotationX', { duration: 0.6, ease: 'power3' })
      const ry = gsap.quickTo(tilt, 'rotationY', { duration: 0.6, ease: 'power3' })
      onMove = (e) => {
        ry((e.clientX / window.innerWidth - 0.5) * 10)
        rx(-(e.clientY / window.innerHeight - 0.5) * 8)
      }
      window.addEventListener('mousemove', onMove)
    }

    // leve parallax ao rolar
    gsap.to('.tilt-wrap', {
      yPercent: -12,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: 'bottom top', scrub: true },
    })

    return () => onMove && window.removeEventListener('mousemove', onMove)
  })

  return (
    <header className="hero" ref={root}>
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow hero-in">Apoio à decisão do investigador</span>
          <h1 className="h1">
            <span className="w"><span>Investigar</span></span>
            <br />
            <span style={{ whiteSpace: 'nowrap' }}>
              <span className="w lime"><span>com</span></span>{' '}
              <span className="w lime"><span>direção.</span></span>
            </span>
          </h1>
          <p className="lead hero-in">
            Priorização probabilística de suspeitos, explicável e guiada por evidências. O ranking se recalcula a
            cada nova evidência e mostra o que investigar a seguir.
          </p>
          <div className="cta-row hero-in">
            <a className="btn primary" href="#como">Ver como funciona</a>
            <a className="btn" href="#resultado">Ver os resultados</a>
          </div>
        </div>
        <div className="tilt-wrap hero-in">
          <div className="tilt">
            <Pic src="/img/ranking.jpg" alt="Tela do Priora com o ranking de suspeitos e a probabilidade de cada um" />
          </div>
          <div className="chip">
            <b>88%</b>
            <span>dos casos tinham o autor entre os dois primeiros suspeitos, em 25 casos reais.</span>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="trust hero-in">
          <span>Ranking dinâmico</span>
          <span>Cálculo explicado</span>
          <span>Próximos passos sugeridos</span>
        </div>
      </div>
    </header>
  )
}
