import { gsap, useGsap } from '../lib/gsap.js'

function ThreeCards({ id, eyebrow, title, cards }) {
  const root = useGsap(() => {
    gsap.utils.toArray('.three .glass').forEach((el, i) => {
      gsap.from(el, { y: 56, opacity: 0, duration: 1, delay: i * 0.08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } })
    })
  })
  return (
    <section id={id} ref={root}>
      <div className="wrap">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <div className="three">
          {cards.map(([h, p]) => (
            <div className="glass" key={h}><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

export const Responsible = () => (
  <ThreeCards
    id="responsavel"
    eyebrow="Uso responsável"
    title="Apoio à decisão, nunca substituto."
    cards={[
      ['Presunção de inocência', 'Todos começam com a mesma probabilidade.'],
      ['Supervisão humana', 'O ranking orienta, quem decide é o investigador.'],
      ['Sigilo e permissões', 'Acesso por papel e dados protegidos.'],
    ]}
  />
)

export const Business = () => (
  <ThreeCards
    id="negocio"
    eyebrow="Para órgãos de investigação"
    title="Como levar o Priora a quem investiga."
    cards={[
      ['Licença institucional', 'Assinatura anual por órgão, escalonada pelo número de usuários e de casos ativos.'],
      ['Nuvem ou instalação própria', 'Em nuvem gerenciada ou no servidor do órgão via Docker, com os dados sob sua custódia.'],
      ['Serviços incluídos', 'Implantação, treinamento da equipe e suporte contínuo.'],
    ]}
  />
)
