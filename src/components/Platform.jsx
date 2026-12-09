import Pic from './Pic.jsx'
import { gsap, useGsap } from '../lib/gsap.js'

const CARDS = [
  ['/img/p1.jpg', 'Tela de perfilamento criminal com gráfico radar', 'Perfilamento criminal', 'Cinco dimensões comportamentais.'],
  ['/img/p2.jpg', 'Tela de histórico de auditoria', 'Histórico de auditoria', 'Todas as alterações registradas.'],
  ['/img/p3.jpg', 'Tela de relatório do caso', 'Relatório do caso', 'Exportação em CSV ou PDF.'],
  ['/img/p4.jpg', 'Tela de trabalho em equipe com os casos do investigador', 'Trabalho em equipe', 'Papéis: responsável, editor e leitor.'],
]
const STACK = ['React', 'TypeScript', 'Electron', 'Python', 'FastAPI', 'Neo4j', 'Supabase Storage', 'Docker']

export default function Platform() {
  const root = useGsap(() => {
    gsap.utils.toArray('.pc').forEach((el) => {
      gsap.from(el, { y: 56, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
  })
  return (
    <section id="plataforma" ref={root}>
      <div className="wrap">
        <span className="eyebrow">Uma plataforma completa</span>
        <h2>Do primeiro indício ao relatório final.</h2>
        <div className="plat">
          {CARDS.map(([src, alt, title, text]) => (
            <article className="pc glass" key={title}>
              <Pic src={src} loading="lazy" alt={alt} />
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
        <div className="stack" aria-label="Tecnologias">
          {STACK.map((s) => <span key={s}>{s}</span>)}
        </div>
      </div>
    </section>
  )
}
