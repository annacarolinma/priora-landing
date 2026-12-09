import { useEffect, useMemo, useRef, useState } from 'react'
import { gsap, prefersReduced } from '../lib/gsap.js'

const NAMES = ['Suspeito 1', 'Suspeito 2', 'Suspeito 3']
const INITIAL = [
  { t: 'Depoimento de testemunha', who: 0, dir: 1, w: 55 },
  { t: 'Laudo pericial', who: 1, dir: 1, w: 35 },
  { t: 'Álibi confirmado', who: 0, dir: -1, w: 0 },
]

// Ilustração dos princípios: todos começam iguais, cada evidência multiplica
// a verossimilhança do suspeito apontado (incrimina) ou a divide (inocenta),
// e o resultado é normalizado entre todos. Não é o cálculo do sistema real.
function calc(evs) {
  const p = [1, 1, 1]
  evs.forEach((e) => {
    const m = 1 + 4 * (e.w / 100)
    p[e.who] *= e.dir > 0 ? m : 1 / m
  })
  const s = p[0] + p[1] + p[2]
  return p.map((x) => x / s)
}
const fmt = (x) => (x * 100).toFixed(1).replace('.', ',') + '%'

export default function Simulator() {
  const [evs, setEvs] = useState(INITIAL)
  const fills = useRef([])
  const pcts = useRef([])
  const cur = useRef([1 / 3, 1 / 3, 1 / 3])

  const target = useMemo(() => calc(evs), [evs])
  const best = target.indexOf(Math.max(...target))

  useEffect(() => {
    const apply = (v) => {
      v.forEach((x, i) => {
        if (fills.current[i]) fills.current[i].style.width = x * 100 + '%'
        if (pcts.current[i]) pcts.current[i].textContent = fmt(x)
      })
      cur.current = v
    }
    if (prefersReduced()) { apply(target); return }
    const o = { a: cur.current[0], b: cur.current[1], c: cur.current[2] }
    const tween = gsap.to(o, {
      a: target[0], b: target[1], c: target[2],
      duration: 0.6, ease: 'power3.out',
      onUpdate: () => apply([o.a, o.b, o.c]),
    })
    return () => tween.kill()
  }, [target])

  const update = (idx, patch) => setEvs((list) => list.map((e, i) => (i === idx ? { ...e, ...patch } : e)))

  return (
    <div className="sim">
      <div className="glass">
        <h3>Teste você mesmo</h3>
        <p className="sub">Três suspeitos começam com a mesma probabilidade. Escolha se cada evidência incrimina ou inocenta e ajuste o peso.</p>
        <div>
          {evs.map((e, idx) => (
            <div className="ev" key={e.t}>
              <div className="ev-top"><strong>{e.t}</strong><span>aponta para {NAMES[e.who]}</span></div>
              <div className="ev-ctrl">
                <div className="seg" role="group" aria-label="Efeito da evidência">
                  <button type="button" aria-pressed={e.dir > 0} onClick={() => update(idx, { dir: 1 })}>Incrimina</button>
                  <button type="button" aria-pressed={e.dir < 0} onClick={() => update(idx, { dir: -1 })}>Inocenta</button>
                </div>
                <label htmlFor={`w${idx}`} className="note" style={{ minWidth: 42 }}>Peso</label>
                <input
                  id={`w${idx}`}
                  type="range"
                  min="0"
                  max="100"
                  value={e.w}
                  aria-label={`Peso de ${e.t}`}
                  onChange={(ev) => update(idx, { w: +ev.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="glass">
        <h3>Ranking atualizado</h3>
        <p className="sub">Simulação ilustrativa dos princípios do método. Não reproduz o cálculo do sistema.</p>
        <div className="bars">
          {NAMES.map((n, i) => (
            <div key={n} className={i === best ? 'top' : undefined}>
              <div className="bar-head">
                <span>{n}</span>
                <b ref={(el) => (pcts.current[i] = el)}>33,3%</b>
              </div>
              <div className="track"><div className="fill" ref={(el) => (fills.current[i] = el)} /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
