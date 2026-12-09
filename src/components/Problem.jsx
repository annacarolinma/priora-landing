import { gsap, prefersReduced, useGsap } from '../lib/gsap.js'
import { useRef } from 'react'

const COLS = 20
const ROWS = 20
// [linha, coluna] dos três suspeitos no campo de pontos
const SUSPECTS = [[4, 5], [11, 15], [15, 3]]
const isSuspect = (r, c) => SUSPECTS.some(([a, b]) => a === r && b === c)
const RING_R = [26, 17, 12]
const MSGS = [
  'Muitas pessoas, muitas pistas',
  'Evidências aplicadas, as probabilidades se separam',
  'Direção: três suspeitos, em ordem',
]

export default function Problem() {
  const stage = useRef(null)

  const root = useGsap((el) => {
    const set = (k) => {
      if (stage.current && stage.current.textContent !== MSGS[k]) stage.current.textContent = MSGS[k]
    }
    gsap.set('.tag', { y: 8 })

    // a agulha pulsa enquanto o campo ainda está cheio
    gsap.to('.dot.w', { attr: { r: 5 }, duration: 1, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.2 })

    // Em telas grandes a seção fica fixa e a rolagem aplica as evidências.
    // Em celular e em janelas baixas não fixa: a animação toca sozinha quando o campo aparece (scrub é instável com a barra do navegador do celular).
    const mm = gsap.matchMedia()
    // matchMedia só executa a função quando a condição bate, então cada modo tem a sua condição
    const build = (pinned) => {
      gsap
        .timeline({ delay: pinned ? 0 : 0.3,
          scrollTrigger: pinned
            ? { trigger: el.querySelector('.dots-pin'), start: 'top top', end: '+=140%', pin: true, scrub: 0.6, anticipatePin: 1 }
            : { trigger: el.querySelector('.field'), start: 'top 80%', toggleActions: 'play none none none', once: true },
        })
        .to('.dot:not(.w)', { opacity: 0.08, attr: { r: 2 }, stagger: { amount: 1.2, from: 'edges' }, ease: 'none' }, 0)
        .to('.ring', { opacity: 1, stagger: 0.25, duration: 0.5 }, 1.1)
        .to('.tag', { opacity: 1, y: 0, stagger: 0.25, duration: 0.5 }, 1.2)
        .to({}, { duration: 0.6 })
        .eventCallback('onUpdate', function () {
          const p = this.progress()
          set(p < 0.33 ? 0 : p < 0.7 ? 1 : 2)
        })
    }
    mm.add('(min-width: 901px) and (min-height: 700px)', () => build(true))
    mm.add('(max-width: 900px), (max-height: 699px)', () => build(false))
    return () => mm.revert()
  })

  return (
    <section className="dots-sec" id="problema" ref={root}>
      <div className="dots-pin">
        <div className="wrap dots-grid">
          <div>
            <span className="eyebrow">O problema</span>
            <h2>Sobra informação, falta direção.</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              Um crime sem autor conhecido, muitas pessoas que poderiam tê-lo cometido e pistas de fontes diferentes.
              A pergunta é por onde começar.
            </p>
            <div className="pains">
              <div className="pain"><h3>Dados fragmentados</h3><p>Informações dispersas em fontes diferentes, difíceis de correlacionar.</p></div>
              <div className="pain"><h3>Decisão subjetiva</h3><p>A priorização depende da intuição de quem investiga, sem critério explícito.</p></div>
              <div className="pain"><h3>Recursos limitados</h3><p>Investigações longas geram custo contínuo e exigem foco no que mais importa.</p></div>
            </div>
          </div>
          <div className="field">
            <div className="field-box">
              <svg
                viewBox="0 0 400 400"
                role="img"
                aria-label="Campo de pontos que representa as pessoas e as evidências. Ao rolar, três suspeitos ganham destaque com suas probabilidades."
              >
                {Array.from({ length: ROWS * COLS }, (_, i) => {
                  const r = Math.floor(i / COLS)
                  const c = i % COLS
                  const w = isSuspect(r, c)
                  return (
                    <circle
                      key={i}
                      className={w ? 'dot w' : 'dot'}
                      cx={10 + c * 20}
                      cy={10 + r * 20}
                      r="3.2"
                      fill={w ? '#c6f23c' : '#b4d0c0'}
                      opacity={w ? 1 : 0.55}
                    />
                  )
                })}
                {SUSPECTS.map(([r, c], i) => (
                  <circle key={i} className="ring" cx={10 + c * 20} cy={10 + r * 20} r={RING_R[i]} fill="none" stroke="#c6f23c" strokeWidth="1.6" opacity="0" />
                ))}
              </svg>
              <div className="tag" style={{ left: '6%', top: '4%' }}><b>58,7%</b> suspeito 1</div>
              <div className="tag" style={{ right: '2%', top: '46%' }}><b>25,9%</b> suspeito 2</div>
              <div className="tag" style={{ left: '14%', bottom: '4%' }}><b>15,4%</b> suspeito 3</div>
            </div>
            <div className="stage" ref={stage} aria-live="polite">{prefersReduced() ? MSGS[2] : MSGS[0]}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
