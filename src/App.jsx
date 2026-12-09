import { useEffect } from 'react'
import { gsap, ScrollTrigger, useGsap } from './lib/gsap.js'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Problem from './components/Problem.jsx'
import Heard from './components/Heard.jsx'
import How from './components/How.jsx'
import Split from './components/Split.jsx'
import Results from './components/Results.jsx'
import Platform from './components/Platform.jsx'
import { Responsible, Business } from './components/Cards.jsx'
import Journey from './components/Journey.jsx'
import Bridge from './components/Bridge.jsx'
import Faq from './components/Faq.jsx'
import Final from './components/Final.jsx'

export default function App() {
  // manchas verdes do fundo flutuando devagar
  const ambient = useGsap(() => {
    gsap.to('.b1', { x: 90, y: -60, duration: 12, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.b2', { x: -80, y: 70, duration: 14, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    gsap.to('.b3', { x: -60, y: 40, rotation: 30, duration: 10, repeat: -1, yoyo: true, ease: 'sine.inOut' })
  })

  // recalcula as posições do ScrollTrigger quando tudo termina de carregar
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => window.removeEventListener('load', refresh)
  }, [])

  return (
    <>
      <div className="ambient" aria-hidden="true" ref={ambient}>
        <div className="blob b1" />
        <div className="blob b2" />
        <div className="blob b3" />
      </div>
      <svg className="grain" aria-hidden="true" width="100%" height="100%">
        <filter id="gr">
          <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#gr)" />
      </svg>

      <Nav />
      <main id="topo">
        <Hero />
        <Journey />
        <Problem />
        <Bridge>Antes de construir qualquer coisa, perguntamos a quem investiga.</Bridge>
        <Heard />
        <Bridge>Com o que ouvimos, o Priora foi desenhado em três passos.</Bridge>
        <How />
        <Bridge>O resultado do cálculo precisa ser explicável. Por isso, cada número mostra de onde veio.</Bridge>
        <Split
          id="transparencia"
          eyebrow="Transparência"
          title="Nenhuma caixa-preta."
          items={[
            ['Grafo', ' conecta cada suspeito às evidências que o sustentam.'],
            ['Cada número', ' tem uma explicação que o investigador pode conferir.'],
            ['Auditável:', ' quem mudou o quê fica registrado no histórico.'],
          ]}
          img="/img/grafo.jpg"
          alt="Análise probabilística com o suspeito no centro e as evidências ligadas a ele em um grafo"
        />
        <Split
          id="acoes"
          rev
          eyebrow="Além do ranking"
          title="E agora, o que investigar?"
          items={[
            ['Ganho de informação:', ' o sistema mede quanta incerteza cada ação pode eliminar.'],
            ['Matriz esforço × recompensa', ' para escolher o próximo passo.'],
            ['Sete tipos de ação,', ' de aprofundar um suspeito a analisar uma evidência.'],
          ]}
          img="/img/acoes.jpg"
          alt="Tela de priorização de ações investigativas com matriz de esforço e recompensa"
        />
        <Bridge>Probabilidade orienta, mas o que importa é o próximo passo, e se ele funciona na prática.</Bridge>
        <Results />
        <Platform />
        <Responsible />
        <Business />
        <Faq />
        <Final />
      </main>
      <footer>
        <div className="wrap">
          Priora é apoio à decisão e não constitui prova. Resultados de testes com amostra pequena indicam
          viabilidade, não validação definitiva.
        </div>
      </footer>
    </>
  )
}
